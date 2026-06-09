# Verdé

The retail launchpad clean-beauty founders graduate from. Verdé gives independent
clean-beauty brands a credible first shelf — an editorial storefront, real
sell-through analytics, and first-party consumer data — without slotting fees or
volume minimums.

## Stack

- Backend: Node.js + Express (ESM), Prisma ORM, PostgreSQL, JWT auth
- Frontend: React + Vite, React Router, Tailwind CSS, Iconify
- Container: multi-stage Docker, served as one image (Express serves the built SPA)

## Features

- Skin-diagnostic quiz to personalized storefront matching products to skin type + concern
- Curated editorial storefront with founder storytelling and skin-match badges
- Brand sell-through dashboard — units sold, repeat rate, cart abandonment by skin type, revenue-share chart
- Quarterly trend-signal reports with locked/preview states
- Pop-up event playbook — $500 flat bookings, POS status, checklist
- Brand application — multi-step form with inline validation

## Quick start (one command)

Copy the example env, edit the secrets, then bring the stack up:

    cp .env.example .env
    docker compose up --build

The app runs at http://localhost:4000 (Express serves both the API at /api/* and
the built React app). PostgreSQL runs in the "db" service; on first boot the
container applies Prisma migrations and seeds demo data.

### Demo brand account

    email:    founder@evergreenbotanics.com
    password: demo1234

Sign in to view the seeded sell-through dashboard, trend reports, and pop-up bookings.

## Local development

Backend:

    cd backend
    cp .env.example .env
    npm install
    npx prisma migrate dev
    node prisma/seed.js
    npm run dev

Frontend (separate terminal):

    cd frontend
    npm install
    npm run dev

The Vite dev server runs at http://localhost:5173 and proxies /api to :4000.

## Environment variables

| Variable            | Used by      | Description                    |
| ------------------- | ------------ | ------------------------------ |
| DATABASE_URL        | backend      | Postgres connection string     |
| JWT_SECRET          | backend      | Secret for signing auth tokens |
| POSTGRES_USER       | db / compose | Database user                  |
| POSTGRES_PASSWORD   | db / compose | Database password              |
| POSTGRES_DB         | db / compose | Database name                  |
| PORT                | backend      | API/SPA port (default 4000)    |

## Notes on integrations

The POS terminal status and downloadable trend reports are shown as Demo /
preview states in the UI — they reflect seeded sample data, not a live POS or a
generated PDF, and are labelled as such in the interface.