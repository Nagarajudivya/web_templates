# Backend DTOs (`com.localcraft.dto`)

## Response Wrapper (`response/ApiResponse.java`)
- **Fields:** `boolean success`, `String message`, `T data`, `Map<String, String> errors`.
- **Serialization:** `@JsonInclude(JsonInclude.Include.NON_NULL)` ensures `success` payloads omit `errors` and validation error payloads omit `data`.
- **Factories:** `ApiResponse.success(message, data)`, `ApiResponse.error(message)`, `ApiResponse.error(message, errors)`.

## Read DTOs (`response/*.java`)
- `CategoryResponse`, `TemplateResponse`, `AppointmentResponse`, `ContactResponse`, `CustomizationResponse`.
- Each defines a static `fromModel(...)` mapper converting domain POJOs cleanly without exposing internal storage assumptions.

## Request DTOs (`request/*.java`)
All phone fields enforce `^(?=(?:.*\\d){10,15}$)[+]?[0-9\\s()-]+$` (accepting `+91 98480 43210` or 10–15 digits while rejecting short numbers like `123`).
- **`AppointmentRequest.java`:** `patientName` (`@NotBlank`), `email` (`@NotBlank @Email`), `phoneNumber`, `serviceRequired` (`@NotBlank`), `preferredDate` (`@NotNull @FutureOrPresent`), `preferredTime` (`@NotBlank`), optional `message` (`@Size(max = 1000)`).
- **`ContactRequest.java`:** `name`, `email`, `phoneNumber`, `subject`, `message` (`@Size(min = 5, max = 2000)`).
- **`CustomizationRequestDto.java`:** `customerName`, `email`, `phoneNumber`, `businessName`, `businessCategory`, `selectedTemplateId` (`@NotNull @Positive`), `requirements` (`@Size(min = 5, max = 2000)`), optional `additionalMessage`.
