# 🌿 Sentriq — Digital Wellness & Mindful Productivity Platform

A full-stack REST API with JWT authentication, role-based access control, and a **Japandi-styled** Next.js frontend for managing mindful daily rituals.

![Sentriq](https://img.shields.io/badge/stack-Node.js%20%7C%20Next.js%20%7C%20SQLite-7A8C6E?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-C4926A?style=flat-square)

---

## ✨ Features

### Backend
- 🔐 **JWT Authentication** — Access tokens (15min) + httpOnly cookie refresh tokens (7 days)
- 👥 **Role-Based Access Control** — `USER` and `ADMIN` roles with middleware guards
- 🌿 **Rituals CRUD** — Paginated, filterable by category & completion status
- ✅ **Zod Validation** — Structured 422 errors mapped to form fields
- 🛡️ **Security** — Helmet, CORS, rate limiting (20 req/15min on auth)
- 📖 **Swagger UI** — Full OpenAPI 3.0 docs at `/api/v1/docs`
- 🗄️ **Prisma + SQLite** — Zero-config database with seed data

### Frontend
- 🎨 **Japandi Design System** — Wabi-sabi cream, moss green, terracotta, mist blue palette
- 🌊 **Animated Landing Page** — Breathing hero, scroll-triggered fade-up reveals
- 🔒 **Protected Dashboard** — JWT-gated ritual CRUD with skeleton loaders
- 👤 **Admin Panel** — User management with inline role updates
- 🍞 **Toast Notifications** — API success/error feedback
- 🔄 **Auto Token Refresh** — Silent JWT refresh on 401

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm

### 1. Clone the repo
```bash
git clone https://github.com/Harsh101011/sentriq.git
cd sentriq
```

### 2. Start the Backend
```bash
cd backend
npm install
npx prisma migrate dev --name init
node prisma/seed.js     # Creates demo accounts & sample rituals
npm run dev             # → http://localhost:3001
```

### 3. Start the Frontend
```bash
cd frontend
npm install
npm run dev             # → http://localhost:3000
```

---

## 🌐 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/v1/auth/register` | — | Register new user |
| POST | `/api/v1/auth/login` | — | Login → JWT + refresh cookie |
| POST | `/api/v1/auth/refresh` | Cookie | Refresh access token |
| POST | `/api/v1/auth/logout` | — | Invalidate session |
| GET | `/api/v1/users/me` | Bearer | Get own profile |
| GET | `/api/v1/users` | Admin | List all users |
| PATCH | `/api/v1/users/:id/role` | Admin | Update user role |
| GET | `/api/v1/rituals` | Bearer | List rituals (paginated) |
| POST | `/api/v1/rituals` | Bearer | Create ritual |
| GET | `/api/v1/rituals/:id` | Bearer | Get ritual |
| PUT | `/api/v1/rituals/:id` | Bearer | Update ritual |
| DELETE | `/api/v1/rituals/:id` | Bearer | Delete ritual |
| GET | `/api/v1/docs` | — | Swagger UI |
| GET | `/api/v1/health` | — | Health check |

---

## 🧪 Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| User | `demo@sentriq.app` | `demo1234!` |
| Admin | `admin@sentriq.app` | `admin1234!` |

---

## 🏗️ Project Structure

```
sentriq/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma       # SQLite schema (User, Ritual, RefreshToken)
│   │   └── seed.js             # Demo data seeder
│   └── src/
│       ├── config/             # DB, JWT, Swagger config
│       ├── middleware/         # Auth, RBAC, error handler, rate limiter, validator
│       ├── modules/
│       │   ├── auth/           # Register, login, refresh, logout
│       │   ├── users/          # Profile, admin user management
│       │   └── rituals/        # Full CRUD with ownership enforcement
│       ├── utils/              # Response helpers, token helpers
│       ├── validators/         # Zod schemas
│       ├── app.js              # Express app setup
│       └── server.js           # HTTP server entry
└── frontend/
    ├── app/
    │   ├── page.js             # Japandi landing page
    │   ├── auth/login/         # Login with demo quick-fill
    │   ├── auth/register/      # Register with API error mapping
    │   ├── dashboard/          # Protected ritual CRUD dashboard
    │   └── admin/              # Admin user management panel
    ├── components/
    │   ├── RitualModal.js      # Create/edit modal
    │   └── Toaster.js          # Toast notification system
    └── lib/
        ├── api.js              # Axios client with auto-refresh interceptor
        └── auth.js             # Auth context provider
```

---

## 🎨 Design Philosophy

Inspired by **Japandi** — the fusion of Japanese *wabi-sabi* and Scandinavian *lagom*:

- **Ma (間)** — Negative space. Generous whitespace for breathing room.
- **Wabi-Sabi (侘寂)** — Imperfection. Progress over perfection.
- **Kinkou (均衡)** — Balance. Effort and rest in harmony.

**Fonts:** Cormorant Garamond (headings) + DM Sans (body)  
**Palette:** Stone cream · Charcoal ink · Moss green · Terracotta dust · Mist blue

---

## 🔒 Environment Variables

Create `backend/.env` (see `backend/.env.example`):

```env
DATABASE_URL="file:./dev.db"
JWT_ACCESS_SECRET="your-access-token-secret"
JWT_REFRESH_SECRET="your-refresh-token-secret"
PORT=3001
NODE_ENV=development
FRONTEND_URL="http://localhost:3000"
```

---

## 📄 License

MIT © 2024 Sentriq
