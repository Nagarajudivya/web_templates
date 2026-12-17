# `src/templates/dental/clinic-fresh/` — Clean & Modern Dental Website

## 1. Purpose
Reference **Clean & Modern** dental clinic website (`BrightSmile Dental Care`) served at `/dental/clinic-fresh`. Built with a section-registry pattern so client customizations only require editing `config.js` and `data/clinicGallery.js`.

## 2. Folder Contents
- `ClinicFreshApp.jsx` — Template shell applying `themeToCssVars(clinicConfig.theme)`, rendering `DemoTopBar` (hidden when `?embed=1`), `Navbar`, active sections in config order via `sectionRegistry`, and `Footer`.
- `config.js` — Single source of truth for clinic name, tagline, Hyderabad Dilsukhnagar address, phone/WhatsApp, theme palette, hero stats, services, doctors, testimonials, and `sections` array.
- `sectionRegistry.js` — Maps section `type` strings (`hero`, `about`, `services`, `gallery`, `doctors`, `why`, `testimonials`, `appointment`, `contact`) to React components.
- [data/](./data/clinicGallery.js) — Exports `GALLERY_FILTERS` and 8 `CLINIC_GALLERY_ITEMS`.
- [components/](./components/README.md) — Section & modal UI components.
- [styles/](./styles/README.md) — Scoped CSS Modules (`ClinicFresh.module.css`, `sections.module.css`).
- [assets/](./assets/README.md) — Consultation photography, doctor portrait SVGs, and pastel 3D SVG illustrations.

## 3. Data Flow
`config.js` → `ClinicFreshApp.jsx` → maps `sections` through `sectionRegistry.js` → passes `{ section, clinic }` props to each section component.

## 4. Related Folders
- [../README.md](../README.md) · [../shared/README.md](../shared/README.md) · [../../../../docs/file-documentation/frontend/dental-clinic.md](../../../../docs/file-documentation/frontend/dental-clinic.md)
