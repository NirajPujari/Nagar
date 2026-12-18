# Nagar Frontend

Next.js 16 App Router frontend for the **Nagar — Sarees & Stitches** public website and internal management workspace.

## Tech Stack

- **Framework**: Next.js 16.4.6 (App Router, Turbopack, Cache Components) & React 19
- **Styling**: Tailwind CSS v4, CSS custom properties (`--paper`, `--ink`, `--mustard`, `--mustard-tint`, `--mustard-deep`), shadcn / `@base-ui/react`
- **Typography**: `Cormorant Garamond` (editorial headings) & `Inter` (UI & body) via `next/font/google`
- **Animation & Icons**: `motion` (`motion/react` scroll progress, parallax, hover sheen, reduced-motion aware) & `lucide-react`

## Routes

| Route | Description |
| --- | --- |
| `/` | Public homepage (Hero, Collection edit, Services, Brand story, Tailoring process, Fabric journal, Testimonials, Visit invitation, FAQ) |
| `/services` | Filterable gallery (`All inspiration`, `Sarees`, `Blouses`, `Suits`, `Alterations`, `Tailoring`), service-in-focus, interactive service cards & detail modals |
| `/contact` | Store address, opening hours, enquiry form, visit guidance, and testimonials (mock contact details) |
| `/login` | Staff portal login routing to Admin or Employee workspace |
| `/management` | Role-aware dashboard (`?role=admin` for full store & financial overview; `?role=employee` for tailoring & workshop stock only) |
| `/employee` | Dedicated employee overview & `/employee/jobs` |

## Scripts

```bash
npm run dev     # Start Next.js dev server on http://localhost:3000
npm run build   # Production build & type-check
npm run start   # Serve production build
npm run lint    # Run ESLint
```
