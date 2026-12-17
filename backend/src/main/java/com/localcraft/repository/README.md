# `com.localcraft.repository` — Spring Data JPA Repositories

## 1. Purpose
Provides Spring Data JPA persistence repositories mapped to PostgreSQL tables (`categories`, `templates`, `appointments`, `contact_messages`, `customization_requests`).

## 2. Files (All Extend `JpaRepository<Entity, Long>`)
- `CategoryRepository.java` — `findAllByActiveTrueOrderByIdAsc()`, `findBySlugIgnoreCase(String slug)`
- `TemplateRepository.java` — `findAllByActiveTrueOrderByIdAsc()`, `findBySlugIgnoreCase(String slug)`, `findByCategoryIdAndActiveTrueOrderByIdAsc(Long categoryId)`
- `AppointmentRepository.java` — `findAllByOrderByIdAsc()`
- `ContactMessageRepository.java` — `findAllByOrderByIdAsc()`
- `CustomizationRequestRepository.java` — `findAllByOrderByIdAsc()`

## 3. Schema & Seed Migrations
Schema creation and initial catalog seeding live in Flyway migrations under `src/main/resources/db/migration/` (`V1__create_initial_tables.sql` and `V2__seed_categories_and_templates.sql`).

## 4. Related Packages
- [../service/README.md](../service/README.md) · [../model/README.md](../model/README.md) · [../../../../../../../docs/file-documentation/backend/repositories.md](../../../../../../../docs/file-documentation/backend/repositories.md)
