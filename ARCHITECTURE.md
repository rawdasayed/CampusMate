# CampusMate Architecture Diagram

CampusMate (MVP) is a purely client-side React + TypeScript application. It loads typed local sample data, applies in-memory category and college filters, renders markers on an interactive Leaflet map backed by OpenStreetMap tiles, and displays event details when a marker is selected.

## Component & Data Flow Diagram

```mermaid
flowchart TD
    User["Student Browser (Mobile / Desktop)"]

    subgraph AppShell["App State & Coordination"]
        State["UI State (selectedEventId, categoryFilter, collegeFilter)"]
        FilterHook["useEventFilters Hook"]
    end

    subgraph DataLayer["Static Data Layer (src/data)"]
        EventsData["Sample Events Dataset (events.ts)"]
        LocationMeta["Location Provenance Flag (verified vs sample-placeholder)"]
    end

    subgraph UIComponents["UI Components"]
        FilterBar["FilterBar (Category & College Controls)"]
        CampusMap["CampusMap (react-leaflet / Leaflet)"]
        DetailsPanel["EventDetailsPanel (Venue & Event Info)"]
    end

    OSM["OpenStreetMap Tile Server (External)"]

    User -->|"Selects category or college"| FilterBar
    User -->|"Clicks event marker"| CampusMap
    User -->|"Closes details or resets view"| DetailsPanel

    FilterBar -->|"Updates filter state"| State
    CampusMap -->|"Updates selectedEventId"| State
    DetailsPanel -->|"Clears selectedEventId"| State

    EventsData --> LocationMeta
    EventsData -->|"All campus events"| FilterHook
    State -->|"Active category & college"| FilterHook
    FilterHook -->|"filteredEvents"| CampusMap
    FilterHook -->|"Matching count"| FilterBar
    FilterHook -->|"Selected CampusEvent"| DetailsPanel

    CampusMap -->|"Requests map tiles (HTTPS)"| OSM
```

## Data Flow Summary

1. **Data Initialization:** `src/data/events.ts` provides a typed list of campus events, each tagged with whether its coordinates are `verified` or `sample-placeholder`.
2. **Filtering:** `useEventFilters` takes the full dataset plus the active `categoryFilter` and `collegeFilter` from `App` state and outputs `filteredEvents`.
3. **Map Rendering:** `CampusMap` renders a marker for each item in `filteredEvents` on top of OpenStreetMap tiles and highlights the marker matching `selectedEventId`.
4. **Event Inspection:** Clicking a marker sets `selectedEventId`, causing `EventDetailsPanel` to display that event's details and venue provenance.

## Future Extensibility (Post-MVP)

When moving beyond the prototype, `src/data/events.ts` can be replaced by an API client hook fetching live data from a backend service without changing `FilterBar`, `CampusMap`, or `EventDetailsPanel`.
