import pool from '../config/db.js'

// Obtenir toutes les offres actives
export const getOffres = async (req, res) => {
  try {
    const [offres] = await pool.query(`
      SELECT o.*, u.nom AS nom_entreprise
      FROM offres_stage o
      LEFT JOIN entreprises e ON o.entreprise_id = e.id
      LEFT JOIN utilisateurs u ON e.utilisateur_id = u.id
      WHERE o.statut = 'active'
      ORDER BY o.date_publication DESC
    `)
    res.status(200).json(offres)
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}

// Obtenir une offre par ID
export const getOffreById = async (req, res) => {
  try {
    const [offres] = await pool.query(`
      SELECT o.*, u.nom AS nom_entreprise
      FROM offres_stage o
      LEFT JOIN entreprises e ON o.entreprise_id = e.id
      LEFT JOIN utilisateurs u ON e.utilisateur_id = u.id
      WHERE o.id = ?
    `, [req.params.id])

    if (offres.length === 0) {
      return res.status(404).json({ message: 'Offre introuvable.' })
    }
    res.status(200).json(offres[0])
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}

// Créer une offre (entreprise ou université)
export const creerOffre = async (req, res) => {
  const { titre, description, domaine, duree, periode, lieu, nombre_places, competences_requises, date_limite } = req.body

  if (!titre || !description || !domaine || !duree || !date_limite) {
    return res.status(400).json({ message: 'Champs obligatoires manquants.' })
  }

  try {
    let entreprise_id = null
    let publiee_par = req.user.role

    if (req.user.role === 'entreprise') {
      const [entreprise] = await pool.query(
        'SELECT id FROM entreprises WHERE utilisateur_id = ?',
        [req.user.id]
      )
      if (entreprise.length === 0) {
        return res.status(404).json({ message: 'Entreprise introuvable.' })
      }
      entreprise_id = entreprise[0].id
    }

    const [result] = await pool.query(`
      INSERT INTO offres_stage
      (titre, description, domaine, duree, periode, lieu, nombre_places, competences_requises, date_limite, publiee_par, entreprise_id)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [titre, description, domaine, duree, periode, lieu, nombre_places || 1, competences_requises, date_limite, publiee_par, entreprise_id])

    res.status(201).json({ message: 'Offre créée avec succès.', id: result.insertId })
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}

// Fermer une offre
export const fermerOffre = async (req, res) => {
  try {
    await pool.query(
      'UPDATE offres_stage SET statut = ? WHERE id = ?',
      ['fermee', req.params.id]
    )
    res.status(200).json({ message: 'Offre fermée avec succès.' })
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}

// Supprimer une offre
export const supprimerOffre = async (req, res) => {
  try {
    await pool.query('DELETE FROM offres_stage WHERE id = ?', [req.params.id])
    res.status(200).json({ message: 'Offre supprimée avec succès.' })
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}

// Obtenir les offres d'une entreprise
export const getOffresEntreprise = async (req, res) => {
  try {
    const [entreprise] = await pool.query(
      'SELECT id FROM entreprises WHERE utilisateur_id = ?',
      [req.user.id]
    )
    if (entreprise.length === 0) {
      return res.status(404).json({ message: 'Entreprise introuvable.' })
    }

    const [offres] = await pool.query(`
      SELECT o.*,
        (SELECT COUNT(*) FROM candidatures c WHERE c.offre_id = o.id) AS nombre_candidatures
      FROM offres_stage o
      WHERE o.entreprise_id = ?
      ORDER BY o.date_publication DESC
    `, [entreprise[0].id])

    res.status(200).json(offres)
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}

// Obtenir les offres récentes (public, sans auth)
export const getOffresRecentes = async (req, res) => {
  try {
    const [offres] = await pool.query(`
      SELECT o.id, o.titre, o.domaine, o.duree, u.nom AS entreprise
      FROM offres_stage o
      LEFT JOIN entreprises e ON o.entreprise_id = e.id
      LEFT JOIN utilisateurs u ON e.utilisateur_id = u.id
      WHERE o.statut = 'active'
      ORDER BY o.date_publication DESC
      LIMIT 3
    `)
    res.status(200).json(offres)
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}