# `com.localcraft.exception` — Centralized Error Handling

## 1. Purpose
Ensures every API validation failure, missing resource, malformed body, or unexpected exception returns a consistent `ApiResponse` JSON payload with accurate HTTP status codes.

## 2. Files
- `ResourceNotFoundException.java` — Mapped to `404 Not Found`.
- `BadRequestException.java` — Mapped to `400 Bad Request`.
- `GlobalExceptionHandler.java` — `@RestControllerAdvice` handling:
  - `MethodArgumentNotValidException` → `400` with `errors` map `{ field: message }`
  - `BadRequestException`, `HttpMessageNotReadableException`, `MethodArgumentTypeMismatchException` → `400`
  - `ResourceNotFoundException` → `404`
  - Fallback `Exception` → `500 Internal Server Error`

## 3. Related Packages
- [../controller/README.md](../controller/README.md) · [../dto/README.md](../dto/README.md)
