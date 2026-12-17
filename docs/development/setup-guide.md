# Local Setup Guide

## 1. System Prerequisites
- **Node.js & npm:** Node `22.x` recommended (Vite 8 + React 19).
- **Java JDK:** OpenJDK `17` (`17.0.21.1` verified on host).
- **Maven:** Apache Maven `3.8.7+`.
- *(Future milestone only)*: PostgreSQL (`psql` is already installed on the host, not yet wired into `backend/pom.xml`).

## 2. Frontend Setup & Commands
Run from `/home/divya/Documents/business-templates`:
```bash
npm install
npm run dev      # Starts Vite dev server (http://localhost:5173 or 5174)
npm run lint     # Runs ESLint 10 across JS/JSX files
npm run build    # Produces dist/ production bundle
```

## 3. Backend Setup & Commands
Run from `/home/divya/Documents/business-templates/backend`:
```bash
mvn clean test          # Runs 24 JUnit 5 + Mockito + MockMvc tests
mvn clean package       # Tests + builds target/localcraft-backend-0.0.1-SNAPSHOT.jar
mvn spring-boot:run     # Starts REST API + Swagger UI on http://localhost:8080
```

## 4. Verification URLs
- **Frontend Gallery:** `http://localhost:5173/` (or `5174`)
- **Swagger UI:** `http://localhost:8080/swagger-ui.html`
- **OpenAPI JSON:** `http://localhost:8080/v3/api-docs`
- **Categories API Check:** `http://localhost:8080/api/categories`
