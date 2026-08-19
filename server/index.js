import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import authRoutes from './routes/auth.js'
import bookingRoutes from './routes/bookings.js'
import aiRoutes from './routes/ai.js'
import { getDB } from './db.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:4173'], credentials: true }))
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/bookings', bookingRoutes)
app.use('/api/ai', aiRoutes)
app.get('/api/health', (_, res) => res.json({ status: 'VoyageHub API ✅', port: PORT }))

// Init DB then start
getDB().then(() => {
  app.listen(PORT, () => {
    console.log(`\n🚀 VoyageHub API  →  http://localhost:${PORT}`)
    console.log(`   Anthropic key   : ${process.env.ANTHROPIC_API_KEY ? '✅ Set' : '❌ MISSING – add to .env'}`)
    console.log(`   Employee login  : admin@voyagehub.com / Admin@123\n`)
  })
}).catch(console.error)
