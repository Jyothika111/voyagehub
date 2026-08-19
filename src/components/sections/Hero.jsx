import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plane, Hotel, Train, Bus, Package, Ship, Search, ArrowRightLeft } from 'lucide-react'

const TABS = [
  { key:'flights',  label:'Flights',  icon:Plane,   fromPlaceholder:'City or airport',  toPlaceholder:'City or airport'  },
  { key:'hotels',   label:'Hotels',   icon:Hotel,   fromPlaceholder:'City or area',      toPlaceholder:'Hotel name'       },
  { key:'trains',   label:'Trains',   icon:Train,   fromPlaceholder:'From station',      toPlaceholder:'To station'       },
  { key:'buses',    label:'Buses',    icon:Bus,     fromPlaceholder:'From city',         toPlaceholder:'To city'          },
  { key:'packages', label:'Packages', icon:Package, fromPlaceholder:'Departure city',   toPlaceholder:'Destination'      },
  { key:'cruises',  label:'Cruises',  icon:Ship,    fromPlaceholder:'Departure port',   toPlaceholder:'Destination port' },
]

export default function Hero() {
  const [tab, setTab]         = useState('flights')
  const [from, setFrom]       = useState('')
  const [to, setTo]           = useState('')
  const [date, setDate]       = useState('')
  const [travellers, setTrav] = useState(1)
  const [tripType, setTrip]   = useState('one-way')
  const nav = useNavigate()

  const swap = () => { const t = from; setFrom(to); setTo(t) }

  const search = () => {
    const q = new URLSearchParams({ from, to, date, travellers, tripType })
    nav(`/book/${tab}?${q}`)
  }

  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const minDate = tomorrow.toISOString().split('T')[0]
  const isHotel = tab === 'hotels'

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-20 pb-12 overflow-hidden text-center">
      {/* BG glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px]"
          style={{background:'radial-gradient(ellipse,rgba(201,168,76,0.12) 0%,transparent 65%)'}}/>
        <div className="absolute bottom-0 left-0 w-[500px] h-[400px]"
          style={{background:'radial-gradient(ellipse,rgba(0,201,177,0.07) 0%,transparent 70%)'}}/>
        <div className="absolute bottom-0 right-0 w-[500px] h-[400px]"
          style={{background:'radial-gradient(ellipse,rgba(123,94,167,0.07) 0%,transparent 70%)'}}/>
        <div className="absolute inset-0"
          style={{backgroundImage:'linear-gradient(rgba(255,255,255,.015) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.015) 1px,transparent 1px)',backgroundSize:'55px 55px',maskImage:'radial-gradient(ellipse 85% 65% at 50% 50%,black,transparent)'}}/>
      </div>

      <div className="relative z-10 w-full max-w-4xl">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-7 text-[#C9A84C] text-xs font-medium"
          style={{background:'rgba(201,168,76,0.08)',border:'1px solid rgba(201,168,76,0.22)'}}>
          ✦ Trusted by 2M+ travellers worldwide
        </div>

        <h1 className="font-display text-4xl sm:text-6xl font-bold leading-[1.1] mb-5">
          Travel Isn't a Trip —<br/>
          <span className="gold-text">It's a Transformation</span>
        </h1>

        <p className="text-white/60 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          AI-powered itineraries, real-time prices, and a personal travel concierge — all in one place.
        </p>

        {/* Search Card */}
        <div className="glass rounded-2xl p-5 text-left">
          {/* Tabs */}
          <div className="flex gap-1 mb-4 overflow-x-auto pb-1" style={{scrollbarWidth:'none'}}>
            {TABS.map(t => (
              <button key={t.key} onClick={() => setTab(t.key)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm whitespace-nowrap transition-all flex-shrink-0 ${tab===t.key ? 'text-[#C9A84C] font-medium' : 'text-white/45 hover:text-white/70'}`}
                style={tab===t.key
                  ? {background:'rgba(201,168,76,0.1)',border:'1px solid rgba(201,168,76,0.25)'}
                  : {background:'none',border:'1px solid transparent'}}>
                <t.icon size={13}/>{t.label}
              </button>
            ))}
          </div>

          {/* Trip type for transport */}
          {!isHotel && (
            <div className="flex gap-4 mb-4">
              {['one-way','round-trip'].map(v => (
                <label key={v} className="flex items-center gap-1.5 text-sm cursor-pointer">
                  <input type="radio" name="triptype" value={v} checked={tripType===v}
                    onChange={() => setTrip(v)} className="accent-[#C9A84C]"/>
                  <span className={tripType===v ? 'text-[#C9A84C]' : 'text-white/50'}>
                    {v === 'one-way' ? 'One Way' : 'Round Trip'}
                  </span>
                </label>
              ))}
            </div>
          )}

          {/* Fields */}
          <div className={`grid gap-3 items-end ${isHotel ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'}`}>
            {isHotel ? (
              <div className="sm:col-span-2">
                <label className="block text-white/35 text-[11px] uppercase tracking-wider mb-1.5">Destination</label>
                <input value={to} onChange={e=>setTo(e.target.value)} placeholder="City or hotel name" className="input-field px-4 py-3 text-sm"/>
              </div>
            ) : (
              <>
                <div>
                  <label className="block text-white/35 text-[11px] uppercase tracking-wider mb-1.5">From</label>
                  <div className="relative">
                    <input value={from} onChange={e=>setFrom(e.target.value)} placeholder={TABS.find(t => t.key === tab)?.fromPlaceholder} className="input-field px-4 py-3 pr-9 text-sm"/>
                    <button onClick={swap} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/30 hover:text-[#C9A84C] transition-colors">
                      <ArrowRightLeft size={14}/>
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-white/35 text-[11px] uppercase tracking-wider mb-1.5">To</label>
                  <input value={to} onChange={e=>setTo(e.target.value)}  placeholder={TABS.find(t => t.key === tab)?.toPlaceholder} className="input-field px-4 py-3 text-sm"/>
                </div>
              </>
            )}
            <div>
              <label className="block text-white/35 text-[11px] uppercase tracking-wider mb-1.5">{isHotel ? 'Check-in' : 'Date'}</label>
              <input type="date" min={minDate} value={date} onChange={e=>setDate(e.target.value)} className="input-field px-4 py-3 text-sm" style={{colorScheme:'dark'}}/>
            </div>
            <button onClick={search} className="btn-gold px-6 py-3 text-sm flex items-center justify-center gap-2 self-end">
              <Search size={14}/> Search {TABS.find(t=>t.key===tab)?.label}
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-8 mt-9">
          {[['2M+','Happy Travellers'],['190+','Countries'],['50K+','Hotels'],['4.9★','App Rating']].map(([n,l]) => (
            <div key={l} className="text-center">
              <div className="font-display font-bold text-2xl gold-text">{n}</div>
              <div className="text-white/35 text-xs mt-0.5">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
