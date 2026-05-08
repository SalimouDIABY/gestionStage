import pool from '../config/db.js'

// Déposer un rapport
export const deposerRapport = async (req, res) => {
  const { stage_id, titre } = req.body
  const fichier_path = req.file?.path || null

  if (!stage_id || !titre) {
    return res.status(400).json({ message: 'Stage et titre requis.' })
  }

  try {
    const [etudiant] = await pool.query(
      'SELECT id FROM etudiants WHERE utilisateur_id = ?',
      [req.user.id]
    )
    if (etudiant.length === 0) {
      return res.status(404).json({ message: 'Etudiant introuvable.' })
    }

    const [result] = await pool.query(
      'INSERT INTO rapports (stage_id, etudiant_id, titre, fichier_path) VALUES (?, ?, ?, ?)',
      [stage_id, etudiant[0].id, titre, fichier_path]
    )

    // Notifier l'université
    const [universiteUser] = await pool.query(
      "SELECT id FROM utilisateurs WHERE role = 'universite' LIMIT 1"
    )
    if (universiteUser.length > 0) {
      await pool.query(
        'INSERT INTO notifications (utilisateur_id, message, type, lien) VALUES (?, ?, ?, ?)',
        [universiteUser[0].id, `Nouveau rapport déposé : "${titre}"`, 'info', '/universite/rapports']
      )
    }

    res.status(201).json({ message: 'Rapport déposé avec succès.', id: result.insertId })
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}

// Obtenir les rapports d'un stage
export const getRapportsStage = async (req, res) => {
  try {
    const [rapports] = await pool.query(
      'SELECT * FROM rapports WHERE stage_id = ? ORDER BY date_depot DESC',
      [req.params.stage_id]
    )
    res.status(200).json(rapports)
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}

// Obtenir tous les rapports (université)
export const getTousLesRapports = async (req, res) => {
  try {
    const [rapports] = await pool.query(`
      SELECT r.*,
        ue.nom AS nom_etudiant,
        ue2.nom AS nom_entreprise
      FROM rapports r
      JOIN etudiants et ON r.etudiant_id = et.id
      JOIN utilisateurs ue ON et.utilisateur_id = ue.id
      JOIN stages s ON r.stage_id = s.id
      JOIN entreprises e ON s.entreprise_id = e.id
      JOIN utilisateurs ue2 ON e.utilisateur_id = ue2.id
      ORDER BY r.date_depot DESC
    `)
    res.status(200).json(rapports)
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}

// Valider ou corriger un rapport (université)
export const traiterRapport = async (req, res) => {
  const { statut, commentaire_universite } = req.body
  const { id } = req.params

  if (!['valide', 'corriger', 'refuse'].includes(statut)) {
    return res.status(400).json({ message: 'Statut invalide.' })
  }

  try {
    await pool.query(
      'UPDATE rapports SET statut = ?, commentaire_universite = ?, date_validation = NOW() WHERE id = ?',
      [statut, commentaire_universite || null, id]
    )

    // Notifier l'étudiant
    const [rapport] = await pool.query(`
      SELECT r.titre, et.utilisateur_id
      FROM rapports r
      JOIN etudiants et ON r.etudiant_id = et.id
      WHERE r.id = ?
    `, [id])

    if (rapport.length > 0) {
      const message = statut === 'valide'
        ? `Votre rapport "${rapport[0].titre}" a été validé.`
        : statut === 'corriger'
        ? `Votre rapport "${rapport[0].titre}" nécessite des corrections.`
        : `Votre rapport "${rapport[0].titre}" a été refusé.`

      await pool.query(
        'INSERT INTO notifications (utilisateur_id, message, type, lien) VALUES (?, ?, ?, ?)',
        [rapport[0].utilisateur_id, message, statut === 'valide' ? 'succes' : 'avertissement', '/etudiant/mon-stage']
      )
    }

    res.status(200).json({ message: 'Rapport traité avec succès.' })
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}