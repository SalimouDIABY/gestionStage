import express from 'express'
import { deposerRapport, getRapportsStage, getTousLesRapports, traiterRapport } from '../controllers/rapportController.js'
import auth from '../middlewares/auth.js'
import role from '../middlewares/role.js'
import upload from '../config/multer.js'

const router = express.Router()

router.post('/', auth, role('etudiant'), upload.single('rapport'), deposerRapport)
router.get('/stage/:stage_id', auth, getRapportsStage)
router.get('/', auth, role('universite'), getTousLesRapports)
router.put('/:id/traiter', auth, role('universite'), traiterRapport)

export default router