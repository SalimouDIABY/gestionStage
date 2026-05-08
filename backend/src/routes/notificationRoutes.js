import express from 'express'
import { getMesNotifications, marquerLu, marquerToutLu } from '../controllers/notificationController.js'
import auth from '../middlewares/auth.js'

const router = express.Router()

router.get('/', auth, getMesNotifications)
router.put('/:id/lire', auth, marquerLu)
router.put('/tout-lire', auth, marquerToutLu)

export default router