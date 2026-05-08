import pool from '../config/db.js'

// Obtenir tous les stages (université)
export const getTousLesStages = async (req, res) => {
  try {
    const [stages] = await pool.query(`
      SELECT s.*,
        ue.nom AS nom_etudiant,
        et.filiere, et.matricule,
        ue2.nom AS nom_entreprise
      FROM stages s
      JOIN etudiants et ON s.etudiant_id = et.id
      JOIN utilisateurs ue ON et.utilisateur_id = ue.id
      JOIN entreprises e ON s.entreprise_id = e.id
      JOIN utilisateurs ue2 ON e.utilisateur_id = ue2.id
      ORDER BY s.date_creation DESC
    `)
    res.status(200).json(stages)
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}

// Obtenir le stage en cours d'un étudiant
export const getMonStage = async (req, res) => {
  try {
    const [etudiant] = await pool.query(
      'SELECT id FROM etudiants WHERE utilisateur_id = ?',
      [req.user.id]
    )
    if (etudiant.length === 0) {
      return res.status(404).json({ message: 'Etudiant introuvable.' })
    }

    const [stages] = await pool.query(`
      SELECT s.*,
        ue.nom AS nom_entreprise,
        ue.email AS email_entreprise
      FROM stages s
      JOIN entreprises e ON s.entreprise_id = e.id
      JOIN utilisateurs ue ON e.utilisateur_id = ue.id
      WHERE s.etudiant_id = ? AND s.statut = 'en_cours'
      ORDER BY s.date_creation DESC
      LIMIT 1
    `, [etudiant[0].id])

    if (stages.length === 0) {
      return res.status(404).json({ message: 'Aucun stage en cours.' })
    }
    res.status(200).json(stages[0])
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}

// Obtenir les stagiaires d'une entreprise
export const getMesStagiaires = async (req, res) => {
  try {
    const [entreprise] = await pool.query(
      'SELECT id FROM entreprises WHERE utilisateur_id = ?',
      [req.user.id]
    )
    if (entreprise.length === 0) {
      return res.status(404).json({ message: 'Entreprise introuvable.' })
    }

    const [stagiaires] = await pool.query(`
      SELECT s.*,
        ue.nom AS nom_etudiant,
        ue.email AS email_etudiant,
        et.filiere, et.matricule
      FROM stages s
      JOIN etudiants et ON s.etudiant_id = et.id
      JOIN utilisateurs ue ON et.utilisateur_id = ue.id
      WHERE s.entreprise_id = ?
      ORDER BY s.date_creation DESC
    `, [entreprise[0].id])

    res.status(200).json(stagiaires)
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}