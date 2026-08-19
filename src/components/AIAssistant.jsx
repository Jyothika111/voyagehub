import React, { useState, useRef, useEffect, useCallback } from 'react'
import { Send, Bot, User, RefreshCw, Copy, Check, Sparkles, Plane, Train, Bus, Map } from 'lucide-react'

// ── Safe markdown renderer ─────────────────────────────────────────────────
function renderMD(raw) {
  if (!raw) return ''
  try {
    // Escape HTML first
    let text = raw
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')

    // Bold / italic
    text = text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    text = text.replace(/\*(.+?)\*/g, '<em>$1</em>')

    // Headers
    text = text.replace(/^### (.+)$/gm, '<h3 style="color:#C9A84C;font-family:Space Grotesk,sans-serif;font-size:.9rem;font-weight:700;margin:.8rem 0 .25rem">$1</h3>')
    text = text.replace(/^## (.+)$/gm, '<h2 style="font-family:Space Grotesk,sans-serif;font-size:1rem;font-weight:700;margin:.8rem 0 .3rem">$1</h2>')
    text = text.replace(/^# (.+)$/gm, '<h2 style="font-family:Space Grotesk,sans-serif;font-size:1.05rem;font-weight:700;margin:.8rem 0 .3rem">$1</h2>')

    // Code
    text = text.replace(/`([^`]+)`/g, '<code style="background:rgba(201,168,76,.12);border:1px solid rgba(201,168,76,.2);border-radius:4px;padding:0 4px;font-size:.78rem">$1</code>')

    // HR
    text = text.replace(/^---$/gm, '<hr style="border:none;border-top:1px solid rgba(255,255,255,.08);margin:.75rem 0"/>')

    // Simple tables (| col | col |)
    const tableRegex = /(\|.+\|\n)+/g
    text = text.replace(tableRegex, (block) => {
      const rows = block.trim().split('\n').filter(r => r.trim() && !r.match(/^\|[\s\-|]+\|$/))
      if (rows.length === 0) return block
      const tableRows = rows.map((r, i) => {
        const cells = r.split('|').filter((_, j, a) => j > 0 && j < a.length - 1)
        const tag = i === 0 ? 'th' : 'td'
        const style = i === 0
          ? 'padding:.35rem .55rem;border-bottom:1px solid rgba(255,255,255,.12);color:#C9A84C;font-weight:600;text-align:left;font-size:.78rem'
          : 'padding:.3rem .55rem;border-bottom:1px solid rgba(255,255,255,.05);color:rgba(255,255,255,.75);font-size:.78rem'
        return `<tr>${cells.map(c => `<${tag} style="${style}">${c.trim()}</${tag}>`).join('')}</tr>`
      }).join('')
      return `<table style="width:100%;border-collapse:collapse;margin:.6rem 0">${tableRows}</table>`
    })

    // Bullet lists
    text = text.replace(/^[-*] (.+)$/gm,
      '<div style="display:flex;gap:.4rem;margin:.15rem 0"><span style="color:#C9A84C;flex-shrink:0">▸</span><span>$1</span></div>')

    // Numbered lists
    text = text.replace(/^(\d+)\. (.+)$/gm,
      '<div style="display:flex;gap:.4rem;margin:.15rem 0"><span style="color:#C9A84C;flex-shrink:0;min-width:1.2rem">$1.</span><span>$2</span></div>')

    // Paragraphs — double newline → break
    text = text.replace(/\n\n+/g, '<br/><br/>')
    text = text.replace(/\n/g, '<br/>')

    return text
  } catch (e) {
    // If anything goes wrong, return plain text
    return raw.replace(/</g, '&lt;').replace(/>/g, '&gt;')
  }
}

// ── Message Bubble ────────────────────────────────────────────────────────────
function Bubble({ msg }) {
  const [copied, setCopied] = useState(false)
  const isBot = msg.role === 'assistant'

  const copy = () => {
    navigator.clipboard.writeText(msg.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={`flex gap-3 ${isBot ? '' : 'flex-row-reverse'} group mb-5`}>
      {/* Avatar */}
      <div
        className="w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center mt-0.5"
        style={isBot
          ? { background: 'linear-gradient(135deg,#C9A84C,#00C9B1)', color: '#000' }
          : { background: 'rgba(255,255,255,0.1)', color: '#fff' }}>
        {isBot ? <Bot size={14} /> : <User size={14} />}
      </div>

      {/* Bubble */}
      <div className={`max-w-[85%] ${!isBot ? 'items-end flex flex-col' : ''}`}>
        <div
          className="px-4 py-3.5 text-sm leading-relaxed"
          style={{
            background: isBot ? 'rgba(255,255,255,0.045)' : 'rgba(201,168,76,0.1)',
            border: isBot ? '1px solid rgba(255,255,255,0.09)' : '1px solid rgba(201,168,76,0.22)',
            borderRadius: isBot ? '16px 16px 16px 3px' : '16px 16px 3px 16px',
            color: '#fff',
            wordBreak: 'break-word',
            minWidth: 40,
          }}>
          {isBot ? (
            msg.content
              ? <div dangerouslySetInnerHTML={{ __html: renderMD(msg.content) }} />
              : <span style={{ color: 'rgba(255,255,255,0.3)', fontStyle: 'italic' }}>Thinking…</span>
          ) : (
            <span>{msg.content}</span>
          )}
          {msg.streaming && (
            <span style={{
              display: 'inline-block', width: 2, height: 13,
              background: '#C9A84C', borderRadius: 1,
              verticalAlign: 'middle', marginLeft: 2,
              animation: 'blink .75s infinite'
            }} />
          )}
        </div>

        {/* Copy button */}
        {isBot && !msg.streaming && msg.content && (
          <button
            onClick={copy}
            className="mt-1.5 flex items-center gap-1 text-[10px] text-white/20 hover:text-white/50 transition-colors opacity-0 group-hover:opacity-100">
            {copied ? <><Check size={10} />Copied</> : <><Copy size={10} />Copy</>}
          </button>
        )}
      </div>
    </div>
  )
}

// ── Quick Prompts ────────────────────────────────────────────────────────────
const QUICK_PROMPTS = [
  { icon: Map,      label: 'Plan a week in Goa',          prompt: 'Plan a 7-day trip to Goa for 2 people, budget ₹60,000. Include beaches, food, nightlife and hidden gems with a day-by-day itinerary.' },
  { icon: Plane,    label: 'All transport Delhi to Goa',   prompt: 'Compare all transport options from Delhi to Goa — flights, trains, buses, and road trip. Include costs, duration, pros and cons for each.' },
  { icon: Train,    label: 'Budget Europe from India',     prompt: 'Plan a 2-week budget backpacking trip through Europe for 1 person from India. Total budget ₹1.5 lakh all-in including flights.' },
  { icon: Sparkles, label: 'Maldives honeymoon',           prompt: 'Plan a luxury 5-day honeymoon in the Maldives. Prioritise romance and experience. Give overwater villa options and a detailed day-by-day plan.' },
  { icon: Bus,      label: 'Chennai to Ongole options',    prompt: 'What are all transport options from Chennai to Ongole? Compare train, bus, and road trip with costs, duration, and which is best.' },
  { icon: Map,      label: 'Kerala backwaters trip',       prompt: 'Plan a 5-day Kerala backwaters and beach trip for 2 people from Mumbai. Budget ₹50,000. Include houseboat stay and local food guide.' },
]

const CHIPS = [
  'Alternative transport options?', 'Make it more budget-friendly', 'Add adventure activities',
  'Best local restaurants 🍜', 'What to pack? 🎒', 'Visa requirements 🛂',
  'Eco-friendly options ♻️', 'Group travel version 👥', 'Best time to visit?',
]

// ── Main Component ────────────────────────────────────────────────────────────
export default function AIAssistant({ initialQuery, compact, onClose }) {
  const WELCOME = {
    role: 'assistant',
    content: `## Hey! I'm Voyage AI ✈️\n\nYour personal travel concierge — here 24/7 to plan trips, compare transport, and answer anything travel-related.\n\n**What I can do for you:**\n- 🗓 Full day-by-day itineraries in seconds\n- ✈️ Flights · 🚂 Trains · 🚌 Buses · 🚗 Road Trips — all compared with real costs\n- 💰 Detailed ₹ budget breakdowns\n- 🌤 Best season & climate guide for any destination\n- 🍜 Local food, hidden gems & restaurant picks\n- 🛡 Visa requirements, safety tips, travel insurance\n- ♻️ Eco-friendly and sustainable travel options\n\n**Just tell me where you want to go — I'll handle the rest!**`
  }

  const [messages, setMessages]   = useState([WELCOME])
  const [input, setInput]         = useState('')
  const [loading, setLoading]     = useState(false)
  const [showChips, setShowChips] = useState(true)
  const bottomRef  = useRef(null)
  const inputRef   = useRef(null)
  const sentInit   = useRef(false)
  const abortRef   = useRef(null)

  useEffect(() => {
    if (initialQuery && !sentInit.current) {
      sentInit.current = true
      setTimeout(() => sendMessage(initialQuery), 400)
    }
  }, [initialQuery])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = useCallback(async (text) => {
    const userText = (text || input).trim()
    if (!userText || loading) return

    setInput('')
    setLoading(true)
    setShowChips(false)

    const history = [...messages, { role: 'user', content: userText }]
    setMessages(history)

    // Add empty streaming bot message
    setMessages(prev => [...prev, { role: 'assistant', content: '', streaming: true }])

    try {
      const controller = new AbortController()
      abortRef.current = controller

      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: history.map(m => ({ role: m.role, content: m.content }))
        }),
        signal: controller.signal,
      })

      if (!res.ok) {
        const err = await res.text()
        throw new Error(`Server ${res.status}: ${err}`)
      }

      const reader  = res.body.getReader()
      const decoder = new TextDecoder()
      let fullText  = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value, { stream: true })
        const lines = chunk.split('\n')

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue
          const data = line.slice(6).trim()
          if (data === '[DONE]') break
          if (!data) continue

          try {
            const parsed = JSON.parse(data)
            if (parsed.error) throw new Error(parsed.error)
            if (parsed.text) {
              fullText += parsed.text
              setMessages(prev => {
                const updated = [...prev]
                updated[updated.length - 1] = {
                  role: 'assistant',
                  content: fullText,
                  streaming: true,
                }
                return updated
              })
            }
          } catch (parseErr) {
            // skip malformed chunks
          }
        }
      }

      // Finalise
      setMessages(prev => {
        const updated = [...prev]
        updated[updated.length - 1] = {
          role: 'assistant',
          content: fullText || '(No response received — check your ANTHROPIC_API_KEY in .env)',
          streaming: false,
        }
        return updated
      })
      setShowChips(true)

    } catch (err) {
      if (err.name === 'AbortError') return
      const errMsg = err.message.includes('fetch')
        ? '⚠️ **Cannot connect to server.**\n\nMake sure your backend is running:\n```\nnpm run server\n```\nThen check your `.env` file has `ANTHROPIC_API_KEY` set.'
        : `⚠️ **Error:** ${err.message}`

      setMessages(prev => {
        const updated = [...prev]
        updated[updated.length - 1] = { role: 'assistant', content: errMsg, streaming: false }
        return updated
      })
      setShowChips(true)
    } finally {
      setLoading(false)
    }
  }, [input, messages, loading])

  const clearChat = () => {
    abortRef.current?.abort()
    setMessages([WELCOME])
    setShowChips(true)
    setLoading(false)
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage() }
  }

  // ── COMPACT MODE (home page widget) ─────────────────────────────────────
  if (compact) {
    return (
      <div className="glass rounded-2xl overflow-hidden flex flex-col" style={{ height: 500 }}>
        <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}`}</style>

        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.07]">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-xl flex items-center justify-center text-black"
              style={{ background: 'linear-gradient(135deg,#C9A84C,#00C9B1)' }}>
              <Bot size={14} />
            </div>
            <div>
              <div className="font-display font-semibold text-sm">Voyage AI</div>
              <div className="text-xs" style={{ color: '#00C9B1' }}>● Online · Powered by Claude</div>
            </div>
          </div>
          <button onClick={clearChat} className="text-white/30 hover:text-white/60 transition-colors p-1">
            <RefreshCw size={13} />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4" style={{ scrollbarWidth: 'thin' }}>
          {messages.map((m, i) => <Bubble key={i} msg={m} />)}
          <div ref={bottomRef} />
        </div>

        {/* Chips */}
        {showChips && messages.length > 1 && (
          <div className="flex flex-wrap gap-1.5 px-4 py-2 border-t border-white/[0.05]">
            {CHIPS.slice(0, 4).map(c => (
              <button key={c} onClick={() => sendMessage(c)}
                className="text-[11px] px-2.5 py-1 rounded-full text-white/45 hover:text-[#C9A84C] transition-all"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                {c}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <InputBar
          input={input} setInput={setInput}
          onSend={sendMessage} onKey={handleKey}
          loading={loading} ref={inputRef}
        />
      </div>
    )
  }

  // ── FULL PAGE MODE ───────────────────────────────────────────────────────
  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 64px)' }}>
      <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:0}} @keyframes spin{to{transform:rotate(360deg)}}`}</style>

      {/* Top bar */}
      <div className="flex items-center justify-between px-4 sm:px-8 py-3 border-b border-white/[0.07]"
        style={{ background: 'rgba(5,5,8,0.95)', backdropFilter: 'blur(20px)' }}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center text-black"
            style={{ background: 'linear-gradient(135deg,#C9A84C,#00C9B1)' }}>
            <Bot size={18} />
          </div>
          <div>
            <div className="font-display font-semibold text-sm">Voyage AI — Travel Concierge</div>
            <div className="text-xs" style={{ color: '#00C9B1' }}>● Online · Powered by Claude · Real-time streaming</div>
          </div>
        </div>
        <button onClick={clearChat}
          className="flex items-center gap-1.5 text-xs text-white/35 hover:text-white/70 transition-colors px-3 py-1.5 rounded-lg glass">
          <RefreshCw size={12} /> New chat
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 max-w-4xl w-full mx-auto"
        style={{ scrollbarWidth: 'thin' }}>

        {/* Quick start grid */}
        {messages.length === 1 && (
          <div className="mb-8">
            <p className="text-white/25 text-xs uppercase tracking-wider mb-3">Quick start — click to try</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {QUICK_PROMPTS.map((p, i) => (
                <button key={i} onClick={() => sendMessage(p.prompt)}
                  className="flex items-center gap-3 p-3.5 rounded-xl text-left transition-all hover:-translate-y-0.5 glass"
                  onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(201,168,76,0.3)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.09)'}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(201,168,76,0.1)' }}>
                    <p.icon size={15} color="#C9A84C" />
                  </div>
                  <span className="text-white/60 text-sm">{p.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m, i) => <Bubble key={i} msg={m} />)}

        {/* Suggestion chips after response */}
        {showChips && messages.length > 1 && !loading && (
          <div className="flex flex-wrap gap-2 mt-2 mb-4">
            {CHIPS.map(c => (
              <button key={c} onClick={() => sendMessage(c)}
                className="text-xs px-3 py-1.5 rounded-full text-white/45 hover:text-[#C9A84C] transition-all glass"
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(201,168,76,0.3)'; e.currentTarget.style.background = 'rgba(201,168,76,0.06)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.09)'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)' }}>
                {c}
              </button>
            ))}
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Bottom input */}
      <div className="px-4 sm:px-8 pb-5 max-w-4xl w-full mx-auto">
        <InputBar
          input={input} setInput={setInput}
          onSend={sendMessage} onKey={handleKey}
          loading={loading} ref={inputRef} large
        />
        <p className="text-center text-white/18 text-xs mt-2">
          Voyage AI may make mistakes. Verify important details before booking.
        </p>
      </div>
    </div>
  )
}

// ── Input Bar ────────────────────────────────────────────────────────────────
const InputBar = React.forwardRef(function InputBar(
  { input, setInput, onSend, onKey, loading, large }, ref
) {
  return (
    <div className="flex gap-2 items-end" style={{ padding: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
      <textarea
        ref={ref}
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={onKey}
        placeholder={
          large
            ? "Ask anything — 'Plan 10 days in Japan under ₹1.5L' · 'All transport Chennai to Ongole' · 'Best time to visit Maldives'…"
            : "Ask Voyage AI anything about travel…"
        }
        rows={large ? 2 : 1}
        className="flex-1 resize-none input-field text-sm leading-relaxed"
        style={{ fontFamily: 'Inter,sans-serif', paddingTop: large ? 10 : 8, paddingBottom: large ? 10 : 8 }}
      />
      <button
        onClick={() => onSend()}
        disabled={!input.trim() || loading}
        className="flex items-center justify-center flex-shrink-0 rounded-xl transition-all disabled:opacity-40"
        style={{ width: 42, height: 42, background: 'linear-gradient(135deg,#C9A84C,#E8C97A)', border: 'none', cursor: 'pointer' }}>
        {loading
          ? <div style={{ width: 16, height: 16, border: '2px solid rgba(0,0,0,0.3)', borderTopColor: '#000', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
          : <Send size={16} color="#000" />
        }
      </button>
    </div>
  )
})
