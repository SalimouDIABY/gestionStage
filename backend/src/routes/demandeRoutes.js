import express from 'express'
import {
  creerDemande,
  getMesDemandes,
  getDemandesRecues,
  traiterDemande,
} from '../controllers/demandeController.js'
import auth from '../middlewares/auth.js'
import role from '../middlewares/role.js'

const router = express.Router()

router.post('/', auth, role('entreprise'), creerDemande)
router.get('/mes-demandes', auth, role('entreprise'), getMesDemandes)
router.get('/recues', auth, role('universite'), getDemandesRecues)
router.put('/:id/traiter', auth, role('universite'), traiterDemande)

export default router
