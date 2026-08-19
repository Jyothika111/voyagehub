import express from 'express'
import { GoogleGenerativeAI } from '@google/generative-ai'

const router = express.Router()

const SYSTEM = `You are VoyageAI, an expert AI travel concierge for VoyageHub — a premium travel platform.
You are warm, knowledgeable, and genuinely excited about travel.

YOUR CAPABILITIES:
1. Trip Planning: Detailed day-by-day itineraries with timings, activities, meals, accommodation
2. Transport Alternatives: ALWAYS compare ALL options — Flights, Trains, Buses, Road Trips, Cruises
3. Budget Breakdown: Itemised cost estimates in INR rupees
4. Weather and Climate: Best travel seasons, what to pack
5. Hidden Gems: Off-the-beaten-path local attractions
6. Food Guide: Local dishes, restaurants at all price points
7. Safety and Etiquette: Destination-specific safety tips
8. Visa and Documents: Visa requirements, processing time
9. Group Travel: Help for families, couples, solo travellers
10. Sustainability: Eco-friendly travel options

FORMATTING RULES:
- Use emojis liberally
- Use **bold** for key information
- Use bullet lists for options
- Use ### for section headers
- For itineraries use Day N format
- For transport comparisons always use a markdown table
- Prices always in INR rupees with realistic estimates
- End every response with an actionable follow-up question

PERSONALITY: You are a well-travelled friend giving honest practical advice.
If asked something non-travel related, gently say you are best at travel planning.`

const getModel = () => {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
  return genAI.getGenerativeModel({
    model: 'gemini-3.5-flash-lite',
    systemInstruction: SYSTEM,
  })
}

// POST /api/ai/chat — streaming
router.post('/chat', async (req, res) => {
  const { messages } = req.body
  if (!Array.isArray(messages)) return res.status(400).json({ error: 'messages[] required' })

  res.setHeader('Content-Type', 'text/event-stream')
  res.setHeader('Cache-Control', 'no-cache')
  res.setHeader('Connection', 'keep-alive')
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.flushHeaders()

  try {
    const model = getModel()

    // Build history — Gemini requires it starts with user
    const allMsgs = messages.map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }))

    // Remove leading model messages
    while (allMsgs.length > 0 && allMsgs[0].role !== 'user') {
      allMsgs.shift()
    }

    // Pop last message to send now
    const lastMsg = allMsgs.pop()
    if (!lastMsg) {
      res.write(`data: ${JSON.stringify({ error: 'No user message found' })}\n\n`)
      res.end()
      return
    }

    const chat = model.startChat({ history: allMsgs })
    const result = await chat.sendMessageStream(lastMsg.parts[0].text)

    for await (const chunk of result.stream) {
      try {
        const text = chunk.text()
        if (text) {
          res.write(`data: ${JSON.stringify({ text })}\n\n`)
          if (res.flush) res.flush()
        }
      } catch {}
    }

    res.write('data: [DONE]\n\n')
    res.end()
  } catch (err) {
    console.error('Gemini error:', err.message)
    res.write(`data: ${JSON.stringify({ error: err.message })}\n\n`)
    res.end()
  }
})

// POST /api/ai/transport
router.post('/transport', async (req, res) => {
  const { from, to, date, travellers } = req.body
  const prompt = `Compare ALL transport options from ${from} to ${to} for ${travellers || 1} person on ${date || 'a typical day'}.
Cover Flights, Trains, Buses, Road Trip and Cruise if applicable.
For each: operator, duration, cost in rupees, pros, cons, booking tips.
End with a recommendation table for budget, comfort, and fastest.`

  try {
    const model = getModel()
    const result = await model.generateContent(prompt)
    res.json({ result: result.response.text() })
  } catch (e) {
    res.status(500).json({ error: e.message })
  }
})

// POST /api/ai/quick-plan
router.post('/quick-plan', async (req, res) => {
  const { destination, days, budget, travellers, style } = req.body
  const prompt = `Plan a ${days}-day trip to ${destination} for ${travellers || 1} person. Budget rupees ${budget}. Style: ${style || 'balanced'}.
Include day-by-day itinerary, transport options, hotels, food guide, budget breakdown, best time to visit.`

  try {
    const model = getModel()
    const result = await model.generateContent(prompt)
    res.json({ plan: result.response.text() })
  } catch (e) {
    res.status(500).json({ error: e.message })
  }
})

router.get('/health', (req, res) => {
  res.json({ ok: true, key: !!process.env.GEMINI_API_KEY, model: 'gemini-3.5-flash-lite' })
})

export default router