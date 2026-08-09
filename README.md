# Wayfare — Mini Travel Planner

A multi-page React + Vite travel planning app with a boarding-pass-inspired
design system, Framer Motion animations, and full dark mode support.

## Setup

```bash
npm install
npm run dev
```

Then open http://localhost:5173 — you'll land on the Auth screen; any
email/password submits and takes you straight into the app (Login and
Sign up are both simulated, no backend required).

## Routes

| Path         | Page              | Purpose                                    |
|--------------|-------------------|---------------------------------------------|
| `/`          | Auth              | Login / signup, animated tab switch          |
| `/dashboard` | Dashboard         | Hero + animated background + destination grid |
| `/itinerary` | ItineraryPlanner  | Day tabs, timeline, locations, notes         |
| `/settings`  | Settings          | Account fields, dark mode, preference toggles |

## Architecture

```
src/
  main.jsx              — app entry, wraps providers + router
  App.jsx                — route table + page-transition AnimatePresence
  index.css              — Tailwind layers + signature "perforation" motif
  context/
    ThemeContext.jsx     — dark/light mode, persisted to localStorage
    TripContext.jsx      — itinerary state: days, events, notes
  data/
    mockData.js           — seed destinations + seed itinerary
  components/
    layout/
      Navbar.jsx          — top nav with animated active-route pill
      PageTransition.jsx  — shared fade/slide wrapper for route changes
    dashboard/
      AnimatedBackground.jsx — ambient flight-path + drifting shapes
      DestinationCard.jsx    — image card, hover-lift, ticket code stamp
    itinerary/
      TimelineBlock.jsx  — single scheduled event on the vertical rail
      NoteInput.jsx       — inline click-to-edit note field
    ui/
      Button.jsx          — shared motion button, 4 variants
      Toggle.jsx           — animated switch used in Settings
  pages/
    Auth.jsx
    Dashboard.jsx
    ItineraryPlanner.jsx
    Settings.jsx
```

## State management

- **Theme** (`ThemeContext`): a single `theme` string in React state,
  synced to `localStorage` and toggled onto `<html class="dark">` so
  Tailwind's `dark:` variants apply app-wide. Read/write via `useTheme()`.
- **Itinerary** (`TripContext`): itinerary is a plain object keyed by day
  id → `{ label, date, events: [...] }`. `addEvent`, `updateNote`, and
  `removeEvent` all do immutable updates via `setItinerary`. This keeps
  the timeline, notes, and day tabs all reading from one source of truth,
  no prop drilling past the page level.
- **Local UI state** (form drafts, which day tab is active, note-editing
  toggle) stays in `useState` inside the component that owns it — it
  doesn't need to be global.

For a real backend, swap the `useState` initializers in `TripContext`
for a fetch on mount, and point `addEvent`/`updateNote`/`removeEvent`
at API calls (optimistic-update the local state, then reconcile).

## Design system

- **Palette**: deep teal (`teal-500` `#0E5F5D`) as primary, warm coral
  (`coral-500` `#FF6B4A`) as the accent/CTA color, sunny gold for small
  highlights, ivory/near-black for light/dark surfaces.
- **Type**: Fraunces (display/serif, headings) + Plus Jakarta Sans (body)
  + IBM Plex Mono (times, codes, dates) — the mono face is what gives the
  "boarding pass" feel to timestamps and destination codes.
- **Signature motif**: dashed "perforation" dividers and rounded ticket
  stubs, echoing a physical travel document, used consistently across
  destination cards and itinerary blocks instead of generic dividers.
- **Motion**: Framer Motion powers page transitions (`PageTransition.jsx`),
  the animated nav/tab pills (`layoutId`), card hover-lift, and the
  ambient dashboard background (a slow dashed flight path + drifting
  circles). All animation respects `prefers-reduced-motion` via a global
  CSS override in `index.css`.

## Extending

- Replace `mockData.js` with real API data — the shape is documented at
  the top of that file.
- Wire the Auth form to a real provider by replacing the `setTimeout` in
  `Auth.jsx`'s `handleSubmit`.
- Add a real map (Mapbox/Google Maps) inside `TimelineBlock.jsx` where
  the location line currently renders as plain text.
