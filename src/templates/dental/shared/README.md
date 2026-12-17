# `src/templates/dental/shared/` — Shared Dental Template Modules

## 1. Purpose
Shares interactive clinic gallery UI, appointment enquiry form state/validation, and dental SVG icons across the 5 additional dental themes (`premium-luxury`, `friendly-family`, `dark-premium`, `minimal-professional`, `tech-futuristic`) without duplicating form or lightbox logic.

## 2. Important Files
- `useAppointmentForm.js` — Exports `useAppointmentForm({ clinicName, whatsapp })` and `todayDateString()`. Validates name, 10–13 digit phone, service selection, and non-past dates, and builds a pre-filled `wa.me` WhatsApp URL. *(Frontend-only; does not POST to the backend yet.)*
- `SharedDentalGallery.jsx` & `SharedDentalGallery.module.css` — Interactive clinic gallery supporting theme variants (`warm`, etc.), category filter chips, and `GalleryLightbox`. Reads `CLINIC_GALLERY_ITEMS` & `GALLERY_FILTERS` from `../clinic-fresh/data/clinicGallery.js`.
- `DentalIcon.jsx` — Lightweight inline `<svg>` icon wrapper covering dental, scan, clock, phone, WhatsApp, and check glyphs.

## 3. Dependencies
- `react`, `../clinic-fresh/data/clinicGallery.js`, `../clinic-fresh/components/GalleryLightbox.jsx`.

## 4. Extending or Modifying
Keep shared dental logic backward-compatible across all 5 dental templates that consume `useAppointmentForm` and `SharedDentalGallery`.

## 5. Related Folders
- [../README.md](../README.md) · [../clinic-fresh/README.md](../clinic-fresh/README.md)
