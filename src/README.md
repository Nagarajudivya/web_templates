# `src/` — React Frontend Source Root

## 1. Purpose
Root source directory containing the entire LocalCraft Templates React 19 application, marketplace gallery, reusable UI utilities, shared assets, and live industry website templates.

## 2. Responsibilities
- Bootstrap React and `BrowserRouter` into `#root`.
- Define top-level routes, error boundaries, and lazy code splitting.
- Separate marketplace showcase code (`gallery/`) from customer-ready website templates (`templates/`).

## 3. Important Files Inside
- `main.jsx` — Application entrypoint mounting `<BrowserRouter>` and `<App />`.
- `App.jsx` — Top-level routing (`/` -> gallery, `/categories/:categorySlug`, `/sites/:deptSlug`, `/templates/:slug`, `/dental/*`), `AppErrorBoundary`, `ScrollManager`, and `NotFoundPage`.
- `index.css` — Base CSS reset, typography (`system-ui`), `scroll-behavior: smooth`, and `prefers-reduced-motion` support.
- Folders: `assets/`, `gallery/`, `shared/`, `templates/`.

## 4. What Each File Does
- `main.jsx` loads `index.css` and renders `<App />` inside `<StrictMode>` + `<BrowserRouter>`.
- `App.jsx` imports static marketplace pages, lazily loads `DepartmentSiteRoute`, filters `templates` with `status === 'available'` for live `/dental/*` routes, and resets `AppErrorBoundary` whenever `pathname` changes.

## 5. How Files Interact
`index.html` loads `src/main.jsx` → mounts `App.jsx` → matches the current URL to `GalleryPage`, `CategoryGalleryPage`, `TemplatePreviewPage`, `DepartmentSiteRoute`, or one of the lazy dental app bundles.

## 6. Dependencies
- `react` (`^19.3.1`), `react-dom` (`^19.3.1`), `react-router-dom` (`^7.18.7`).

## 7. Connection to Overall Application
This folder compiles via Vite (`vite build`) into `dist/` and powers the complete browser experience on `http://localhost:5173` / `5174`.

## 8. Extending or Modifying
Add new global routes in `App.jsx` (prefer `React.lazy` for heavy template pages) and keep template-specific assets scoped to `templates/` rather than polluting `index.css`.

## 9. Related Folders
- [../README.md](../README.md) · [./gallery/README.md](./gallery/README.md) · [./shared/README.md](./shared/README.md) · [./templates/README.md](./templates/README.md)
