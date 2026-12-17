# `src/shared/` — Cross-App Components, Hooks & Utilities

## 1. Purpose
Houses UI components, hooks, and small utility helpers shared across multiple templates and marketplace pages.

## 2. Responsibilities
- Eliminate duplicated theme-to-CSS logic and template switcher bars across independent business templates.

## 3. Subfolders
- [components/](./components/README.md) — Contains `DemoTopBar.jsx` and `DemoTopBar.module.css`.
- [hooks/](./hooks/README.md) — Reserved for global React hooks (currently empty).
- [utils/](./utils/README.md) — Contains `themeToCssVars.js`.

## 4. How Files Interact
Live templates import `DemoTopBar` (unless rendered inside `?embed=1` iframe) to let visitors return home, switch category styles, open device previews, or jump to customization contact, and call `themeToCssVars(config.theme)` on their root wrapper `<div>`.

## 5. Dependencies
- `react-router-dom` (in `DemoTopBar.jsx`), `src/gallery/components/GalleryIcon.jsx`.

## 6. Connection to Overall Application
Bridges individual business demos (`src/templates/`) back to the main marketplace (`src/gallery/`).

## 7. Extending or Modifying
Only place utilities or UI elements here when they are genuinely shared across 2+ templates or between `gallery/` and `templates/`. Keep template-specific components inside their own template directories.

## 8. Related Folders
- [../README.md](../README.md) · [../gallery/README.md](../gallery/README.md) · [../templates/README.md](../templates/README.md)
