import pool from '../config/db.js'

// Obtenir mes notifications
export const getMesNotifications = async (req, res) => {
  try {
    const [notifications] = await pool.query(
      'SELECT * FROM notifications WHERE utilisateur_id = ? ORDER BY date_envoi DESC',
      [req.user.id]
    )
    res.status(200).json(notifications)
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}

// Marquer une notification comme lue
export const marquerLu = async (req, res) => {
  try {
    await pool.query(
      'UPDATE notifications SET lu = TRUE WHERE id = ? AND utilisateur_id = ?',
      [req.params.id, req.user.id]
    )
    res.status(200).json({ message: 'Notification marquée comme lue.' })
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}

// Marquer toutes les notifications comme lues
export const marquerToutLu = async (req, res) => {
  try {
    await pool.query(
      'UPDATE notifications SET lu = TRUE WHERE utilisateur_id = ?',
      [req.user.id]
    )
    res.status(200).json({ message: 'Toutes les notifications marquées comme lues.' })
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}