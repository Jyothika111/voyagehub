import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../lib/AuthContext'
import { Plane, Train, Bus, Hotel, Package, Users, TrendingUp, DollarSign, Search, XCircle, LayoutDashboard, Calendar } from 'lucide-react'

const TYPE_ICON  = { flights:Plane, trains:Train, buses:Bus, hotels:Hotel, packages:Package }
const TYPE_COLOR = { flights:'#C9A84C', trains:'#00C9B1', buses:'#7B5EA7', hotels:'#C9A84C', packages:'#00C9B1' }

export default function EmployeeDashboard() {
  const { user, authFetch, logout } = useAuth()
  const nav = useNavigate()
  const [tab,       setTab]     = useState('bookings')
  const [bookings,  setBook]    = useState([])
  const [users,     setUsers]   = useState([])
  const [stats,     setStats]   = useState(null)
  const [loading,   setLoading] = useState(true)
  const [search,    setSearch]  = useState('')
  const [typeF,     setTypeF]   = useState('all')
  const [statusF,   setStatusF] = useState('all')
  const [cancelling,setCancel]  = useState(null)

  useEffect(() => {
    if (!user) { nav('/'); return }
    if (user.role !== 'employee') { nav('/dashboard'); return }
    loadAll()
  }, [user])

  const loadAll = async () => {
    setLoading(true)
    const [b, u, s] = await Promise.all([
      authFetch('/api/bookings/all').then(r => r.json()),
      authFetch('/api/bookings/users').then(r => r.json()),
      authFetch('/api/bookings/stats').then(r => r.json()),
    ])
    setBook(b.bookings || [])
    setUsers(u.users   || [])
    setStats(s)
    setLoading(false)
  }

  const cancel = async (id) => {
    if (!confirm('Cancel this booking?')) return
    setCancel(id)
    await authFetch(`/api/bookings/${id}`, { method:'DELETE' })
    setBook(prev => prev.map(b => b.id===id ? {...b,status:'cancelled'} : b))
    setCancel(null)
  }

  if (!user || user.role !== 'employee') return null

  const filteredBookings = bookings.filter(b => {
    const q = search.toLowerCase()
    const matchSearch = !q ||
      b.userName?.toLowerCase().includes(q) ||
      b.userEmail?.toLowerCase().includes(q) ||
      b.id?.toLowerCase().includes(q) ||
      b.from?.toLowerCase().includes(q) ||
      b.to?.toLowerCase().includes(q)
    return matchSearch && (typeF==='all'||b.type===typeF) && (statusF==='all'||b.status===statusF)
  })

  const filteredUsers = users.filter(u => {
    const q = search.toLowerCase()
    return !q || u.name?.toLowerCase().includes(q) || u.email?.toLowerCase().includes(q)
  })

  return (
    <div className="min-h-screen pt-20 px-4 sm:px-8 pb-16">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex items-start justify-between mb-8 mt-6 flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{background:'rgba(201,168,76,0.1)',border:'1px solid rgba(201,168,76,0.25)'}}>
              <LayoutDashboard size={22} color="#C9A84C"/>
            </div>
            <div>
              <h1 className="font-display font-bold text-2xl">Admin Panel</h1>
              <p className="text-white/40 text-sm mt-0.5">{user.name} · Employee Access</p>
            </div>
          </div>
          <button onClick={() => { logout(); nav('/') }} className="btn-out px-4 py-2.5 text-sm">Sign Out</button>
        </div>

        {/* Stats */}
        {stats && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            <StatCard icon={Users}       label="Total Users"         val={stats.totalUsers}         color="#C9A84C"/>
            <StatCard icon={Package}     label="Total Bookings"      val={stats.totalBookings}      color="#00C9B1"/>
            <StatCard icon={TrendingUp}  label="Confirmed"           val={stats.confirmedBookings}  color="#7B5EA7"/>
            <StatCard icon={DollarSign}  label="Total Revenue"       val={`₹${(stats.revenue||0).toLocaleString()}`} color="#C9A84C"/>
          </div>
        )}

        {/* Type breakdown */}
        {stats?.byType && Object.keys(stats.byType).length > 0 && (
          <div className="glass rounded-2xl p-4 mb-6 flex flex-wrap gap-3">
            <span className="text-white/40 text-xs self-center">Bookings by type:</span>
            {Object.entries(stats.byType).map(([type, count]) => {
              const Icon  = TYPE_ICON[type]  || Package
              const color = TYPE_COLOR[type] || '#C9A84C'
              return (
                <div key={type} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs"
                  style={{background:`${color}10`,border:`1px solid ${color}25`,color}}>
                  <Icon size={12}/> {type}: <strong>{count}</strong>
                </div>
              )
            })}
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-1 p-1 rounded-xl mb-6 w-fit" style={{background:'rgba(255,255,255,0.04)'}}>
          {['bookings','users'].map(t => (
            <button key={t} onClick={() => { setTab(t); setSearch('') }}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all capitalize ${t===tab ? 'text-black' : 'text-white/50 hover:text-white'}`}
              style={t===tab ? {background:'linear-gradient(135deg,#C9A84C,#E8C97A)'} : {}}>
              {t==='bookings' ? `All Bookings (${bookings.length})` : `All Users (${users.length})`}
            </button>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-5">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30"/>
            <input value={search} onChange={e=>setSearch(e.target.value)}
              placeholder={tab==='bookings' ? 'Search by name, email, booking ID, route…' : 'Search by name or email…'}
              className="input-field pl-10 pr-4 py-2.5 text-sm"/>
          </div>
          {tab==='bookings' && (
            <>
              <select value={typeF} onChange={e=>setTypeF(e.target.value)}
                className="input-field px-3 py-2.5 text-sm w-auto" style={{background:'#050508'}}>
                <option value="all">All Types</option>
                {['flights','trains','buses','hotels','packages'].map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase()+t.slice(1)}</option>)}
              </select>
              <select value={statusF} onChange={e=>setStatusF(e.target.value)}
                className="input-field px-3 py-2.5 text-sm w-auto" style={{background:'#050508'}}>
                <option value="all">All Status</option>
                <option value="confirmed">Confirmed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </>
          )}
        </div>

        {loading ? (
          <div className="text-center py-16 text-white/30">Loading…</div>
        ) : tab === 'bookings' ? (
          <>
            <p className="text-white/30 text-xs mb-3">{filteredBookings.length} result{filteredBookings.length!==1?'s':''}</p>
            <div className="flex flex-col gap-3">
              {filteredBookings.length === 0
                ? <div className="glass rounded-2xl p-12 text-center text-white/30">No bookings match your filters</div>
                : filteredBookings.map(b => {
                  const Icon  = TYPE_ICON[b.type]  || Plane
                  const color = TYPE_COLOR[b.type] || '#C9A84C'
                  return (
                    <div key={b.id} className={`glass rounded-2xl p-5 ${b.status==='cancelled'?'opacity-50':''}`}>
                      <div className="flex items-center justify-between flex-wrap gap-4">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                            style={{background:`${color}12`,border:`1px solid ${color}30`}}>
                            <Icon size={18} color={color}/>
                          </div>
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-display font-semibold text-base">{b.from} → {b.to||'—'}</span>
                              <span className="text-[10px] px-2 py-0.5 rounded-full text-white/40"
                                style={{background:'rgba(255,255,255,0.06)'}}>{b.type}</span>
                            </div>
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 mt-0.5 text-xs text-white/40">
                              <span className="text-white/60 font-medium">{b.userName}</span>
                              <span>{b.userEmail}</span>
                              {b.date && <span className="flex items-center gap-1"><Calendar size={10}/>{b.date}</span>}
                              <span>{b.class} · {b.travellers} pax</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <div className="font-display font-bold text-lg" style={{color}}>₹{(b.totalPrice||0).toLocaleString()}</div>
                            <div className={`text-xs font-medium mt-0.5 ${b.status==='confirmed'?'text-[#00C9B1]':'text-red-400'}`}>
                              {b.status==='confirmed'?'✓ Confirmed':'✗ Cancelled'}
                            </div>
                            <div className="text-white/20 text-[10px] mt-0.5">{b.id}</div>
                          </div>
                          {b.status==='confirmed' && (
                            <button onClick={() => cancel(b.id)} disabled={cancelling===b.id}
                              className="flex items-center gap-1.5 text-red-400/60 hover:text-red-400 text-xs transition-colors disabled:opacity-40">
                              <XCircle size={13}/>{cancelling===b.id?'…':'Cancel'}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
            </div>
          </>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredUsers.length === 0
              ? <div className="col-span-full glass rounded-2xl p-12 text-center text-white/30">No users found</div>
              : filteredUsers.map(u => {
                const userBookings = bookings.filter(b => b.userId === u.id)
                const spent = userBookings.filter(b=>b.status==='confirmed').reduce((s,b)=>s+(b.totalPrice||0),0)
                return (
                  <div key={u.id} className="glass rounded-2xl p-5">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-black font-display"
                        style={{background:'linear-gradient(135deg,#C9A84C,#00C9B1)'}}>{u.name[0].toUpperCase()}</div>
                      <div>
                        <div className="font-semibold text-sm">{u.name}</div>
                        <div className="text-white/35 text-xs">{u.email}</div>
                      </div>
                    </div>
                    {u.phone && <div className="text-white/30 text-xs mb-2">📞 {u.phone}</div>}
                    <div className="flex justify-between text-sm pt-3" style={{borderTop:'1px solid rgba(255,255,255,0.07)'}}>
                      <div><span className="text-white/30">Bookings: </span><span className="text-white/70 font-medium">{userBookings.length}</span></div>
                      <div className="font-medium" style={{color:'#C9A84C'}}>₹{spent.toLocaleString()}</div>
                    </div>
                    <div className="text-white/20 text-[10px] mt-2">Joined {new Date(u.createdAt).toLocaleDateString()}</div>
                  </div>
                )
              })}
          </div>
        )}
      </div>
    </div>
  )
}

function StatCard({ icon:Icon, label, val, color }) {
  return (
    <div className="glass rounded-2xl p-5">
      <Icon size={18} color={color} className="mb-2"/>
      <div className="font-display font-bold text-2xl mb-1" style={{color}}>{val}</div>
      <div className="text-white/40 text-xs">{label}</div>
    </div>
  )
}
