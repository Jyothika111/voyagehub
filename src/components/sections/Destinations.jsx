import React, { useState, useEffect, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'

const DESTS = [
  { city:'Santorini', country:'Greece', tag:'Romantic', rating:4.9, price:'₹85,000', desc:'Iconic white-washed architecture, volcanic beaches, and breathtaking sunsets over the Aegean Sea.', hl:['Oia Sunset','Perissa Beach','Wine Tasting','Caldera Views'], img:'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1600&q=80' },
  { city:'Kyoto', country:'Japan', tag:'Cultural', rating:4.8, price:'₹95,000', desc:'Ancient temples, bamboo groves, traditional geisha districts and world-class Japanese cuisine.', hl:['Fushimi Inari','Arashiyama Bamboo','Tea Ceremony','Gion District'], img:'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1600&q=80' },
  { city:'Marrakech', country:'Morocco', tag:'Exotic', rating:4.7, price:'₹62,000', desc:'Vibrant souks, palatial riads, Sahara adventures and the intoxicating scent of spice markets.', hl:['Medina Souks','Sahara Safari','Djemaa el-Fna','Majorelle Garden'], img:'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=1600&q=80' },
  { city:'Maldives', country:'South Asia', tag:'Luxury', rating:5.0, price:'₹1,10,000', desc:'Overwater bungalows, crystal-clear lagoons, vibrant coral reefs and total seclusion.', hl:['Overwater Villas','Snorkelling','Sunset Cruise','Dolphin Watching'], img:'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1600&q=80' },
  { city:'Bali', country:'Indonesia', tag:'Spiritual', rating:4.8, price:'₹72,000', desc:'Lush rice terraces, ancient temples, world-class surf and a vibrant arts and wellness scene.', hl:['Ubud Rice Terraces','Tanah Lot Temple','Kuta Surf','Mount Batur Trek'], img:'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1600&q=80' },
  { city:'Iceland', country:'Northern Europe', tag:'Adventure', rating:4.9, price:'₹1,20,000', desc:'Northern Lights, volcanic landscapes, geothermal pools and the most dramatic waterfalls on Earth.', hl:['Northern Lights','Blue Lagoon','Golden Circle','Glacier Hiking'], img:'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1600&q=80' },
  { city:'Paris', country:'France', tag:'Classic', rating:4.7, price:'₹1,05,000', desc:'The city of love — iconic landmarks, world-class cuisine, fashion and art at every corner.', hl:['Eiffel Tower','Louvre Museum','Seine Cruise','Montmartre'], img:'https://images.unsplash.com/photo-1431274172761-fca41d930114?w=1600&q=80' },
  { city:'Masai Mara', country:'Kenya', tag:'Wildlife', rating:4.9, price:'₹1,90,000', desc:'Witness the Great Migration, Big Five game drives and authentic Maasai cultural experiences.', hl:['Safari Game Drive','Big Five','Hot Air Balloon','Maasai Village'], img:'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1600&q=80' },
]

export default function Destinations() {
  const [idx, setIdx] = useState(0)
  const [animating, setAnimating] = useState(false)
  const [infoVisible, setInfoVisible] = useState(true)
  const autoRef = useRef(null)
  const touchRef = useRef(0)
  const nav = useNavigate()

  const go = useCallback((newIdx) => {
    if (animating || newIdx === idx) return
    setAnimating(true)
    setInfoVisible(false)
    setTimeout(() => {
      setIdx(newIdx)
      setInfoVisible(true)
      setAnimating(false)
    }, 350)
  }, [animating, idx])

  const move = useCallback((dir) => go((idx + dir + DESTS.length) % DESTS.length), [go, idx])

  // Auto-play
  const startAuto = useCallback(() => {
    clearInterval(autoRef.current)
    autoRef.current = setInterval(() => move(1), 5500)
  }, [move])

  useEffect(() => { startAuto(); return () => clearInterval(autoRef.current) }, [startAuto])

  const d = DESTS[idx]

  return (
    <section className="relative overflow-hidden" style={{background:'#050508'}}
      onMouseEnter={() => clearInterval(autoRef.current)}
      onMouseLeave={startAuto}
      onTouchStart={e => { touchRef.current = e.touches[0].clientX }}
      onTouchEnd={e => { const dx = touchRef.current - e.changedTouches[0].clientX; if (Math.abs(dx) > 50) move(dx > 0 ? 1 : -1) }}>

      {/* Full-screen background image */}
      <div className="relative w-full" style={{height:'88vh', minHeight:580}}>
        {DESTS.map((dest, i) => (
          <div key={i} className="absolute inset-0 transition-opacity duration-700"
            style={{opacity: i === idx ? 1 : 0, zIndex: i === idx ? 1 : 0}}>
            <img src={dest.img} alt={dest.city} className="w-full h-full object-cover"
              loading={i < 2 ? 'eager' : 'lazy'} />
            {/* Gradient overlay — strong left for text, gradient to top */}
            <div className="absolute inset-0" style={{
              background:'linear-gradient(to right, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.5) 45%, rgba(0,0,0,0.08) 100%), linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.25) 55%, transparent 100%)'
            }}/>
          </div>
        ))}

        {/* Section header top-left */}
        <div className="absolute top-6 left-8 z-10">
          <div className="section-tag" style={{fontSize:'.68rem',letterSpacing:'.15em'}}>Trending Now</div>
          <h2 className="font-display font-bold text-xl text-white">World-Class Destinations</h2>
        </div>

        {/* Info bottom-left */}
        <div className="absolute bottom-0 left-0 right-0 z-10 p-8 sm:p-10 transition-all duration-400"
          style={{opacity: infoVisible ? 1 : 0, transform: infoVisible ? 'translateY(0)' : 'translateY(16px)'}}>
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4 text-xs font-semibold"
              style={{background:'rgba(201,168,76,0.18)',border:'1px solid rgba(201,168,76,0.38)',color:'#C9A84C'}}>
              📍 {d.tag}
            </div>
            <h1 className="font-display font-bold text-white mb-2" style={{fontSize:'clamp(2rem,5vw,3.8rem)',lineHeight:1.05,textShadow:'0 2px 20px rgba(0,0,0,0.5)'}}>
              {d.city}
            </h1>
            <p className="text-white/55 text-sm mb-4 flex items-center gap-2">🌍 {d.country}</p>
            <p className="text-white/72 text-sm leading-relaxed mb-4 max-w-lg">{d.desc}</p>
            <div className="flex flex-wrap gap-2 mb-5">
              {d.hl.map(h => (
                <span key={h} className="text-xs px-2.5 py-1 rounded-full text-white/72"
                  style={{background:'rgba(255,255,255,0.12)',border:'1px solid rgba(255,255,255,0.18)'}}>✦ {h}</span>
              ))}
            </div>
            <div className="flex items-center gap-6 mb-5">
              <div>
                <div className="font-display font-bold" style={{fontSize:'1.9rem',background:'linear-gradient(135deg,#C9A84C,#E8C97A)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>{d.price}</div>
                <div className="text-xs text-white/35 mt-0.5">/person incl. flights</div>
              </div>
              <div className="text-white/70 text-sm flex items-center gap-1">⭐ {d.rating} / 5.0</div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => nav('/book/flights')} className="btn-gold px-5 py-2.5 text-sm">Book Now →</button>
              <button onClick={() => nav(`/ai-planner?query=${encodeURIComponent(`Plan a trip to ${d.city}, ${d.country}`)}`)}
                className="btn-out px-5 py-2.5 text-sm">✦ Plan with AI</button>
            </div>
          </div>
        </div>

        {/* Left / Right arrows */}
        <button onClick={() => move(-1)} className="absolute z-20 flex items-center justify-center transition-all duration-200"
          style={{left:'1.2rem',top:'50%',transform:'translateY(-50%)',width:50,height:50,borderRadius:'50%',background:'rgba(0,0,0,0.55)',border:'1px solid rgba(255,255,255,0.2)',color:'#fff',fontSize:'1.5rem',cursor:'pointer',backdropFilter:'blur(10px)'}}
          onMouseEnter={e=>{e.target.style.background='rgba(201,168,76,0.25)';e.target.style.borderColor='#C9A84C';e.target.style.color='#C9A84C'}}
          onMouseLeave={e=>{e.target.style.background='rgba(0,0,0,0.55)';e.target.style.borderColor='rgba(255,255,255,0.2)';e.target.style.color='#fff'}}>
          ‹
        </button>
        <button onClick={() => move(1)} className="absolute z-20 flex items-center justify-center transition-all duration-200"
          style={{right:'5.5rem',top:'50%',transform:'translateY(-50%)',width:50,height:50,borderRadius:'50%',background:'rgba(0,0,0,0.55)',border:'1px solid rgba(255,255,255,0.2)',color:'#fff',fontSize:'1.5rem',cursor:'pointer',backdropFilter:'blur(10px)'}}
          onMouseEnter={e=>{e.target.style.background='rgba(201,168,76,0.25)';e.target.style.borderColor='#C9A84C';e.target.style.color='#C9A84C'}}
          onMouseLeave={e=>{e.target.style.background='rgba(0,0,0,0.55)';e.target.style.borderColor='rgba(255,255,255,0.2)';e.target.style.color='#fff'}}>
          ›
        </button>

        {/* Dots */}
        <div className="absolute z-10 flex gap-1.5" style={{bottom:'1.8rem',left:'50%',transform:'translateX(-50%)'}}>
          {DESTS.map((_, i) => (
            <button key={i} onClick={() => go(i)}
              className="border-none rounded-full transition-all duration-300 cursor-pointer"
              style={{height:6,width: i===idx ? 22 : 6,background: i===idx ? '#C9A84C' : 'rgba(255,255,255,0.3)',borderRadius:3}} />
          ))}
        </div>

        {/* Thumbnail strip right side */}
        <div className="absolute z-10 flex-col gap-2 hidden sm:flex" style={{right:'1.5rem',top:'50%',transform:'translateY(-50%)'}}>
          {DESTS.map((dest, i) => (
            <div key={i} onClick={() => go(i)}
              className="cursor-pointer rounded-xl overflow-hidden transition-all duration-300"
              style={{width:58,height:58,border: i===idx ? '2px solid #C9A84C' : '2px solid transparent',opacity: i===idx ? 1 : 0.45,boxShadow: i===idx ? '0 0 18px rgba(201,168,76,0.4)' : 'none'}}>
              <img src={dest.img} alt={dest.city} className="w-full h-full object-cover" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
