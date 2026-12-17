# Template Registry & Department Configs

## 1. `src/templates/registry.js`
- **File Path:** `src/templates/registry.js`
- **Purpose:** Central JavaScript registry cataloging **15 template entries** (`6` with `status: 'available'` and lazy React components + `9` with `status: 'coming-soon'` concept showcases across the other 7 industries).
- **Exports:**
  - Default `templates` array (`id`, `category`, `name`, `shortName`, `style`, `slug`, `path`, `previewPath`, `status`, `description`, `previewImage`, `previewLayout`, `previewHero`, `highlights`, `sections`, `typography`, `colors`, `component`).
  - `getTemplatesByCategory(categoryName)`
  - `getTemplateBySlug(slug)`
- **Data Flow:** Imported by `App.jsx` (route generation), `GalleryPage.jsx`, `CategoryGalleryPage.jsx`, and `TemplatePreviewPage.jsx`.

## 2. `src/templates/department/departmentConfigs.js` & `DepartmentSiteApp.jsx`
- **File Paths:** `src/templates/department/departmentConfigs.js`, `src/templates/department/DepartmentSiteApp.jsx`
- **Purpose:** Drives the **7 full live department websites** at `/sites/:deptSlug` (`kindergartens`, `orthopaedic-clinics`, `schools`, `restaurants`, `hotels`, `hospitals`, `colleges`), each with Dilsukhnagar / Moosarambagh / Kothapet / Chaitanyapuri Hyderabad addresses (`500060`, `500035`, `500036`), Google Maps search links, category-exclusive photography + 3D SVGs from `src/assets/departments/`, gallery lightbox, and WhatsApp enquiry builder.
- **Safe Modification:** Update any department's object inside `departmentConfigs` without changing JSX. Always keep images industry-authentic (never share dental graphics into orthopaedic/hospital/school/college configs).
