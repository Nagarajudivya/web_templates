# Backend Services (`com.localcraft.service` & `impl`)

All `@Service` implementations program strictly against repository interfaces and convert domain models into response DTOs.

## 1. `CategoryServiceImpl.java`
- **File Path:** `backend/src/main/java/com/localcraft/service/impl/CategoryServiceImpl.java`
- **Responsibilities:** `getAllCategories()` filters `active == true`; `getCategoryById(Long)` rejects non-positive IDs (`BadRequestException`) and throws `ResourceNotFoundException` if missing; `getCategoryBySlug(String)` checks blank slugs and trims input.

## 2. `TemplateServiceImpl.java`
- **File Path:** `backend/src/main/java/com/localcraft/service/impl/TemplateServiceImpl.java`
- **Dependencies:** `TemplateRepository`, `CategoryRepository`.
- **Responsibilities:** Resolves templates by ID or slug; for `getTemplatesByCategoryId` and `getTemplatesByCategorySlug`, verifies category existence first via `CategoryRepository` before querying templates.

## 3. `AppointmentServiceImpl.java`
- **File Path:** `backend/src/main/java/com/localcraft/service/impl/AppointmentServiceImpl.java`
- **Responsibilities:** Rejects null payloads or past `preferredDate` (`BadRequestException`), trims strings, assigns `status = "PENDING"` and `createdAt = Instant.now()`, persists via `AppointmentRepository`.

## 4. `ContactServiceImpl.java`
- **File Path:** `backend/src/main/java/com/localcraft/service/impl/ContactServiceImpl.java`
- **Responsibilities:** Validates non-null payload, trims fields, sets `status = "NEW"` and `createdAt = Instant.now()`, persists via `ContactRepository`.

## 5. `CustomizationServiceImpl.java`
- **File Path:** `backend/src/main/java/com/localcraft/service/impl/CustomizationServiceImpl.java`
- **Dependencies:** `CustomizationRepository`, `TemplateRepository`.
- **Responsibilities:** Verifies `selectedTemplateId` exists in `TemplateRepository` and `active == true` (throwing `BadRequestException` otherwise), assigns `"NEW"` status + timestamp, saves entity.
