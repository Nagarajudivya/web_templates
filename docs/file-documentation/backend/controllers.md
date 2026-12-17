# Backend Controllers & Complete API Reference (`com.localcraft.controller`)

All controllers wrap results in `ApiResponse<T>` (`success`, `message`, `data`, `errors`) and carry Swagger `@Tag` and `@Operation` metadata.

---

## 1. `CategoryController.java` (`/api/categories`)
- **File Path:** `backend/src/main/java/com/localcraft/controller/CategoryController.java`
- **Dependencies:** `CategoryService`, `TemplateService`

| Method | Endpoint | Success Status | Description |
|---|---|---|---|
| `GET` | `/api/categories` | `200 OK` | Returns all 8 active business categories. |
| `GET` | `/api/categories/{id}` | `200 OK` / `404` / `400` | Fetches one category by positive numeric ID. |
| `GET` | `/api/categories/slug/{slug}` | `200 OK` / `404` | Fetches one category by URL slug (e.g., `dental-clinics`). |
| `GET` | `/api/categories/{categoryId}/templates` | `200 OK` / `404` | Lists all active templates belonging to `categoryId`. |

---

## 2. `TemplateController.java` (`/api/templates`)
- **File Path:** `backend/src/main/java/com/localcraft/controller/TemplateController.java`
- **Dependencies:** `TemplateService`

| Method | Endpoint | Success Status | Description |
|---|---|---|---|
| `GET` | `/api/templates` | `200 OK` | Returns all 14 active templates across categories. |
| `GET` | `/api/templates/{id}` | `200 OK` / `404` / `400` | Fetches one template by ID. |
| `GET` | `/api/templates/slug/{slug}` | `200 OK` / `404` | Fetches one template by slug (e.g., `clinic-fresh`). |
| `GET` | `/api/templates/category/{categorySlug}` | `200 OK` / `404` | Lists active templates matching category slug. |

---

## 3. `AppointmentController.java` (`/api/appointments`)
- **File Path:** `backend/src/main/java/com/localcraft/controller/AppointmentController.java`
- **Dependencies:** `AppointmentService`

| Method | Endpoint | Body / Validation | Status Codes |
|---|---|---|---|
| `POST` | `/api/appointments` | `@Valid AppointmentRequest` | `201 Created`, `400 Bad Request` |
| `GET` | `/api/appointments` | None | `200 OK` |
| `GET` | `/api/appointments/{id}` | Path variable `id` | `200 OK`, `404 Not Found` |

**Example Request (`POST /api/appointments`):**
```json
{
  "patientName": "Sample Patient",
  "email": "patient@example.com",
  "phoneNumber": "+91 98480 43210",
  "serviceRequired": "Teeth cleaning",
  "preferredDate": "2026-12-20",
  "preferredTime": "10:30 AM",
  "message": "Near Dilsukhnagar Metro"
}
```
**Example Success (`201 Created`):**
```json
{
  "success": true,
  "message": "Appointment submitted successfully",
  "data": {
    "id": 1,
    "patientName": "Sample Patient",
    "status": "PENDING"
  }
}
```

---

## 4. `ContactController.java` (`/api/contact`)
- **File Path:** `backend/src/main/java/com/localcraft/controller/ContactController.java`
- **Dependencies:** `ContactService`

| Method | Endpoint | Body / Validation | Status Codes |
|---|---|---|---|
| `POST` | `/api/contact` | `@Valid ContactRequest` | `201 Created`, `400 Bad Request` |
| `GET` | `/api/contact` | None | `200 OK` |
| `GET` | `/api/contact/{id}` | Path variable `id` | `200 OK`, `404 Not Found` |

---

## 5. `CustomizationController.java` (`/api/customization-requests`)
- **File Path:** `backend/src/main/java/com/localcraft/controller/CustomizationController.java`
- **Dependencies:** `CustomizationService`

| Method | Endpoint | Body / Validation | Status Codes |
|---|---|---|---|
| `POST` | `/api/customization-requests` | `@Valid CustomizationRequestDto` (`selectedTemplateId` must exist & be active) | `201 Created`, `400 Bad Request` |
| `GET` | `/api/customization-requests` | None | `200 OK` |
| `GET` | `/api/customization-requests/{id}` | Path variable `id` | `200 OK`, `404 Not Found` |
