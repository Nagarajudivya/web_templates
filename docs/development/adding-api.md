# How to Add a New Backend API

Follow the 4-layer architecture inside `backend/src/main/java/com/localcraft/`:

1. **Model (`model/`):** Create a plain Java class (e.g. `Review.java`) with domain fields and constructors.
2. **DTOs (`dto/request/` & `dto/response/`):**
   - Create request DTO with `@NotBlank`, `@Email`, `@Schema`, etc.
   - Create response DTO with static `fromModel(...)` mapper.
3. **Repository (`repository/` + `repository/memory/`):**
   - Define interface methods (`findAll`, `findById`, `save`).
   - Implement `InMemory...Repository` with `ConcurrentHashMap<Long, ...>` + `AtomicLong`.
4. **Service (`service/` + `service/impl/`):**
   - Define business interface and `@Service` implementation checking invalid/missing inputs and returning response DTOs.
5. **Controller (`controller/`):**
   - Expose `@RestController` endpoints under `/api/...`, validate inputs with `@Valid`, add Swagger `@Tag`/`@Operation`, and return `ApiResponse.success(...)`.
6. **Tests (`src/test/java/com/localcraft/`):**
   - Add unit tests (`Mockito`) for the service and `MockMvc` cases in `ApiEndpointsIntegrationTest.java`.
7. **Verify:** Run `mvn clean package` and inspect the new endpoints at `http://localhost:8080/swagger-ui.html`.
