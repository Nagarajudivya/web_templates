# Backend Exception Handling (`com.localcraft.exception`)

## Files
- **`ResourceNotFoundException.java`:** Unchecked `RuntimeException` thrown when a requested ID or slug does not exist.
- **`BadRequestException.java`:** Unchecked `RuntimeException` thrown when business rules fail (e.g., invalid non-positive ID, past appointment date, nonexistent `selectedTemplateId`).
- **`GlobalExceptionHandler.java`:** Annotated with `@RestControllerAdvice`.

## HTTP Status Mapping
- `MethodArgumentNotValidException` → **`400 Bad Request`** (`{ "success": false, "message": "Validation failed", "errors": { "field": "message" } }`)
- `BadRequestException` → **`400 Bad Request`** (`{ "success": false, "message": "..." }`)
- `HttpMessageNotReadableException` / `MethodArgumentTypeMismatchException` → **`400 Bad Request`**
- `ResourceNotFoundException` → **`404 Not Found`**
- Uncaught `Exception` → **`500 Internal Server Error`** (`"An unexpected internal server error occurred"`)
