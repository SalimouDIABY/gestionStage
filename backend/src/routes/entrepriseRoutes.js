import express from 'express'
import { getToutesLesEntreprises, creerEntreprise } from '../controllers/entrepriseController.js'
import auth from '../middlewares/auth.js'
import role from '../middlewares/role.js'

const router = express.Router()

router.get('/', auth, role('universite'), getToutesLesEntreprises)
router.post('/', auth, role('universite'), creerEntreprise)

export default router