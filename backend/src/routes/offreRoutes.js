import express from 'express'
import {
  getOffres,
  getOffreById,
  creerOffre,
  fermerOffre,
  supprimerOffre,
  getOffresEntreprise,
  getOffresRecentes,
} from '../controllers/offreController.js'
import auth from '../middlewares/auth.js'
import role from '../middlewares/role.js'

const router = express.Router()

// Routes spécifiques (avant les paramétrées!)
router.get('/recentes', getOffresRecentes)
router.get('/entreprise/mes-offres', auth, role('entreprise'), getOffresEntreprise)

// Routes générales
router.get('/', getOffres)
router.get('/:id', getOffreById)

// Routes protégées
router.post('/', auth, role('entreprise', 'universite'), creerOffre)
router.put('/:id/fermer', auth, role('entreprise', 'universite'), fermerOffre)
router.delete('/:id', auth, role('entreprise', 'universite'), supprimerOffre)

export default router