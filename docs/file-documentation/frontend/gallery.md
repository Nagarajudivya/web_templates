# Marketplace Gallery (`src/gallery/`)

## 1. `src/gallery/GalleryPage.jsx`
- **File Path:** `src/gallery/GalleryPage.jsx`
- **Purpose:** Main landing page (`/`) displaying the hero, live dental quick-links, 8 business category cards, 4-step customization process, `GalleryContact`, and footer.
- **Data Sources:** `CATEGORIES` & `PROCESS_STEPS` (`./data/categories.js`), `getTemplatesByCategory` & `templates` (`../templates/registry.js`), `studioConfig` (`./data/studioConfig.js`).

## 2. `src/gallery/data/categories.js`
- **File Path:** `src/gallery/data/categories.js`
- **Purpose:** Structured metadata for all 8 industries (`Dental Clinics`, `Kindergartens`, `Orthopaedic Clinics`, `Schools`, `Restaurants`, `Hotels`, `Hospitals`, `Colleges`) plus `PROCESS_STEPS`, `getCategoryBySlug(slug)`, and `getCategoryByName(name)`.
- **Props Fed Downstream:** `primaryDemoPath`, `previewLayout`, `previewHero`, `image` (`.jpg` from `src/assets/previews/`), `featuredNote`.

## 3. `src/gallery/data/studioConfig.js`
- **File Path:** `src/gallery/data/studioConfig.js`
- **Purpose:** Marketplace agency settings (`brandName: 'LocalCraft Templates'`, `location: 'Dilsukhnagar, Hyderabad'`, `phone: '+91 98480 00000'`, `whatsapp`, `email`).

## 4. `src/gallery/components/` Key Components
- **`CategoryCard.jsx`:** Accepts `{ category, totalCount, liveCount }`. Renders an interactive miniature hero preview card (`full-bleed-dark`, `split-dark`, `centered-light`, `split-arch`) linking directly to `primaryDemoPath` (plus `All X styles` link to `/categories/:slug` when `totalCount > 1`).
- **`TemplateCard.jsx`:** Accepts `{ template }`. Renders miniature layout preview (`previewLayout`) for Level 2 category grids, linking to `template.previewPath` (`/templates/:slug`) and live route `template.path`.
- **`GalleryNavbar.jsx`:** Uses `useLocation()` + local `isOpen` state to switch smoothly between in-page anchor scrolling (`#categories`) on `/` and `/#categories` navigation from sub-pages.
- **`GalleryContact.jsx`:** Controlled form (`businessName`, `contactName`, `phone`, `category`, `notes`) with client-side validation (`validate()`), accessible `aria-invalid`/`aria-describedby`, and `wa.me` WhatsApp link generation. *(Planned upgrade: connect to `POST /api/customization-requests` / `POST /api/contact`.)*
- **`Breadcrumbs.jsx` & `GalleryIcon.jsx`:** Accessible breadcrumb trail (`aria-current="page"`) and inline gallery SVG icon map.

## 5. `src/gallery/pages/`
- **`CategoryGalleryPage.jsx`:** Level 2 view at `/categories/:categorySlug` with dynamic style filter chips (`activeStyle`) rendering `TemplateCard` grids.
- **`TemplatePreviewPage.jsx`:** Interactive preview workspace at `/templates/:slug` offering Desktop (`100%`), Tablet (`768px`), and Mobile (`390px`) `iframe` switching (`?embed=1`) for live templates, or concept specification banners for upcoming templates.

## 6. Related Documentation
- [../../architecture/frontend-architecture.md](../../architecture/frontend-architecture.md) · [../../../src/gallery/README.md](../../../src/gallery/README.md)
