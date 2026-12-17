# `src/test/java/com/localcraft/` — Backend Unit & Integration Tests

## 1. Purpose
Verifies business rules, validation rules, error envelopes, CORS headers, seeded catalog endpoints, and OpenAPI availability using **JUnit 5**, **Mockito**, and **Spring `MockMvc`**.

## 2. Test Suites (`24` total tests passing)
- `ApiEndpointsIntegrationTest.java` (`@SpringBootTest` + `@AutoConfigureMockMvc`, **6 tests**): verifies `/api/categories`, `/api/templates`, `404` formatting, `POST /api/appointments` (`201` + validation `400`), `POST /api/contact`, `POST /api/customization-requests`, `OPTIONS` CORS preflight, and `/v3/api-docs`.
- `service/impl/CategoryServiceImplTest.java` (**5 tests**)
- `service/impl/TemplateServiceImplTest.java` (**4 tests**)
- `service/impl/AppointmentServiceImplTest.java` (**3 tests**)
- `service/impl/ContactServiceImplTest.java` (**3 tests**)
- `service/impl/CustomizationServiceImplTest.java` (**3 tests**)

## 3. Running Tests
```bash
mvn clean test
```

## 4. Related Folders
- [../../../../../README.md](../../../../../README.md) · [../../../../main/java/com/localcraft/service/README.md](../../../../main/java/com/localcraft/service/README.md)
