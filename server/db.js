import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import bcrypt from 'bcryptjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DB_PATH = path.join(__dirname, 'data.json')

async function seed() {
  const hash = await bcrypt.hash('Admin@123', 10)
  return {
    users: [{
      id: 'emp-001', name: 'Admin Employee',
      email: 'admin@voyagehub.com', password: hash,
      role: 'employee', phone: '', createdAt: new Date().toISOString()
    }],
    bookings: []
  }
}

let _db = null

export async function getDB() {
  if (_db) return _db
  if (fs.existsSync(DB_PATH)) {
    try { _db = JSON.parse(fs.readFileSync(DB_PATH, 'utf8')); return _db } catch {}
  }
  _db = await seed()
  save()
  return _db
}

function save() { if (_db) fs.writeFileSync(DB_PATH, JSON.stringify(_db, null, 2)) }

export const db = {
  getUsers: async () => (await getDB()).users,
  getUserById: async (id) => (await getDB()).users.find(u => u.id === id),
  getUserByEmail: async (email) => (await getDB()).users.find(u => u.email.toLowerCase() === email.toLowerCase()),
  addUser: async (user) => { const d = await getDB(); d.users.push(user); save(); return user },
  getBookings: async () => (await getDB()).bookings,
  getBookingsByUser: async (userId) => (await getDB()).bookings.filter(b => b.userId === userId),
  getBookingById: async (id) => (await getDB()).bookings.find(b => b.id === id),
  addBooking: async (booking) => { const d = await getDB(); d.bookings.push(booking); save(); return booking },
  cancelBooking: async (id) => {
    const d = await getDB()
    const i = d.bookings.findIndex(b => b.id === id)
    if (i !== -1) { d.bookings[i].status = 'cancelled'; d.bookings[i].cancelledAt = new Date().toISOString(); save() }
    return d.bookings[i]
  }
}
