import React, { useState } from 'react'
import { X, Eye, EyeOff, Mail, Lock, User, Phone } from 'lucide-react'
import { useAuth } from '../lib/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function AuthModal({ open, onClose }) {
  const [tab, setTab] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' })
  const [showPw, setShowPw] = useState(false)
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)
  const { login, register } = useAuth()
  const nav = useNavigate()

  if (!open) return null

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  const submit = async e => {
    e.preventDefault(); setErr(''); setLoading(true)
    try {
      const d = tab === 'login' ? await login(form.email, form.password) : await register(form.name, form.email, form.password, form.phone)
      onClose()
      nav(d.user.role === 'employee' ? '/admin' : '/dashboard')
    } catch (e) { setErr(e.message) }
    finally { setLoading(false) }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" style={{background:'rgba(0,0,0,0.75)',backdropFilter:'blur(8px)'}}>
      <div className="glass rounded-2xl w-full max-w-md p-7 border border-white/10 relative shadow-2xl shadow-black/60">
        <button onClick={onClose} className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors"><X size={18} /></button>

        <div className="flex items-center gap-2.5 mb-6">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center font-bold text-black font-display" style={{background:'linear-gradient(135deg,#C9A84C,#00C9B1)'}}>V</div>
          <span className="font-display font-bold text-lg">Voyage<span className="text-[#C9A84C]">Hub</span></span>
        </div>

        <div className="flex gap-1 p-1 rounded-xl mb-6" style={{background:'rgba(255,255,255,0.04)'}}>
          {['login', 'register'].map(t => (
            <button key={t} onClick={() => { setTab(t); setErr('') }}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all capitalize ${tab === t ? 'text-black font-semibold' : 'text-white/50 hover:text-white'}`}
              style={tab === t ? {background:'linear-gradient(135deg,#C9A84C,#E8C97A)'} : {}}>
              {t === 'login' ? 'Sign In' : 'Register'}
            </button>
          ))}
        </div>

        <form onSubmit={submit} className="flex flex-col gap-3.5">
          {tab === 'register' && (
            <>
              <Field icon={User}><input className="input-field pl-10" placeholder="Full Name" value={form.name} onChange={set('name')} required /></Field>
              <Field icon={Phone}><input className="input-field pl-10" placeholder="Phone (optional)" value={form.phone} onChange={set('phone')} /></Field>
            </>
          )}
          <Field icon={Mail}><input className="input-field pl-10" type="email" placeholder="Email address" value={form.email} onChange={set('email')} required /></Field>
          <Field icon={Lock} right={<button type="button" onClick={() => setShowPw(!showPw)} className="text-white/30 hover:text-white/60">{showPw ? <EyeOff size={15} /> : <Eye size={15} />}</button>}>
            <input className="input-field pl-10 pr-10" type={showPw ? 'text' : 'password'} placeholder="Password" value={form.password} onChange={set('password')} required minLength={6} />
          </Field>
          {err && <p className="text-red-400 text-sm px-1">{err}</p>}
          <button type="submit" disabled={loading} className="btn-gold py-3 text-sm mt-1 disabled:opacity-60 w-full">{loading ? 'Please wait…' : tab === 'login' ? 'Sign In' : 'Create Account'}</button>
        </form>

        {tab === 'login' && (
          <div className="mt-5 p-3.5 rounded-xl text-xs" style={{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.06)'}}>
            <p className="font-semibold text-white/60 mb-1">Demo credentials</p>
            <p className="text-white/35">👤 User: <span className="text-white/65">Register with any email</span></p>
            <p className="text-white/35">🏢 Staff: <span className="text-white/65">admin@voyagehub.com / Admin@123</span></p>
          </div>
        )}
      </div>
    </div>
  )
}

function Field({ icon: Icon, right, children }) {
  return (
    <div className="relative">
      <Icon size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none" />
      {children}
      {right && <div className="absolute right-3.5 top-1/2 -translate-y-1/2">{right}</div>}
    </div>
  )
}
