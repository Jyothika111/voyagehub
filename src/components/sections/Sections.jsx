import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Calendar, Users, Plus, Bot, CloudSun, TrendingDown, Map, Gem, Shield, Leaf, Globe, Zap, Thermometer, Cloud } from 'lucide-react'

// ─── FEATURES ────────────────────────────────────────────────────────────────
const FEATS = [
  { icon:Bot,          color:'#C9A84C', bg:'rgba(201,168,76,.08)',  title:'AI Trip Planner',      desc:'Full day-by-day itinerary from one sentence — flights, trains, buses, hotels.' },
  { icon:CloudSun,     color:'#00C9B1', bg:'rgba(0,201,177,.08)',   title:'Climate Intelligence', desc:'10 years of weather data shows the exact best month to visit any destination.' },
  { icon:TrendingDown, color:'#7B5EA7', bg:'rgba(123,94,167,.08)', title:'Price Forecasting',    desc:'ML model predicts when flights drop. Buy at the lowest price, every time.' },
  { icon:Users,        color:'#C9A84C', bg:'rgba(201,168,76,.08)',  title:'Group Travel Hub',     desc:'Vote on destinations, split costs automatically, and share a live itinerary.' },
  { icon:Map,          color:'#00C9B1', bg:'rgba(0,201,177,.08)',   title:'Live Itinerary',       desc:'Missed a flight? AI reBooks and updates your whole plan instantly.' },
  { icon:Gem,          color:'#7B5EA7', bg:'rgba(123,94,167,.08)', title:'Hidden Gems',          desc:'Community-powered local tips — restaurants, hikes, viewpoints tourists miss.' },
  { icon:Shield,       color:'#C9A84C', bg:'rgba(201,168,76,.08)',  title:'Travel Shield',        desc:'One-click insurance with instant in-app claims. Backed by top-rated insurers.' },
  { icon:Leaf,         color:'#00C9B1', bg:'rgba(0,201,177,.08)',   title:'Carbon Tracker',       desc:"See and offset your journey's carbon footprint with verified reforestation." },
  { icon:Globe,        color:'#7B5EA7', bg:'rgba(123,94,167,.08)', title:'Visa Assistant',       desc:'Instant visa requirements, processing times, and embassy details for any passport.' },
  { icon:Zap,          color:'#C9A84C', bg:'rgba(201,168,76,.08)',  title:'Instant Booking',      desc:'Flights, trains, buses, hotels and packages — one unified checkout.' },
]

export function Features() {
  return (
    <section className="py-20 px-4 sm:px-8" style={{background:'#06060a'}}>
      <div className="max-w-7xl mx-auto">
        <div className="section-tag">What Sets Us Apart</div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold mb-3">Built for Modern Travellers</h2>
        <p className="text-white/50 text-base max-w-lg mb-12">Features you won't find anywhere else — engineered from scratch for the way people actually travel.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {FEATS.map((f,i) => (
            <div key={i} className="glass rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 cursor-default"
              onMouseEnter={e=>e.currentTarget.style.borderColor=f.color+'44'}
              onMouseLeave={e=>e.currentTarget.style.borderColor='rgba(255,255,255,0.09)'}>
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-transform"
                style={{background:f.bg,border:`1px solid ${f.color}30`}}>
                <f.icon size={20} color={f.color}/>
              </div>
              <h3 className="font-display font-semibold text-sm mb-2">{f.title}</h3>
              <p className="text-white/45 text-xs leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── PACKAGES ─────────────────────────────────────────────────────────────────
const PKGS = [
  { emoji:'🏯', tag:'✦ Luxury',   title:'Japan Cultural Immersion', days:10, pax:'2–8',  price:'₹1,45,000', grad:'linear-gradient(135deg,#0f3460,#16213e)' },
  { emoji:'🦁', tag:'🌱 Eco',     title:'Kenya Safari & Beach',     days:8,  pax:'2–6',  price:'₹1,90,000', grad:'linear-gradient(135deg,#1a3a1a,#0d2d0d)' },
  { emoji:'🗼', tag:'🎆 Festive', title:'Paris New Year Gala',      days:5,  pax:'2',    price:'₹2,20,000', grad:'linear-gradient(135deg,#2d0f3a,#1a0a2e)' },
  { emoji:'🤿', tag:'🌊 Dive',    title:'Maldives Dive Retreat',    days:7,  pax:'2',    price:'₹2,50,000', grad:'linear-gradient(135deg,#0a1a4a,#041035)' },
  { emoji:'🏔', tag:'🥾 Trek',    title:'Nepal Everest Base Camp',  days:14, pax:'4–12', price:'₹1,10,000', grad:'linear-gradient(135deg,#3a1a0a,#2a1005)' },
  { emoji:'🍷', tag:'🍝 Gourmet', title:'Tuscany Food & Wine',      days:6,  pax:'2–4',  price:'₹1,75,000', grad:'linear-gradient(135deg,#1a3a2d,#0d2520)' },
]

export function Packages() {
  const nav = useNavigate()
  return (
    <section className="py-20 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="section-tag">Curated Experiences</div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold mb-3">Handpicked Packages</h2>
        <p className="text-white/50 text-base max-w-lg mb-12">Expert-crafted trips. Click any to plan & customise with AI.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PKGS.map((p,i) => (
            <div key={i} onClick={() => nav(`/ai-planner?query=${encodeURIComponent(`Plan a ${p.days}-day trip like the "${p.title}" package. Budget around ${p.price} per person.`)}`)}
              className="glass rounded-2xl overflow-hidden cursor-pointer group hover:-translate-y-1.5 transition-all duration-300">
              <div className="h-52 relative flex items-end p-4" style={{background:p.grad}}>
                <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-15 select-none">{p.emoji}</div>
                <span className="relative z-10 text-white/80 text-xs px-3 py-1 rounded-full"
                  style={{background:'rgba(0,0,0,0.45)',backdropFilter:'blur(8px)',border:'1px solid rgba(255,255,255,0.1)'}}>{p.tag}</span>
              </div>
              <div className="p-4">
                <h3 className="font-display font-semibold text-base mb-2">{p.title}</h3>
                <div className="flex gap-4 text-xs text-white/40 mb-4">
                  <span className="flex items-center gap-1"><Calendar size={11}/>{p.days} Days</span>
                  <span className="flex items-center gap-1"><Users size={11}/>{p.pax} People</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-display font-bold text-lg text-[#C9A84C]">{p.price}</span>
                    <span className="text-white/30 text-xs ml-1">/person</span>
                  </div>
                  <span className="text-xs text-[#C9A84C] opacity-0 group-hover:opacity-100 transition-opacity">Plan with AI →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── PROCESS ──────────────────────────────────────────────────────────────────
export function Process() {
  const steps = [
    { n:1, title:'Tell Us Your Dream', desc:'Destination, budget, dates — just describe it in plain language.' },
    { n:2, title:'AI Builds Your Plan', desc:'Full itinerary with flights, trains, buses and hotels in seconds.' },
    { n:3, title:'Review & Tweak',     desc:'"Make it cheaper" or "add a beach day" — plan adapts instantly.' },
    { n:4, title:'Book & Go',          desc:'One checkout. All tickets and docs in the app. Done.' },
  ]
  return (
    <section className="py-20 px-4 sm:px-8" style={{background:'#06060a'}}>
      <div className="max-w-7xl mx-auto">
        <div className="section-tag">How It Works</div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold mb-12">Book in Four Steps</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative">
          <div className="hidden lg:block absolute top-7 left-[10%] right-[10%] h-px"
            style={{background:'linear-gradient(90deg,transparent,#C9A84C,transparent)'}}/>
          {steps.map(s => (
            <div key={s.n} className="glass rounded-2xl p-6 text-center relative z-10">
              <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm text-black mx-auto mb-4"
                style={{background:'linear-gradient(135deg,#C9A84C,#E8C97A)'}}>{s.n}</div>
              <h3 className="font-display font-semibold text-base mb-2">{s.title}</h3>
              <p className="text-white/45 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── STATS ────────────────────────────────────────────────────────────────────
export function Stats() {
  return (
    <section className="py-20 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="section-tag">By the Numbers</div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold mb-10">VoyageHub in Numbers</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-white/[0.07]"
          style={{border:'1px solid rgba(255,255,255,0.07)',borderRadius:20,overflow:'hidden'}}>
          {[['2M+','Travellers Served'],['₹2Cr+','Customer Savings'],['190+','Destinations'],['98%','Satisfaction Rate']].map(([n,l]) => (
            <div key={l} className="p-8 text-center glass hover:bg-white/[0.07] transition-colors">
              <div className="font-display font-bold text-4xl gold-text mb-2">{n}</div>
              <div className="text-white/40 text-sm">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── CLIMATE ──────────────────────────────────────────────────────────────────
const CLIMATES = [
  { month:'Nov – Feb', dest:'Rajasthan, India', emoji:'🌅', temp:'18–28°C', rain:'Very Low Rain', crowd:'Peak Season', color:'#C9A84C' },
  { month:'Apr – Jun', dest:'Iceland',          emoji:'🌸', temp:'5–15°C',  rain:'Midnight Sun',  crowd:'Low Crowds',  color:'#00C9B1' },
  { month:'Mar – May', dest:'Bali, Indonesia',  emoji:'🌺', temp:'28–33°C', rain:'Low Rain',      crowd:'Moderate',    color:'#7B5EA7' },
  { month:'Jun – Sep', dest:'Swiss Alps',       emoji:'🏔', temp:'15–25°C', rain:'Clear Skies',   crowd:'Hiking Season',color:'#C9A84C' },
  { month:'Oct – Mar', dest:'Sri Lanka',        emoji:'🐘', temp:'28–32°C', rain:'Sunny West',    crowd:'Whale Season', color:'#00C9B1' },
  { month:'Dec – Feb', dest:'Serengeti',        emoji:'🦁', temp:'22–30°C', rain:'Migration',     crowd:'Best Sightings',color:'#7B5EA7'},
]

export function ClimateGuide() {
  return (
    <section className="py-20 px-4 sm:px-8" style={{background:'#06060a'}}>
      <div className="max-w-7xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[#7B5EA7] text-xs mb-4"
          style={{background:'rgba(123,94,167,0.1)',border:'1px solid rgba(123,94,167,0.25)'}}>✦ Exclusive Feature</div>
        <div className="section-tag">When to Go</div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">Climate Intelligence Guide</h2>
        <p className="text-white/50 text-base max-w-lg mb-12">Backed by 10 years of weather data — know exactly when to visit, not just where.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CLIMATES.map((c,i) => (
            <div key={i} className="glass rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1"
              onMouseEnter={e=>e.currentTarget.style.borderColor=c.color+'55'}
              onMouseLeave={e=>e.currentTarget.style.borderColor='rgba(255,255,255,0.09)'}>
              <div className="text-white/35 text-xs uppercase tracking-wide mb-2">Best in: {c.month}</div>
              <div className="font-display font-semibold text-lg mb-3">{c.emoji} {c.dest}</div>
              <div className="flex flex-wrap gap-3 text-sm text-white/55">
                <span className="flex items-center gap-1"><Thermometer size={13} color={c.color}/>{c.temp}</span>
                <span className="flex items-center gap-1"><Cloud size={13} color={c.color}/>{c.rain}</span>
                <span className="flex items-center gap-1"><Users size={13} color={c.color}/>{c.crowd}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
const FAQS = [
  { q:"How does VoyageHub's AI Planner work?", a:"Our AI understands natural language. Describe your trip and it generates a complete, bookable itinerary in seconds — flights, trains, buses, hotels and activities. It also learns from your feedback." },
  { q:"Can I book flights, trains AND buses in one checkout?", a:"Yes. VoyageHub is a unified platform. Add a flight, connecting train, and hotel to one itinerary and pay in a single checkout — no jumping between apps." },
  { q:"What is Travel Shield insurance?", a:"Travel Shield covers trip cancellation, medical emergencies, baggage loss and flight delays. Claims are filed from the app and processed within 48 hours, not weeks." },
  { q:"How does the Group Travel Hub work?", a:"Create a group trip, invite friends via link, everyone votes on destinations and hotels, costs are auto-split, and a shared live itinerary keeps the whole group in sync." },
  { q:"Is my booking data secure?", a:"All data is encrypted in transit and at rest. Passwords are bcrypt-hashed with 10 salt rounds. We never store card details — payments are handled by PCI-DSS compliant processors." },
]

export function FAQ() {
  const [open, setOpen] = useState(null)
  return (
    <section className="py-20 px-4 sm:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="section-tag">Got Questions?</div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold mb-10">Frequently Asked</h2>
        {FAQS.map((f,i) => (
          <div key={i} style={{borderBottom:'1px solid rgba(255,255,255,0.07)'}}>
            <button className="w-full flex items-center justify-between py-5 text-left gap-4"
              onClick={() => setOpen(open===i ? null : i)}>
              <h4 className={`text-sm font-medium transition-colors ${open===i ? 'text-[#C9A84C]' : 'text-white/75'}`}>{f.q}</h4>
              <div className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center transition-all duration-300 ${open===i ? 'rotate-45' : ''}`}
                style={{background: open===i ? 'rgba(201,168,76,0.15)' : 'rgba(255,255,255,0.05)', border:`1px solid ${open===i ? 'rgba(201,168,76,0.4)' : 'rgba(255,255,255,0.09)'}`}}>
                <Plus size={13} color={open===i ? '#C9A84C' : '#ffffff66'}/>
              </div>
            </button>
            <div className={`overflow-hidden transition-all duration-300 ${open===i ? 'max-h-48 pb-5' : 'max-h-0'}`}>
              <p className="text-white/50 text-sm leading-relaxed">{f.a}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── CTA ──────────────────────────────────────────────────────────────────────
export function CTA() {
  return (
    <section className="py-24 px-4 text-center relative overflow-hidden"
      style={{background:'linear-gradient(180deg,#06060a 0%,#0a0812 100%)'}}>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{background:'radial-gradient(ellipse,rgba(201,168,76,0.12) 0%,transparent 70%)'}}/>
      <div className="relative max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[#C9A84C] text-xs font-medium mb-6"
          style={{background:'rgba(201,168,76,0.08)',border:'1px solid rgba(201,168,76,0.22)'}}>✦ Join 2 Million Explorers</div>
        <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4">Your Next Adventure<br/>Starts Here</h2>
        <p className="text-white/55 max-w-md mx-auto mb-8 leading-relaxed">Stop planning endlessly. VoyageHub handles everything — first search to boarding pass.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/ai-planner"><button className="btn-gold px-8 py-3.5 text-base">Plan My Trip Free →</button></Link>
          <button className="btn-out px-8 py-3.5 text-base">Download the App</button>
        </div>
      </div>
    </section>
  )
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
export function Footer() {
  const cols = [
    { h:'Book',     links:['Flights','Hotels','Trains','Buses','Cruises','Packages','Visa Services'] },
    { h:'Features', links:['AI Trip Planner','Price Alerts','Group Travel','Climate Guide','Travel Shield','Carbon Tracker'] },
    { h:'Company',  links:['About Us','Careers','Press','Blog','Privacy Policy','Terms of Service'] },
  ]
  return (
    <footer style={{background:'#030305',borderTop:'1px solid rgba(255,255,255,0.05)'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center font-bold text-black font-display" style={{background:'linear-gradient(135deg,#C9A84C,#00C9B1)'}}>V</div>
              <span className="font-display font-bold text-lg">Voyage<span className="text-[#C9A84C]">Hub</span></span>
            </div>
            <p className="text-white/35 text-sm leading-relaxed max-w-xs mb-5">The world's most intelligent travel platform. AI-powered trips for the modern explorer.</p>
            <div className="flex gap-2">
              {['𝕏','in','▶','📸'].map((s,i) => (
                <button key={i} className="w-8 h-8 rounded-lg glass flex items-center justify-center text-white/40 hover:text-[#C9A84C] transition-colors text-sm">{s}</button>
              ))}
            </div>
          </div>
          {cols.map(c => (
            <div key={c.h}>
              <h4 className="text-white/60 text-sm font-semibold mb-4">{c.h}</h4>
              <ul className="flex flex-col gap-2.5 list-none">
                {c.links.map(l => <li key={l}><a href="#" className="text-white/30 text-sm hover:text-[#C9A84C] transition-colors no-underline">{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-3"
          style={{borderTop:'1px solid rgba(255,255,255,0.05)'}}>
          <span className="text-white/20 text-xs">© 2026 VoyageHub Technologies Pvt. Ltd. All rights reserved.</span>
          <span className="text-white/20 text-xs">Crafted with ♥ for explorers everywhere</span>
        </div>
      </div>
    </footer>
  )
}
