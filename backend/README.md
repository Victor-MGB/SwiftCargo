# SwiftCargo — Logistics Tracking Platform (Backend API)

A production-style REST API for a **human-verified logistics tracking platform**. Clients order goods, pay off-platform (WhatsApp/Telegram), and follow their parcel on a live map — but nothing becomes visible to the client until a real admin explicitly approves it. Every status change, location update, and payment confirmation is manually verified and auditable.

> Frontend companion (React + Vite + Tailwind + Leaflet) lives in [`../frontend`](../frontend). This repo is the Node.js/Express/MongoDB API it talks to.

---

## Highlights

- **Full order lifecycle with human-in-the-loop approval** — orders flow `pending_approval → awaiting_payment → paid_pending_confirmation → approved → in_transit → delivered` (or `rejected`), and clients never see an unconfirmed state.
- **Dual checkout flows** — registered clients check out from a cart; admins can also create **guest orders** (with embedded guest details) for walk-in customers, unifying both into one admin queue.
- **Pending → approved location/map updates** — admins propose new parcel locations, approve them, and the client map only ever renders the last approved point. Full history is kept for auditing.
- **Payment-proof review workflow** — clients upload screenshots, admins approve/reject, and the order status advances automatically.
- **Role-based access control (JWT)** — `client` and `admin` roles enforced via reusable middleware.
- **In-app notification engine** — server-generated notifications (bell icon) with unread counts, fired from a central, failure-safe utility.
- **Snapshot-safe orders** — product name/price are snapshotted at checkout so historical orders stay accurate even if the catalog changes.
- **Recruiter-friendly engineering** — idempotent admin seeder, centralized error handling, MIME + size-validated uploads, collision-free tracking codes.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js ≥ 18 |
| Framework | Express |
| Database | MongoDB + Mongoose (ODM) |
| Auth | JSON Web Tokens (JWT) + bcryptjs (hashed passwords) |
| File uploads | Multer (disk storage, MIME whitelist, size limits) |
| Tracking codes | nanoid `customAlphabet` (collision-free, unambiguous alphabet) |
| Dev tooling | nodemon, morgan (request logging), dotenv, CORS |

---

## Architecture

Layered MVC-style structure with clean separation between routing, business logic, data access, and infrastructure concerns:

```
src/
├── config/          MongoDB connection (fails fast with clear errors)
├── models/          Mongoose schemas: User, Product, Order, LocationUpdate, PaymentProof, Notification
├── controllers/     Resource business logic (auth, orders, products, location, payment proofs, admin)
├── routes/          Express routers; per-resource + an /api/admin router guarded as a unit
├── middleware/      requireAuth (JWT verify) + requireAdmin (role gate)
├── utils/           tracking code generator, notification helper, multer upload config
├── scripts/         One-time admin seeder (safe to re-run, never duplicates)
├── app.js           Express app: CORS, JSON, logging, static uploads, central error/404 handlers
└── server.js        Entry point — connects to DB, then listens
```

Key design decisions:

- **"Pending until approved" rule** — the public `/api/track/:code` endpoint deliberately hides the real status and the latest unapproved location. An `isApproved` / `isOrderApproved` flag gates every piece of client-visible state, so unverified changes can never leak.
- **Order integrity** — line items store `nameSnapshot` / `priceSnapshot` at purchase time; totals are recomputed server-side from the database, never trusted from the client.
- **Guest orders** — a clientless order model with an embedded `guestDetails` subdocument keeps walk-in shipments in the same queue and tracking system as registered ones.
- **Safe notification layer** — one `notify()` helper used everywhere; it never throws, so a failed notification can't break the action that triggered it.
- **Idempotent seeding** — `npm run seed:admin` only creates an admin if the email doesn't already exist.
- **Fail-fast infrastructure** — `MONGO_URI`/DB connection errors exit the process with actionable messages instead of hanging.

---

## Features

**Clients**
- Register / log in (bcrypt-hashed passwords, JWT sessions)
- Browse storefront, add to cart, check out with shipping details
- Track parcels by code (public, no login required)
- Upload payment-proof screenshots
- Real-time in-app notifications on every status/location change

**Admins**
- Dashboard analytics: total clients, orders, pending approvals, pending payment proofs, orders in transit
- Product CRUD with image uploads (availability toggling)
- Unified order queue (registered + guest), status transitions with notes
- Guest order creation with generated tracking codes
- Map-based location updates with a pending → approve workflow
- Payment-proof review queue (approve/reject)
- Client directory with per-client order history

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env
#   edit MONGO_URI (local MongoDB or Atlas), JWT_SECRET, CLIENT_ORIGIN, SEED_ADMIN_*

# 3. Seed the first admin account (one-time, idempotent)
npm run seed:admin

# 4. Run (dev with auto-reload, or production)
npm run dev        # or: npm start
```

Health check: `GET http://localhost:5000/api/health` → `{ "status": "ok" }`

---

## API Overview

Base URL: `/api`

| Area | Endpoints |
|---|---|
| **Auth** | `POST /auth/register`, `POST /auth/login`, `GET /auth/me` |
| **Products** | `GET /products`, `GET /products/:id` (public) — full CRUD under `/admin/products` |
| **Orders (client)** | `POST /orders/checkout`, `GET /orders/mine`, `POST /orders/:orderId/payment-proof` |
| **Orders (admin)** | `GET/POST /admin/orders`, `GET /admin/orders/:id`, `PUT /admin/orders/:id/status` |
| **Tracking** | `GET /track/:code` (public, approved-only view) |
| **Location updates** | `GET/POST /admin/orders/:orderId/locations`, `PUT /admin/locations/:id/approve`, `DELETE /admin/locations/:id` |
| **Payment proofs** | `GET /admin/payment-proofs`, `PUT /admin/payment-proofs/:id/review` |
| **Notifications** | `GET /notifications`, `PUT /notifications/:id/read`, `PUT /notifications/read-all` |
| **Admin analytics** | `GET /admin/dashboard-stats`, `GET /admin/clients`, `GET /admin/clients/:id` |

See [`../docs/API_REFERENCE.md`](../docs/API_REFERENCE.md) for the full reference including the order-status state machine.

---

## Engineering Notes

- **Tracking codes** use an unambiguous alphabet (`ABCDEFGHJKLMNPQRSTUVWXYZ23456789` — no `0/O`, `1/I`) so they're easy to read back over the phone/WhatsApp, e.g. `SC-7K4P9QRT`. Collisions are checked at creation.
- **Uploads** are whitelisted to jpeg/png/webp/gif with per-context size limits (5MB products, 8MB payment proofs), routed to separate on-disk directories served statically.
- **Errors** funnel through a single central handler; the 404 handler returns JSON, keeping the API consistent.
- **Security** — passwords hashed with bcrypt (cost 10), JWT expiry configurable via env, deactivated users blocked at middleware, admin routes require both authentication *and* role authorization.
