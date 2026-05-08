import pool from '../config/db.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()

// Connexion
export const login = async (req, res) => {
  const { email, mot_de_passe } = req.body

  if (!email || !mot_de_passe) {
    return res.status(400).json({ message: 'Email et mot de passe requis.' })
  }

  try {
    const [rows] = await pool.query(
      'SELECT * FROM utilisateurs WHERE email = ?',
      [email]
    )

    if (rows.length === 0) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect.' })
    }

    const utilisateur = rows[0]
    const motDePasseValide = await bcrypt.compare(mot_de_passe, utilisateur.mot_de_passe)

    if (!motDePasseValide) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect.' })
    }

    const token = jwt.sign(
      { id: utilisateur.id, nom: utilisateur.nom, email: utilisateur.email, role: utilisateur.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE }
    )

    res.status(200).json({
      message: 'Connexion réussie.',
      token,
      utilisateur: {
        id: utilisateur.id,
        nom: utilisateur.nom,
        email: utilisateur.email,
        role: utilisateur.role,
      },
    })
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}

// Profil de l'utilisateur connecté
export const moProfil = async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, nom, email, role, date_creation FROM utilisateurs WHERE id = ?',
      [req.user.id]
    )
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Utilisateur introuvable.' })
    }
    res.status(200).json(rows[0])
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}