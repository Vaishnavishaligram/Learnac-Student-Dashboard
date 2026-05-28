# Student Dashboard — LearnArc

A high-fidelity, dark-mode student dashboard built with **Next.js 14 (App Router)**, **Supabase**, **Tailwind CSS**, and **Framer Motion**.

---

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Set up Supabase

1. Create a free project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor → New Query** and paste the contents of `supabase-setup.sql`
3. Run the query to create the table and seed data

### 3. Configure environment variables

Copy `.env.local.example` to `.env.local`:
```bash
cp .env.local.example .env.local
```

Fill in your Supabase credentials from **Project Settings → API**:
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. Run the dev server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — it redirects to `/dashboard`.

---

## Project Structure

```
student-dashboard/
├── app/
│   ├── globals.css            # Global styles, skeleton animation, noise overlay
│   ├── layout.tsx             # Root layout with font config
│   ├── page.tsx               # Redirects to /dashboard
│   └── dashboard/
│       ├── page.tsx           # Server Component — fetches Supabase data + Suspense
│       └── loading.tsx        # Full-page skeleton (Next.js loading convention)
├── components/
│   └── dashboard/
│       ├── BentoGrid.tsx      # Main layout wrapper (sidebar + content grid)
│       ├── Sidebar.tsx        # Collapsible sidebar + mobile bottom nav
│       ├── HeroTile.tsx       # Welcome tile with streak indicator
│       ├── CourseCard.tsx     # Individual course card (3D tilt, progress bar)
│       ├── CoursesGrid.tsx    # Renders course cards array with error banner
│       ├── ActivityTile.tsx   # GitHub-style contribution heatmap
│       ├── StatsTile.tsx      # Achievements, quick stats, recommended tiles
│       ├── CoursesSkeleton.tsx # Skeleton loader for Suspense boundary
│       └── DashboardSkeleton.tsx # Full dashboard skeleton for loading.tsx
├── lib/
│   ├── supabase.ts            # Supabase client + getCourses() server function
│   └── utils.ts               # cn(), activity data generator, course colors
├── types/
│   └── index.ts               # Course, NavItem, ActivityDay types
├── supabase-setup.sql         # Run this in Supabase SQL Editor to bootstrap DB
├── tailwind.config.ts         # Custom tokens: colors, fonts, keyframes, shadows
└── .env.local.example         # Environment variable template
```

---

## Features

| Feature | Implementation |
|---|---|
| Dark mode bento grid | `grid-cols-4` responsive Tailwind layout |
| Collapsible sidebar | Framer Motion `animate={{ width }}` spring |
| Nav highlight | `layoutId="nav-highlight"` layout animation |
| Staggered card entrance | `delay: 0.4 + index * 0.1` on each card |
| 3D card tilt on hover | `useMotionValue` + `useTransform` + `useSpring` |
| Animated progress bar | `motion.div` from width `0%` → `progress%` |
| Contribution heatmap | Generated 365-day grid with level-based opacity |
| Supabase server fetch | `getCourses()` in RSC (no client bundle) |
| Suspense skeleton | `<Suspense fallback={<CoursesSkeleton />}>` |
| Graceful error fallback | Falls back to `MOCK_COURSES` with warning banner |
| Mobile bottom nav | Fixed bottom bar with `layoutId` highlight |

---

## Graceful Degradation

If Supabase is not configured, the dashboard **still works** using built-in mock data. A yellow warning banner appears to indicate offline mode.

---

## Tech Stack

- **Next.js 14** — App Router, Server Components, `loading.tsx`
- **Supabase** — PostgreSQL database, `@supabase/supabase-js`
- **Tailwind CSS** — Custom design tokens, responsive grid
- **Framer Motion** — Spring physics, layout animations, `layoutId`
- **Lucide React** — Dynamic icon rendering via `icon_name` field
- **TypeScript** — Full type safety across all components
