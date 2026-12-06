# AGENTS.md — CampusMate Development Guide

This file defines the project rules, technology stack, coding standards, and development instructions for AI agents and contributors working on **CampusMate**.

---

## 1. Project Scope & Rules

1. **MVP Focus:** Build only the **Assiut University Campus Events Map** prototype.
2. **Strict Constraints:**
   - Do **not** add authentication, user accounts, databases, backend APIs, payments, or admin dashboards.
   - Do **not** implement future-phase features (QR attendance, indoor navigation, AI smart assistant, exam location services).
3. **Location & Data Accuracy Rules:**
   - **Never invent real venue coordinates.** Do not guess latitude/longitude values for Assiut University buildings.
   - **Clearly distinguish verified vs. sample data.** Every event/venue record must include a status field (e.g., `locationStatus: "verified" | "sample-placeholder"`) and an optional source/note so users and developers know what is verified campus geometry vs. prototype sample data.
   - Only mark coordinates as `"verified"` if they were directly verified from OpenStreetMap or an official Assiut University source during development.

---

## 2. Technology Stack

- **Framework:** React + Vite + TypeScript
- **Mapping:** Leaflet (`leaflet` + `react-leaflet`) with OpenStreetMap tiles
- **Styling & Icons:** Tailwind CSS + `lucide-react`
- **Data Layer:** Local typed static data (`src/data/`)
- **Package Manager:** `npm`

> Do **not** switch to paid map SDKs (Google Maps, Mapbox) or introduce SSR frameworks (Next.js) for this prototype.

---

## 3. Coding Standards

- **TypeScript:** Keep `strict: true` enabled. Avoid `any`; model events, categories, colleges, and verification status with explicit types/unions in `src/types/`.
- **Component Structure:**
  - Keep components small, focused, and presentational where possible.
  - Extract reusable filtering/selection logic into custom hooks (e.g., `src/hooks/useEventFilters.ts`).
  - Derive filtered lists rather than duplicating state.
- **Suggested Directory Layout:**
  - `src/types/` — Domain types (`CampusEvent`, `College`, `EventCategory`, `LocationStatus`)
  - `src/data/` — Sample events and Assiut University campus configuration
  - `src/hooks/` — Filtering and map state hooks
  - `src/components/` — `CampusMap`, `FilterBar`, `EventDetailsPanel`, `EventMarker`
- **UI & Accessibility:**
  - Mobile-first responsive layout (map stays interactive; details panel adapts cleanly between desktop sidebar and mobile bottom sheet/card).
  - Use semantic HTML (`button`, `select`, `label`, `main`, `aside`) and descriptive `aria-label` attributes on icon-only controls.
  - Maintain clear visual contrast for category badges and status indicators.

---

## 4. Important Development Instructions

1. **Leaflet + Vite Compatibility:** Ensure `leaflet/dist/leaflet.css` is imported and marker icons are either custom SVG/DivIcons or properly resolved for Vite bundling (avoid broken default marker PNG paths).
2. **External Tile Handling:** OpenStreetMap tile requests require internet access in the browser. Handle tile loading errors gracefully without crashing the app, and include proper OpenStreetMap attribution.
3. **Verification Before Milestone Completion:**
   - Run TypeScript type-checking (`npx tsc --noEmit`) and production build (`npm run build`) after changes.
   - Verify desktop and mobile viewport layouts and all filter/marker interactions.
4. **Documentation Sync:** Keep `tasks.md` updated only as tasks are completed and verified. Do not mark a milestone done without verifying its completion criteria.
5. **Dependency Approval:** Before installing any additional dependency, explain why it is needed and wait for approval if it is not part of the approved tech stack.
6. **Post-Feature Verification & Reporting:** After implementing each feature, perform a relevant manual or automated check and report:
   - What was implemented.
   - What was tested.
   - Whether it passed.
   - Any known issues.
