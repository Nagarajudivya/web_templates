# How to Add a New Business Category

Follow these steps to add an industry (e.g., **Pharmacies** or **Physiotherapy Studios**):

1. **Add Representative Media:**
   - Place a category preview `.jpg` inside `src/assets/previews/` and category-specific 3D `.svg` artwork (if needed) inside `src/assets/departments/`.
2. **Register Frontend Category (`src/gallery/data/categories.js`):**
   - Append a new entry to `CATEGORIES` with `id`, `slug`, `primaryDemoPath: '/sites/<slug>'`, `name`, `singular`, `icon`, `image`, `previewLayout`, `previewHero`, `description`, and `featuredNote`.
3. **Add Live Department Site Config (`src/templates/department/departmentConfigs.js`):**
   - Add `<slug>: { ... }` using Hyderabad Dilsukhnagar sample address, hours, theme palette, hero, about, services, gallery, team, and testimonials.
4. **Register Concept in `src/templates/registry.js`:**
   - Add a template showcase entry matching `category: '<Name>'` so `getTemplatesByCategory` returns accurate counts on the homepage.
5. **Seed Backend Category & Sample Template (`backend/`):**
   - Add the matching `Category` in `InMemoryCategoryRepository.java` (`@PostConstruct`) and a sample `Template` in `InMemoryTemplateRepository.java`.
6. **Verify:** Run `npm run lint`, `npm run build`, and `mvn clean package`, then test `/categories/<slug>`, `/sites/<slug>`, and `GET /api/categories/slug/<slug>`.
