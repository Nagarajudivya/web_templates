# `com.localcraft.controller` — REST API Controllers

## 1. Purpose
Provides the thin HTTP/JSON entrypoints for the backend REST API, keeping validation wiring and status codes clean while delegating all domain logic to `@Service` classes.

## 2. Files & Endpoints
- `CategoryController.java` (`/api/categories`): `GET /`, `GET /{id}`, `GET /slug/{slug}`, `GET /{categoryId}/templates`.
- `TemplateController.java` (`/api/templates`): `GET /`, `GET /{id}`, `GET /slug/{slug}`, `GET /category/{categorySlug}`.
- `AppointmentController.java` (`/api/appointments`): `POST /` (`201`), `GET /`, `GET /{id}`.
- `ContactController.java` (`/api/contact`): `POST /` (`201`), `GET /`, `GET /{id}`.
- `CustomizationController.java` (`/api/customization-requests`): `POST /` (`201`), `GET /`, `GET /{id}`.

## 3. Responsibilities & Dependencies
Each controller constructor-injects its service interface, applies `@Valid @RequestBody` on `POST` endpoints, adds Swagger `@Tag`/`@Operation` annotations, and returns `ResponseEntity<ApiResponse<T>>`.

## 4. Extending Safely
Never inject repository beans directly into controllers. Always route through a service interface and return `ApiResponse.success(...)`.

## 5. Related Packages
- [../service/README.md](../service/README.md) · [../dto/README.md](../dto/README.md) · [../exception/README.md](../exception/README.md)
