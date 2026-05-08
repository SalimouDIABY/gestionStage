import pool from '../config/db.js'

export const getStatistiques = async (req, res) => {
  try {
    const [[{ total_etudiants }]] = await pool.query('SELECT COUNT(*) AS total_etudiants FROM etudiants')
    const [[{ stages_en_cours }]] = await pool.query("SELECT COUNT(*) AS stages_en_cours FROM stages WHERE statut = 'en_cours'")
    const [[{ stages_termines }]] = await pool.query("SELECT COUNT(*) AS stages_termines FROM stages WHERE statut = 'termine'")
    const [[{ total_entreprises }]] = await pool.query('SELECT COUNT(*) AS total_entreprises FROM entreprises')
    const [[{ rapports_valides }]] = await pool.query("SELECT COUNT(*) AS rapports_valides FROM rapports WHERE statut = 'valide'")
    const [[{ conventions_signees }]] = await pool.query("SELECT COUNT(*) AS conventions_signees FROM conventions WHERE statut = 'signee'")
    const [[{ rapports_attente }]] = await pool.query("SELECT COUNT(*) AS rapports_attente FROM rapports WHERE statut = 'attente'")

    const [parFiliere] = await pool.query(`
      SELECT et.filiere,
        SUM(CASE WHEN s.statut = 'en_cours' THEN 1 ELSE 0 END) AS en_stage,
        SUM(CASE WHEN s.statut = 'termine' THEN 1 ELSE 0 END) AS termines,
        SUM(CASE WHEN s.id IS NULL THEN 1 ELSE 0 END) AS recherche
      FROM etudiants et
      LEFT JOIN stages s ON et.id = s.etudiant_id
      GROUP BY et.filiere
    `)

    const [parEntreprise] = await pool.query(`
      SELECT ue.nom AS entreprise, COUNT(s.id) AS stagiaires
      FROM entreprises e
      JOIN utilisateurs ue ON e.utilisateur_id = ue.id
      LEFT JOIN stages s ON e.id = s.entreprise_id
      GROUP BY e.id, ue.nom
      ORDER BY stagiaires DESC
    `)

    res.status(200).json({
      total_etudiants,
      stages_en_cours,
      stages_termines,
      total_entreprises,
      rapports_valides,
      conventions_signees,
      rapports_attente,
      parFiliere,
      parEntreprise,
    })
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}

// Statistiques publiques (sans auth)
export const getStatistiquesPubliques = async (req, res) => {
  try {
    const [[{ total_etudiants }]] = await pool.query('SELECT COUNT(*) AS total_etudiants FROM etudiants')
    const [[{ total_entreprises }]] = await pool.query('SELECT COUNT(*) AS total_entreprises FROM entreprises')
    const [[{ stages_en_cours }]] = await pool.query("SELECT COUNT(*) AS stages_en_cours FROM stages WHERE statut = 'en_cours'")
    const [[{ rapports_valides }]] = await pool.query("SELECT COUNT(*) AS rapports_valides FROM rapports WHERE statut = 'valide'")

    res.status(200).json({
      total_etudiants,
      total_entreprises,
      stages_en_cours,
      rapports_valides,
    })
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}