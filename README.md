# Dhaka Smart Bus Route Finder

A full-stack MERN application for searching bus routes across Dhaka, with a public
search UI (Google-Maps/Uber style) and an admin dashboard for managing buses,
routes, and stations.

## Stack

- **Frontend:** React (Vite), Tailwind CSS, Redux Toolkit, React Router, React
  Hook Form, Framer Motion, React Leaflet (OpenStreetMap), React Icons
- **Backend:** Node.js, Express, MongoDB/Mongoose, JWT auth, bcrypt, Multer +
  Cloudinary for image uploads, Helmet, Morgan, CORS

## Project Structure

```
dhaka-smart-bus/
├── backend/
│   ├── config/          # DB + Cloudinary config
│   ├── controllers/     # Route handlers (business logic)
│   ├── middlewares/     # auth, error handler, upload, asyncHandler
│   ├── models/          # Mongoose schemas
│   ├── routes/          # Express routers
│   ├── utils/           # ApiError, generateToken, seed script
│   ├── validators/      # express-validator chains
│   └── server.js
└── frontend/
    └── src/
        ├── components/  # Reusable UI (SearchForm, BusCard, RouteMap, ...)
        ├── pages/        # Route-level pages (Home, BusDetails, Admin*)
        ├── layouts/      # MainLayout, AdminLayout
        ├── redux/        # store + slices (auth, bus, ui)
        ├── services/     # Axios API wrappers
        ├── hooks/        # useDebounce
        ├── routes/       # AppRoutes, ProtectedRoute
        ├── constants/
        └── utils/
```

## How the search logic works

Every `Route` document stores an **ordered** array of stations (each with an
`order` index). When a user searches from Station A to Station B, the backend:

1. Finds every active bus whose route contains **both** stations.
2. Keeps only the buses where `order(A) < order(B)` — i.e. the bus actually
   travels in that direction.

See `backend/controllers/searchController.js` for the implementation.

## Getting Started

### 1. Backend

```bash
cd backend
cp .env.example .env     # then fill in MONGO_URI, JWT_SECRET, Cloudinary keys
npm install
npm run seed              # optional: creates sample stations/route/bus + admin
npm run dev                # starts on http://localhost:5000
```

Default seeded admin login: **admin@dhakabus.com / admin123** (change this
immediately in production).

Cloudinary keys are only required for bus image uploads — the app runs fine
without them if you skip image uploads.

### 2. Frontend

```bash
cd frontend
cp .env.example .env       # VITE_API_BASE_URL=http://localhost:5000/api
npm install
npm run dev                 # starts on http://localhost:5173
```

Visit `http://localhost:5173` for the public site, and
`http://localhost:5173/admin/login` for the admin dashboard.

## What's implemented

- Public: station-based search with autocomplete, swap button, bus result
  cards, bus details page with interactive Leaflet map (polyline + station
  markers + click-to-select current/prev/next station), favorites (tracked
  per-device via a local session id, no login required), dark mode.
- Admin: JWT-protected dashboard, full CRUD for Buses / Routes / Stations,
  ordered station picker for building routes, image upload for buses via
  Cloudinary, duplicate-name validation, role-based authorization scaffold
  (`admin` / `superadmin`).
- API: REST endpoints organized by controller, centralized error handling,
  rate limiting, Helmet + CORS, express-validator on auth routes.

## What you may want to extend

This scaffold covers the core product end-to-end and is meant to be a solid,
working starting point rather than every optional feature from the brief
fully polished (e.g. pagination/sorting/filtering UI controls, "nearby bus
stops" via geolocation, and search-history-driven "recent searches" UI are
stubbed on the backend — `/api/search/recent` and pagination params already
exist — but not yet wired into dedicated frontend UI). These are natural
next additions once you're running against real data.
