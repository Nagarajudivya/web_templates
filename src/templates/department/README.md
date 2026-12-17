# `src/templates/department/` — Multi-Industry Department Website Renderer

## 1. Purpose
Provides a clean, configuration-driven website engine rendering full live pages under `/sites/:deptSlug` for all **7 non-dental categories** without duplicating React components for each industry.

## 2. Files
- `departmentConfigs.js` — Complete Hyderabad (Dilsukhnagar Metro corridor) configurations for `kindergartens`, `orthopaedic-clinics`, `schools`, `restaurants`, `hotels`, `hospitals`, and `colleges`. Uses dedicated `.jpg` previews plus industry-matched 3D SVGs from `src/assets/departments/`.
- `DepartmentSiteRoute.jsx` — Reads `:deptSlug` via `useParams()`, looks up `departmentConfigs[deptSlug]`, renders `DepartmentSiteApp` or a `Department template not found` fallback.
- `DepartmentSiteApp.jsx` & `DepartmentSite.module.css` — Renders hero, about, services, photo gallery (with `GalleryLightbox`), team cards, testimonials, Dilsukhnagar contact + Google Maps link, WhatsApp enquiry form, and `DemoTopBar`.

## 3. Dependencies
- `react-router-dom`, `../../shared/utils/themeToCssVars.js`, `../../shared/components/DemoTopBar.jsx`, `../dental/clinic-fresh/components/GalleryLightbox.jsx`, `../dental/shared/DentalIcon.jsx`.

## 4. Extending or Modifying
To add a new department site, add a slug key to `departmentConfigs.js` (e.g., `'pharmacies'`) and update `primaryDemoPath` in `src/gallery/data/categories.js`.

## 5. Related Folders
- [../README.md](../README.md) · [../../gallery/README.md](../../gallery/README.md)
