import pool from '../config/db.js'

// Soumettre une évaluation
export const soumettreEvaluation = async (req, res) => {
  const {
    stage_id,
    note_ponctualite,
    note_competences,
    note_comportement,
    note_autonomie,
    note_qualite,
    note_communication,
    commentaire_general,
  } = req.body

  try {
    const [entreprise] = await pool.query(
      'SELECT id FROM entreprises WHERE utilisateur_id = ?',
      [req.user.id]
    )
    if (entreprise.length === 0) {
      return res.status(404).json({ message: 'Entreprise introuvable.' })
    }

    const [stage] = await pool.query(
      'SELECT * FROM stages WHERE id = ? AND entreprise_id = ?',
      [stage_id, entreprise[0].id]
    )
    if (stage.length === 0) {
      return res.status(404).json({ message: 'Stage introuvable.' })
    }

    const notes = [note_ponctualite, note_competences, note_comportement, note_autonomie, note_qualite, note_communication]
    const moyenne = (notes.reduce((a, b) => a + Number(b), 0) / notes.length).toFixed(2)

    const [result] = await pool.query(`
      INSERT INTO evaluations
      (stage_id, etudiant_id, entreprise_id, note_ponctualite, note_competences,
      note_comportement, note_autonomie, note_qualite, note_communication, moyenne, commentaire_general)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [stage_id, stage[0].etudiant_id, entreprise[0].id,
        note_ponctualite, note_competences, note_comportement,
        note_autonomie, note_qualite, note_communication, moyenne, commentaire_general])

    // Notifier l'étudiant
    const [etudiant] = await pool.query(
      'SELECT utilisateur_id FROM etudiants WHERE id = ?',
      [stage[0].etudiant_id]
    )
    if (etudiant.length > 0) {
      await pool.query(
        'INSERT INTO notifications (utilisateur_id, message, type, lien) VALUES (?, ?, ?, ?)',
        [etudiant[0].utilisateur_id, 'Votre évaluation de fin de stage est disponible.', 'succes', '/etudiant/mon-stage']
      )
    }

    res.status(201).json({ message: 'Evaluation soumise avec succès.', moyenne, id: result.insertId })
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}

// Obtenir l'évaluation d'un stage
export const getEvaluation = async (req, res) => {
  try {
    const [evaluations] = await pool.query(
      'SELECT * FROM evaluations WHERE stage_id = ?',
      [req.params.stage_id]
    )
    if (evaluations.length === 0) {
      return res.status(404).json({ message: 'Aucune évaluation trouvée.' })
    }
    res.status(200).json(evaluations[0])
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}