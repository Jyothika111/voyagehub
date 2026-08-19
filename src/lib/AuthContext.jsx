import React, { createContext, useContext, useState, useEffect } from 'react'

const Ctx = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(() => localStorage.getItem('vh_token'))
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (token) {
      fetch('/api/auth/me', { headers: { Authorization: `Bearer ${token}` } })
        .then(r => r.ok ? r.json() : null)
        .then(d => { if (d) setUser(d.user); else logout() })
        .catch(() => logout())
        .finally(() => setLoading(false))
    } else setLoading(false)
  }, [])

  const login = async (email, password) => {
    const r = await fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) })
    const d = await r.json()
    if (!r.ok) throw new Error(d.error)
    localStorage.setItem('vh_token', d.token); setToken(d.token); setUser(d.user)
    return d
  }

  const register = async (name, email, password, phone) => {
    const r = await fetch('/api/auth/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, email, password, phone }) })
    const d = await r.json()
    if (!r.ok) throw new Error(d.error)
    localStorage.setItem('vh_token', d.token); setToken(d.token); setUser(d.user)
    return d
  }

  const logout = () => { localStorage.removeItem('vh_token'); setToken(null); setUser(null) }

  const authFetch = (url, opts = {}) => fetch(url, { ...opts, headers: { ...opts.headers, Authorization: `Bearer ${token}` } })

  return <Ctx.Provider value={{ user, token, loading, login, register, logout, authFetch }}>{children}</Ctx.Provider>
}

export const useAuth = () => useContext(Ctx)
