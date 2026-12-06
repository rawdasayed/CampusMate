# CampusMate — Assiut University Events Map (MVP)

**CampusMate** is a lightweight, client-side web prototype designed to help **Assiut University** students discover campus events and locate their venues on an interactive map.

This MVP focuses strictly on one core feature: the **Campus Events Map**.

---

## Implemented MVP Features

- **Interactive Campus Map:** Pan-and-zoom map centered on Assiut University (`src/data/campus.ts`) using Leaflet and OpenStreetMap tiles, with a **Reset Campus View** control.
- **Category-Styled Event Markers:** Custom SVG map pins (`EventMarker`) with hover tooltips, keyboard focus & `Enter`/`Space` activation, and highlighted selection states.
- **Category & College Filtering:** Independent or combined filtering (`useEventFilters` + `FilterBar`) by event category (`Tech`, `Academic`, `Cultural`, `Sports`, `Career`) and Assiut University faculty/scope, live matching event count, **Clear filters**, and a zero-match empty state.
- **Event Details Panel:** Responsive `EventDetailsPanel` (right sidebar on desktop/tablet, bottom panel below the map on mobile, closable via Close button or `Escape`) showing title, description, college, venue, date/time, organizer, and location provenance badge.
- **Tile Error Fallback:** Non-blocking warning banner when OpenStreetMap background tiles fail to load so markers, filters, and details remain usable.

---

## Out-of-Scope / Future Features

Not included in this prototype:
- User authentication, accounts, backend APIs, databases, payments, or admin dashboards
- QR attendance check-in, indoor navigation, AI smart assistant, or exam location services

---

## Technology Stack

- **UI & Build:** React 19 + Vite 6 + TypeScript (`strict: true`)
- **Mapping:** Leaflet + React-Leaflet (`leaflet`, `react-leaflet`) with OpenStreetMap tiles
- **Styling & Icons:** Tailwind CSS 4 (`@tailwindcss/vite`) + `lucide-react`

---

## Project Structure

```text
src/
├── types/event.ts                  # CampusEvent, College, EventCategory, LocationStatus
├── data/
│   ├── campus.ts                   # Verified Assiut University campus center (OSM way/94168975)
│   └── events.ts                   # Sample demonstration events (sample-placeholder coordinates)
├── hooks/useEventFilters.ts        # Category & college filtering state and derived results
├── components/
│   ├── categoryStyles.ts           # Category colors and badge styling
│   ├── FilterBar.tsx               # Category/college selects, count, clear & empty-state UI
│   ├── CampusMap.tsx               # MapContainer, TileLayer, ResizeObserver, Reset View & error banner
│   ├── EventMarker.tsx             # Custom DivIcon marker, tooltip, and keyboard/click selection
│   └── EventDetailsPanel.tsx       # Responsive event details and location provenance panel
├── App.tsx                         # Root layout and selectedEventId coordination
├── main.tsx                        # React entry point
└── index.css                       # Tailwind CSS, Leaflet CSS, and focus styles
```

---

## Getting Started

### Prerequisites
- Node.js (v20+ recommended; verified with Node v22.23.3 and npm 10.9.9)

### Installation & Local Development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (default: `http://localhost:5173`).

> **Windows PowerShell note:** If `npm` fails due to a restricted PowerShell script execution policy, run `npm.cmd` / `npx.cmd`. If behind a corporate or system HTTPS proxy, set `NODE_OPTIONS=--use-system-ca` when installing npm packages.

### Type-Checking & Production Build

```bash
npx tsc --noEmit
npm run build
```

Production assets are output to `dist/`. You can preview the built bundle locally with `npm run preview`.

---

## Important Data & Tile Limitations

1. **Demonstration Events Only:** All events in `src/data/events.ts` are **sample demonstration placeholders** for testing UI and map interactions—they are **not** real or official Assiut University events.
2. **Verified Campus Center vs. Sample Coordinates:**
   - The campus map center in `src/data/campus.ts` (`27.1878419, 31.1700157`) is verified from OpenStreetMap (`way/94168975`).
   - All sample event coordinates in `src/data/events.ts` are explicitly marked `locationStatus: "sample-placeholder"` (prototype offsets around the campus center, **not** verified real building coordinates).
3. **OpenStreetMap Tile Usage:** The map uses public `tile.openstreetmap.org` servers, which require internet access, display mandatory attribution (`© OpenStreetMap contributors`), and are subject to OpenStreetMap's fair-use tile policies (not guaranteed for high-traffic production workloads).
