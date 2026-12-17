# `src/templates/` — Template Registry & Business Website Demos

## 1. Purpose
Contains the central template metadata catalog (`registry.js`) plus all standalone business website implementations across Dental Clinics and other industries.

## 2. Responsibilities
- Register template metadata (`id`, `category`, `name`, `slug`, `path`, `previewPath`, `status`, `previewImage`, `previewHero`, lazy `component`) inside `registry.js`.
- House independent website experiences under `dental/` and `department/`.

## 3. Files & Subfolders
- `registry.js` — Central registry exporting `templates` (`15` items: 6 live dental designs + 9 concept showcases), `getTemplatesByCategory(categoryName)`, and `getTemplateBySlug(slug)`.
- [dental/](./dental/README.md) — 6 live Dental Clinic templates plus shared dental UI helpers (`dental/shared/`).
- [department/](./department/README.md) — Data-driven full website renderer (`DepartmentSiteApp.jsx`, `DepartmentSiteRoute.jsx`, `departmentConfigs.js`) powering live routes `/sites/:deptSlug` for Kindergartens, Orthopaedic Clinics, Schools, Restaurants, Hotels, Hospitals, and Colleges.

## 4. How Files Interact
`App.jsx` imports `registry.js` to register dynamic `<Route>` elements for every template with `status === 'available'` and lazy `component`, and registers `/sites/:deptSlug` via `DepartmentSiteRoute`. `GalleryPage`, `CategoryGalleryPage`, and `TemplatePreviewPage` also read `registry.js`.

## 5. Extending or Modifying
Add new entries in `registry.js` to expose templates in the category gallery and device preview workspace. Keep business-specific copy inside each template's `config.js` or `departmentConfigs.js`.

## 6. Related Folders
- [../README.md](../README.md) · [../gallery/README.md](../gallery/README.md) · [./dental/README.md](./dental/README.md) · [./department/README.md](./department/README.md)
