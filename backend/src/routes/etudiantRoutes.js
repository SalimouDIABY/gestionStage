import express from 'express'
import { getTousLesEtudiants, getEtudiantById, creerEtudiant } from '../controllers/etudiantController.js'
import auth from '../middlewares/auth.js'
import role from '../middlewares/role.js'

const router = express.Router()

router.get('/', auth, role('universite'), getTousLesEtudiants)
router.get('/:id', auth, role('universite'), getEtudiantById)
router.post('/', auth, role('universite'), creerEtudiant)

export default router