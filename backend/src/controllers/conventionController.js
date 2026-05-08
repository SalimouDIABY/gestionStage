import pool from '../config/db.js'

// Obtenir toutes les conventions
export const getToutesLesConventions = async (req, res) => {
  try {
    const [conventions] = await pool.query(`
      SELECT c.*,
        ue.nom AS nom_etudiant,
        ue2.nom AS nom_entreprise
      FROM conventions c
      JOIN etudiants et ON c.etudiant_id = et.id
      JOIN utilisateurs ue ON et.utilisateur_id = ue.id
      JOIN entreprises e ON c.entreprise_id = e.id
      JOIN utilisateurs ue2 ON e.utilisateur_id = ue2.id
      ORDER BY c.date_generation DESC
    `)
    res.status(200).json(conventions)
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}

// Générer une convention
export const genererConvention = async (req, res) => {
  const { stage_id } = req.body

  if (!stage_id) {
    return res.status(400).json({ message: 'Stage requis.' })
  }

  try {
    const [stage] = await pool.query(
      'SELECT * FROM stages WHERE id = ?',
      [stage_id]
    )
    if (stage.length === 0) {
      return res.status(404).json({ message: 'Stage introuvable.' })
    }

    const [existante] = await pool.query(
      'SELECT id FROM conventions WHERE stage_id = ?',
      [stage_id]
    )
    if (existante.length > 0) {
      return res.status(400).json({ message: 'Une convention existe déjà pour ce stage.' })
    }

    const [result] = await pool.query(
      'INSERT INTO conventions (stage_id, etudiant_id, entreprise_id) VALUES (?, ?, ?)',
      [stage_id, stage[0].etudiant_id, stage[0].entreprise_id]
    )

    // Notifier l'étudiant
    const [etudiant] = await pool.query(
      'SELECT utilisateur_id FROM etudiants WHERE id = ?',
      [stage[0].etudiant_id]
    )
    if (etudiant.length > 0) {
      await pool.query(
        'INSERT INTO notifications (utilisateur_id, message, type, lien) VALUES (?, ?, ?, ?)',
        [etudiant[0].utilisateur_id, 'Votre convention de stage est disponible.', 'info', '/etudiant/mon-stage']
      )
    }

    res.status(201).json({ message: 'Convention générée avec succès.', id: result.insertId })
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}

// Mettre à jour le statut d'une convention
export const mettreAJourConvention = async (req, res) => {
  const { statut } = req.body
  const { id } = req.params

  try {
    await pool.query(
      'UPDATE conventions SET statut = ?, date_signature = ? WHERE id = ?',
      [statut, statut === 'signee' ? new Date() : null, id]
    )
    res.status(200).json({ message: 'Convention mise à jour.' })
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}