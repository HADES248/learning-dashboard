# Learning Dashboard

A student learning dashboard built with Next.js App Router, Supabase, Tailwind CSS, and Framer Motion.

## Setup

1. Clone the repo
2. Copy `.env.example` to `.env.local` and fill in your Supabase credentials
3. Run `npm install`
4. Run `npm run dev`

## Architecture

**Server vs Client Split**

`CoursesGrid` is a React Server Component. It fetches course data directly from Supabase on the server using the environment variables. No API route is needed. The fetched data is passed as props to `CourseTile`, which is a Client Component because it uses Framer Motion animations and `useEffect` for the progress counter.

`Sidebar`, `HeroTile`, `ActivityTile`, and `CourseTile` are all Client Components since they require interactivity or animation.

**Suspense Boundary**

`CoursesGrid` is wrapped in a `<Suspense>` boundary in `page.tsx`. While the server fetch is in flight, React renders `SkeletonTile` as the fallback. The skeletons use a CSS `pulse-skeleton` animation that operates on `opacity` only, preventing any layout shifts.

**Animations**

All Framer Motion animations use `transform` (scale, translateY) and `opacity` exclusively. No `width`, `height`, or `top/left` properties are animated directly except for the progress bar width, which is a contained element that does not affect surrounding layout. Spring physics (`type: "spring"`) are used on all hover interactions. Staggered entrance is achieved via `delay` increments on each tile.

**Environment Variables**

Supabase credentials are stored in `.env.local` which is gitignored. The `.env.example` file documents which variables are required. Both variables are prefixed with `NEXT_PUBLIC_` because Supabase's anon key is safe to expose to the client, but the actual data fetching in `CoursesGrid` happens server-side.

## Deployment

Deploy to Vercel. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in the Vercel environment variables panel.