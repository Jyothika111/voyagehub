import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { v4 as uuid } from 'uuid'
import { db } from '../db.js'
import { authMiddleware } from '../middleware/auth.js'

const router = express.Router()
const secret = () => process.env.JWT_SECRET || 'voyagehub_secret'
const safe = ({ password, ...u }) => u

router.post('/register', async (req, res) => {
  try {
    const { name, email, password, phone } = req.body
    if (!name || !email || !password) return res.status(400).json({ error: 'All fields required' })
    if (await db.getUserByEmail(email)) return res.status(409).json({ error: 'Email already registered' })
    if (password.length < 6) return res.status(400).json({ error: 'Password must be at least 6 characters' })
    const hashed = await bcrypt.hash(password, 10)
    const user = await db.addUser({ id: uuid(), name, email, phone: phone || '', password: hashed, role: 'user', createdAt: new Date().toISOString() })
    const token = jwt.sign({ id: user.id, role: user.role }, secret(), { expiresIn: '7d' })
    res.json({ token, user: safe(user) })
  } catch (e) { res.status(500).json({ error: e.message }) }
})

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await db.getUserByEmail(email)
    if (!user) return res.status(401).json({ error: 'Invalid credentials' })
    const ok = await bcrypt.compare(password, user.password)
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' })
    const token = jwt.sign({ id: user.id, role: user.role }, secret(), { expiresIn: '7d' })
    res.json({ token, user: safe(user) })
  } catch (e) { res.status(500).json({ error: e.message }) }
})

router.get('/me', authMiddleware, (req, res) => res.json({ user: safe(req.user) }))

export default router
