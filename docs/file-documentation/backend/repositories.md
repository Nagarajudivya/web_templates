# Backend Repositories (`com.localcraft.repository`) & Flyway Migrations

## Spring Data JPA Interfaces (`backend/src/main/java/com/localcraft/repository/`)
All repositories extend `JpaRepository<Entity, Long>`:
- **`CategoryRepository.java`:** `findAllByActiveTrueOrderByIdAsc()`, `findBySlugIgnoreCase(String slug)`
- **`TemplateRepository.java`:** `findAllByActiveTrueOrderByIdAsc()`, `findBySlugIgnoreCase(String slug)`, `findByCategoryIdAndActiveTrueOrderByIdAsc(Long categoryId)`
- **`AppointmentRepository.java`:** `findAllByOrderByIdAsc()`
- **`ContactMessageRepository.java`:** `findAllByOrderByIdAsc()`
- **`CustomizationRequestRepository.java`:** `findAllByOrderByIdAsc()`

## Flyway SQL Migrations (`backend/src/main/resources/db/migration/`)
- **`V1__create_initial_tables.sql`:** Creates `categories`, `templates`, `appointments`, `contact_messages`, and `customization_requests` with primary keys, unique constraints, foreign keys (`templates.category_id -> categories.id`, optional `customization_requests.selected_template_id -> templates.id`), and indexes.
- **`V2__seed_categories_and_templates.sql`:** Idempotent seed rows (`ON CONFLICT (slug) DO NOTHING`) for the 8 categories and 14 templates matching frontend config slugs.
