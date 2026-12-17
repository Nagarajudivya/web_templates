# `com.localcraft.service` — Business Logic Layer

## 1. Purpose
Separates business rule interfaces (`service/`) from concrete `@Service` classes (`service/impl/`) to handle validation, cross-entity checks, trimming, status assignment, and DTO conversion.

## 2. Files
- Interfaces: `CategoryService.java`, `TemplateService.java`, `AppointmentService.java`, `ContactService.java`, `CustomizationService.java`.
- Implementations (`impl/`):
  - `CategoryServiceImpl.java` — Filters active categories, enforces positive IDs, throws `ResourceNotFoundException` when missing.
  - `TemplateServiceImpl.java` — Resolves templates by ID, slug, `categoryId`, or `categorySlug` (validating category existence first).
  - `AppointmentServiceImpl.java` — Guards against past dates, trims strings, sets `"PENDING"` status & `Instant.now()`.
  - `ContactServiceImpl.java` — Validates & trims contact payloads, sets `"NEW"` status & `Instant.now()`.
  - `CustomizationServiceImpl.java` — Verifies `selectedTemplateId` exists and is active before saving (`BadRequestException` otherwise).

## 3. Related Packages
- [../controller/README.md](../controller/README.md) · [../repository/README.md](../repository/README.md) · [../../../../../../../docs/file-documentation/backend/services.md](../../../../../../../docs/file-documentation/backend/services.md)
