# `src/shared/components/` — Reusable UI Chrome

## 1. Purpose
Provides UI components reused across independent template demos.

## 2. Responsibilities
- Render persistent marketplace demo navigation bars above standalone website demos without altering each template's own business navbar.

## 3. Important Files
- `DemoTopBar.jsx` & `DemoTopBar.module.css` — Top bar shown on standalone template demos (`Back to Home`, category label + template name, `More <Category> styles`, `Device preview`, and `Customise this template` CTA).

## 4. Props & Behavior
`DemoTopBar` accepts `{ templateName, category, categoryPath = '/', previewPath }`. Live templates hide `DemoTopBar` when `?embed=1` is present in the URL query string so `TemplatePreviewPage` iframes show only the client website cleanly.

## 5. Dependencies
- `react-router-dom` (`Link`), `../../gallery/components/GalleryIcon.jsx`.

## 6. Connection to Overall Application
Used across all 6 live dental templates and `DepartmentSiteApp.jsx`.

## 7. Extending or Modifying
Keep `DemoTopBar` self-contained via `DemoTopBar.module.css` so template CSS variables do not override its controls.

## 8. Related Folders
- [../README.md](../README.md) · [../../templates/README.md](../../templates/README.md)
