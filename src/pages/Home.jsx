import React from 'react'
import Hero from '../components/sections/Hero'
import Destinations from '../components/sections/Destinations'
import { Features, Packages, Process, Stats, ClimateGuide, FAQ, CTA, Footer } from '../components/sections/Sections'
import AIAssistant from '../components/AIAssistant'

export default function Home() {
  return (
    <main>
      <Hero />
      <Destinations />
      <Features />
      <Packages />
      <Process />
      <Stats />
      <ClimateGuide />

      {/* AI Section */}
      <section className="py-20 px-4 sm:px-8" style={{background:'#06060a'}}>
        <div className="max-w-7xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[#00C9B1] text-xs mb-4"
            style={{background:'rgba(0,201,177,0.08)',border:'1px solid rgba(0,201,177,0.2)'}}>✦ Exclusive Feature</div>
          <div className="section-tag">AI Concierge</div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-3">Chat with Voyage AI</h2>
          <p className="text-white/55 text-base max-w-lg mb-10">Your 24/7 travel planner. Ask anything — itineraries, transport options, visa info, local tips and more.</p>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
            <div className="lg:col-span-3">
              <AIAssistant compact />
            </div>
            <div className="lg:col-span-2 flex flex-col gap-3">
              {[
                { e:'🗓', t:'Full Itinerary in 30s',    d:'Day-by-day plans with flights, trains, buses and hotels — all bookable.' },
                { e:'✈️', t:'All Transport Compared',   d:'Flights, trains, buses, road trips — costs, durations, pros/cons side by side.' },
                { e:'💬', t:'Conversational Refinement',d:'"Make it cheaper" or "add a beach day" — plan updates instantly.' },
                { e:'🌍', t:'Visa & Safety Advice',     d:'Country-specific requirements and safety tips for any nationality.' },
                { e:'🧠', t:'Learns Your Preferences',  d:'Improves with every trip you plan. Remembers what you love.' },
                { e:'♻️', t:'Eco-Friendly Options',     d:'Carbon-aware suggestions and sustainable alternatives on every route.' },
              ].map((f,i) => (
                <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl glass">
                  <span className="text-xl flex-shrink-0">{f.e}</span>
                  <div>
                    <div className="font-semibold text-sm mb-0.5">{f.t}</div>
                    <div className="text-white/40 text-xs leading-relaxed">{f.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FAQ />
      <CTA />
      <Footer />
    </main>
  )
}
