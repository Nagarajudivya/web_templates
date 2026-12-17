# `com.localcraft.dto` — Request Validation & Response Envelopes

## 1. Purpose
Separates external HTTP JSON payloads from internal domain `model` classes.

## 2. Subpackages & Files
- `request/`:
  - `AppointmentRequest.java` — Validates `patientName`, `@Email`, 10–15 digit `phoneNumber` regex, `serviceRequired`, `@FutureOrPresent preferredDate`, `preferredTime`, optional `message`.
  - `ContactRequest.java` — Validates `name`, `@Email`, 10–15 digit `phoneNumber`, `subject`, `message` (5–2000 chars).
  - `CustomizationRequestDto.java` — Validates `customerName`, `@Email`, `phoneNumber`, `businessName`, `businessCategory`, `@Positive selectedTemplateId`, `requirements`, optional `additionalMessage`.
- `response/`:
  - `ApiResponse.java` — Standard JSON wrapper (`success`, `message`, `data`, `errors`) using `@JsonInclude(NON_NULL)`.
  - `CategoryResponse.java`, `TemplateResponse.java`, `AppointmentResponse.java`, `ContactResponse.java`, `CustomizationResponse.java` — Clean read projections built via static `fromModel(...)`.

## 3. Related Packages
- [../controller/README.md](../controller/README.md) · [../model/README.md](../model/README.md) · [../../../../../../../docs/file-documentation/backend/dtos.md](../../../../../../../docs/file-documentation/backend/dtos.md)
