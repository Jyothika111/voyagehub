import express from 'express'
import { db } from '../db.js'
import { authMiddleware, employeeOnly } from '../middleware/auth.js'

const router = express.Router()

// User: create booking
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { type, from, to, date, returnDate, travellers, class: cls, passengers, totalPrice, details } = req.body
    if (!type || !from) return res.status(400).json({ error: 'Missing required fields' })
    const booking = await db.addBooking({
      id: 'BK' + Date.now(),
      userId: req.user.id, userName: req.user.name, userEmail: req.user.email,
      type, from, to: to || '', date: date || '', returnDate: returnDate || '',
      travellers: travellers || 1, class: cls || 'Standard',
      passengers: passengers || [], totalPrice: totalPrice || 0,
      details: details || {}, status: 'confirmed',
      bookedAt: new Date().toISOString()
    })
    res.json({ booking })
  } catch (e) { res.status(500).json({ error: e.message }) }
})

// User: my bookings
router.get('/my', authMiddleware, async (req, res) => {
  const bookings = await db.getBookingsByUser(req.user.id)
  res.json({ bookings: bookings.sort((a,b) => new Date(b.bookedAt) - new Date(a.bookedAt)) })
})

// Cancel booking
router.delete('/:id', authMiddleware, async (req, res) => {
  const b = await db.getBookingById(req.params.id)
  if (!b) return res.status(404).json({ error: 'Booking not found' })
  if (b.userId !== req.user.id && req.user.role !== 'employee') return res.status(403).json({ error: 'Not authorised' })
  res.json({ booking: await db.cancelBooking(req.params.id) })
})

// Employee: all bookings
router.get('/all', authMiddleware, employeeOnly, async (req, res) => {
  const bookings = await db.getBookings()
  res.json({ bookings: bookings.sort((a,b) => new Date(b.bookedAt) - new Date(a.bookedAt)) })
})

// Employee: all users
router.get('/users', authMiddleware, employeeOnly, async (req, res) => {
  const users = (await db.getUsers()).map(({ password, ...u }) => u)
  res.json({ users })
})

// Employee: stats
router.get('/stats', authMiddleware, employeeOnly, async (req, res) => {
  const bookings = await db.getBookings()
  const users = (await db.getUsers()).filter(u => u.role === 'user')
  const confirmed = bookings.filter(b => b.status === 'confirmed')
  const revenue = confirmed.reduce((s, b) => s + (b.totalPrice || 0), 0)
  const byType = bookings.reduce((a, b) => { a[b.type] = (a[b.type] || 0) + 1; return a }, {})
  const recent = bookings.slice(0, 5)
  res.json({ totalUsers: users.length, totalBookings: bookings.length, confirmedBookings: confirmed.length, revenue, byType, recent })
})

export default router
