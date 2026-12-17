# `com.localcraft` — Backend Application Root Package

## 1. Purpose
Root Java package (`backend/src/main/java/com/localcraft/`) housing the `@SpringBootApplication` entrypoint and all layered subpackages so Spring Boot component scanning discovers controllers, services, repositories, configuration, and advice automatically.

## 2. Contents
- `LocalCraftApplication.java` — Main method calling `SpringApplication.run(LocalCraftApplication.class, args)`.
- [config/](./config/README.md) — CORS and OpenAPI configuration.
- [controller/](./controller/README.md) — Thin REST controllers under `/api/*`.
- [service/](./service/README.md) — Business logic contracts & `impl/` implementations.
- [repository/](./repository/README.md) — Repository interfaces & `memory/` in-memory stores.
- [model/](./model/README.md) — Plain domain entities.
- [dto/](./dto/README.md) — Request validation DTOs & response wrappers.
- [exception/](./exception/README.md) — Custom exceptions & `@RestControllerAdvice`.

## 3. Related Folders
- [../../../../../README.md](../../../../../README.md) · [../../../../test/java/com/localcraft/README.md](../../../../test/java/com/localcraft/README.md)
