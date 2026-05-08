import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import pool from './src/config/db.js'

import authRoutes from './src/routes/authRoutes.js'
import offreRoutes from './src/routes/offreRoutes.js'
import candidatureRoutes from './src/routes/candidatureRoutes.js'
import stageRoutes from './src/routes/stageRoutes.js'
import rapportRoutes from './src/routes/rapportRoutes.js'
import evaluationRoutes from './src/routes/evaluationRoutes.js'
import notificationRoutes from './src/routes/notificationRoutes.js'
import statistiqueRoutes from './src/routes/statistiqueRoutes.js'
import etudiantRoutes from './src/routes/etudiantRoutes.js'
import entrepriseRoutes from './src/routes/entrepriseRoutes.js'
import conventionRoutes from './src/routes/conventionRoutes.js'
import demandeRoutes from './src/routes/demandeRoutes.js'

dotenv.config()

const app = express()

app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:5174'], credentials: true }))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use('/uploads', express.static('uploads'))

app.use('/api/auth', authRoutes)
app.use('/api/offres', offreRoutes)
app.use('/api/candidatures', candidatureRoutes)
app.use('/api/stages', stageRoutes)
app.use('/api/rapports', rapportRoutes)
app.use('/api/evaluations', evaluationRoutes)
app.use('/api/notifications', notificationRoutes)
app.use('/api/statistiques', statistiqueRoutes)
app.use('/api/etudiants', etudiantRoutes)
app.use('/api/entreprises', entrepriseRoutes)
app.use('/api/conventions', conventionRoutes)
app.use('/api/demandes', demandeRoutes)

pool.getConnection()
  .then(() => console.log('Connexion MySQL reussie.'))
  .catch((err) => console.error('Erreur MySQL :', err.message))

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Serveur demarre sur http://localhost:${PORT}`)
})