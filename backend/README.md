# `backend/` — LocalCraft Templates Spring Boot REST API

## 1. Purpose
Standalone Maven-based **Spring Boot 3.2.0 (Java 17)** backend exposing REST endpoints backed by **PostgreSQL (`template_db`)**, **Spring Data JPA**, and **Flyway** schema migrations.

## 2. Responsibilities
- Validate incoming client JSON requests using Jakarta Validation (`@Valid`).
- Return uniform `ApiResponse<T>` JSON envelopes and proper HTTP status codes (`200`, `201`, `400`, `404`, `500`) without leaking SQL/credential details.
- Persist categories, templates, dental appointments, contact messages, and website customization requests in PostgreSQL using Flyway-managed tables (`spring.jpa.hibernate.ddl-auto=validate`).
- Serve interactive Swagger UI (`/swagger-ui.html`) and allow CORS from local Vite dev origins (`5173`, `5174`, `5175`).

## 3. Important Files
- `pom.xml` — Parent `spring-boot-starter-parent:3.2.0`, Java `17`, `spring-boot-starter-web`, `spring-boot-starter-validation`, `spring-boot-starter-data-jpa`, `postgresql`, `flyway-core:10.10.0`, `flyway-database-postgresql:10.10.0`, `springdoc-openapi-starter-webmvc-ui:2.2.0`, `spring-boot-starter-test`.
- `src/main/resources/application.properties` — Server port `8080`, env-driven `DB_URL` / `DB_USERNAME` / `DB_PASSWORD`, Hibernate `validate`, Flyway enabled, CORS, Swagger.
- `src/main/resources/db/migration/` — `V1__create_initial_tables.sql` & `V2__seed_categories_and_templates.sql`.
- `.env.example` — Sample environment variables template (no hardcoded secrets).
- `src/main/java/com/localcraft/` — All Java application packages.
- `src/test/java/com/localcraft/` — Mockito unit tests & `@WebMvcTest` controller tests (`24` passing tests).

## 4. Build & Run Commands
```bash
# Run tests and package executable JAR
mvn clean package

# Export PostgreSQL credentials and start backend server on port 8080
export DB_URL=jdbc:postgresql://localhost:5432/template_db
export DB_USERNAME=postgres
export DB_PASSWORD=<your-postgres-password>
mvn spring-boot:run
```

## 5. Related Documentation
- [../README.md](../README.md) · [../docs/architecture/backend-architecture.md](../docs/architecture/backend-architecture.md) · [./src/main/java/com/localcraft/README.md](./src/main/java/com/localcraft/README.md)
