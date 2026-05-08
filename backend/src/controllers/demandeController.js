import pool from '../config/db.js'

// Créer une demande de stagiaires
export const creerDemande = async (req, res) => {
  const { nombre_stagiaires, domaine, description, date_debut, date_fin } = req.body

  if (!nombre_stagiaires || !domaine) {
    return res.status(400).json({ message: 'Nombre de stagiaires et domaine requis.' })
  }

  try {
    const [entreprise] = await pool.query(
      'SELECT id FROM entreprises WHERE utilisateur_id = ?',
      [req.user.id]
    )
    if (entreprise.length === 0) {
      return res.status(404).json({ message: 'Entreprise introuvable.' })
    }

    const [result] = await pool.query(
      'INSERT INTO demandes (entreprise_id, nombre_stagiaires, domaine, description, date_debut, date_fin) VALUES (?, ?, ?, ?, ?, ?)',
      [entreprise[0].id, nombre_stagiaires, domaine, description || null, date_debut || null, date_fin || null]
    )

    // Notifier l'université
    const [universiteUser] = await pool.query(
      "SELECT id FROM utilisateurs WHERE role = 'universite' LIMIT 1"
    )
    if (universiteUser.length > 0) {
      await pool.query(
        'INSERT INTO notifications (utilisateur_id, message, type, lien) VALUES (?, ?, ?, ?)',
        [universiteUser[0].id, `Nouvelle demande de stagiaires : ${nombre_stagiaires} poste(s) en ${domaine}`, 'info', '/universite/suivi-stages']
      )
    }

    res.status(201).json({ message: 'Demande créée avec succès.', id: result.insertId })
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}

// Mes demandes (entreprise)
export const getMesDemandes = async (req, res) => {
  try {
    const [entreprise] = await pool.query(
      'SELECT id FROM entreprises WHERE utilisateur_id = ?',
      [req.user.id]
    )
    if (entreprise.length === 0) {
      return res.status(404).json({ message: 'Entreprise introuvable.' })
    }

    const [demandes] = await pool.query(
      'SELECT * FROM demandes WHERE entreprise_id = ? ORDER BY date_creation DESC',
      [entreprise[0].id]
    )
    res.status(200).json(demandes)
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}

// Demandes reçues (université)
export const getDemandesRecues = async (req, res) => {
  try {
    const [demandes] = await pool.query(
      `SELECT d.*, e.nom as entreprise_nom, e.email as entreprise_email 
       FROM demandes d 
       JOIN entreprises e ON d.entreprise_id = e.id 
       ORDER BY d.date_creation DESC`
    )
    res.status(200).json(demandes)
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}

// Traiter une demande (accepter/refuser)
export const traiterDemande = async (req, res) => {
  const { id } = req.params
  const { statut, commentaire } = req.body

  if (!statut || !['acceptee', 'refusee'].includes(statut)) {
    return res.status(400).json({ message: 'Statut invalide (acceptee ou refusee).' })
  }

  try {
    const [demande] = await pool.query('SELECT * FROM demandes WHERE id = ?', [id])
    if (demande.length === 0) {
      return res.status(404).json({ message: 'Demande introuvable.' })
    }

    await pool.query(
      'UPDATE demandes SET statut = ?, commentaire = ?, date_traitement = NOW() WHERE id = ?',
      [statut, commentaire || null, id]
    )

    // Notifier l'entreprise
    const [entreprise] = await pool.query(
      'SELECT utilisateur_id FROM entreprises WHERE id = ?',
      [demande[0].entreprise_id]
    )
    if (entreprise.length > 0) {
      const message = statut === 'acceptee' 
        ? 'Votre demande de stagiaires a été acceptée.' 
        : 'Votre demande de stagiaires a été refusée.'
      await pool.query(
        'INSERT INTO notifications (utilisateur_id, message, type, lien) VALUES (?, ?, ?, ?)',
        [entreprise[0].utilisateur_id, message, 'info', '/entreprise/demande-stagiaires']
      )
    }

    res.status(200).json({ message: 'Demande traitée avec succès.' })
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur.', erreur: error.message })
  }
}
