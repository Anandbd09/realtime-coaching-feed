# ⚡ CoachFeed — Realtime Coaching Feed Platform

A production-grade realtime coaching/news feed application built with **Next.js 15**, **Node.js + Express**, **MongoDB**, **Redis**, and **Socket.IO**.

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────┐
│  Next.js 15 Client (port 3000)                      │
│  ┌──────────┐  ┌─────────────┐  ┌────────────────┐  │
│  │  Home /  │  │  /admin     │  │  Socket.IO     │  │
│  │  Feed    │  │  Post Form  │  │  Client Hook   │  │
│  └──────────┘  └─────────────┘  └────────────────┘  │
└────────────────────────┬────────────────────────────┘
                         │ HTTP + WebSocket
┌────────────────────────▼────────────────────────────┐
│  Express Server (port 5000)                         │
│  ┌──────────┐  ┌──────────┐  ┌────────────────────┐ │
│  │  Routes  │  │ Socket.IO│  │  Middleware         │ │
│  │  /feed   │  │ Manager  │  │  (CORS/Morgan/Rate) │ │
│  └────┬─────┘  └────┬─────┘  └────────────────────┘ │
│       │             │                                │
│  ┌────▼─────┐  ┌────▼──────┐                        │
│  │ Services │  │  emit     │                        │
│  │ (Feed +  │  │ "new-feed"│                        │
│  │  Cache)  │  └───────────┘                        │
└──┼──────────┼────────────────────────────────────────┘
   │          │
┌──▼──┐  ┌───▼───┐
│Redis│  │MongoDB│
│Cache│  │ DB    │
└─────┘  └───────┘
```

### Data Flow — GET /api/feed

```
Client → GET /api/feed
         ↓
    Redis cache?  ──YES──→ return cached (Cache HIT)
         ↓ NO
    MongoDB.find().sort()
         ↓
    Cache result in Redis (TTL: 60s)
         ↓
    Return JSON response (Cache MISS)
```

### Data Flow — POST /api/feed

```
Admin → POST /api/feed {title, description}
         ↓
    Validate input
         ↓
    Save to MongoDB
         ↓
    Invalidate Redis cache (feeds:*)
         ↓
    io.emit("new-feed", feed)  ←── all connected sockets
         ↓
    Return 201 created
```

---

## 📁 Project Structure

```
realtime-coaching-feed/
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.ts      # MongoDB connection
│   │   │   └── redis.ts         # Redis client + graceful fallback
│   │   ├── controllers/
│   │   │   └── feed.controller.ts
│   │   ├── routes/
│   │   │   └── feed.routes.ts   # Rate limiting per route
│   │   ├── services/
│   │   │   ├── cache.service.ts # Redis helper (get/set/del/pattern)
│   │   │   └── feed.service.ts  # Business logic + pagination
│   │   ├── models/
│   │   │   └── feed.model.ts    # Mongoose schema
│   │   ├── sockets/
│   │   │   └── socket.manager.ts # Socket.IO init + emit helpers
│   │   ├── middleware/
│   │   │   └── errorHandler.ts  # Global error handler + 404
│   │   ├── utils/
│   │   │   ├── logger.ts        # Winston logger
│   │   │   └── asyncWrapper.ts  # Express async error wrapper
│   │   ├── types/
│   │   │   └── index.ts         # TypeScript interfaces
│   │   └── server.ts            # Entry point
│   ├── Dockerfile
│   ├── package.json
│   └── tsconfig.json
│
├── client/
│   ├── app/
│   │   ├── layout.tsx           # Root layout + Toaster
│   │   ├── globals.css          # Custom fonts + CSS vars
│   │   ├── page.tsx             # Home: feed list + realtime
│   │   └── admin/
│   │       └── page.tsx         # Admin: create feed form
│   ├── components/
│   │   ├── FeedCard.tsx         # Feed card with live badge
│   │   ├── ConnectionStatus.tsx # WS connection indicator
│   │   ├── LoadingState.tsx     # Skeleton loaders
│   │   └── Navbar.tsx           # Navigation
│   ├── hooks/
│   │   ├── useSocket.ts         # Socket.IO with dedup + cleanup
│   │   └── useFeed.ts           # Feed state + pagination
│   ├── services/
│   │   └── api.ts               # Typed API layer
│   ├── lib/
│   │   └── socket.ts            # Socket.IO singleton client
│   ├── types/
│   │   └── index.ts             # TypeScript interfaces
│   ├── Dockerfile
│   ├── next.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── docker-compose.yml
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- MongoDB (local or Atlas)
- Redis (local or cloud)
- npm

### Option A — Local Dev (Recommended)

**1. Start infrastructure**

```bash
# Start MongoDB + Redis with Docker
docker run -d --name mongo -p 27017:27017 mongo:7
docker run -d --name redis -p 6379:6379 redis:7-alpine
```

**2. Setup & run the server**

```bash
cd server
npm install

# Configure environment
cp .env.example .env
# Edit .env as needed (defaults work for local dev)

npm run dev
```

**3. Setup & run the client**

```bash
cd client
npm install

# Configure environment
cp .env.local.example .env.local
# Edit .env.local as needed

npm run dev
```

**4. Open the app**

- 🖥️  Feed: http://localhost:3000
- 🔐  Admin: http://localhost:3000/admin
- 🩺  Health: http://localhost:5000/health

---

### Option B — Docker Compose (Full Stack)

```bash
# Clone and run everything
docker-compose up --build

# Open: http://localhost:3000
```

---

## 🌍 Environment Variables

### Server (`server/.env`)

| Variable | Default | Description |
|---|---|---|
| `PORT` | `5000` | Server port |
| `NODE_ENV` | `development` | Environment |
| `MONGODB_URI` | `mongodb://localhost:27017/coaching-feed` | MongoDB connection string |
| `REDIS_URL` | `redis://localhost:6379` | Redis connection string |
| `CLIENT_URL` | `http://localhost:3000` | CORS allowed origin |
| `CACHE_TTL` | `60` | Redis cache TTL in seconds |

### Client (`client/.env.local`)

| Variable | Default | Description |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | `http://localhost:5000` | Backend API URL |
| `NEXT_PUBLIC_SOCKET_URL` | `http://localhost:5000` | Socket.IO server URL |

---

## 📡 API Reference

### GET /api/feed

Fetch all feeds with pagination.

**Query params:**
- `page` (default: 1)
- `limit` (default: 20, max: 100)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "title": "Weekly Training Focus",
      "description": "This week we focus on...",
      "createdAt": "2024-01-15T10:00:00.000Z",
      "updatedAt": "2024-01-15T10:00:00.000Z"
    }
  ],
  "total": 42,
  "page": 1,
  "limit": 20,
  "totalPages": 3
}
```

**Cache behavior:**
- Cache HIT → returns Redis cached data (logged)
- Cache MISS → queries MongoDB, caches result (logged)
- Cache invalidated on new POST

---

### POST /api/feed

Create a new feed entry.

**Request body:**
```json
{
  "title": "Weekly Training Focus: Power & Speed",
  "description": "This week's session targets explosive power..."
}
```

**Response (201):**
```json
{
  "success": true,
  "data": { ... },
  "message": "Feed created successfully"
}
```

**Side effects:**
- Saves to MongoDB
- Invalidates Redis cache (pattern: `feeds:*`)
- Emits `new-feed` Socket.IO event to all clients

---

## 🔌 Socket.IO Events

| Event | Direction | Payload |
|---|---|---|
| `new-feed` | Server → All Clients | `Feed` object |
| `connect` | Client | — |
| `disconnect` | Client | reason string |
| `reconnect` | Client | attempt number |

---

## ⚡ Key Features

### Redis Graceful Degradation
If Redis is down, the app continues to work. Cache operations fail silently with warnings. MongoDB always serves as the source of truth.

### Duplicate Prevention
- Feed IDs tracked in a `Set` on both `useSocket` and `useFeed` hooks
- Socket listeners cleaned up on component unmount
- Singleton socket instance prevents duplicate connections

### Socket Reconnect Handling
- Auto-reconnect with exponential backoff (up to 10 attempts)
- UI shows reconnecting state
- Events re-subscribed after reconnect

### Pagination
- Server-side pagination with `page` + `limit`
- Separate Redis cache key per page (`feeds:page:1:limit:10`)
- Client-side "Load More" with dedup protection

### Rate Limiting
- GET /api/feed: 100 req/min
- POST /api/feed: 10 req/min

---

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 15, React 19, TypeScript, TailwindCSS |
| Backend | Node.js, Express, TypeScript |
| Database | MongoDB + Mongoose |
| Cache | Redis + ioredis |
| Realtime | Socket.IO v4 |
| Logging | Winston + Morgan |
| Rate Limiting | express-rate-limit |
| Container | Docker + Docker Compose |
| Fonts | DM Serif Display + DM Sans + JetBrains Mono |
