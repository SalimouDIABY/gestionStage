import express from 'express'
import { login, moProfil } from '../controllers/authController.js'
import auth from '../middlewares/auth.js'

const router = express.Router()

router.post('/login', login)
router.get('/profil', auth, moProfil)

export default router