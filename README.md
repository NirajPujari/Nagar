# Nagar — Sarees & Stitches

Full-stack web application for **Nagar**, an in-store saree boutique and custom tailoring studio. Includes the public editorial website, staff login, and a role-based management workspace for both **Admin / Owner** and **Employee / Tailor** views.

## Repository Structure

```text
nagar/
├── frontend/   # Next.js 16 (App Router, Tailwind CSS v4, Motion, shadcn)
└── backend/    # NestJS 11 REST API (in-memory store, no database required)
```

- [Frontend Documentation](./frontend/README.md)
- [Backend Documentation](./backend/README.md)

## Quick Start

Run both apps in separate terminals:

### 1. Backend (NestJS API on `http://localhost:4000/api`)

```bash
cd backend
npm install
npm run start:dev
```

### 2. Frontend (Next.js App on `http://localhost:3000`)

```bash
cd frontend
npm install
npm run dev
```

## Staff Portal Demo Access (`/login`)

- **Admin / Owner view**: Sign in with `aarav@nagarboutique.example` or `admin@nagarboutique.example` (any non-empty password).
- **Employee / Tailor view**: Sign in with any other valid email (any non-empty password).

> **Note:** All store contact details, inventory counts, tailoring jobs, and INR amounts are illustrative mock data for demonstration.
