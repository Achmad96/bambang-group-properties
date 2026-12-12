# Bambang Group Properties

Web app for Bambang Group's boarding houses (*kost*) and rented homes (*kontrakan*) in Sukolilo and Wonokromo, Surabaya.

Prospective tenants can inspect each building in 3D, switch between floor cutaways and first-person interior views, browse real site photos, and message the owner directly on WhatsApp. From `/owner`, the property owner can edit room statuses, monthly rates, and the 3D building models themselves in the browser without touching code.

## Website Preview

The landing page lists all three properties with live available-unit counts, real site photography, district details, and an `ID` / `EN` language switch.

![Bambang Group homepage showing Surabaya boarding houses and mezzanine rentals](docs/screenshots/homepage.png)

## 3D Model Editor (`/owner`)

Signing into `/owner` opens the management console with two tabs: **Units & Settings** (quick availability toggles, rent/deposit edits, WhatsApp number, and address) and **3D Building Editor** (an in-browser studio for modifying the actual 3D geometry and furnishings).

![3D Building Editor showing the furniture catalog, interactive floor cutaway grid, and room inspector](docs/screenshots/3d-editor.png)

What can be edited in the studio:

- **Furniture catalog:** 54 household items across 6 categories (Bedroom, Living Room, Study & Desk, Kitchen & Dining, Bath & Laundry, Cooling & Decor). Click to place on any room floor, drag to reposition, or drop directly into the selected room.
- **Rooms & templates:** Add new rooms from 6 starter presets (Blank Room, Furnished Bedroom, Living Room, Kitchen & Dining, Bathroom, Balcony / Terrace), duplicate or delete rooms, and adjust dimensions (`width`, `depth`, `x`, `z`), floor materials (9 finishes), wall colors, solid/open/railing walls, and doors/windows/roster openings.
- **Building structure:** Configure floor count (1–4), floor height, lot dimensions, roof style and bounds (with auto-fit), and multi-floor staircases.
- **Viewport controls:** Switch between `3D` orbit, `Top Plan`, and `Walk` preview; slice by floor; toggle the architectural grid and snap spacing (`Free`, `0.1m`, `0.25m`, `0.5m`); undo/redo up to 40 steps (`Ctrl+Z` / `Ctrl+Y`), rotate (`R`), multi-place (`Shift`), or remove (`Del`).
- **Live persistence:** Clicking **Save 3D Model** validates and writes the updated spec to `data/properties.json` via `PUT /api/admin/properties/[id]/building`. Any property can also be reset back to its original blueprint from `src/data/seed-properties.ts`.

## 3D Viewer Results (`/properties/[slug]`)

Changes saved in the editor show up immediately on each property's public page.

### Exterior Dollhouse & Room Inspector

Orbit the full building, toggle Day/Evening lighting, and click any room to inspect its dimensions, photos, facilities, rent, deposit, Mamikos listing link, and a pre-filled WhatsApp link.

![Exterior 3D dollhouse view of Kontrakan Mezzanine Kost Harmoni alongside the room inspector](docs/screenshots/3d-viewer-exterior.png)

### Floor Cutaway & Live Availability

Slice any multi-story building floor by floor to inspect room layouts and furniture placement. Rentable rooms display color-coded availability badges (`Available`, `Occupied`, `Maintenance`) synced from the owner console.

![Floor 2 cutaway of Kost Achmad Raihan AC Wing showing furnished rooms and live availability badges](docs/screenshots/3d-viewer-cutaway.png)

### First-Person Interior Walkthrough

Click **Walk Inside** on any room to drop into an eye-level camera (`1.64m`), look around 360°, and move between connected rooms using clickable floor waypoints or `W / A / S / D`.

![First-person interior walkthrough inside the double-height living room of Kontrakan Mezzanine](docs/screenshots/3d-viewer-walkthrough.png)

## Seeded Properties

| Property | Type | Area | Route |
| --- | --- | --- | --- |
| Kontrakan Mezzanine — Kost Harmoni | Rented house (mezzanine) | Sukolilo, East Surabaya | `/properties/kost-harmoni-mezzanine-sukolilo` |
| Kost Achmad Raihan — Tipe AC | Boarding house (women) | Wonokromo, South Surabaya | `/properties/kost-achmad-raihan-ac-wonokromo` |
| Kost Achmad Raihan — Tipe Non-AC | Boarding house (men) | Wonokromo, South Surabaya | `/properties/kost-achmad-raihan-non-ac-wonokromo` |

## Stack & Project Structure

- **App:** Next.js 15 (App Router, Turbopack), React 19, TypeScript
- **3D Rendering:** Three.js, `@react-three/fiber`, `@react-three/drei`
- **UI:** Tailwind CSS v4, `lucide-react`
- **Storage:** Local JSON store (`data/properties.json`) behind Next.js Route Handlers, structured so the repository layer in `src/lib/property-store.ts` can be swapped to Postgres/Supabase later

```text
src/
├── app/
│   ├── page.tsx                              # Landing page & property catalog
│   ├── properties/[slug]/page.tsx            # Public 3D viewer & room inspector
│   ├── owner/page.tsx                        # Passcode-protected owner console & 3D editor
│   └── api/
│       ├── properties/                       # Public read endpoints
│       └── admin/                            # Auth, property settings, room status, 3D building save/reset
├── components/
│   ├── editor/                               # BuildingEditorClient, FurnitureCatalogPanel, RoomListPanel, InspectorPanel
│   └── three/                                # Property3DViewer, BuildingEditorViewport, BuildingScene, FurnitureMesh, CameraRig
├── data/seed-properties.ts                   # Default building blueprints & room definitions
└── lib/
    ├── furniture-catalog.ts                  # 54 furniture definitions & 6 room templates
    ├── property-store.ts                     # JSON persistence & seed validation
    └── i18n/                                 # Indonesian (id) & English (en) UI/property copy
data/properties.json                          # Runtime editable store
public/                                       # Real site photos per property
```

## Running Locally

Requires Node.js 20+ and `pnpm`.

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open `http://localhost:3000` for the public site and `http://localhost:3000/owner` for the owner console and 3D model editor.

### Environment Variables

Set in `.env.local` (see `.env.example`):

| Variable | Default | Purpose |
| --- | --- | --- |
| `ADMIN_PASSCODE` | `bambang2026` | Passcode required to sign into `/owner` and call `/api/admin/*` |

### Scripts

- `pnpm dev` — start local development server with Turbopack
- `pnpm build` — production build
- `pnpm start` — run production server
- `pnpm lint` — run Next.js ESLint checks

## Customizing Properties & Media

- **Interactive edits:** Use `/owner` to change room availability, pricing, WhatsApp contact numbers, or 3D building layouts; changes persist to `data/properties.json`.
- **Default blueprints:** Edit `src/data/seed-properties.ts` to change the baseline buildings or add new properties.
- **Site photography:** Replace or add images under `public/kontrakan-mezzanine/`, `public/kost-ac/`, and `public/kost-non-ac/`.
