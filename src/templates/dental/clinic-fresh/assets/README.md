# `src/templates/dental/clinic-fresh/assets/` — Dental Media & Pastel 3D Illustrations

## 1. Purpose
Stores all local photographs, doctor portrait graphics, and pastel 3D SVG artwork specific to the dental templates—strictly isolated from other business categories.

## 2. Files
- **Photography:** `dental-hero.jpg` (friendly dentist consulting smiling patient).
- **Doctor Portraits:** `doctor-ananya.svg`, `doctor-rohan.svg`, `doctor-priya.svg`.
- **Pastel Clay-3D Studio SVGs (800x500, 16:10):**
  - `service-checkup.svg` (porcelain tooth + inspection mirror)
  - `service-cleaning.svg` (glossy clean tooth + aqua sparkles)
  - `service-aligners.svg` (aligned 3D teeth row + archwire brackets)
  - `service-implants.svg` (3D ceramic crown + ribbed implant post)
  - `gallery-smile-treatment.svg` (tilted glossy tooth + lilac whitening sparkles)
  - `gallery-kids-corner.svg` (parent & baby tooth + soft lilac heart)
  - `gallery-diagnostics.svg` (minimal frosted 3D diagnostic scan frame)
  - `gallery-sterilisation.svg` (3D hygiene shield with mint check seal)
  - `gallery-doctors-care.svg` (porcelain tooth + dental care cross medallion)
  - `dental-suite.svg` (minimal sunlit dental treatment chair)

## 3. Usage Rule
Import these assets via ES module `import` inside `config.js` / `clinicGallery.js` so Vite bundles and fingerprints them during `npm run build`. Do not share non-dental photos (`orthopaedic.jpg`, `kindergarten.jpg`) into dental components.

## 4. Related Folders
- [../README.md](../README.md) · [../../../../assets/](../../../../assets/)
