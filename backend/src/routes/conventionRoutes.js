import express from 'express'
import { getToutesLesConventions, genererConvention, mettreAJourConvention } from '../controllers/conventionController.js'
import auth from '../middlewares/auth.js'
import role from '../middlewares/role.js'

const router = express.Router()

router.get('/', auth, role('universite'), getToutesLesConventions)
router.post('/', auth, role('universite'), genererConvention)
router.put('/:id', auth, role('universite'), mettreAJourConvention)

export default router