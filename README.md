# Ceylon Asiri - Travel Agency Web Application

A production-ready full-stack monorepo for a premium inbound Sri Lankan tourism and luxury travel company.

## Architecture

The codebase has a clean separation between the user-facing web application and the API backend:

```text
travel-agency/
├── frontend/                  # Next.js App Router (TypeScript, Tailwind CSS, shadcn/ui)
│   ├── src/
│   │   ├── app/               # Routes, metadata, SEO (sitemap, robots)
│   │   ├── components/        # Reusable UI & common layout components
│   │   ├── config/            # Site and environment configuration
│   │   ├── hooks/             # Custom React hooks (e.g. useIsMobile)
│   │   ├── lib/               # Utility functions (cn, formatters, constants)
│   │   └── types/             # Domain and API TypeScript types
│   ├── .env.example           # Frontend environment template
│   └── package.json
└── backend/                   # Python FastAPI Backend (SQLAlchemy 2, Alembic, PostgreSQL)
    ├── app/
    │   ├── api/               # API routes, v1 endpoints, dependencies
    │   ├── core/              # App settings (Pydantic), security
    │   ├── db/                # Async session, Declarative Base, engine
    │   ├── models/            # SQLAlchemy 2 ORM models (Destinations, Tours, Inquiries)
    │   ├── schemas/           # Pydantic validation schemas
    │   ├── repositories/      # Generic async repository pattern
    │   ├── services/          # Business logic layer
    │   └── main.py            # FastAPI entrypoint, CORS & OpenAPI config
    ├── alembic/               # Async database migration environment
    ├── tests/                 # Pytest test suite (health check, root)
    ├── .env.example           # Backend environment template
    └── requirements.txt
```

---

## Getting Started

### 1. Frontend (Next.js)

```bash
cd frontend

# Install dependencies (if not already installed)
npm install

# Copy environment variables
cp .env.example .env.local

# Run the development server
npm run dev

# Run TypeScript type check
npm run typecheck

# Run linter
npm run lint

# Build for production
npm run build
```

- **Frontend App**: [http://localhost:3000](http://localhost:3000)

---

### 2. Backend (FastAPI & SQLAlchemy 2)

```bash
cd backend

# Create and activate a Python virtual environment
python -m venv .venv
# Windows:
.venv\Scripts\activate
# Linux/macOS:
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Copy environment variables
cp .env.example .env

# Run development server with auto-reload
uvicorn app.main:app --reload --port 8000

# Run automated tests
pytest
```

- **Interactive OpenAPI Documentation (Swagger UI)**: [http://localhost:8000/docs](http://localhost:8000/docs)
- **Alternative ReDoc UI**: [http://localhost:8000/redoc](http://localhost:8000/redoc)
- **API Health Check**: [http://localhost:8000/api/v1/health](http://localhost:8000/api/v1/health)

---

### Local enquiries without Docker

From the activated Python environment in `backend`, run `python dev.py` instead of the uvicorn command above. This starts FastAPI on 127.0.0.1:8000 and applies migrations to a separate, ignored `local-travel.db` file. It leaves your PostgreSQL configuration intact. From `frontend`, run `npm run dev -- --webpack --hostname localhost` and visit [the homepage](http://localhost:3000).

The inbox is available only to a terminal with database access. These commands list recent local enquiries, show a single message, and record a follow-up.

```powershell
python inbox.py --local
python inbox.py --local REFERENCE
python inbox.py --local REFERENCE --status contacted
```

Use the reference from the enquiry confirmation or list. Omit `--local` for the configured database. The status options are pending, contacted, quoted, confirmed and closed. Keep the database private. The website records requests for manual follow-up and does not confirm bookings or take payment.

The local launcher disables outgoing mail. For deployed environments, set the SMTP variables and INQUIRY_INBOX in the backend environment to enable separate guest and staff receipts over implicit TLS. Receipts run after the database commit. Check the inbox even if the mail service is unavailable. Apply request limits to the public enquiry endpoint before enabling mail.

### Content and public information

Set verified public details in `frontend/.env.local` using the keys in `frontend/.env.example`. Unset contact and social fields stay hidden. Set the production domain and API URL before building for deployment. Add approved testimonials to `frontend/src/data/reviews.ts`. Confirm routes, seasonal activities, supplier availability and terms before publishing.

Multi-day tours reference destination slugs for the map and related trips. Day tours live in `frontend/src/data/day-tours.ts` and activities in `frontend/src/data/experiences.ts`. Photo credits and licence links are on the [credits page](http://localhost:3000/credits).

## Database Migrations (Alembic)

Enquiries from the website are stored in PostgreSQL. With Docker Desktop running:

```bash
docker compose up -d db

cd backend
alembic upgrade head
```

You can also use your own PostgreSQL server by setting `DATABASE_URL` in `backend/.env`. Without a database the site still runs, but the enquiry form shows an error.

Read stored enquiries with:

```bash
docker compose exec db psql -U postgres -d travel_agency_db -c "select * from inquiries order by created_at desc;"
```

## Editing Content

Destinations, packages, day tours, blog posts, activities, vehicles and reviews live in `frontend/src/data/`. Company name and contact details are in `frontend/src/config/site.ts`.

---

## Design Principles

- **Separation of Concerns**: Completely independent frontend and backend services.
- **Server Components by Default**: The Next.js frontend defaults to React Server Components with Client Components used only where interactivity is required.
- **Async Database Architecture**: Asynchronous SQLAlchemy 2 with asyncpg driver and connection pooling.
- **SEO & Performance First**: Semantic markup, open graph metadata, auto-generated sitemap/robots, and zero external layout shifts.
