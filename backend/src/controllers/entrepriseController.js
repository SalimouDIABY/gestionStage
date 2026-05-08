import pool from '../config/db.js'
import bcrypt from 'bcryptjs'

// Obtenir toutes les entreprises
export const getToutesLesEntreprises = async (req, res) => {
  try {
    const [entreprises] = await pool.query(`
      SELECT e.*, u.nom, u.email,
        (SELECT COUNT(*) FROM stages s WHERE s.entreprise_id = e.id AND s.statut = 'en_cours') AS stagiaires_en_cours
      FROM entreprises e
      JOIN utilisateurs u ON e.utilisateur_id = u.id
      ORDER BY u.nom ASC
    `)
    res.status(200).json(entreprises)
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}

// Créer une entreprise partenaire
export const creerEntreprise = async (req, res) => {
  const { nom, email, secteur, adresse, telephone } = req.body

  if (!nom || !email || !secteur) {
    return res.status(400).json({ message: 'Champs obligatoires manquants.' })
  }

  try {
    const motDePasseHash = await bcrypt.hash('1234', 10)

    const [result] = await pool.query(
      'INSERT INTO utilisateurs (nom, email, mot_de_passe, role) VALUES (?, ?, ?, ?)',
      [nom, email, motDePasseHash, 'entreprise']
    )

    await pool.query(
      'INSERT INTO entreprises (utilisateur_id, secteur, adresse, telephone) VALUES (?, ?, ?, ?)',
      [result.insertId, secteur, adresse || null, telephone || null]
    )

    res.status(201).json({ message: 'Entreprise créée avec succès. Mot de passe par défaut : 1234' })
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ message: 'Cet email existe déjà.' })
    }
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}