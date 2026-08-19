import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../lib/AuthContext'
import { Plane, Train, Bus, Hotel, Package, Calendar, XCircle, Bot, TrendingUp } from 'lucide-react'

const TYPE_ICON  = { flights:Plane, trains:Train, buses:Bus, hotels:Hotel, packages:Package }
const TYPE_COLOR = { flights:'#C9A84C', trains:'#00C9B1', buses:'#7B5EA7', hotels:'#C9A84C', packages:'#00C9B1' }

export default function Dashboard() {
  const { user, authFetch, logout } = useAuth()
  const nav = useNavigate()
  const [bookings, setBookings] = useState([])
  const [loading, setLoading]   = useState(true)
  const [cancelling, setCancel] = useState(null)

  useEffect(() => {
    if (!user) { nav('/'); return }
    if (user.role === 'employee') { nav('/admin'); return }
    authFetch('/api/bookings/my')
      .then(r => r.json())
      .then(d => setBookings(d.bookings || []))
      .finally(() => setLoading(false))
  }, [user])

  const cancel = async (id) => {
    if (!confirm('Cancel this booking? This cannot be undone.')) return
    setCancel(id)
    await authFetch(`/api/bookings/${id}`, { method: 'DELETE' })
    setBookings(b => b.map(bk => bk.id === id ? { ...bk, status:'cancelled' } : bk))
    setCancel(null)
  }

  if (!user) return null

  const confirmed = bookings.filter(b => b.status === 'confirmed')
  const cancelled = bookings.filter(b => b.status === 'cancelled')
  const spent     = confirmed.reduce((s, b) => s + (b.totalPrice || 0), 0)

  return (
    <div className="min-h-screen pt-20 px-4 sm:px-8 pb-16">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-8 mt-6 flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-xl text-black font-display"
              style={{background:'linear-gradient(135deg,#C9A84C,#00C9B1)'}}>
              {user.name[0].toUpperCase()}
            </div>
            <div>
              <h1 className="font-display font-bold text-2xl">Welcome back, {user.name.split(' ')[0]} 👋</h1>
              <p className="text-white/40 text-sm mt-0.5">{user.email}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => nav('/ai-planner')} className="btn-gold px-4 py-2.5 text-sm flex items-center gap-2">
              <Bot size={14}/> Plan a Trip
            </button>
            <button onClick={() => { logout(); nav('/') }} className="btn-out px-4 py-2.5 text-sm">Sign Out</button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label:'Total Bookings',  val:bookings.length,             color:'#C9A84C', icon:Package },
            { label:'Active Bookings', val:confirmed.length,            color:'#00C9B1', icon:TrendingUp },
            { label:'Cancelled',       val:cancelled.length,            color:'#7B5EA7', icon:XCircle },
            { label:'Total Spent',     val:`₹${spent.toLocaleString()}`,color:'#C9A84C', icon:TrendingUp },
          ].map(s => (
            <div key={s.label} className="glass rounded-2xl p-5">
              <div className="font-display font-bold text-2xl mb-1" style={{color:s.color}}>{s.val}</div>
              <div className="text-white/40 text-xs">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Bookings */}
        <h2 className="font-display font-semibold text-lg mb-4">My Bookings</h2>

        {loading ? (
          <div className="text-center py-16 text-white/30">Loading your bookings…</div>
        ) : bookings.length === 0 ? (
          <div className="glass rounded-2xl p-16 text-center">
            <Plane size={40} className="mx-auto mb-4 opacity-20"/>
            <p className="text-white/40 mb-6">No bookings yet. Plan your first trip!</p>
            <button onClick={() => nav('/')} className="btn-gold px-6 py-2.5 text-sm">Explore Destinations</button>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {bookings.map(b => {
              const Icon  = TYPE_ICON[b.type]  || Plane
              const color = TYPE_COLOR[b.type] || '#C9A84C'
              return (
                <div key={b.id} className={`glass rounded-2xl p-5 transition-all ${b.status==='cancelled' ? 'opacity-50' : ''}`}>
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{background:`${color}12`,border:`1px solid ${color}30`}}>
                        <Icon size={18} color={color}/>
                      </div>
                      <div>
                        <div className="font-display font-semibold text-base">{b.from} → {b.to || '—'}</div>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 mt-0.5 text-xs text-white/40">
                          {b.date && <span className="flex items-center gap-1"><Calendar size={11}/>{b.date}</span>}
                          <span>{b.class} · {b.travellers} pax</span>
                          {b.details?.operator && <span>{b.details.operator}</span>}
                          <span className="text-white/25">Ref: {b.id}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="font-display font-bold text-lg" style={{color}}>₹{(b.totalPrice||0).toLocaleString()}</div>
                        <div className={`text-xs font-medium mt-0.5 ${b.status==='confirmed' ? 'text-[#00C9B1]' : 'text-red-400'}`}>
                          {b.status === 'confirmed' ? '✓ Confirmed' : '✗ Cancelled'}
                        </div>
                      </div>
                      {b.status === 'confirmed' && (
                        <button onClick={() => cancel(b.id)} disabled={cancelling===b.id}
                          className="flex items-center gap-1.5 text-red-400/60 hover:text-red-400 text-xs transition-colors disabled:opacity-40">
                          <XCircle size={13}/>{cancelling===b.id ? 'Cancelling…' : 'Cancel'}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
