# Serendib Escapes - Travel Agency Web Application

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

## Database Migrations (Alembic)

Once PostgreSQL is running and `DATABASE_URL` is set in `backend/.env`:

```bash
cd backend

# Generate a new migration
alembic revision --autogenerate -m "initial_schema"

# Apply migrations
alembic upgrade head
```

---

## Design Principles

- **Separation of Concerns**: Completely independent frontend and backend services.
- **Server Components by Default**: The Next.js frontend defaults to React Server Components with Client Components used only where interactivity is required.
- **Async Database Architecture**: Asynchronous SQLAlchemy 2 with asyncpg driver and connection pooling.
- **SEO & Performance First**: Semantic markup, open graph metadata, auto-generated sitemap/robots, and zero external layout shifts.
