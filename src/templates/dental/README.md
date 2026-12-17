# `src/templates/dental/` — Dental Clinic Template Collection

## 1. Purpose
Houses **6 visually distinct, live Dental Clinic websites**, each localized around Dilsukhnagar Metro, Hyderabad (`500060`) with independent layouts, colour systems, and branding.

## 2. Subfolders
- [clinic-fresh/](./clinic-fresh/README.md) — **Clean & Modern** (`/dental/clinic-fresh`), `BrightSmile Dental Care`: modular section-registry design.
- `premium-luxury/` — **Premium & Luxury** (`/dental/premium-luxury`), `Aurelia Dental Atelier`: ivory & champagne-gold editorial studio.
- `friendly-family/` — **Friendly & Family** (`/dental/friendly-family`), `SunnyCare Family Dental`: coral-and-sage family practice with age tabs.
- `dark-premium/` — **Dark Premium** (`/dental/dark-premium`), `Obsidian Smile Lounge`: midnight obsidian & gold aesthetics lounge.
- `minimal-professional/` — **Minimal & Professional** (`/dental/minimal-professional`), `Veritas Dental Practice`: Swiss-grid monochrome clinical layout.
- `tech-futuristic/` — **Tech & Futuristic** (`/dental/tech-futuristic`), `NovaDent 3D Digital Clinic`: deep navy & cyan 3D scan workflow UI.
- [shared/](./shared/README.md) — Reusable dental gallery, SVG icon helper, and appointment form hook.

## 3. Connection to Overall Application
All 6 folders are lazy-loaded in `src/templates/registry.js` and rendered by `App.jsx` when users visit their `/dental/*` routes or preview them in `TemplatePreviewPage`.

## 4. Extending or Modifying
Add a new dental design as a sibling directory (e.g., `holistic-wellness/`), keep its config data in `config.js`, reuse `dental/shared/` helpers where appropriate, and register it in `src/templates/registry.js`.

## 5. Related Folders
- [../README.md](../README.md) · [../../shared/README.md](../../shared/README.md)
