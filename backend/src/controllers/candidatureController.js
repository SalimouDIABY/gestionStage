import pool from '../config/db.js'

// Postuler à une offre
export const postuler = async (req, res) => {
  const { offre_id } = req.body

  try {
    const [etudiant] = await pool.query(
      'SELECT id FROM etudiants WHERE utilisateur_id = ?',
      [req.user.id]
    )
    if (etudiant.length === 0) {
      return res.status(404).json({ message: 'Etudiant introuvable.' })
    }

    const etudiant_id = etudiant[0].id
    const cv_path = req.files?.cv?.[0]?.path || null
    const lettre_path = req.files?.lettre?.[0]?.path || null

    // Vérifier si l'étudiant a déjà postulé
    const [existant] = await pool.query(
      'SELECT id FROM candidatures WHERE etudiant_id = ? AND offre_id = ?',
      [etudiant_id, offre_id]
    )
    if (existant.length > 0) {
      return res.status(400).json({ message: 'Vous avez déjà postulé à cette offre.' })
    }

    const [result] = await pool.query(
      'INSERT INTO candidatures (etudiant_id, offre_id, cv_path, lettre_path) VALUES (?, ?, ?, ?)',
      [etudiant_id, offre_id, cv_path, lettre_path]
    )

    res.status(201).json({ message: 'Candidature envoyée avec succès.', id: result.insertId })
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}

// Mes candidatures (étudiant)
export const mesCandidatures = async (req, res) => {
  try {
    const [etudiant] = await pool.query(
      'SELECT id FROM etudiants WHERE utilisateur_id = ?',
      [req.user.id]
    )
    if (etudiant.length === 0) {
      return res.status(404).json({ message: 'Etudiant introuvable.' })
    }

    const [candidatures] = await pool.query(`
      SELECT c.*, o.titre, o.domaine, o.duree, u.nom AS nom_entreprise
      FROM candidatures c
      JOIN offres_stage o ON c.offre_id = o.id
      LEFT JOIN entreprises e ON o.entreprise_id = e.id
      LEFT JOIN utilisateurs u ON e.utilisateur_id = u.id
      WHERE c.etudiant_id = ?
      ORDER BY c.date_candidature DESC
    `, [etudiant[0].id])

    res.status(200).json(candidatures)
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}

// Candidatures reçues (entreprise)
export const candidaturesRecues = async (req, res) => {
  try {
    const [entreprise] = await pool.query(
      'SELECT id FROM entreprises WHERE utilisateur_id = ?',
      [req.user.id]
    )
    if (entreprise.length === 0) {
      return res.status(404).json({ message: 'Entreprise introuvable.' })
    }

    const [candidatures] = await pool.query(`
      SELECT c.*, o.titre AS titre_offre,
        u.nom AS nom_etudiant, u.email AS email_etudiant,
        et.filiere, et.matricule
      FROM candidatures c
      JOIN offres_stage o ON c.offre_id = o.id
      JOIN etudiants et ON c.etudiant_id = et.id
      JOIN utilisateurs u ON et.utilisateur_id = u.id
      WHERE o.entreprise_id = ?
      ORDER BY c.date_candidature DESC
    `, [entreprise[0].id])

    res.status(200).json(candidatures)
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}

// Traiter une candidature (entreprise)
export const traiterCandidature = async (req, res) => {
  const { statut, commentaire } = req.body
  const { id } = req.params

  if (!['acceptee', 'attente', 'refusee'].includes(statut)) {
    return res.status(400).json({ message: 'Statut invalide.' })
  }

  try {
    await pool.query(
      'UPDATE candidatures SET statut = ?, commentaire_entreprise = ?, date_reponse = NOW() WHERE id = ?',
      [statut, commentaire || null, id]
    )

    // Notifier l'étudiant
    const [candidature] = await pool.query(`
      SELECT c.etudiant_id, et.utilisateur_id, o.titre
      FROM candidatures c
      JOIN etudiants et ON c.etudiant_id = et.id
      JOIN offres_stage o ON c.offre_id = o.id
      WHERE c.id = ?
    `, [id])

    if (candidature.length > 0) {
      const message = statut === 'acceptee'
        ? `Votre candidature pour "${candidature[0].titre}" a été acceptée.`
        : statut === 'refusee'
        ? `Votre candidature pour "${candidature[0].titre}" a été refusée.`
        : `Votre candidature pour "${candidature[0].titre}" est en attente.`

      await pool.query(
        'INSERT INTO notifications (utilisateur_id, message, type, lien) VALUES (?, ?, ?, ?)',
        [candidature[0].utilisateur_id, message, statut === 'acceptee' ? 'succes' : 'info', '/etudiant/candidatures']
      )
    }

    res.status(200).json({ message: 'Candidature mise à jour avec succès.' })
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}