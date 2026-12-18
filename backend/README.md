# Nagar Backend

NestJS 11 REST API for **Nagar — Sarees & Stitches**, powered by in-memory stores (no external database required) with DTO validation and role-based access control.

## Tech Stack

- **Framework**: NestJS 11 & TypeScript
- **Validation**: `class-validator` & `class-transformer` via global `ValidationPipe`
- **Auth & RBAC**: HMAC-SHA256 Bearer tokens (`AuthGuard` + `RolesGuard` with `admin` and `employee` roles)
- **Storage**: In-memory seeded services (ready to swap for PostgreSQL/Prisma later)

## Setup & Scripts

1. Copy `.env.example` to `.env` if you want to customize environment variables:
   - `PORT=4000`
   - `CORS_ORIGIN=http://localhost:3000`
   - `AUTH_SECRET` (optional in local dev)

2. Install and run:

```bash
npm install
npm run start:dev   # Watch mode on http://localhost:4000/api
npm run build       # Compile TypeScript to dist/
npm run start:prod  # Run compiled dist/main.js
```

## API Endpoints (`/api`)

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Service health & storage mode |
| `POST` | `/api/auth/login` | Public | Returns `{ user, token }` (`admin` for `aarav@nagarboutique.example` / `admin@nagarboutique.example`, `employee` for any other email) |
| `GET` | `/api/auth/me` | Authenticated | Returns current user from Bearer token |
| `GET` | `/api/dashboard/overview` | Authenticated | Role-scoped overview (`admin` includes sales/expenses/transactions; `employee` omits financials) |
| `GET` | `/api/inventory` | Authenticated | Shop-owned stock summary, low-stock alerts, and customer-custody fabric |
| `GET` | `/api/inventory/movements` | Authenticated | Recent stock movements (supports `?q=` search) |
| `GET` | `/api/tailoring/jobs` | Authenticated | Tailoring jobs (`admin` sees all; `employee` sees assigned jobs; supports `?q=`) |
| `PATCH` | `/api/tailoring/jobs/:ref/status` | Authenticated | Update a tailoring job's status |
| `GET` | `/api/transactions` | Admin only | Retail sales, tailoring income, advances, and expenses (supports `?q=`) |
| `POST` | `/api/transactions` | Admin only | Record a new transaction entry |
| `POST` | `/api/enquiries` | Public | Submit a contact page enquiry |
| `GET` | `/api/enquiries` | Admin only | List submitted customer enquiries |
