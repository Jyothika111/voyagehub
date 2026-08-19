import React, { useState } from 'react'
import { useParams, useSearchParams, useNavigate } from 'react-router-dom'
import { Plane, Train, Bus, Hotel, Package, ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react'
import { useAuth } from '../lib/AuthContext'
import AuthModal from '../components/AuthModal'

const META = {
  flights:  { icon:Plane,   label:'Flights',  color:'#C9A84C', classes:['Economy','Premium Economy','Business','First Class'] },
  trains:   { icon:Train,   label:'Trains',   color:'#00C9B1', classes:['Sleeper','3A','2A','1A'] },
  buses:    { icon:Bus,     label:'Buses',    color:'#7B5EA7', classes:['Seater','Sleeper','AC Sleeper','Volvo AC'] },
  hotels:   { icon:Hotel,   label:'Hotels',   color:'#C9A84C', classes:['Standard','Deluxe','Suite','Presidential'] },
  packages: { icon:Package, label:'Packages', color:'#00C9B1', classes:['Budget','Standard','Premium','Luxury'] },
}

const RESULTS = {
  flights: [
    { id:'F1', op:'IndiGo',    det:'6E-401', dep:'06:30', arr:'09:10', from:'Delhi', to:'Goa', dur:'2h 40m', stop:'Non-stop', price:5499, rating:4.2 },
    { id:'F2', op:'Air India', det:'AI-805', dep:'09:15', arr:'12:05', from:'Delhi', to:'Goa', dur:'2h 50m', stop:'Non-stop', price:6899, rating:4.5 },
    { id:'F3', op:'SpiceJet',  det:'SG-211', dep:'13:45', arr:'16:55', from:'Delhi', to:'Goa', dur:'3h 10m', stop:'1 Stop',   price:4299, rating:3.9 },
    { id:'F4', op:'Vistara',   det:'UK-933', dep:'17:00', arr:'19:45', from:'Delhi', to:'Goa', dur:'2h 45m', stop:'Non-stop', price:7899, rating:4.7 },
  ],
  trains: [
    { id:'T1', op:'Rajdhani Express',  det:'12301', dep:'16:55', arr:'10:05+1', from:'Mumbai', to:'Delhi', dur:'17h 10m', stop:'Express',  price:1235, rating:4.3 },
    { id:'T2', op:'Shatabdi Express',  det:'12001', dep:'06:00', arr:'13:30',   from:'Mumbai', to:'Delhi', dur:'7h 30m',  stop:'Premium',  price:895,  rating:4.4 },
    { id:'T3', op:'Duronto Express',   det:'12213', dep:'23:00', arr:'14:30+1', from:'Mumbai', to:'Delhi', dur:'15h 30m', stop:'Non-stop', price:1050, rating:4.1 },
  ],
  buses: [
    { id:'B1', op:'VRL Travels',    det:'Volvo AC Sleeper', dep:'21:00', arr:'07:00+1', from:'Bengaluru', to:'Goa', dur:'10h',     stop:'Limited', price:799, rating:4.1 },
    { id:'B2', op:'KSRTC',          det:'AC Seater',        dep:'22:30', arr:'09:00+1', from:'Bengaluru', to:'Goa', dur:'10h 30m', stop:'Express', price:499, rating:3.8 },
    { id:'B3', op:'Orange Travels', det:'AC Sleeper',       dep:'20:00', arr:'06:30+1', from:'Bengaluru', to:'Goa', dur:'10h 30m', stop:'2 Stops', price:649, rating:4.0 },
  ],
  hotels: [
    { id:'H1', op:'The Leela Palace', det:'5-Star Luxury',  dep:'Check-in 2PM', arr:'11AM', from:'Goa', to:'', dur:'per night', stop:'Breakfast incl.', price:18500, rating:4.9 },
    { id:'H2', op:'Marriott Goa',     det:'5-Star',         dep:'Check-in 3PM', arr:'12PM', from:'Goa', to:'', dur:'per night', stop:'No meals',         price:12000, rating:4.6 },
    { id:'H3', op:'Ibis Goa',         det:'3-Star Budget',  dep:'Check-in 2PM', arr:'11AM', from:'Goa', to:'', dur:'per night', stop:'WiFi incl.',       price:3200,  rating:4.0 },
  ],
  packages: [
    { id:'P1', op:'Goa Beach Bliss',    det:'5D/4N', dep:'2 Adults', arr:'Flights incl.', from:'Delhi',  to:'Goa',   dur:'All-inclusive',  stop:'Flight+Hotel+Tours', price:24999, rating:4.7 },
    { id:'P2', op:'Kerala Backwaters',  det:'6D/5N', dep:'2 Adults', arr:'Houseboat incl.',from:'Mumbai', to:'Kochi', dur:'Semi-inclusive',  stop:'Hotel+Meals',        price:19999, rating:4.8 },
  ],
}

export default function BookingPage() {
  const { type }   = useParams()
  const [params]   = useSearchParams()
  const nav        = useNavigate()
  const { user, authFetch } = useAuth()
  const [authOpen, setAuthOpen] = useState(false)
  const meta       = META[type] || META.flights

  const [from, setFrom]         = useState(params.get('from') || '')
  const [to, setTo]             = useState(params.get('to') || '')
  const [date, setDate]         = useState(params.get('date') || '')
  const [travellers, setTrav]   = useState(parseInt(params.get('travellers')) || 1)
  const [cls, setCls]           = useState(meta.classes[0])
  const [selected, setSelected] = useState(null)
  const [passengers, setPax]    = useState([{ name:'', age:'', gender:'Male' }])
  const [bookState, setBS]      = useState('idle')
  const [bookRef, setBR]        = useState('')

  const results = (RESULTS[type] || []).map(r => ({
  ...r,
  from: from || r.from,
  to: to || r.to,
}))

  const book = async () => {
    if (!user) { setAuthOpen(true); return }
    if (!selected) return
    setBS('loading')
    try {
      const res = await authFetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type, from, to, date, travellers, class: cls,
          passengers,
          totalPrice: selected.price * travellers,
          details: { operator: selected.op, detail: selected.det, dep: selected.dep, arr: selected.arr, rating: selected.rating }
        })
      })
      const d = await res.json()
      if (!res.ok) throw new Error(d.error)
      setBR(d.booking.id)
      setBS('success')
    } catch { setBS('error') }
  }

  if (bookState === 'success') return (
    <div className="min-h-screen pt-24 px-4 flex items-center justify-center">
      <div className="glass rounded-2xl p-10 max-w-md w-full text-center">
        <CheckCircle size={56} color="#00C9B1" className="mx-auto mb-5"/>
        <h2 className="font-display font-bold text-2xl mb-2">Booking Confirmed!</h2>
        <p className="text-white/55 text-sm mb-4">Your booking reference:</p>
        <div className="font-mono text-xl font-bold text-[#C9A84C] mb-6 px-4 py-3 rounded-xl"
          style={{background:'rgba(201,168,76,0.08)',border:'1px solid rgba(201,168,76,0.25)'}}>{bookRef}</div>
        <p className="text-white/35 text-xs mb-6">View and manage your booking in My Bookings.</p>
        <div className="flex gap-3">
          <button onClick={() => nav('/dashboard')} className="btn-gold flex-1 py-3 text-sm">View My Bookings</button>
          <button onClick={() => nav('/')} className="btn-out flex-1 py-3 text-sm">Back to Home</button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen pt-20">
      {/* Header bar */}
      <div className="glass border-b border-white/[0.06] px-4 sm:px-8 py-5">
        <div className="max-w-7xl mx-auto">
          <button onClick={() => nav('/')} className="flex items-center gap-2 text-white/40 hover:text-white text-sm transition-colors mb-4">
            <ArrowLeft size={15}/> Back to Home
          </button>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{background:`${meta.color}15`,border:`1px solid ${meta.color}30`}}>
              <meta.icon size={20} color={meta.color}/>
            </div>
            <h1 className="font-display font-bold text-2xl">Book {meta.label}</h1>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
            <div className="col-span-2">
              <label className="block text-white/30 text-[11px] uppercase tracking-wide mb-1.5">From</label>
              <input value={from} onChange={e=>setFrom(e.target.value)} placeholder="Departure city" className="input-field px-3 py-2.5 text-sm"/>
            </div>
            <div className="col-span-2">
              <label className="block text-white/30 text-[11px] uppercase tracking-wide mb-1.5">To</label>
              <input value={to} onChange={e=>setTo(e.target.value)} placeholder="Destination" className="input-field px-3 py-2.5 text-sm"/>
            </div>
            <div>
              <label className="block text-white/30 text-[11px] uppercase tracking-wide mb-1.5">Date</label>
              <input type="date" value={date} onChange={e=>setDate(e.target.value)} className="input-field px-3 py-2.5 text-sm" style={{colorScheme:'dark'}}/>
            </div>
            <div>
              <label className="block text-white/30 text-[11px] uppercase tracking-wide mb-1.5">Class</label>
              <select value={cls} onChange={e=>setCls(e.target.value)} className="input-field px-3 py-2.5 text-sm" style={{background:'#050508'}}>
                {meta.classes.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Results */}
        <div className="lg:col-span-2">
          <p className="text-white/35 text-sm mb-4">{results.length} results found {from && `· ${from}${to ? ` → ${to}` : ''}`}</p>
          <div className="flex flex-col gap-3">
            {results.map(r => (
              <div key={r.id} onClick={() => setSelected(r)}
                className="glass rounded-xl p-5 cursor-pointer transition-all hover:-translate-y-0.5"
                style={{borderColor: selected?.id===r.id ? `${meta.color}66` : 'rgba(255,255,255,0.09)'}}>
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-5">
                    <div>
                      <div className="font-display font-semibold text-base">{r.op}</div>
                      <div className="text-white/35 text-xs mt-0.5">{r.det}</div>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="text-center">
                        <div className="font-bold">{r.dep}</div>
                        <div className="text-white/35 text-xs">{r.from}</div>
                      </div>
                      <div className="text-center text-white/30 text-xs">
                        <div>── {r.dur} ──</div>
                        <div className="mt-0.5">{r.stop}</div>
                      </div>
                      <div className="text-center">
                        <div className="font-bold">{r.arr}</div>
                        <div className="text-white/35 text-xs">{r.to}</div>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-display font-bold text-xl" style={{color:meta.color}}>₹{r.price.toLocaleString()}</div>
                    <div className="text-white/30 text-xs mt-0.5">per person · ⭐{r.rating}</div>
                    {selected?.id===r.id && <div className="text-xs mt-1" style={{color:'#00C9B1'}}>✓ Selected</div>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="glass rounded-2xl p-5 sticky top-24">
            <h3 className="font-display font-semibold mb-4">Booking Summary</h3>
            {selected ? (
              <>
                <div className="flex flex-col gap-2.5 mb-5">
                  {[['Service',selected.op],['Route',`${from||'—'} → ${to||'—'}`],['Date',date||'Flexible'],['Class',cls],['Travellers',travellers]].map(([k,v])=>(
                    <div key={k} className="flex justify-between text-sm">
                      <span className="text-white/40">{k}</span>
                      <span className="text-white/80">{v}</span>
                    </div>
                  ))}
                  <div className="border-t border-white/[0.07] pt-3 mt-1">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold">Total</span>
                      <span className="font-display font-bold text-xl" style={{color:meta.color}}>₹{(selected.price*travellers).toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Passengers */}
                <div className="mb-4">
                  <h4 className="text-white/50 text-xs font-semibold uppercase tracking-wide mb-2">Passenger Details</h4>
                  {Array.from({length:Math.min(travellers,2)}).map((_,pi) => (
                    <div key={pi} className="mb-3 p-3 rounded-xl" style={{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.06)'}}>
                      <div className="text-white/30 text-xs mb-2">Passenger {pi+1}</div>
                      <input placeholder="Full Name" className="input-field px-3 py-2 text-xs mb-2"
                        value={passengers[pi]?.name||''} onChange={e=>{const p=[...passengers];if(!p[pi])p[pi]={name:'',age:'',gender:'Male'};p[pi].name=e.target.value;setPax(p)}}/>
                      <div className="grid grid-cols-2 gap-2">
                        <input placeholder="Age" type="number" className="input-field px-3 py-2 text-xs"
                          value={passengers[pi]?.age||''} onChange={e=>{const p=[...passengers];if(!p[pi])p[pi]={name:'',age:'',gender:'Male'};p[pi].age=e.target.value;setPax(p)}}/>
                        <select className="input-field px-3 py-2 text-xs" style={{background:'#050508'}}
                          value={passengers[pi]?.gender||'Male'} onChange={e=>{const p=[...passengers];if(!p[pi])p[pi]={name:'',age:'',gender:'Male'};p[pi].gender=e.target.value;setPax(p)}}>
                          <option>Male</option><option>Female</option><option>Other</option>
                        </select>
                      </div>
                    </div>
                  ))}
                </div>

                {bookState==='error' && (
                  <div className="flex items-center gap-2 p-3 rounded-xl mb-3 text-red-400 text-xs"
                    style={{background:'rgba(239,68,68,0.08)',border:'1px solid rgba(239,68,68,0.2)'}}>
                    <AlertCircle size={14}/> Booking failed. Please try again.
                  </div>
                )}

                <button onClick={book} disabled={bookState==='loading'}
                  className="btn-gold w-full py-3 text-sm disabled:opacity-60">
                  {bookState==='loading' ? 'Processing…' : user ? 'Confirm Booking' : 'Sign In to Book'}
                </button>
                {!user && <p className="text-white/30 text-xs text-center mt-2">You'll be asked to sign in</p>}
              </>
            ) : (
              <div className="text-center py-8">
                <meta.icon size={32} color={meta.color} className="mx-auto mb-3 opacity-25"/>
                <p className="text-white/30 text-sm">Select a result from the list to see booking summary</p>
              </div>
            )}
          </div>
        </div>
      </div>
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)}/>
    </div>
  )
}
