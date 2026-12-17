# Project Development Roadmap

## Phase 1: Foundation & First Dental Template — Completed
- Fixed missing CSS Modules, repaired routes, built modular `BrightSmile — Clean & Modern` (`/dental/clinic-fresh`) with section registry and config system.

## Phase 2: Marketplace Gallery & Multi-Template Expansion — Completed
- Built 3-level showcase (`/`, `/categories/:slug`, `/templates/:slug` with Desktop/Tablet/Mobile preview).
- Added 5 additional live dental styles (`premium-luxury`, `friendly-family`, `dark-premium`, `minimal-professional`, `tech-futuristic`).
- Added 7 live department showcases (`/sites/:deptSlug`).
- Upgraded thumbnails to category photography and dental cards to pastel clay-3D artwork; localized all demo businesses to Dilsukhnagar Metro, Hyderabad.

## Phase 3: Spring Boot REST Backend (In-Memory) — Completed
- Created `backend/` (Java 17, Spring Boot 3.2.0, Springdoc OpenAPI 2.2.0) with 5 modules, validation, `@RestControllerAdvice`, CORS, Swagger UI, and 24 passing unit/integration tests.

## Phase 4: PostgreSQL Persistence — Next Milestone (Not Started)
- Add `spring-boot-starter-data-jpa` & `postgresql` driver.
- Configure PostgreSQL datasource & schema initialization (Flyway / `data.sql`).
- Add `repository/jpa/` adapters implementing existing `repository/*` interfaces.

## Phase 5: Frontend ↔ Backend API Integration — Planned
- Replace frontend-only form handlers (`GalleryContact`, `Appointment`, `useAppointmentForm`, `DepartmentSiteApp`) and static catalog loaders with `fetch` API services pointing to `http://localhost:8080/api/*` while retaining optional WhatsApp quick-share actions.

## Phase 6: Admin Portal, Auth & Cloud Deployment — Planned
- Spring Security + JWT authentication for agency admin dashboard.
- Enquiry, appointment, and template management screens.
- AWS S3 bucket storage for client photos/logos + production hosting.
- Separate School Management Admin Portal application (kept distinct from public school templates).
