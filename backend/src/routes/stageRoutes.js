import express from 'express'
import { getTousLesStages, getMonStage, getMesStagiaires } from '../controllers/stageController.js'
import auth from '../middlewares/auth.js'
import role from '../middlewares/role.js'

const router = express.Router()

router.get('/', auth, role('universite'), getTousLesStages)
router.get('/mon-stage', auth, role('etudiant'), getMonStage)
router.get('/mes-stagiaires', auth, role('entreprise'), getMesStagiaires)

export default router