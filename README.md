# Mortgage Lead Prospecting — Sharp Solutions 360

Frontend-only prototype of a USA mortgage broker lead discovery and prospecting dashboard.
Built on the existing stack: **TanStack Start + React 19 + TypeScript + Tailwind CSS v4**,
with **lucide-react**, **Recharts** and **SheetJS (xlsx)**. No new dependencies were added.

> **Demo data only.** All businesses are fictional. Phone numbers use the reserved
> `555-01XX` range and emails/websites use the reserved `.example` domain. Every record is
> marked *"Not verified — demo record"* in the UI and in Excel exports.

## Run it

```sh
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173 or :8080). `/` redirects to `/dashboard`.
`npm run dev` also regenerates `src/routeTree.gen.ts` automatically.

## Pages

| Route | What it does |
| --- | --- |
| `/dashboard` | 6 KPI cards, leads by month, status donut, acquisition trend, leads by state, recent leads, follow-up reminders, top states, activity feed |
| `/find-leads` | 13 search filters, quick presets, simulated search with a loading state, Map + list / Table / Map views, marker popups, list-to-marker highlighting |
| `/all-leads` | Full data table: search, filters, sorting, pagination, multi-select, bulk save, status and delete, Excel export |
| `/saved-leads` | Bookmarked prospects |
| `/hot-leads` | Leads at or above the Hot threshold |
| `/follow-ups` | Overdue / today / next 7 days / later, with reschedule and complete actions |
| `/reports` | Score distribution, pipeline, categories, website status, trend, states, team performance, and a multi-sheet report export |
| `/settings` | Scoring rules and points, Hot/Warm thresholds with a live preview, table and export preferences, blank Excel template, reset or clear data |

Click any lead to open the **details drawer**. From there you can edit business info, change the status, assign an employee, set a follow-up date, add tags and notes, log calls (outcomes update the status), view the score breakdown, see the mini map, save the lead or delete it.

## Excel export (`src/lib/excel-export.ts`)

Real `.xlsx` files are built in the browser with SheetJS:
- Export **all**, **filtered** (the current view) or **selected** leads from the "Export Excel" menu
- 25 columns in the order you specified, with headers, column widths and an autofilter
- Named sheets such as "All Leads", "Filtered Leads" and "Selected Leads", plus an "About This Export" sheet with the demo-data disclaimer
- A blank template with an "Instructions" sheet (Settings → Export preferences)

## Lead scoring (`src/lib/lead-scoring.ts`)

Default points: fewer than 10 reviews +20, rating below 4 +15, no website +20, outdated website +15,
incomplete profile +10, weak branding +10, public phone +10. The score is capped at 100.
Defaults are Hot ≥ 60 and Warm ≥ 35. You can change all of these in Settings.

## Map (`src/components/maps/LeadMap.tsx`)

The map is a small slippy map with no extra dependency. It uses free CARTO Positron tiles over OpenStreetMap data and needs no API key.
It supports drag, wheel and button zoom, fit-to-results, popups and selection sync.
Before production use, switch `TILE_URL` to a tile plan that allows commercial use, or swap in react-leaflet or Mapbox.

## Persistence (`src/lib/storage.ts`)

Leads, settings and activity are stored in **localStorage** under the `mlp.*` keys. This is
**not a database**: the data lives in one browser on one device and can be cleared at any time.

## Structure

```
src/
  routes/              file-based routes (one thin file per page)
  components/
    layout/            AppRoot (providers), AppShell (sidebar, header, drawer host)
    common/            UI primitives (ui.tsx) and toasts
    dashboard/         Dashboard, Reports, Settings pages
    leads/             Find Leads, tables, details drawer, export menu, follow-ups
    maps/              LeadMap
    charts/            Recharts components
  data/demo-leads.ts   deterministic fictional data generator
  lib/                 lead-scoring, storage, leads-store (React context), analytics, excel-export
  types/lead.ts
```

## Integrating real data later

Replace `generateDemoLeads()` with an API call and map the response to the `Lead` type. Set
`isDemo: false` and the real `dataSource` / `contactVerification` values.
The previous SerpApi scanner is still in the project (`src/lib/search.functions.ts` and the
unlinked `/legacy-scanner` route) for reference.
