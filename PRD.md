# Product Requirements Document (PRD): CampusMate

## 1. Product Overview

**CampusMate** is a university-specific web platform designed for **Assiut University** students. Its primary goal is to help students discover campus events and visually locate their venues on an interactive campus map.

For this initial prototype, CampusMate focuses exclusively on a single core feature: the **Campus Events Map**.

---

## 2. Problem Statement

Information about events at Assiut University—such as student club workshops, academic seminars, cultural nights, and sports activities—is scattered across posters, messaging groups, and social media pages. Because campus spans many faculties, halls, and facilities, students often:
- Miss relevant events happening nearby.
- Struggle to identify which building or venue hosts an event.

Students need a single, lightweight map-first view to see what is happening across campus and where each event takes place.

---

## 3. Target Users

- **Primary Users (MVP):** Assiut University students (new and returning) browsing on mobile or desktop web browsers who want to quickly discover events and locate venues without creating an account.
- **Secondary Users (Future Phases):** Student clubs, faculty organizers, and university administrators.

---

## 4. MVP Requirements

The prototype is scoped to **one core feature (Campus Events Map)** with five core capabilities:
1. Display an interactive map centered on the Assiut University campus.
2. Show event locations on the map using markers.
3. Allow students to click any marker to view event details.
4. Support filtering events by **category** and **college**.
5. Run using structured **sample demonstration data** initially (no backend); sample events are illustrative placeholders and not real university events.

### Data & Location Integrity Rule
- **Verified Campus Center & Locations:** The Assiut University campus map center coordinates—and any location marked as verified—must come from a verified source (such as OpenStreetMap or an official Assiut University record) and must **never** be invented or guessed.
- **Verified vs. Sample Data Distinction:** Every venue and event entry in the prototype must explicitly indicate whether its location has been verified or is **sample/placeholder data** used only for prototyping.
- **Demonstration Events Only:** All sample events included in the prototype are strictly **demonstration data** for testing UI and map interactions, not real or official Assiut University event announcements.

---

## 5. Functional Requirements

| ID | Requirement | Description |
| :--- | :--- | :--- |
| **FR-1** | **Interactive University Map** | Render a pan-and-zoom map focused on Assiut University campus using verified campus center coordinates (never invented), including a control to reset the view back to the campus center. |
| **FR-2** | **Event Map Markers** | Display markers at event locations. Markers should be visually distinguishable by event category and highlight when selected. |
| **FR-3** | **Event Details View** | Clicking a marker opens a details panel (side panel on desktop, bottom drawer/card on mobile) showing title, category, college, venue name, date/time, organizer, short description, and whether the location is verified or sample data. |
| **FR-4** | **Category & College Filtering** | Provide filter controls for **Category** and **College**, plus a way to clear filters. Filtering updates visible map markers immediately and displays an empty state if no events match. |
| **FR-5** | **Sample Dataset** | Load demonstration events (explicitly presented as sample data, not real university events) and college/venue metadata from a local typed dataset with clear provenance flags (`verified` vs. `sample-placeholder`). |

---

## 6. Non-Functional Requirements

| ID | Category | Requirement |
| :--- | :--- | :--- |
| **NFR-1** | **Zero Friction** | Accessible immediately on load with no login or sign-up wall. |
| **NFR-2** | **Responsiveness** | Usable on both mobile phones and desktop screens without map controls obscuring content. |
| **NFR-3** | **Performance** | Client-side filtering updates markers instantaneously without page reloads. |
| **NFR-4** | **Simplicity & Tile Usage** | Runs entirely as a static frontend using public OpenStreetMap tile servers for zero-cost prototyping. Public OpenStreetMap tile servers have usage policies (including fair-use/rate limits and attribution requirements) and are not guaranteed to support unlimited production traffic. |
| **NFR-5** | **Maintainability** | Data types and filtering logic are decoupled from UI components so a backend API can replace sample data in future phases. |

---

## 7. Out-of-Scope Features

### Explicitly Excluded from MVP
- User authentication or profiles
- Backend server or database
- Admin dashboard or event submission/moderation forms
- Payment or ticketing systems

### Future Roadmap (Not Part of This MVP)
- QR attendance check-in
- Indoor building navigation
- AI smart assistant
- Exam location services
