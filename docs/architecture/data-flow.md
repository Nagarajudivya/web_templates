# Data Flow

This document traces both current flows (Frontend UI + Standalone Backend REST API) and how they will connect.

## 1. Frontend Navigation & Config-to-UI Flow

```mermaid
flowchart TD
    C["config.js / departmentConfigs.js\n(Business details, theme palette, sections)"] -->|"themeToCssVars(theme)"| CSS["CSS Custom Properties\n(--color-primary, etc.)"]
    C -->|"sections array"| REG["sectionRegistry.js\n(Maps type -> React Component)"]
    REG -->|"Renders active sections"| SEC["Hero, About, Services,\nGallery, Doctors, Contact, Appointment"]
    SEC -->|"Form Submit"| VAL["Frontend Validation\n(useAppointmentForm / GalleryContact)"]
    VAL -->|"Success"| WA["Pre-filled WhatsApp URL\nhttps://wa.me/..."]
```

## 2. Backend REST Request Lifecycle

1. Client (Postman, Swagger UI, or future React client) sends HTTP request to `http://localhost:8080/api/...`.
2. `CorsConfig` validates `Origin` header (`5173`, `5174`, `5175`) for browser requests.
3. Spring MVC routes to matching controller (`CategoryController`, `TemplateController`, `AppointmentController`, `ContactController`, `CustomizationController`).
4. For `POST` endpoints, `@Valid` runs Jakarta Bean Validation (`@NotBlank`, `@Email`, `@Pattern`, `@FutureOrPresent`, `@Positive`). Errors trigger `MethodArgumentNotValidException` → `GlobalExceptionHandler` → HTTP `400` with `errors` map.
5. Controller calls the service interface method (`@Service` implementation).
6. Service applies business checks (e.g., template existence lookup in `CustomizationServiceImpl`, past-date check in `AppointmentServiceImpl`), constructs domain model, calls `repository.save(...)` or `repository.find...(...)`, and maps to response DTO.
7. Controller returns `ResponseEntity` wrapping `ApiResponse.success(message, data)` (`200 OK` or `201 Created`).
