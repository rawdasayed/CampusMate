# tasks.md — CampusMate Implementation Plan

This plan breaks the **CampusMate (Assiut University Campus Events Map)** prototype into four lean milestones.

---

## Milestone 1: Project Setup & Sample Assiut University Data ✅ (Completed)

### Tasks
1. [x] Initialize a Vite + React + TypeScript project in the repository root.
2. [x] Install and configure Tailwind CSS, `lucide-react`, `leaflet`, and `react-leaflet` (plus `@types/leaflet`).
3. [x] Create the folder structure: `src/types/`, `src/data/`, `src/hooks/`, `src/components/`.
4. [x] Define domain types in `src/types/event.ts`:
   - `EventCategory` (e.g., Tech, Academic, Cultural, Sports, Career)
   - `College` (Assiut University faculties + University-Wide)
   - `LocationStatus` (`"verified"` | `"sample-placeholder"`)
   - `CampusEvent` (id, title, category, college, venueName, dateTime, organizer, description, coordinates, locationStatus, locationNote)
5. [x] Look up the Assiut University campus center from OpenStreetMap during implementation (do not invent coordinates) and create `src/data/events.ts` with sample events clearly labeled as verified or `sample-placeholder`.

### Completion Criteria
- [x] App starts locally via `npm run dev` without errors.
- [x] `npx tsc --noEmit` passes with zero errors.
- [x] Sample dataset compiles and explicitly distinguishes verified locations from `sample-placeholder` data.

---

## Milestone 2: Interactive Campus Map & Markers ✅ (Completed)

### Tasks
1. [x] Create `CampusMap` component using `MapContainer`, `TileLayer` (OpenStreetMap with attribution), and zoom/pan controls centered on Assiut University.
2. [x] Add a "Reset Campus View" control button to recenter the map on Assiut University.
3. [x] Render event markers using custom category-styled markers (e.g., Leaflet `DivIcon` or SVG markers) so default marker assets never break in Vite.
4. [x] Highlight the currently selected marker and display a lightweight hover tooltip with event title.
5. [x] Add graceful error/fallback UI if OpenStreetMap tiles fail to load.

### Completion Criteria
- [x] Interactive map displays the Assiut University campus area.
- [x] All sample events appear as category-styled markers on the map.
- [x] Clicking a marker highlights it and updates selected-event state.
- [x] Reset-view button recenters the map reliably.

---

## Milestone 3: Filtering & Event Details View ✅ (Completed)

### Tasks
1. [x] Implement `useEventFilters` hook to filter events by `category` and `college` (supporting "All" defaults and combined filters) and provide a `resetFilters` action.
2. [x] Build `FilterBar` component with:
   - Category filter control
   - College filter control
   - Visible event count indicator
   - "Clear filters" button (shown when filters are active)
   - Compact empty-state banner when zero events match
3. [x] Build `EventDetailsPanel` component showing:
   - Title, category badge, and college
   - Venue name + visible `Verified Location` or `Sample Placeholder Location` badge
   - Date/time, organizer, and description
   - Close button to deselect the marker
4. [x] Sync map view with marker selection (pan/fly smoothly to the selected event if needed) and clear selection if active filters hide the currently selected event.

### Completion Criteria
- [x] Filtering by category, college, or both immediately updates markers on the map.
- [x] Clicking any marker displays full event and venue details in `EventDetailsPanel`.
- [x] Zero-match filter combinations show a clear empty state with a reset option.

---

## Milestone 4: Responsive Polish & Verification

### Tasks
1. Refine responsive layout:
   - Desktop: full-height map with floating/top filter bar and side details panel.
   - Mobile: compact filter controls and bottom sheet/card for event details with large touch targets.
2. Review accessibility: keyboard navigation for filters and close/reset buttons, `aria-label` attributes, and readable color contrast.
3. Run `npx tsc --noEmit` and `npm run build` to verify clean compilation and bundling.
4. Add a concise `README.md` with local setup instructions, tech stack summary, and note about verified vs. sample data.

### Completion Criteria
- `npx tsc --noEmit` and `npm run build` succeed with zero errors.
- Manual check confirms all 5 MVP requirements work cleanly on both desktop and mobile viewports.
- No out-of-scope features (auth, backend, payments, admin, future-phase items) are present.
