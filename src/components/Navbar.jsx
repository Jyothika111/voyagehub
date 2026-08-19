import React, { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, Bot, ChevronDown, LogOut, LayoutDashboard, Plane, Train, Bus, Hotel } from 'lucide-react'
import { useAuth } from '../lib/AuthContext'
import AuthModal from './AuthModal'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)
  const [dropOpen, setDropOpen] = useState(false)
  const { user, logout } = useAuth()
  const loc = useLocation()
  const nav = useNavigate()
  const dropRef = useRef()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    const fn = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setDropOpen(false) }
    document.addEventListener('mousedown', fn)
    return () => document.removeEventListener('mousedown', fn)
  }, [])

  const links = [
    { to: '/', label: 'Home' },
    { to: '/book/flights', label: 'Flights', icon: Plane },
    { to: '/book/trains', label: 'Trains', icon: Train },
    { to: '/book/buses', label: 'Buses', icon: Bus },
    { to: '/book/hotels', label: 'Hotels', icon: Hotel },
    { to: '/ai-planner', label: '✦ AI Planner', gold: true },
  ]

  return (
    <>
      <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#050508]/96 shadow-lg shadow-black/40' : 'bg-[#050508]/80'} backdrop-blur-xl border-b border-white/[0.07]`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 flex-shrink-0">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center font-bold text-black text-sm font-display" style={{background:'linear-gradient(135deg,#C9A84C,#00C9B1)'}}>V</div>
            <span className="font-display font-bold text-lg hidden sm:block">Voyage<span className="text-[#C9A84C]">Hub</span></span>
          </Link>

          <ul className="hidden lg:flex items-center gap-0.5 list-none">
            {links.map(l => (
              <li key={l.to}>
                <Link to={l.to} className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm transition-colors no-underline ${loc.pathname === l.to ? 'text-[#C9A84C]' : 'text-white/60 hover:text-white'} ${l.gold ? 'text-[#C9A84C] font-semibold' : ''}`}>
                  {l.icon && <l.icon size={13} />}{l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            {user ? (
              <div className="relative" ref={dropRef}>
                <button onClick={() => setDropOpen(!dropOpen)} className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm glass cursor-pointer">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-black" style={{background:'linear-gradient(135deg,#C9A84C,#00C9B1)'}}>{user.name[0].toUpperCase()}</div>
                  <span className="hidden sm:block max-w-[100px] truncate text-white/80 text-sm">{user.name.split(' ')[0]}</span>
                  {user.role === 'employee' && <span className="hidden sm:block text-[10px] bg-[#C9A84C]/20 text-[#C9A84C] px-1.5 py-0.5 rounded-full">Staff</span>}
                  <ChevronDown size={12} className="text-white/40" />
                </button>
                {dropOpen && (
                  <div className="absolute right-0 top-12 w-48 glass rounded-xl py-1 shadow-2xl shadow-black/50 border border-white/10 z-50">
                    <button onClick={() => { setDropOpen(false); nav(user.role === 'employee' ? '/admin' : '/dashboard') }} className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/[0.05] transition-colors">
                      <LayoutDashboard size={14} /> {user.role === 'employee' ? 'Admin Panel' : 'My Bookings'}
                    </button>
                    <div className="border-t border-white/[0.07] my-1" />
                    <button onClick={() => { setDropOpen(false); logout(); nav('/') }} className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 transition-colors">
                      <LogOut size={14} /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <button onClick={() => setAuthOpen(true)} className="btn-out text-sm px-4 py-2 hidden sm:block">Sign In</button>
                <button onClick={() => setAuthOpen(true)} className="btn-gold text-sm px-4 py-2 flex items-center gap-1.5"><Bot size={14} /> Plan with AI</button>
              </>
            )}
            <button className="lg:hidden text-white p-2" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden glass border-t border-white/[0.06] px-4 py-4 flex flex-col gap-2">
            {links.map(l => (
              <Link key={l.to} to={l.to} onClick={() => setMobileOpen(false)} className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm no-underline transition-colors ${l.gold ? 'text-[#C9A84C] font-semibold' : 'text-white/70 hover:text-[#C9A84C]'}`}>
                {l.icon && <l.icon size={14} />}{l.label}
              </Link>
            ))}
            {!user && <button onClick={() => { setAuthOpen(true); setMobileOpen(false) }} className="btn-gold py-2.5 text-sm mt-2">Sign In / Register</button>}
          </div>
        )}
      </nav>
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  )
}
