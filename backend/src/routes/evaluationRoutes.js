import express from 'express'
import { soumettreEvaluation, getEvaluation } from '../controllers/evaluationController.js'
import auth from '../middlewares/auth.js'
import role from '../middlewares/role.js'

const router = express.Router()

router.post('/', auth, role('entreprise'), soumettreEvaluation)
router.get('/stage/:stage_id', auth, getEvaluation)

export default router