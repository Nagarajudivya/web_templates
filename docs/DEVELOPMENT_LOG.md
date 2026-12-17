# Development Log

Use this log to record every significant feature, architecture update, bug fix, or milestone. Keep entries strictly factual and aligned with actual source code.

---

## 2026-12-16 - LocalCraft Studio Interactive 3D Agency Portfolio Homepage

### Feature Overview
Transformed the public entry (`/`) into the **LocalCraft Studio** 3D web design agency portfolio (`"Local Ideas. Remarkable Digital Experiences."`) while preserving all 20 existing website templates (`/dental/*`, `/sites/*`), category galleries (`/categories/:slug`), device previews (`/templates/:slug`), full gallery view (`/gallery`), `/contact`, `/login`, and the Spring Boot backend.

### Files Created
- `src/studio/StudioHomePage.jsx` & `StudioHomePage.module.css`
- `src/studio/data/studioPortfolioData.js`
- `src/studio/services/enquiryApi.js`
- `src/studio/components/StudioNavbar.jsx` & `StudioNavbar.module.css`
- `src/studio/components/StudioHero.jsx`, `StudioHeroCanvas.jsx` (lazy-loaded React Three Fiber + Drei 3D floating Desktop Monitor, Laptop, Tablet, Mobile Phone displaying actual Dental/School/Kindergarten project screenshots), & `StudioHero.module.css`
- `src/studio/components/StudioIntro.jsx` & `StudioIntro.module.css`
- `src/studio/components/StudioServices.jsx` & `StudioServices.module.css`
- `src/studio/components/StudioIndustries.jsx` & `StudioIndustries.module.css`
- `src/studio/components/StudioTemplates.jsx` & `StudioTemplates.module.css`
- `src/studio/components/StudioWork.jsx` & `StudioWork.module.css`
- `src/studio/components/StudioWhyAndProcess.jsx` & `StudioWhyAndProcess.module.css` (GSAP ScrollTrigger 5-step process timeline)
- `src/studio/components/StudioAbout.jsx` & `StudioAbout.module.css`
- `src/studio/components/StudioContact.jsx` & `StudioContact.module.css` (9-field customization brief wired to `POST /api/customization-requests` + WhatsApp fallback)
- `src/studio/components/StudioFaq.jsx` & `StudioFaq.module.css` (Framer Motion accessible accordion)
- `src/studio/components/StudioFooter.jsx` & `StudioFooter.module.css`

### Files Modified
- `package.json` & `package-lock.json` (added `three`, `@react-three/fiber@^9`, `@react-three/drei@^10`, `gsap`, `framer-motion`)
- `src/App.jsx` (mounted `<StudioHomePage />` publicly at `/` and moved `<GalleryPage />` to `/gallery`, preserving all routes)
- `index.html` (updated page title and agency meta description)

### Testing
- `npm run lint` passed with 0 errors and 0 warnings.
- `npm run build` transformed 1230 modules cleanly in 1.40s, code-splitting `StudioHeroCanvas` into its own lazy chunk.
- Verified `StudioHomePage`, `GalleryPage`, and `ClinicFreshApp` SSR renders cleanly with `renderToString`.

### Current Status
Completed (Frontend 3D agency portfolio, preserved routes, and Spring Boot API enquiry client; database persistence depends on running the Spring Boot server on port `8080`).

---

## 2026-12-14 - Homepage Redesign, Enlarged Cards, Unique Department Imagery & Frontend Session Login

### Feature Overview
1. Eliminated duplicate/reused photos across Kindergartens, Schools, Restaurants, Hotels, Hospitals, and Colleges and added 5 unique gallery images each for Hospitals and Colleges.
2. Redesigned the main homepage (`/`) into a cleaner, spacious showcase featuring a floating translucent pill header, crisp editorial hero headline (`"Find your world. Make it yours."`), category filter pills + live search input, and enlarged `16:10` / `360px+` category preview cards (`max-width: 1560px` container), removing the old hero stats widget and 4-step workflow cards.
3. Implemented a login-first gate (`LoginPage.jsx`) backed by client-side account registration and SHA-256 sign-in verification (`localStorage` under `template_universe_auth_accounts` and `template_universe_auth_user`), redirecting authenticated users directly to `/` with a borderless top-level `UserBadge` showing the signed-in user's name.
4. Redesigned `GalleryContact.jsx` with an editorial CTA layout and developer contact details (`nagarajudivya2003@gmail.com`, `+91 86881 72176`, WhatsApp, portfolio link placeholder), and removed the bottom black footer bar and `"LocalCraft Templates"` brand strings.
5. Removed `"All X styles"` links below cards (`TemplateCard.jsx`), grouped all **20 live templates** (`6` dental + `2` distinct live designs for each of the other 7 categories) directly on `GalleryPage.jsx`, and extended `DepartmentSiteApp.jsx` with 4 distinct layout architectures (`full-bleed`, `split-editorial`, `dark-luxury`, `swiss-clinical`) so no two templates in a category look duplicated.
6. Added dedicated `/contact` page (`ContactPage.jsx`) linked from `"Let's build yours"` and `DemoTopBar` (`Customise this template`), featuring industry selector chips, Divya's contact details (`nagarajudivya2003@gmail.com`, `+91 86881 72176`), and a WhatsApp message builder; also disabled Vite DevTools floating badge (`devtools: false`) and isolated every dental template gallery with bespoke illustrations.

### Files Created
- `src/gallery/pages/LoginPage.jsx` & `LoginPage.module.css`
- `src/gallery/pages/ContactPage.jsx` & `ContactPage.module.css`
- `src/shared/context/AuthContext.jsx`
- `src/shared/components/LoginModal.jsx`
- `src/shared/components/LoginModal.module.css`
- `src/shared/components/UserBadge.jsx`
- `src/shared/components/UserBadge.module.css`
- `src/templates/department/assets/` unique category and gallery images for schools, restaurants, hotels, hospitals, and colleges

### Files Modified
- `src/App.jsx`
- `src/shared/components/DemoTopBar.jsx`
- `src/gallery/GalleryPage.jsx`
- `src/gallery/GalleryPage.module.css`
- `src/gallery/components/GalleryNavbar.jsx`
- `src/gallery/components/GalleryNavbar.module.css`
- `src/gallery/components/GalleryIcon.jsx`
- `src/gallery/components/CategoryCard.jsx`
- `src/gallery/components/CategoryCard.module.css`
- `src/gallery/components/TemplateCard.module.css`
- `src/gallery/pages/CategoryGalleryPage.module.css`
- `src/gallery/data/studioConfig.js`
- `src/templates/department/DepartmentSiteApp.jsx` & `DepartmentSite.module.css` (`split-editorial`, `dark-luxury`, `swiss-clinical` variants)
- `src/templates/department/departmentConfigs.js` (14 distinct live department configs)
- `src/templates/registry.js` (20 live `available` templates)
- `src/gallery/components/TemplateCard.jsx` & `TemplateCard.module.css`

### Frontend Changes
- Replaced old hero stats grid (`heroPanel`) and 4-card `processSection` with minimalist category filter pills and real-time search on the homepage.
- Enlarged `.previewCanvas` (`min-height: 360px`, `aspect-ratio: 16 / 10`) in `CategoryCard.module.css` and `TemplateCard.module.css`.
- Added `<AuthProvider>` and `<LoginModal />` at app root and rendered `<UserBadge />` inside `GalleryNavbar` and `DemoTopBar` so signed-in user identity stays visible at top level across the gallery and every template demo.

### Backend Changes
- None (login currently persists session state in browser `localStorage`; Spring Security JWT authentication remains planned for a future milestone).

### Testing
- Verified updated modules via Vite SSR transform (`ssrLoadModule`), `npm run lint` (`0` warnings/errors), and `npm run build` (`vite build` succeeded cleanly).

### Documentation Updated
- `docs/FEATURES_STATUS.md`, `docs/DEVELOPMENT_LOG.md`

### Current Status
Completed (Frontend UI, unique media assets, and client-side session login; backend JWT integration planned).

---

## 2026-12-11 - PostgreSQL Integration with Spring Data JPA & Flyway Migrations

### Feature Overview
Replaced temporary in-memory backend repositories with PostgreSQL persistence (`template_db`), Spring Data JPA repositories, Hibernate schema validation (`ddl-auto=validate`), and Flyway schema + idempotent catalog seed migrations (`V1` and `V2`).

### Files Created
- `backend/.env.example`
- `backend/src/main/resources/db/migration/V1__create_initial_tables.sql`
- `backend/src/main/resources/db/migration/V2__seed_categories_and_templates.sql`
- `backend/src/main/java/com/localcraft/model/ContactMessage.java`
- `backend/src/main/java/com/localcraft/repository/ContactMessageRepository.java`
- `backend/src/main/java/com/localcraft/repository/CustomizationRequestRepository.java`

### Files Modified
- `backend/pom.xml` (added `spring-boot-starter-data-jpa`, `postgresql`, `flyway-core:10.10.0`, `flyway-database-postgresql:10.10.0`)
- `backend/src/main/resources/application.properties` (`DB_URL`/`DB_USERNAME`/`DB_PASSWORD`, `ddl-auto=validate`, Flyway, safe error settings)
- JPA Entities (`Category`, `Template`, `Appointment`, `CustomizationRequest`) and Repositories (`CategoryRepository`, `TemplateRepository`, `AppointmentRepository` extending `JpaRepository`)
- Services (`*ServiceImpl`), `CustomizationRequestDto` (optional `selectedTemplateId`), `ContactResponse`, `GlobalExceptionHandler` (`DataAccessException`)
- Removed `repository/memory/*`, `ContactEnquiry.java`, `ContactRepository.java`, `CustomizationRepository.java`
- Updated unit tests (`Mockito`) and controller tests (`@WebMvcTest` in `ApiEndpointsIntegrationTest`)

### Database Changes
Added PostgreSQL tables `categories`, `templates`, `appointments`, `contact_messages`, and `customization_requests` via `V1__create_initial_tables.sql` and seeded 8 categories + 14 templates via `V2__seed_categories_and_templates.sql`. Live `template_db` runtime connection awaits `DB_PASSWORD` execution by the user.

### Testing
`mvn -o clean package` ran `24` tests (`19` service unit tests + `5` `@WebMvcTest` controller tests) with `0` failures and built `target/localcraft-backend-0.0.1-SNAPSHOT.jar`.

### Current Status
Partially Implemented (Backend builds and all 24 unit/controller tests pass; live PostgreSQL connection & Flyway startup test against `template_db` pending `DB_PASSWORD`).

---

## 2026-12-10 - Project Documentation & Tracking System

### Feature Overview
Established comprehensive technical documentation across root `README.md`, 24 folder-level `README.md` files, architecture guides, file-by-file documentation, developer runbooks, `FEATURES_STATUS.md`, and this `DEVELOPMENT_LOG.md`.

### Files Created
- Root & Docs Index: `docs/README.md`, `docs/FEATURES_STATUS.md`, `docs/DEVELOPMENT_LOG.md`.
- Architecture Guides: `docs/architecture/system-architecture.md`, `frontend-architecture.md`, `backend-architecture.md`, `data-flow.md`.
- File Documentation: `docs/file-documentation/frontend/*.md` (`6` files) and `docs/file-documentation/backend/*.md` (`8` files).
- Development Guides: `docs/development/*.md` (`6` files).
- Folder READMEs: `14` frontend folder READMEs and `10` backend folder READMEs.

### Files Modified
- Updated `README.md` from starter overview to complete platform documentation.

### Architecture Changes
None (documentation only; zero source code modifications).

### Frontend Changes
None (documented existing React 19 + Vite 8 + React Router 7 + CSS Modules implementation).

### Backend Changes
None (documented existing Spring Boot 3.2 REST API & in-memory storage).

### Database Changes
None (PostgreSQL remains **Not Implemented**; documented migration strategy).

### API Changes
None (documented existing 16 REST endpoints across 5 controllers).

### Testing
Verified existing directory tree, dependency versions (`package.json`, `backend/pom.xml`), relative markdown links, and zero changes to `src/` and `backend/src/` application source code.

### Documentation Updated
All `README.md` and `docs/**/*.md` files listed above.

### Current Status
Completed.

---

## 2026-12-10 - Spring Boot Backend (In-Memory Persistence Phase)

### Feature Overview
Built standalone Maven Spring Boot 3.2.0 REST API (`backend/`) for business categories, website templates, dental appointments, general contact enquiries, and website customization requests.

### Files Created
- `backend/pom.xml`, `backend/src/main/resources/application.properties`
- `backend/src/main/java/com/localcraft/LocalCraftApplication.java`
- `config/`: `CorsConfig.java`, `OpenApiConfig.java`
- `controller/`: `CategoryController.java`, `TemplateController.java`, `AppointmentController.java`, `ContactController.java`, `CustomizationController.java`
- `service/` & `service/impl/`: Interfaces & implementations for all 5 modules
- `repository/` & `repository/memory/`: Repository interfaces & `InMemory*Repository` implementations (`ConcurrentHashMap` + `AtomicLong`)
- `model/`: `Category.java`, `Template.java`, `Appointment.java`, `ContactEnquiry.java`, `CustomizationRequest.java`
- `dto/request/` & `dto/response/`: Request DTOs, `ApiResponse.java`, and response DTOs
- `exception/`: `GlobalExceptionHandler.java`, `ResourceNotFoundException.java`, `BadRequestException.java`
- `src/test/java/com/localcraft/`: `ApiEndpointsIntegrationTest.java` + 5 `*ServiceImplTest` Mockito suites

### Files Modified
None in `src/` frontend.

### Architecture Changes
Introduced layered Spring Boot REST backend decoupled from storage implementations via pure `repository/*` interfaces.

### Frontend Changes
None (React frontend continues running standalone on Vite while backend runs on port `8080`).

### Backend Changes
Implemented 5 controllers, Bean Validation, `@RestControllerAdvice` error handling, CORS for `5173`/`5174`/`5175`, and Swagger UI at `/swagger-ui.html`.

### Database Changes
Temporary in-memory `ConcurrentHashMap` + `AtomicLong` storage (`@PostConstruct` seeds 8 categories and 14 templates). No PostgreSQL or JPA configured yet.

### API Changes
Added 16 endpoints under `/api/categories`, `/api/templates`, `/api/appointments`, `/api/contact`, and `/api/customization-requests`.

### Testing
`mvn clean package` ran `24` tests (`6` `MockMvc` integration tests + `18` Mockito unit tests) with `0` failures/errors and built `localcraft-backend-0.0.1-SNAPSHOT.jar`. Live server started on port `8080`.

### Documentation Updated
Covered in subsequent documentation milestone.

### Current Status
Completed.

---

## 2026-12-10 - Hyderabad Localization, Pastel 3D Visuals & Category Separation

### Feature Overview
Localized all 13 website templates to **Dilsukhnagar Metro, Hyderabad**, added clickable Google Maps links, eliminated cross-category image sharing, upgraded dental service/gallery illustrations to pastel clay-3D SVG studio visuals, and improved error boundary recovery in `src/App.jsx`.

### Files Created
- Category-exclusive 3D SVGs: `src/assets/departments/ortho-joint-3d.svg`, `campus-stem-3d.svg`, `hospital-care-3d.svg`, `kids-blocks-3d.svg`.
- Preview photography: `src/assets/previews/hotel.jpg`, `hospital.jpg`, `college.jpg`.
- Dental check-up 3D SVG: `src/templates/dental/clinic-fresh/assets/service-checkup.svg`.

### Files Modified
- `src/App.jsx` (lazy `DepartmentSiteRoute` + `AppErrorBoundary` route-change reset)
- All 6 `src/templates/dental/*/config.js`, `clinicGallery.js`, `Services.jsx`, `Gallery.jsx`, `Gallery.module.css`, `sections.module.css`, `Contact.jsx`
- `src/templates/department/departmentConfigs.js`, `DepartmentSiteApp.jsx`
- `src/gallery/data/studioConfig.js`, `src/gallery/data/categories.js`, `src/templates/registry.js`
- Upgraded SVG artwork in `src/templates/dental/clinic-fresh/assets/`

### Architecture Changes
Split `DepartmentSiteRoute` with `React.lazy(...)` and auto-reset `AppErrorBoundary` via `resetKey={pathname}`.

### Frontend Changes
Removed orthopaedic/kindergarten/hospital photos from dental galleries; displayed unobstructed pastel 3D illustrations above clean captions; updated addresses to P&T Colony, Chaitanyapuri, Shalivahana Nagar, Kamalanagar, Gaddiannaram, Kothapet, and Moosarambagh in Hyderabad.

### Backend Changes
None.

### Database Changes
None.

### API Changes
None.

### Testing
Verified `npm run lint` (`0` errors), `npm run build` (`118` modules built cleanly), and Vite `ssrLoadModule` checks across all routes and live templates.

### Documentation Updated
Covered in subsequent documentation milestone.

### Current Status
Completed.

---

## 2026-12-09 - Multi-Category Gallery, 6 Dental Designs & Clinic Gallery Lightbox

### Feature Overview
Built the 3-level marketplace gallery (`/` → `/categories/:slug` → `/templates/:slug` with Desktop/Tablet/Mobile preview), completed `/dental/clinic-fresh` with filterable gallery + keyboard lightbox, launched 5 additional live dental styles, and implemented `/sites/:deptSlug` for 7 other business categories.

### Files Created
- Marketplace pages & components (`GalleryPage.jsx`, `CategoryGalleryPage.jsx`, `TemplatePreviewPage.jsx`, `CategoryCard.jsx`, `TemplateCard.jsx`, `GalleryNavbar.jsx`, `GalleryContact.jsx`, `Breadcrumbs.jsx`, `GalleryIcon.jsx`, `DemoTopBar.jsx`).
- 5 additional dental themes (`premium-luxury`, `friendly-family`, `dark-premium`, `minimal-professional`, `tech-futuristic`) + `dental/shared/`.
- Department site renderer (`src/templates/department/*`) and `clinic-fresh/components/Gallery.jsx` + `GalleryLightbox.jsx`.

### Testing
Verified ESLint clean, Vite production builds, and category/preview routing.

### Current Status
Completed.
