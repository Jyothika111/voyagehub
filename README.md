# 🌍 VoyageHub — AI-Powered Full-Stack Travel Platform

> **Internship Project** · Full-Stack Developer  
> React 18 · Node.js · Express.js · Anthropic Claude AI · JWT · Tailwind CSS

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Setup environment
cp .env.example .env
# Edit .env and add your ANTHROPIC_API_KEY

# 3. Start both servers
npm run dev
```

- **Frontend:** http://localhost:5173  
- **Backend API:** http://localhost:3001

---

## 🔑 Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| 🏢 **Employee/Admin** | `admin@voyagehub.com` | `Admin@123` |
| 👤 **User** | Register via Sign In button | Your choice |

---

## ✨ Features

### User Features
- 🔐 JWT Auth — register, login, persistent sessions
- ✈️ Search & book Flights, Trains, Buses, Hotels, Packages, Cruises
- 🤖 Real AI chat with Claude — full streaming SSE responses
- 🗓 AI generates complete day-by-day itineraries
- 🚌 Transport comparison — all modes with costs, pros/cons, table
- 📍 Netflix-style destination carousel with real photos
- 📦 My Bookings dashboard — view, cancel, track spend
- 📋 Passenger details collection on booking

### Employee/Admin Features
- 👥 View ALL users with booking counts and spend
- 📊 View ALL bookings across all users — searchable, filterable
- 📈 Revenue dashboard — total, by type, confirmed vs cancelled
- ❌ Cancel any booking
- 🔍 Filter by booking type and status

### AI Features (Voyage AI)
- Real-time streaming responses via SSE
- Full trip itinerary generation
- Multi-modal transport comparison (Flights vs Trains vs Buses vs Road)
- Budget breakdowns in ₹
- Visa requirements, climate guide, packing tips
- Suggestion chips + quick start prompts
- Multi-turn conversation history

---

## 📁 Project Structure

```
voyagehub/
├── server/
│   ├── index.js              ← Express server (port 3001)
│   ├── db.js                 ← JSON file database
│   ├── middleware/auth.js     ← JWT middleware + RBAC
│   └── routes/
│       ├── auth.js           ← Register, Login, /me
│       ├── bookings.js       ← CRUD + admin routes
│       └── ai.js             ← Claude streaming + transport
├── src/
│   ├── App.jsx               ← Routes + protected routes
│   ├── lib/AuthContext.jsx   ← Global auth state
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── AuthModal.jsx
│   │   ├── AIAssistant.jsx   ← Full streaming chat
│   │   └── sections/
│   │       ├── Hero.jsx
│   │       ├── Destinations.jsx  ← Netflix carousel
│   │       └── Sections.jsx      ← Features, Packages, etc.
│   └── pages/
│       ├── Home.jsx
│       ├── AIPlanner.jsx
│       ├── BookingPage.jsx
│       ├── Dashboard.jsx
│       └── EmployeeDashboard.jsx
├── .env.example
├── package.json
├── vite.config.js
└── tailwind.config.js
```

---

## 🔌 API Reference

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | None | Register user |
| POST | `/api/auth/login` | None | Login → JWT |
| GET | `/api/auth/me` | JWT | Current user |
| POST | `/api/bookings` | User | Create booking |
| GET | `/api/bookings/my` | User | My bookings |
| DELETE | `/api/bookings/:id` | User/Staff | Cancel |
| GET | `/api/bookings/all` | **Employee** | All bookings |
| GET | `/api/bookings/users` | **Employee** | All users |
| GET | `/api/bookings/stats` | **Employee** | Dashboard stats |
| POST | `/api/ai/chat` | None | Streaming SSE chat |
| POST | `/api/ai/transport` | None | Transport comparison |
| POST | `/api/ai/quick-plan` | None | Quick trip plan |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Vite 5 |
| Styling | Tailwind CSS 3, custom glassmorphism design |
| AI | Anthropic Claude (claude-sonnet-4-6), SSE streaming |
| Backend | Node.js, Express.js 4 (ES Modules) |
| Auth | JWT (jsonwebtoken), bcryptjs |
| Database | JSON file persistence (no external DB needed) |
| Icons | Lucide React |
| Dev Tools | concurrently, nodemon |

---

## 🌍 Domain

**TravelTech** — AI-powered full-stack travel and tourism booking platform

---

*VoyageHub © 2026 — Built as an internship full-stack project*
