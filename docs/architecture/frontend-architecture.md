# Frontend Architecture

The frontend is organized into **Marketplace Chrome (`src/gallery/`)**, **Shared Utilities/UI (`src/shared/`)**, **Media (`src/assets/`)**, and **Client Templates (`src/templates/`)**.

## Design Principles
1. **Configuration-Driven Templates:** Business details (name, phone, WhatsApp, Dilsukhnagar Hyderabad addresses, theme colours, service arrays, team bios, section ordering) live in plain JS files (`config.js`, `departmentConfigs.js`), allowing new clients to be onboarded without rewriting JSX.
2. **Dynamic CSS Variable Theming:** `themeToCssVars(config.theme)` converts keys such as `primaryDark` to `--color-primary-dark` on each template's root container.
3. **Independent Visual Identities:** Dental templates are not forced into one layout—each of the 6 dental folders defines its own JSX structure, CSS Module, typography feel, and visual hierarchy.
4. **Code Splitting:** Heavy templates (`clinic-fresh`, `premium-luxury`, `friendly-family`, `dark-premium`, `minimal-professional`, `tech-futuristic`, `DepartmentSiteRoute`) use `React.lazy(...)` behind `<Suspense>` and `<AppErrorBoundary>`.
5. **Embed Support (`?embed=1`):** When loaded inside `TemplatePreviewPage`'s desktop/tablet/mobile `iframe`, templates automatically hide `DemoTopBar`.

## Route Map (`src/App.jsx`)

| Route Pattern | Component | Source |
|---|---|---|
| `/` | `GalleryPage` | `src/gallery/GalleryPage.jsx` |
| `/categories/:categorySlug` | `CategoryGalleryPage` | `src/gallery/pages/CategoryGalleryPage.jsx` |
| `/templates/:slug` | `TemplatePreviewPage` | `src/gallery/pages/TemplatePreviewPage.jsx` |
| `/sites/:deptSlug` | `DepartmentSiteRoute` (lazy) | `src/templates/department/DepartmentSiteRoute.jsx` |
| `/dental/clinic-fresh` | `ClinicFreshApp` (lazy) | `src/templates/dental/clinic-fresh/ClinicFreshApp.jsx` |
| `/dental/premium-luxury` | `PremiumLuxuryApp` (lazy) | `src/templates/dental/premium-luxury/PremiumLuxuryApp.jsx` |
| `/dental/friendly-family` | `FriendlyFamilyApp` (lazy) | `src/templates/dental/friendly-family/FriendlyFamilyApp.jsx` |
| `/dental/dark-premium` | `DarkPremiumApp` (lazy) | `src/templates/dental/dark-premium/DarkPremiumApp.jsx` |
| `/dental/minimal-professional` | `MinimalProfessionalApp` (lazy) | `src/templates/dental/minimal-professional/MinimalProfessionalApp.jsx` |
| `/dental/tech-futuristic` | `TechFuturisticApp` (lazy) | `src/templates/dental/tech-futuristic/TechFuturisticApp.jsx` |
| `*` | `NotFoundPage` | Inline in `src/App.jsx` |

## Related Documents
- [System Architecture](./system-architecture.md)
- [Gallery File Documentation](../file-documentation/frontend/gallery.md)
- [Dental Clinic Documentation](../file-documentation/frontend/dental-clinic.md)
