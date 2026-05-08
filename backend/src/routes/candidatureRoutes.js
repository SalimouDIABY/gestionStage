import express from 'express'
import {
  postuler,
  mesCandidatures,
  candidaturesRecues,
  traiterCandidature,
} from '../controllers/candidatureController.js'
import auth from '../middlewares/auth.js'
import role from '../middlewares/role.js'
import upload from '../config/multer.js'

const router = express.Router()

router.post('/', auth, role('etudiant'), upload.fields([{ name: 'cv' }, { name: 'lettre' }]), postuler)
router.get('/mes-candidatures', auth, role('etudiant'), mesCandidatures)
router.get('/recues', auth, role('entreprise'), candidaturesRecues)
router.put('/:id/traiter', auth, role('entreprise'), traiterCandidature)

export default router