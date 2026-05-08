import pool from '../config/db.js'
import bcrypt from 'bcryptjs'

// Obtenir tous les étudiants
export const getTousLesEtudiants = async (req, res) => {
  try {
    const [etudiants] = await pool.query(`
      SELECT e.*, u.nom, u.email, u.date_creation,
        COALESCE(
          (SELECT s.statut FROM stages s WHERE s.etudiant_id = e.id ORDER BY s.date_creation DESC LIMIT 1),
          'pas_encore'
        ) AS statut_stage
      FROM etudiants e
      JOIN utilisateurs u ON e.utilisateur_id = u.id
      ORDER BY u.nom ASC
    `)
    res.status(200).json(etudiants)
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}

// Obtenir un étudiant par ID
export const getEtudiantById = async (req, res) => {
  try {
    const [etudiants] = await pool.query(`
      SELECT e.*, u.nom, u.email, u.date_creation
      FROM etudiants e
      JOIN utilisateurs u ON e.utilisateur_id = u.id
      WHERE e.id = ?
    `, [req.params.id])

    if (etudiants.length === 0) {
      return res.status(404).json({ message: 'Etudiant introuvable.' })
    }

    const etudiant = etudiants[0]

    // Candidatures
    const [candidatures] = await pool.query(`
      SELECT c.*, o.titre, o.domaine, u.nom AS nom_entreprise
      FROM candidatures c
      JOIN offres_stage o ON c.offre_id = o.id
      LEFT JOIN entreprises e ON o.entreprise_id = e.id
      LEFT JOIN utilisateurs u ON e.utilisateur_id = u.id
      WHERE c.etudiant_id = ?
      ORDER BY c.date_candidature DESC
    `, [etudiant.id])

    // Stages
    const [stages] = await pool.query(`
      SELECT s.*, u.nom AS nom_entreprise
      FROM stages s
      JOIN entreprises e ON s.entreprise_id = e.id
      JOIN utilisateurs u ON e.utilisateur_id = u.id
      WHERE s.etudiant_id = ?
      ORDER BY s.date_creation DESC
    `, [etudiant.id])

    // Rapports
    const [rapports] = await pool.query(`
      SELECT r.*
      FROM rapports r
      WHERE r.etudiant_id = ?
      ORDER BY r.date_depot DESC
    `, [etudiant.id])

    res.status(200).json({ ...etudiant, candidatures, stages, rapports })
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}

// Créer un étudiant
export const creerEtudiant = async (req, res) => {
  const { nom, email, matricule, filiere, niveau, telephone } = req.body

  if (!nom || !email || !matricule || !filiere || !niveau) {
    return res.status(400).json({ message: 'Champs obligatoires manquants.' })
  }

  try {
    const motDePasseHash = await bcrypt.hash('1234', 10)

    const [result] = await pool.query(
      'INSERT INTO utilisateurs (nom, email, mot_de_passe, role) VALUES (?, ?, ?, ?)',
      [nom, email, motDePasseHash, 'etudiant']
    )

    await pool.query(
      'INSERT INTO etudiants (utilisateur_id, matricule, filiere, niveau, telephone) VALUES (?, ?, ?, ?, ?)',
      [result.insertId, matricule, filiere, niveau, telephone || null]
    )

    res.status(201).json({ message: 'Etudiant créé avec succès. Mot de passe par défaut : 1234' })
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ message: 'Cet email ou matricule existe déjà.' })
    }
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}