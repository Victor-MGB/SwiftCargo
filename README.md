# SwiftCargo

A logistics tracking platform where **every shipment is confirmed and moved by a real admin**, not automated systems. Clients place orders or receive a tracking code from admin, and follow their parcel on a map that only updates once admin approves the change. Payments happen off-platform (WhatsApp / Telegram); this site handles ordering, tracking, and communication of status.

---

## What's in this project

- **`backend/`** — Node.js + Express + MongoDB API. Handles auth, products, orders, the approval workflow, map/location updates, payment proof review, and in-app notifications.
- **`frontend/`** — React + Vite + Tailwind CSS site. Public storefront/landing pages, client dashboard, and admin dashboard.

Both must run at the same time for the app to work — the frontend talks to the backend over `/api`.

---

## 1. Prerequisites

Install these on your machine before starting:

1. **Node.js** version 18 or newer — [nodejs.org](https://nodejs.org)
2. **MongoDB** — either:
   - Install MongoDB Community Edition locally ([instructions](https://www.mongodb.com/docs/manual/installation/)), **or**
   - Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) (cloud-hosted, no local install) and copy its connection string

You do **not** need any other API key. The map uses OpenStreetMap's free tile and search service — no signup, no billing.

---

## 2. Backend setup

Open a terminal in the `backend` folder:

```bash
cd backend
npm install
```

Copy the example environment file and fill in your own values:

```bash
cp .env.example .env
```

Open `.env` and edit:

```
PORT=5000
NODE_ENV=development

# If using local MongoDB, leave as is.
# If using MongoDB Atlas, paste your connection string here instead.
MONGO_URI=mongodb://127.0.0.1:27017/swiftcargo

# Replace with any long random string (used to sign login sessions)
JWT_SECRET=change_this_to_a_long_random_string
JWT_EXPIRES_IN=7d

CLIENT_ORIGIN=http://localhost:5173

# The very first admin account - change the password before running the seed script
SEED_ADMIN_NAME=Admin
SEED_ADMIN_EMAIL=admin@swiftcargo.com
SEED_ADMIN_PASSWORD=change_this_password
```

Make sure MongoDB is running (if local):

```bash
# macOS with Homebrew:
brew services start mongodb-community

# Or run it directly:
mongod
```

Create your first admin account (one-time step):

```bash
npm run seed:admin
```

This prints the admin email/password to the terminal — use it to log in later. **Change this password after your first login isn't built into the UI (no forgot-password flow, as requested) — to change it, re-run the seed script with a new `SEED_ADMIN_PASSWORD` after manually deleting the old admin from the database, or add a password field manually in MongoDB.**

Start the backend:

```bash
npm run dev
```

You should see:

```
MongoDB connected: 127.0.0.1
SwiftCargo API running on http://localhost:5000
```

Leave this terminal running.

---

## 3. Frontend setup

Open a **second terminal** in the `frontend` folder:

```bash
cd frontend
npm install
npm run dev
```

You should see Vite print a local URL, typically:

```
Local: http://localhost:5173/
```

Open that URL in your browser. The frontend automatically proxies `/api` requests to the backend on port 5000 (configured in `vite.config.js`), so both servers need to be running.

---

## 4. Using the app

### As a visitor (no account)
- Browse the landing page, "Services" (storefront), About, Contact
- Enter a tracking code in the tracking box to see shipment status — works for codes admin generated for guests, or codes from your own orders

### As a registered client
1. Register an account (`/register`)
2. Browse goods under "Services," add to cart, checkout with your shipping details
3. Your order appears in your dashboard as **Pending approval**
4. Pay admin via WhatsApp/Telegram (arranged outside the site), then upload your payment proof screenshot from the order detail page in your dashboard
5. Once admin approves the order and confirms payment, you'll see status updates and a live map location for your parcel
6. In-app notifications (bell icon, top right) alert you to every status/location change — no email or SMS involved

### As admin
1. Log in with the seeded admin account
2. **Products** — post goods for sale (image, name, description, price in USD) that appear on the public storefront
3. **Orders** — see every order (registered + guest) in one queue, filter by status
4. **Create guest order** — for clients who don't want an account: fill in their details and parcel info, generate a tracking code, and sudo kill -9 $(sudo lsof -t -i:5000)share it with them manually
5. Open any order to:
   - Change its status (pending → approved → in transit → delivered, or reject)
   - Review and approve/reject uploaded payment proofs
   - Search a location or click the map to propose a new parcel location — it stays **pending** until you explicitly approve it, at which point the client sees it
6. **Payment proofs** — a dedicated queue of all proofs awaiting review
7. **Clients** — see all registered clients and drill into their full order history

---

## 5. How the approval system works (important)

Nothing the client sees updates automatically. Every meaningful change goes through a pending → approved cycle:

- **New orders** (both cart checkout and guest-created) start as `pending_approval`. The client sees the order exists but no confirmed status.
- **Location/map updates**: when admin searches or clicks a new spot on the map, it's saved as a *pending* location update. The client's map keeps showing the last *approved* location until admin explicitly clicks "Approve" on the new one.
- **Payment proofs**: client uploads a screenshot, admin reviews it and approves or rejects — this also flips the order status accordingly.

This mirrors exactly how you described the business running: admin verifies everything manually (through outside conversations on WhatsApp/Telegram) before anything becomes visible or official on the site.

---

## 6. Project structure

```
swiftcargo/
├── backend/
│   ├── src/
│   │   ├── config/          MongoDB connection
│   │   ├── models/          User, Product, Order, LocationUpdate, PaymentProof, Notification
│   │   ├── controllers/     Business logic for each resource
│   │   ├── routes/          Express route definitions
│   │   ├── middleware/      Auth (JWT) and role checks
│   │   ├── utils/           Tracking code generator, notifications, file uploads
│   │   ├── scripts/         One-time admin account seeder
│   │   ├── app.js           Express app setup
│   │   └── server.js        Entry point
│   ├── uploads/              Product images & payment proof screenshots (stored on disk)
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/              Axios calls grouped by resource
│   │   ├── components/       Layout, map, notifications, reusable UI
│   │   ├── context/          Auth, Cart, Notifications (React context)
│   │   ├── pages/
│   │   │   ├── public/       Landing, About, Contact, Services, Cart, Checkout, Login, Register, Track
│   │   │   ├── client/       Client dashboard pages
│   │   │   └── admin/        Admin dashboard pages
│   │   ├── App.jsx           All routes
│   │   └── main.jsx          Entry point
│   ├── index.html
│   └── package.json
│
└── docs/                     (space for any extra notes/specs you add later)
```

---

## 7. Design system reference

If you (or Claude Code) extend the UI, these tokens are already wired into `frontend/tailwind.config.js`:

| Token | Value | Use |
|---|---|---|
| `navy` | `#0F3D5E` | Primary brand color, headers, buttons |
| `accent` | `#F97316` | Call-to-action buttons, highlights |
| `surface` | `#F8FAFC` | Page background |
| `success` | `#22C55E` | Delivered/approved states |
| Font | Inter | Loaded via Google Fonts in `index.html` |
| Border radius | 10px (inputs/buttons), 16px (cards) | Tailwind `rounded-btn` / `rounded-input` / `rounded-card` |

Utility classes `.btn-primary`, `.btn-secondary`, `.card`, `.input-field`, `.label`, `.badge` are defined once in `frontend/src/index.css` — reuse these instead of rewriting styles per page.

---

## 8. Deployment notes (when you're ready to go live)

- **Backend**: any Node host works (Railway, Render, Fly.io, a VPS). Set the same environment variables from `.env` there. Make sure `CLIENT_ORIGIN` matches your deployed frontend URL.
- **Frontend**: `npm run build` produces a static `dist/` folder deployable to Vercel, Netlify, or any static host. Update the API base URL if the backend isn't on the same domain (currently the app assumes a `/api` proxy — for production you'll either serve both from the same domain/reverse proxy, or set an absolute API URL in `frontend/src/api/axios.js`).
- **File uploads**: product images and payment proofs are currently stored on local disk (`backend/uploads/`). On most hosting platforms this disk is *not persistent* across deploys — for production, consider swapping `multer`'s disk storage for a cloud storage bucket (S3, Cloudinary, etc.) if you outgrow local storage. Not required to get started.
- **MongoDB**: use MongoDB Atlas's free tier for a zero-maintenance production database.

---

## 9. What's intentionally not included

Per the original spec:
- No payment gateway integration — payments are arranged off-platform via WhatsApp/Telegram
- No forgot-password flow
- No external notification service (email/SMS/push) — notifications are in-app only, visible via the bell icon
- No live GPS tracking — the map reflects only what admin manually sets and approves

---

Questions about extending this (new fields, new statuses, additional pages) can go straight to Claude Code from inside this project folder — it already has the full context of the file structure above.
