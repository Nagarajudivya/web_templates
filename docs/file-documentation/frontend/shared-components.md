# Shared Utilities & Chrome (`src/shared/` & `src/templates/dental/shared/`)

## 1. `src/shared/components/DemoTopBar.jsx`
- **File Path:** `src/shared/components/DemoTopBar.jsx`
- **Purpose:** Consistent top navigation strip rendered on standalone website demos (hidden automatically when `?embed=1`).
- **Props:** `{ templateName, category, categoryPath = '/', previewPath }`.
- **Dependencies:** `Link` (`react-router-dom`), `GalleryIcon` (`../../gallery/components/GalleryIcon.jsx`), `DemoTopBar.module.css`.

## 2. `src/shared/utils/themeToCssVars.js`
- **File Path:** `src/shared/utils/themeToCssVars.js`
- **Purpose:** Converts a plain theme object into CSS custom properties.
- **Function:** `themeToCssVars(theme)` maps `primaryDark: '#084f57'` → `'--color-primary-dark': '#084f57'`.

## 3. `src/templates/dental/shared/useAppointmentForm.js`
- **File Path:** `src/templates/dental/shared/useAppointmentForm.js`
- **Purpose:** Reusable React state hook for dental appointment forms (`premium-luxury`, `friendly-family`, `dark-premium`, `minimal-professional`, `tech-futuristic`).
- **Parameters & Return:** Accepts `{ clinicName, whatsapp }`. Returns `{ values, errors, submitted, whatsappLink, handleChange, handleSubmit, resetSubmitted }` plus exported helper `todayDateString()`.
- **Validation:** Name >= 2 chars, phone 10–13 numeric digits, required service, non-past `date`. Builds a pre-filled WhatsApp enquiry URL without database persistence.
- **Future Improvement:** Add optional async submission mode calling `POST /api/appointments` while keeping WhatsApp as a secondary convenience button.

## 4. `src/templates/dental/shared/SharedDentalGallery.jsx` & `DentalIcon.jsx`
- **File Paths:** `src/templates/dental/shared/SharedDentalGallery.jsx`, `src/templates/dental/shared/DentalIcon.jsx`
- **Purpose:** Shared filterable clinic gallery with lightbox (`variant` prop styling) and dental SVG icon renderer across the 5 additional dental themes.
