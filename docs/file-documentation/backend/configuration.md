# Backend Configuration (`com.localcraft.config` & `application.properties`)

## 1. `backend/src/main/resources/application.properties`
- Sets `spring.application.name=localcraft-backend` and `server.port=8080`.
- Configures PostgreSQL datasource via env vars with safe defaults:
  - `spring.datasource.url=${DB_URL:jdbc:postgresql://localhost:5432/template_db}`
  - `spring.datasource.username=${DB_USERNAME:postgres}`
  - `spring.datasource.password=${DB_PASSWORD:}`
- Sets `spring.jpa.hibernate.ddl-auto=validate`, `spring.jpa.open-in-view=false`, and `spring.flyway.enabled=true`.
- Configures `app.cors.allowed-origins=http://localhost:5173,http://localhost:5174,http://localhost:5175`.
- Configures `springdoc.api-docs.path=/v3/api-docs`, `springdoc.swagger-ui.path=/swagger-ui.html`, and hides exception stack traces from HTTP errors.

## 2. `CorsConfig.java` & `OpenApiConfig.java`
- `CorsConfig.java` enables `/api/**` CORS for Vite dev servers.
- `OpenApiConfig.java` defines Swagger title (`LocalCraft Templates API`, `1.0.0`).
