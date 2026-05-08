import express from 'express'
import { getStatistiques, getStatistiquesPubliques } from '../controllers/statistiqueController.js'
import auth from '../middlewares/auth.js'
import role from '../middlewares/role.js'

const router = express.Router()

router.get('/publiques', getStatistiquesPubliques)
router.get('/', auth, role('universite'), getStatistiques)

export default router