# LocalCraft Templates

A reusable website template marketplace and multi-industry website platform built with **React 19 + Vite 8** on the frontend and **Spring Boot 3.2 (Java 17)** on the backend.

LocalCraft Templates lets you showcase industry-specific website designs to local businesses (currently localized around **Dilsukhnagar, Hyderabad, Telangana**), preview responsive layouts across desktop/tablet/mobile, open interactive live demos, and customize branding, addresses, services, images, and colours through configuration files.

---

## Documentation Quick Links

- [Documentation Index](./docs/README.md)
- [Features Status Tracker](./docs/FEATURES_STATUS.md)
- [Development Log](./docs/DEVELOPMENT_LOG.md)
- Architecture: [System Architecture](./docs/architecture/system-architecture.md) · [Frontend Architecture](./docs/architecture/frontend-architecture.md) · [Backend Architecture](./docs/architecture/backend-architecture.md) · [Data Flow](./docs/architecture/data-flow.md)
- Guides: [Setup Guide](./docs/development/setup-guide.md) · [Coding Guidelines](./docs/development/coding-guidelines.md) · [Roadmap](./docs/development/roadmap.md)

---

## 1. Project Overview

LocalCraft Templates is organized as a two-tier platform inside one repository:

1. **Marketplace Gallery (`/` and `/categories/:slug`):** Potential local business clients explore 8 supported industries, open live website demos or responsive device previews, and prepare website customization enquiries.
2. **Individual Business Website Experiences (`/dental/*` and `/sites/:deptSlug`):** Reusable, configuration-driven business websites—led by 6 distinct live Dental Clinic designs plus dedicated live showcases for Kindergartens, Orthopaedic Clinics, Schools, Restaurants, Hotels, Hospitals, and Colleges.
3. **Spring Boot REST Backend (`backend/`):** A layered REST API providing categories, templates, validated appointment booking, contact enquiry submission, and website customization requests using thread-safe in-memory repositories designed for clean future migration to PostgreSQL.

---

## 2. Problem Statement

Local businesses such as neighbourhood dental clinics, orthopaedic centres, preschools, restaurants, and boutique hotels often either lack a website or rely on outdated pages that look poor on mobile devices. Building every client website from scratch is slow, inconsistent, and expensive. Meanwhile, a generic single-layout template makes every business look identical.

---

## 3. Project Objectives

- Provide a structured multi-category website gallery for local business sales demos.
- Deliver distinct, high-trust visual identities (especially 6 different Dental Clinic designs rather than one recoloured layout).
- Keep all customer data (business name, address, phone, WhatsApp, doctors/team, services, theme palette, gallery photos) isolated in configuration files for fast customization.
- Offer clean REST APIs via Spring Boot for catalog discovery, dental appointments, general contact enquiries, and customization briefs.
- Maintain strict repository separation in Java so PostgreSQL + Spring Data JPA can replace in-memory storage without rewriting controllers or services.

---

## 4. Target Users

- **Platform Owner / Web Agency Developer:** Finds local businesses (e.g., via Google Maps around Dilsukhnagar Metro, Hyderabad), pitches live templates, customizes `config.js` / backend data, and delivers websites.
- **Local Business Owners:** Browse categories, compare visual styles, test mobile/desktop previews, and submit website customization requests.
- **End Customers / Patients (Inside Live Demos):** Browse clinic/business info, inspect service/clinic galleries, and submit dental appointment enquiries.

---

## 5. Main Features (Implemented vs Planned)

> See [docs/FEATURES_STATUS.md](./docs/FEATURES_STATUS.md) for the complete module-by-module status matrix.

| Feature | Classification | Notes |
|---|---|---|
| 8-Category Marketplace Homepage | **Completed** | Responsive gallery cards with live preview canvases and direct demo links (`src/gallery/GalleryPage.jsx`). |
| Category Filter & Multi-Design Gallery | **Completed** | Filter templates by design style inside `/categories/:categorySlug` (`src/gallery/pages/CategoryGalleryPage.jsx`). |
| Interactive Desktop / Tablet / Mobile Preview | **Completed** | Embedded `iframe` switcher (`?embed=1`) in `/templates/:slug` (`src/gallery/pages/TemplatePreviewPage.jsx`). |
| 6 Distinct Live Dental Websites | **Completed** | Clean & Modern, Premium & Luxury, Friendly & Family, Dark Premium, Minimal & Professional, Tech & Futuristic. |
| 7 Department Live Websites | **Completed** | Kindergartens, Orthopaedic Clinics, Schools, Restaurants, Hotels, Hospitals, Colleges via `/sites/:deptSlug`. |
| Clinic Gallery & Keyboard Lightbox | **Completed** | Category filtering + `Escape` / Arrow-key modal lightbox in `clinic-fresh` and shared dental templates. |
| Hyderabad (Dilsukhnagar) Localization | **Completed** | Dilsukhnagar Metro corridor addresses (`500060`, `500035`, `500036`), Telangana sample phone numbers, Google Maps links. |
| Spring Boot REST API (5 Modules) | **Completed** | Categories, Templates, Appointments, Contact Enquiries, Customization Requests + Swagger UI. |
| In-Memory Repository Layer | **Completed** | `ConcurrentHashMap` + `AtomicLong` stores with seeded sample categories and templates. |
| React Frontend → Spring Boot Integration | **Not Implemented** | Frontend forms currently validate on the client and build `wa.me` WhatsApp links; `fetch`/Axios calls are planned next. |
| PostgreSQL + Spring Data JPA | **Not Implemented** | Intentional next backend milestone once APIs and frontend integration are finalized. |
| Authentication / Admin Portal / S3 Media | **Planned** | Deferred until core DB integration and frontend API wiring are complete. |

---

## 6. Development History

The project evolved across four major milestones (tracked in [docs/DEVELOPMENT_LOG.md](./docs/DEVELOPMENT_LOG.md)):
1. **Foundation & First Dental Template:** Fixed missing CSS Modules, repaired routes, and completed `/dental/clinic-fresh` (`BrightSmile Dental Care`).
2. **Multi-Category Marketplace & Visual Overhaul:** Introduced 3-level navigation (`/` → `/categories/:slug` → `/templates/:slug` and live sites), built 5 additional distinct dental themes plus 7 department sites, upgraded category thumbnails to `.jpg` photography, and refined dental visuals into soft-pastel 3D studio artwork.
3. **Hyderabad Localization:** Updated all 13 template configs and Google Maps links to Dilsukhnagar Metro, Chaitanyapuri, Kothapet, Gaddiannaram, and Moosarambagh corridors in Hyderabad.
4. **Spring Boot Backend (In-Memory Phase):** Built the Maven Spring Boot 3.2 REST backend under `backend/` with Bean Validation, `@RestControllerAdvice`, CORS, Swagger UI, and 24 passing unit/integration tests.

---

## 7. Technology Stack

| Layer | Technology | Exact Version in Config |
|---|---|---|
| Frontend Library | React | `^19.3.1` (`package.json`) |
| Frontend Routing | React Router DOM | `^7.18.7` (`package.json`) |
| Frontend Bundler | Vite + `@vitejs/plugin-react` | `^8.4.0` / `^6.3.0` |
| Styling | CSS Modules + Vanilla CSS | Native Vite support |
| Frontend Linting | ESLint + React Hooks/Refresh plugins | `^10.15.0` |
| Backend Runtime | OpenJDK Java | `17` (`pom.xml`; host `17.0.21.1`) |
| Backend Framework | Spring Boot (`spring-boot-starter-parent`) | `3.2.0` (`backend/pom.xml`) |
| Backend Modules | `spring-boot-starter-web`, `spring-boot-starter-validation` | Managed by Spring Boot `3.2.0` |
| API Documentation | `springdoc-openapi-starter-webmvc-ui` | `2.2.0` |
| Backend Testing | JUnit 5, Mockito, Spring MockMvc (`spring-boot-starter-test`) | Managed by Spring Boot `3.2.0` |
| Build Tool | Apache Maven | Host `3.8.7` |
| Temporary Storage | Java `ConcurrentHashMap` + `AtomicLong` | In-memory |
| Planned Database | PostgreSQL + Spring Data JPA | **Not yet integrated** |

---

## 8. Complete Project Architecture

```mermaid
flowchart LR
    U["Browser (Visitor / Local Business Client)"] --> FE["React 19 + Vite Frontend\n(localhost:5173 / 5174)"]

    subgraph FE_APP ["Frontend Modules (src/)"]
        G["Gallery Pages\n/, /categories/:slug, /templates/:slug"]
        D["Dental Templates\n/dental/* (6 live designs)"]
        DEPT["Department Templates\n/sites/:deptSlug (7 live sites)"]
        WA["WhatsApp Enquiry Links\n(Current frontend-only form output)"]
    end

    FE --> G
    FE --> D
    FE --> DEPT
    D --> WA

    U2["Postman / Swagger UI / Future Frontend Fetch"] --> BE["Spring Boot 3.2 REST API\n(localhost:8080/api/*)"]

    subgraph BE_APP ["Backend Layered Architecture (backend/)"]
        CTRL["@RestController\nThin HTTP layer + @Valid"]
        SVC["@Service\nBusiness rules & validation"]
        REPO["Repository Interfaces\n(CategoryRepository, TemplateRepository, ...)"]
        MEM["InMemory*Repository\nConcurrentHashMap + AtomicLong"]
        PG["Future PostgreSQL + JPA\n(Planned — Not Implemented)"]
    end

    BE --> CTRL --> SVC --> REPO
    REPO --> MEM
    REPO -. "Future swap without\nrewriting Service/Controller" .-> PG
```

---

## 9. Actual Folder Structure

```text
business-templates/
├── README.md                                  # Primary project documentation
├── index.html                                 # Vite HTML entry (loads /src/main.jsx)
├── package.json                               # React 19, Router 7, Vite 8, ESLint 10 scripts
├── vite.config.js                             # Vite configuration with React plugin & devtools
├── eslint.config.js                           # ESLint flat config (browser globals, hooks, refresh)
├── public/                                    # Static public assets (favicon.svg)
├── docs/                                      # Centralized architecture, file docs, logs & guides
├── src/                                       # React frontend source
│   ├── main.jsx                               # ReactDOM root + BrowserRouter
│   ├── App.jsx                                # AppErrorBoundary, ScrollManager & all routes
│   ├── index.css                              # Global CSS reset & typography defaults
│   ├── assets/                                # Shared preview photos (8 .jpg) & department 3D SVGs (4 .svg)
│   ├── gallery/                               # Level 1 & Level 2 marketplace UI, data & pages
│   ├── shared/                                # Cross-app components (DemoTopBar) & utils (themeToCssVars)
│   └── templates/                             # Template registry, 6 dental themes & 7 department sites
└── backend/                                   # Standalone Maven Spring Boot 3.2 REST API
    ├── pom.xml                                # Maven dependencies (Java 17, Spring Boot 3.2.0, Springdoc 2.2.0)
    └── src/
        ├── main/resources/application.properties
        ├── main/java/com/localcraft/          # Application, config, controller, service, repository, model, dto, exception
        └── test/java/com/localcraft/          # 5 Mockito service tests + ApiEndpointsIntegrationTest
```

---

## 10. Frontend Architecture

- **Entry & Routing:** [src/main.jsx](./src/main.jsx) mounts `<App />` inside `<BrowserRouter>`. [src/App.jsx](./src/App.jsx) wraps routes inside `AppErrorBoundary` (which auto-resets on `location.pathname` changes) and `<Suspense>`.
- **Lazy Code Splitting:** Heavy template routes (all 6 live dental designs and `DepartmentSiteRoute`) use `React.lazy(...)` so initial homepage loads stay fast (`src/templates/registry.js` + `src/App.jsx`).
- **Config-Driven UI:** Instead of hardcoding clinic names inside JSX, template apps read a plain JS config object (such as `src/templates/dental/clinic-fresh/config.js`), inject theme variables with `themeToCssVars(theme)`, and iterate over `sections`.
- **Styling:** Scoped CSS Modules (`*.module.css`) avoid class collisions across independently styled templates.

Full details: [docs/architecture/frontend-architecture.md](./docs/architecture/frontend-architecture.md) · [src/README.md](./src/README.md).

---

## 11. Backend Architecture

- **Strict Layering:**
  - `controller`: Accepts HTTP requests, triggers `@Valid` Bean Validation, delegates to services, and wraps results in `ApiResponse<T>`.
  - `service` / `service.impl`: Enforces domain rules (positive IDs, non-past appointment dates, verifying `selectedTemplateId` exists and is active).
  - `repository`: Pure Java interfaces decoupling services from storage mechanics.
  - `repository.memory`: Thread-safe `ConcurrentHashMap` + `AtomicLong` implementations seeded via `@PostConstruct`.
  - `exception`: `@RestControllerAdvice` (`GlobalExceptionHandler`) returning consistent JSON error structures.

Full details: [docs/architecture/backend-architecture.md](./docs/architecture/backend-architecture.md) · [backend/README.md](./backend/README.md).

---

## 12. Business Category Management

All 8 categories (`Dental Clinics`, `Kindergartens`, `Orthopaedic Clinics`, `Schools`, `Restaurants`, `Hotels`, `Hospitals`, `Colleges`) are managed in two matching places today:
- **Frontend:** `CATEGORIES` array in [src/gallery/data/categories.js](./src/gallery/data/categories.js) with `primaryDemoPath`, preview hero metadata, and `.jpg` preview assets.
- **Backend:** Persisted in PostgreSQL `categories` via [CategoryRepository.java](./backend/src/main/java/com/localcraft/repository/CategoryRepository.java) and seeded by [V2__seed_categories_and_templates.sql](./backend/src/main/resources/db/migration/V2__seed_categories_and_templates.sql) (`id`, `name`, `slug`, `description`, `image_url`, `active`).

---

## 13. Website Template Management

- **Frontend:** [src/templates/registry.js](./src/templates/registry.js) registers 15 UI showcase entries (6 live dental routes + 9 department design concepts), with helpers `getTemplatesByCategory` and `getTemplateBySlug`. Additionally, [src/templates/department/departmentConfigs.js](./src/templates/department/departmentConfigs.js) powers 7 interactive full-page department websites (`/sites/:deptSlug`).
- **Backend:** Persisted in PostgreSQL `templates` via [TemplateRepository.java](./backend/src/main/java/com/localcraft/repository/TemplateRepository.java) and seeded by [V2__seed_categories_and_templates.sql](./backend/src/main/resources/db/migration/V2__seed_categories_and_templates.sql) with 14 templates (6 dental designs + representative templates across the other 7 categories).

---

## 14. Dental Clinic Template Documentation

The Dental Clinics collection has **6 distinct live websites**:
1. **Clean & Modern** (`/dental/clinic-fresh`) — Modular multi-file template (`sectionRegistry.js`, `config.js`, `data/clinicGallery.js`, dedicated `components/`, `styles/`, pastel 3D SVG service art + lightbox gallery).
2. **Premium & Luxury** (`/dental/premium-luxury`) — Warm ivory & champagne editorial layout with interactive treatment filter.
3. **Friendly & Family** (`/dental/friendly-family`) — Coral-and-sage layout with interactive Care by Age tabs.
4. **Dark Premium** (`/dental/dark-premium`) — Midnight obsidian & brushed-gold high-privacy lounge aesthetic.
5. **Minimal & Professional** (`/dental/minimal-professional`) — Swiss-grid clinical presentation with structured treatments table.
6. **Tech & Futuristic** (`/dental/tech-futuristic`) — Deep-space navy & electric-cyan 3D scan workflow UI.

See [src/templates/dental/README.md](./src/templates/dental/README.md) and [docs/file-documentation/frontend/dental-clinic.md](./docs/file-documentation/frontend/dental-clinic.md).

---

## 15. Image and Asset Management

- **Category Preview Photos (`src/assets/previews/*.jpg`):** Dedicated `.jpg` imagery per industry (`college.jpg`, `dental-premium.jpg`, `hospital.jpg`, `hotel.jpg`, `kindergarten.jpg`, `orthopaedic.jpg`, `restaurant.jpg`, `school.jpg`).
- **Department 3D Artwork (`src/assets/departments/*.svg`):** Industry-specific pastel 3D SVG graphics (`ortho-joint-3d.svg`, `campus-stem-3d.svg`, `hospital-care-3d.svg`, `kids-blocks-3d.svg`) preventing cross-category image overlap.
- **Dental Clinic Assets (`src/templates/dental/clinic-fresh/assets/`):** `dental-hero.jpg`, doctor portrait SVGs (`doctor-ananya.svg`, `doctor-rohan.svg`, `doctor-priya.svg`), and soft-pastel clay-3D SVGs (`service-checkup.svg`, `service-cleaning.svg`, `service-aligners.svg`, `service-implants.svg`, `gallery-diagnostics.svg`, `gallery-sterilisation.svg`, `gallery-smile-treatment.svg`, `gallery-kids-corner.svg`, `gallery-doctors-care.svg`, `dental-suite.svg`).
- Assets are statically imported as ES modules so Vite hashes and bundles them into `dist/assets/`. Cloud object storage (AWS S3) is planned for future dynamic client uploads.

---

## 16. Spring Boot REST API Documentation

Base URL: `http://localhost:8080` · Swagger UI: `http://localhost:8080/swagger-ui.html` · OpenAPI Spec: `http://localhost:8080/v3/api-docs`

| Method | Endpoint | Purpose | Success Status |
|---|---|---|---|
| `GET` | `/api/categories` | List all 8 active business categories | `200 OK` |
| `GET` | `/api/categories/{id}` | Get category by numeric ID | `200 OK` / `404` |
| `GET` | `/api/categories/slug/{slug}` | Get category by slug | `200 OK` / `404` |
| `GET` | `/api/categories/{categoryId}/templates` | List active templates for category ID | `200 OK` / `404` |
| `GET` | `/api/templates` | List all 14 seeded active templates | `200 OK` |
| `GET` | `/api/templates/{id}` | Get template by numeric ID | `200 OK` / `404` |
| `GET` | `/api/templates/slug/{slug}` | Get template by slug | `200 OK` / `404` |
| `GET` | `/api/templates/category/{categorySlug}` | List active templates for category slug | `200 OK` / `404` |
| `POST` | `/api/appointments` | Submit dental appointment request | `201 Created` / `400` |
| `GET` | `/api/appointments` | List stored appointments | `200 OK` |
| `GET` | `/api/appointments/{id}` | Get appointment by ID | `200 OK` / `404` |
| `POST` | `/api/contact` | Submit general contact enquiry | `201 Created` / `400` |
| `GET` | `/api/contact` | List stored contact enquiries | `200 OK` |
| `GET` | `/api/contact/{id}` | Get contact enquiry by ID | `200 OK` / `404` |
| `POST` | `/api/customization-requests` | Submit customization brief (checks `selectedTemplateId` exists & active) | `201 Created` / `400` |
| `GET` | `/api/customization-requests` | List stored customization requests | `200 OK` |
| `GET` | `/api/customization-requests/{id}` | Get customization request by ID | `200 OK` / `404` |

Detailed request/response schemas: [docs/file-documentation/backend/controllers.md](./docs/file-documentation/backend/controllers.md) and [docs/file-documentation/backend/dtos.md](./docs/file-documentation/backend/dtos.md).

---

## 17. Request and Response Workflows

```mermaid
sequenceDiagram
    participant Client as Client (Postman / Future Frontend)
    participant Ctrl as Controller (@Valid)
    participant Svc as ServiceImpl
    participant Repo as InMemoryRepository
    participant Ex as GlobalExceptionHandler

    Client->>Ctrl: POST /api/appointments (JSON)
    alt Bean Validation Fails (@NotBlank, @Email, @Pattern, @FutureOrPresent)
        Ctrl-->>Ex: MethodArgumentNotValidException
        Ex-->>Client: 400 Bad Request { success: false, message: "Validation failed", errors: {...} }
    else Valid DTO
        Ctrl->>Svc: submitAppointment(request)
        Svc->>Repo: save(appointment)
        Repo-->>Svc: saved entity (with AtomicLong ID)
        Svc-->>Ctrl: AppointmentResponse
        Ctrl-->>Client: 201 Created { success: true, message: "...", data: {...} }
    end
```

---

## 18. Temporary Data Storage

- Every entity repository under `backend/src/main/java/com/localcraft/repository/memory/` uses a `ConcurrentHashMap<Long, T>` paired with an `AtomicLong` ID counter.
- Categories (8) and Templates (14) are populated automatically on startup via `@PostConstruct`.
- Appointments, Contact Enquiries, and Customization Requests start empty and persist only in JVM memory; **restarting the backend clears newly created records**.

---

## 19. Future PostgreSQL Integration

**Status: Planned (Not Implemented).** Current `pom.xml` intentionally omits `spring-boot-starter-data-jpa`, PostgreSQL driver, and H2.

Planned migration path:
```text
React Frontend -> Spring Boot Controller -> Service -> Repository Interface -> PostgreSQL + Spring Data JPA
```

Required steps when migrating:
1. Add `spring-boot-starter-data-jpa` and `org.postgresql:postgresql` to `backend/pom.xml`.
2. Add `spring.datasource.*` and `spring.jpa.*` properties in `backend/src/main/resources/application.properties`.
3. Create JPA `@Entity` classes + Spring Data JPA adapters implementing the existing `repository/*` interfaces.
4. Deactivate `repository/memory/*` (or move behind `@Profile("memory")`) and seed initial categories/templates via SQL migration (e.g., Flyway or `data.sql`).

---

## 20. Frontend and Backend Integration

**Status: Not Implemented Yet.**
- **CORS Ready:** Backend [CorsConfig.java](./backend/src/main/java/com/localcraft/config/CorsConfig.java) already allows `http://localhost:5173`, `http://localhost:5174`, and `http://localhost:5175` under `/api/**`.
- **Current Frontend Behaviour:** `GalleryContact.jsx`, `useAppointmentForm.js`, `Appointment.jsx`, and `DepartmentSiteApp.jsx` validate inputs in React state and build pre-filled `https://wa.me/...` links.
- **Next Integration Step:** Wire React `fetch` calls (via an environment-configured `VITE_API_BASE_URL`) to `POST /api/appointments`, `POST /api/contact`, `POST /api/customization-requests`, and `GET /api/categories` / `GET /api/templates`.

---

## 21. Application Setup

### Prerequisites
- Node.js & npm (Node `22.x` recommended)
- OpenJDK `17` (`java -version`)
- Apache Maven `3.8.7+` (`mvn -version`)

### Install Dependencies
```bash
# 1. Install frontend packages (from project root)
npm install

# 2. Verify backend compilation & tests (from backend/)
cd backend && mvn clean test
```

---

## 22. Running Frontend and Backend

### Frontend (`http://localhost:5173` or `5174`)
```bash
# From /home/divya/Documents/business-templates
npm run dev
```

### Backend (`http://localhost:8080`)
```bash
# Option A: From /home/divya/Documents/business-templates/backend
mvn spring-boot:run

# Option B: Run packaged executable JAR
java -jar backend/target/localcraft-backend-0.0.1-SNAPSHOT.jar
```

---

## 23. API Testing

- **Swagger UI:** Open `http://localhost:8080/swagger-ui.html` to inspect schemas and execute requests interactively.
- **Example `curl` / Postman Check:**
```bash
curl -s http://localhost:8080/api/categories
```
```json
POST http://localhost:8080/api/appointments
{
  "patientName": "Sample Patient",
  "email": "patient@example.com",
  "phoneNumber": "+91 98480 43210",
  "serviceRequired": "Teeth cleaning",
  "preferredDate": "2026-12-20",
  "preferredTime": "10:30 AM",
  "message": "Near Dilsukhnagar Metro"
}
```

---

## 24. Testing and Build Commands

```bash
# Frontend ESLint + production bundle (from project root)
npm run lint
npm run build

# Preview production frontend bundle locally
npm run preview

# Backend JUnit 5 + Mockito + MockMvc tests and JAR build (from backend/)
mvn clean package
```

---

## 25. Troubleshooting

- **Port `5173` already in use:** Vite automatically falls back to `5174`. Check terminal output for the active `Local:` URL and perform `Ctrl+Shift+R` in the browser if a cached HMR module was stuck.
- **Port `8080` already in use:** Override `server.port=8081` in `backend/src/main/resources/application.properties` or pass `--server.port=8081`.
- **Past appointment date `400 Bad Request`:** `preferredDate` has `@FutureOrPresent`; always test with today's date (`YYYY-MM-DD`) or a future date.
- **Java version mismatch:** `backend/pom.xml` targets Java `17` to match OpenJDK `17.0.21.1` installed on this system.

---

## 26. Coding Standards

- Follow [docs/development/coding-guidelines.md](./docs/development/coding-guidelines.md).
- Frontend: JavaScript + JSX (no TypeScript migration without approval), CSS Modules (`*.module.css`), semantic HTML, accessible form error links, ESLint clean (`npm run lint`).
- Backend: Strict Controller → Service → Repository separation, `@Valid` on all request bodies, unified `ApiResponse<T>` JSON responses, unit + integration tests for every service and endpoint.
- Documentation: Follow Part 10 maintenance rules in [docs/README.md](./docs/README.md).

---

## 27. How to Add a New Business Category

See the step-by-step checklist in [docs/development/adding-business-category.md](./docs/development/adding-business-category.md) (updating `src/assets/previews/`, `src/gallery/data/categories.js`, `src/templates/department/departmentConfigs.js`, `src/templates/registry.js`, and `InMemoryCategoryRepository.java`).

---

## 28. How to Add a New Website Template

See [docs/development/adding-template.md](./docs/development/adding-template.md) (creating a template folder or config variant, registering it in `src/templates/registry.js` and `src/App.jsx`, and seeding it in `InMemoryTemplateRepository.java`).

---

## 29. How to Add a New React Component

Create the component `ComponentName.jsx` and scoped `ComponentName.module.css` inside the target feature folder (`src/shared/components/`, `src/gallery/components/`, or `src/templates/<category>/<template>/components/`). If it represents a configurable clinic page section, register its type key inside `sectionRegistry.js` and enable it inside `config.js`.

---

## 30. How to Add a New Backend API

See [docs/development/adding-api.md](./docs/development/adding-api.md) (Model → Request/Response DTOs → Repository interface & `InMemory*` impl → Service interface & impl → Thin Controller → Mockito & MockMvc tests).

---

## 31. Development Roadmap

See [docs/development/roadmap.md](./docs/development/roadmap.md) and [docs/FEATURES_STATUS.md](./docs/FEATURES_STATUS.md):
- **Phase A (Completed):** React marketplace gallery, 6 live dental templates, 7 live department sites, Hyderabad localization, Spring Boot in-memory REST API.
- **Phase B (Next):** PostgreSQL + Spring Data JPA integration (`backend/`), React ↔ Spring Boot API wiring (`src/`).
- **Phase C (Planned):** Authentication (Spring Security + JWT), customer enquiry & appointment management dashboard, client media storage (S3), production deployment.

---

## 32. Future Enhancements

- Admin dashboard for managing enquiries, dental appointments, and template customization statuses.
- PostgreSQL persistence with Flyway schema versioning.
- Dynamic cloud asset hosting (AWS S3) for customer-uploaded logos and clinic photos.
- Automated email/WhatsApp Business webhook notifications on enquiry submission.
- Dedicated School Management Admin Portal (treated strictly as a separate future application).

---

## 33. Deployment Preparation

When preparing for deployment later:
- Run `npm run build` to output static frontend assets (`dist/`).
- Run `mvn clean package` in `backend/` to build the executable Spring Boot JAR.
- Externalize `app.cors.allowed-origins`, `spring.datasource.*`, and `VITE_API_BASE_URL` via environment variables rather than committing secrets.
