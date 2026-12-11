# Bambang Group Properties — Interactive 3D Residential Showcase

An interactive 3D property showcase and owner management web application for boarding houses (*kost*) and rented homes (*kontrakan*).

## Tech Stack
- **Framework:** Next.js 15 (App Router, TypeScript)
- **3D Engine:** Three.js + React Three Fiber (`@react-three/fiber`, `@react-three/drei`)
- **Styling:** Tailwind CSS v4 + Lucide Icons
- **Data Layer:** Local JSON repository (`data/properties.json`) behind clean API routes—ready to swap to Supabase PostgreSQL when deploying to production.

## Key Features
- **Interactive 3D Dollhouse & Cutaway Mode:** Orbit the building, slice floor-by-floor (`Exterior`, `2F Cutaway`, `1F Cutaway`), toggle **Day / Evening** lighting, and inspect real-time color-coded room availability.
- **First-Person Interior Walkthrough:** Step inside any room at eye level (`1.64m`), drag to look 360°, click glowing floor waypoints or use `W / A / S / D` to walk across hallways, balconies, and stairs.
- **Room Inspector & Pre-filled WhatsApp CTA:** Inspect room dimensions, facilities, monthly rent, deposit, and photos, with a one-tap WhatsApp inquiry link pre-filled with the exact property and room.
- **Owner Admin Dashboard (`/admin`):** Sign in with your passcode (default demo passcode: `bambang2026`, configurable via `ADMIN_PASSCODE` in `.env.local`) to toggle room statuses, adjust prices/facilities, and update WhatsApp contact numbers—synced live to the 3D models.

## Running Locally
```bash
pnpm install
pnpm dev
```
Open [http://localhost:3000](http://localhost:3000).

## Customizing Your Real Properties
- Edit room layouts, dimensions, walls, openings, and furniture in `src/data/seed-properties.ts` (or live in `data/properties.json`).
- Replace the sample images in `public/images/` with real photos of your properties.
