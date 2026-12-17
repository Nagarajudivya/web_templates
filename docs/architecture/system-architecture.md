# System Architecture

LocalCraft Templates currently consists of **two decoupled applications** inside `/home/divya/Documents/business-templates`:

1. **Frontend SPA (`src/`):** Built with React `19.3.1`, React Router `7.18.7`, Vite `8.4.0`, and CSS Modules. Runs on `http://localhost:5173` / `5174`.
2. **Backend REST Service (`backend/`):** Built with Java `17`, Spring Boot `3.2.0`, Jakarta Validation, and Springdoc OpenAPI `2.2.0`. Runs on `http://localhost:8080`.

> **Current Integration Boundary:** The React frontend currently runs completely standalone (reading JS configs and building pre-filled `wa.me` WhatsApp links on form submit). The Spring Boot backend has been built and verified via JUnit 5, Mockito, MockMvc, and Postman, with CORS enabled for Vite ports `5173`, `5174`, and `5175`. Wiring React `fetch` calls to `/api/*` and migrating storage to PostgreSQL are the planned next stages.

## High-Level Topology

```mermaid
flowchart TB
    subgraph Client ["Client Layer (Browser)"]
        UI["React 19 SPA\n(src/main.jsx -> src/App.jsx)"]
        GAL["Marketplace Gallery\n(/, /categories/:slug, /templates/:slug)"]
        LIVE["Live Website Templates\n(/dental/* and /sites/:deptSlug)"]
    end

    subgraph API ["Spring Boot Backend (localhost:8080)"]
        CORS["CorsConfig\nAllows 5173, 5174, 5175 on /api/**"]
        CTRL["REST Controllers\n/api/categories, /api/templates,\n/api/appointments, /api/contact,\n/api/customization-requests"]
        SVC["Service Layer\nValidation & DTO Mapping"]
        REPO["Repository Interfaces"]
        MEM["InMemory Repositories\n(ConcurrentHashMap + AtomicLong)"]
    end

    subgraph Future ["Planned Next Milestones (Not Yet Implemented)"]
        FETCH["Frontend API Client\n(fetch -> localhost:8080/api/*)"]
        PG[("PostgreSQL + Spring Data JPA")]
    end

    UI --> GAL & LIVE
    GAL & LIVE -. "Planned Integration" .-> FETCH -.-> CORS
    CORS --> CTRL --> SVC --> REPO --> MEM
    REPO -. "Planned Migration" .-> PG
```

## Architectural Boundaries
- **Frontend vs Backend:** Zero Node server-side rendering; Vite serves static ESM modules/assets while Spring Boot acts purely as a JSON REST API + Swagger host.
- **Persistence Isolation:** Controllers and Services never touch `ConcurrentHashMap` directly; they depend only on interfaces in `com.localcraft.repository`.
- **Category Isolation:** Each industry keeps its own preview photography and SVG illustrations rather than cross-importing unrelated department media.

## Related Documents
- [Frontend Architecture](./frontend-architecture.md)
- [Backend Architecture](./backend-architecture.md)
- [Data Flow](./data-flow.md)
