# `com.localcraft.config` — Spring Configuration Classes

## 1. Purpose
Configures cross-origin access for the React + Vite frontend and Swagger / OpenAPI UI metadata.

## 2. Files
- `CorsConfig.java` — Implements `WebMvcConfigurer.addCorsMappings`, allowing `/api/**` requests from origins configured via `app.cors.allowed-origins` (`http://localhost:5173`, `http://localhost:5174`, `http://localhost:5175`).
- `OpenApiConfig.java` — Declares the `OpenAPI` bean configuring Swagger title (`LocalCraft Templates API`), version (`1.0.0`), description, and LocalCraft Studio Hyderabad contact info.

## 3. Related Files
- [../../../../resources/application.properties](../../../../resources/application.properties) · [../README.md](../README.md)
