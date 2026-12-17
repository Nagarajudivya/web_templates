# LocalCraft Templates — Technical Documentation Hub

Welcome to the centralized technical reference for **LocalCraft Templates**. Use this index to navigate architecture guides, individual source-file references, development runbooks, and project status trackers.

---

## Navigation

### Status & History
- [Features Status Matrix](./FEATURES_STATUS.md) — Current `Completed` / `In Progress` / `Planned` / `Not Implemented` state across every module.
- [Development Log](./DEVELOPMENT_LOG.md) — Chronological engineering log of changes, architecture updates, tests, and doc updates.

### Architecture (`docs/architecture/`)
- [System Architecture](./architecture/system-architecture.md) — Overall React + Spring Boot topology, boundaries, and PostgreSQL roadmap.
- [Frontend Architecture](./architecture/frontend-architecture.md) — React 19 + Vite 8 + React Router 7 + CSS Modules design.
- [Backend Architecture](./architecture/backend-architecture.md) — Spring Boot 3.2 layered design (Controller → Service → Repository → In-Memory).
- [Data Flow](./architecture/data-flow.md) — End-to-end UI rendering, WhatsApp flows, and REST request lifecycles.

### File-by-File Reference (`docs/file-documentation/`)
- **Frontend:** [application-entry.md](./file-documentation/frontend/application-entry.md) · [routing.md](./file-documentation/frontend/routing.md) · [gallery.md](./file-documentation/frontend/gallery.md) · [shared-components.md](./file-documentation/frontend/shared-components.md) · [template-registry.md](./file-documentation/frontend/template-registry.md) · [dental-clinic.md](./file-documentation/frontend/dental-clinic.md)
- **Backend:** [application-entry.md](./file-documentation/backend/application-entry.md) · [controllers.md](./file-documentation/backend/controllers.md) · [services.md](./file-documentation/backend/services.md) · [repositories.md](./file-documentation/backend/repositories.md) · [dtos.md](./file-documentation/backend/dtos.md) · [models.md](./file-documentation/backend/models.md) · [exception-handling.md](./file-documentation/backend/exception-handling.md) · [configuration.md](./file-documentation/backend/configuration.md)

### Development Guides (`docs/development/`)
- [Setup Guide](./development/setup-guide.md)
- [Coding Guidelines](./development/coding-guidelines.md)
- [Adding a Business Category](./development/adding-business-category.md)
- [Adding a Website Template](./development/adding-template.md)
- [Adding a Backend API](./development/adding-api.md)
- [Roadmap](./development/roadmap.md)

---

## Documentation Maintenance Rules

Treat documentation as a mandatory part of every feature or bug fix:

1. Inspect every file created or modified before writing documentation.
2. Update the root [README.md](../README.md) whenever architecture, tech versions, or top-level features change.
3. Update the relevant folder `README.md` (`src/.../README.md` or `backend/.../README.md`).
4. Update the matching document in `docs/file-documentation/`.
5. Update API examples and schemas in `controllers.md` and `dtos.md` whenever endpoints change.
6. Update Mermaid diagrams in `docs/architecture/` when data flows or boundaries change.
7. Update [FEATURES_STATUS.md](./FEATURES_STATUS.md).
8. Append a dated entry in [DEVELOPMENT_LOG.md](./DEVELOPMENT_LOG.md).
9. Update setup instructions if ports, Node/JDK versions, or Maven/npm dependencies change.
10. Document **only actual implemented code**; mark upcoming features clearly as **Planned** or **Not Implemented**.
