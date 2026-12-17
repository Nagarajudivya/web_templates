# Coding & Documentation Guidelines

## Frontend Standards (`src/`)
- Use **JavaScript + JSX** (no TypeScript migration without prior discussion).
- Style components with **CSS Modules** (`Component.module.css`) and `--color-*` custom properties mapped by `themeToCssVars`.
- Keep client data isolated in `config.js` / `departmentConfigs.js`; pass data down cleanly via props.
- Use accessible form labels, `aria-invalid`, `aria-describedby`, and `role="alert"` validation errors.
- Keep category assets strictly separated by industry (never display dental assets inside orthopaedic or school demos).
- Run `npm run lint` and `npm run build` after frontend edits.

## Backend Standards (`backend/`)
- Follow thin **Controller → Service → Repository Interface → Implementation** layering.
- Never place business logic inside `@RestController` or repository classes.
- Annotate all POST request DTOs with Jakarta Bean Validation (`@Valid`) and Swagger `@Schema`.
- Return uniform `ApiResponse<T>` JSON payloads and handle errors through `GlobalExceptionHandler`.
- Add JUnit 5 + Mockito unit tests for every new service method and `MockMvc` coverage for every endpoint.
- Run `mvn clean package` after backend edits.

## Documentation Standards (`docs/` & `README.md`)
- Update [FEATURES_STATUS.md](../FEATURES_STATUS.md) and append [DEVELOPMENT_LOG.md](../DEVELOPMENT_LOG.md) whenever adding features.
- Never describe planned work as implemented.
