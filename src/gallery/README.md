# `src/gallery/` — Marketplace Showcase & Category Explorer

## 1. Purpose
Powers the public LocalCraft Templates storefront where potential business clients browse industries, compare template styles, preview responsive layouts, and submit customization enquiries.

## 2. Responsibilities
- Render Level 1 (Main Business Categories at `/`), Level 2 (Category Design Gallery at `/categories/:categorySlug`), and Device Preview (`/templates/:slug`).
- Provide navigation, breadcrumbs, and WhatsApp-ready customization enquiry UI.

## 3. Important Files & Subfolders
- `GalleryPage.jsx` & `GalleryPage.module.css` — Homepage hero, quick-jump dental pills, 8-category grid, customization workflow steps, `GalleryContact`, and footer.
- `components/` — `GalleryNavbar.jsx`, `CategoryCard.jsx`, `TemplateCard.jsx`, `Breadcrumbs.jsx`, `GalleryContact.jsx`, `GalleryIcon.jsx` (+ corresponding `.module.css`).
- `pages/` — `CategoryGalleryPage.jsx` (filters styles within a category) and `TemplatePreviewPage.jsx` (Desktop/Tablet/Mobile `iframe` switcher).
- `data/` — `categories.js` (`CATEGORIES`, `PROCESS_STEPS`, helpers) and `studioConfig.js` (`LocalCraft Templates` Dilsukhnagar studio info).

## 4. How Files Interact
`GalleryPage` reads `CATEGORIES` from `data/categories.js` and `templates` from `../templates/registry.js` to compute live counts per card and pass props to `CategoryCard`. Clicking "All styles" goes to `CategoryGalleryPage`, which renders `TemplateCard` items. Clicking "Preview" opens `TemplatePreviewPage` and embeds live templates via `?embed=1`.

## 5. Dependencies
- `react`, `react-router-dom` (`Link`, `useParams`, `useLocation`), `../templates/registry.js`.

## 6. Connection to Overall Application
This folder is the sales front door of the platform linking visitors into individual live business templates.

## 7. Extending or Modifying
Update `data/categories.js` to add categories or modify hero mock metadata, and update `data/studioConfig.js` to change studio phone/WhatsApp/branding across the navbar, contact form, and footer.

## 8. Related Folders
- [../README.md](../README.md) · [../templates/README.md](../templates/README.md) · [../shared/README.md](../shared/README.md)
