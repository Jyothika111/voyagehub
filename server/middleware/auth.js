import jwt from 'jsonwebtoken'
import { db } from '../db.js'

const secret = () => process.env.JWT_SECRET || 'voyagehub_secret'

export async function authMiddleware(req, res, next) {
  const header = req.headers.authorization
  if (!header?.startsWith('Bearer ')) return res.status(401).json({ error: 'No token provided' })
  try {
    const decoded = jwt.verify(header.slice(7), secret())
    const user = await db.getUserById(decoded.id)
    if (!user) return res.status(401).json({ error: 'User not found' })
    req.user = user
    next()
  } catch { res.status(401).json({ error: 'Invalid token' }) }
}

export function employeeOnly(req, res, next) {
  if (req.user?.role !== 'employee') return res.status(403).json({ error: 'Employee access only' })
  next()
}
