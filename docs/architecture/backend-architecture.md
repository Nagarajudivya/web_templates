# Backend Architecture

The backend is a Maven Spring Boot **3.2.0** application compiled with **OpenJDK 17** inside `backend/`. It follows a clean 4-layer architecture designed for immediate API testing with in-memory storage and zero-friction migration to PostgreSQL later.

## Layered Dependency Graph

```mermaid
flowchart LR
    C["Controllers\ncom.localcraft.controller"] --> S["Service Interfaces\ncom.localcraft.service"]
    SI["Service Implementations\ncom.localcraft.service.impl"] -. implements .-> S
    SI --> R["Repository Interfaces\ncom.localcraft.repository"]
    RM["InMemory Repositories\ncom.localcraft.repository.memory"] -. implements .-> R
    SI --> D["DTOs (Request / Response)\ncom.localcraft.dto"]
    RM --> M["Domain Models\ncom.localcraft.model"]
    EX["GlobalExceptionHandler\ncom.localcraft.exception"] --> D
```

## Package Breakdown
1. **`com.localcraft.config`**: `CorsConfig` allows `/api/**` from `http://localhost:5173`, `5174`, `5175`; `OpenApiConfig` configures Swagger metadata.
2. **`com.localcraft.controller`**: Thin REST controllers mapping endpoints, running `@Valid`, and wrapping responses in `ApiResponse<T>`.
3. **`com.localcraft.service` / `impl`**: Business rules (e.g., rejecting past appointment dates, confirming `selectedTemplateId` exists & is active, throwing `ResourceNotFoundException` on unknown IDs/slugs).
4. **`com.localcraft.repository` / `memory`**: Clean contracts paired with `ConcurrentHashMap<Long, Entity>` + `AtomicLong` implementations.
5. **`com.localcraft.model` / `dto` / `exception`**: Domain POJOs separated from HTTP validation DTOs and centralized `@RestControllerAdvice` error translation.

## Related Documents
- [Backend Controllers Reference](../file-documentation/backend/controllers.md)
- [Backend Repositories Reference](../file-documentation/backend/repositories.md)
- [Roadmap (PostgreSQL Plan)](../development/roadmap.md)
