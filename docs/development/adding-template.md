# How to Add a New Website Template

To add a new design (e.g., a 7th Dental design or a standalone Kindergarten custom theme):

1. **Create Template Folder (`src/templates/<category>/<template-slug>/`):**
   - Add `<TemplateName>App.jsx`, `<TemplateName>.module.css`, and `config.js`.
   - Reuse `DemoTopBar` (`hide when ?embed=1`), `themeToCssVars`, and `useAppointmentForm` / `SharedDentalGallery` where helpful—or build bespoke section components for a unique layout.
2. **Register in `src/templates/registry.js`:**
   - Add an entry with `status: 'available'`, `path: '/<category>/<template-slug>'`, `previewPath: '/templates/<slug>'`, and `component: lazy(() => import('./<category>/<template-slug>/<TemplateName>App.jsx'))`.
   - Verify `src/App.jsx` picks it up automatically via `availableTemplates`.
3. **Add to Backend Seed Data (`InMemoryTemplateRepository.java`):**
   - Seed the new template under the appropriate `categoryId` with matching `slug`, `designStyle`, `previewImageUrl`, and `demoUrl`.
4. **Verify Across Viewports:**
   - Run `npm run lint` and `npm run build`.
   - Check `/categories/<category>`, `/templates/<slug>` (Desktop, Tablet `768px`, Mobile `390px`), and the fullscreen route.
