# `src/templates/dental/clinic-fresh/components/` — Dental Section & Modal Components

## 1. Purpose
Implements each visual section of the `BrightSmile Dental Care` template as an independent, prop-driven React component.

## 2. Files & Responsibilities
- `Navbar.jsx` & `Navbar.module.css` — Sticky responsive header building nav links automatically from `clinic.sections` where `enabled && navLabel`.
- `Hero.jsx` — Full-width photographic hero (`dental-hero.jpg`) with scrim, badge, CTAs, `tel:` link, and clinic stat highlights.
- `About.jsx` — Split clinic overview with primary/secondary imagery (`dental-premium.jpg`, `dental-suite.svg`), intro paragraphs, and checklist.
- `Services.jsx` — Service card grid displaying clean unobstructed pastel 3D SVGs (`service-checkup.svg`, `service-cleaning.svg`, `gallery-smile-treatment.svg`, `service-aligners.svg`, `service-implants.svg`, `gallery-kids-corner.svg`).
- `WhyChooseUs.jsx` — Split visual showcase (`dental-suite.svg`, `gallery-diagnostics.svg`) + 4 trust pillars.
- `Gallery.jsx`, `GalleryLightbox.jsx`, & `Gallery.module.css` — Asymmetric bento clinic gallery with filter chips (`All`, `Clinic Interior`, `Dental Treatments`, `Our Doctors`, `Equipment`) and accessible modal lightbox (`Escape`, `ArrowLeft`, `ArrowRight`).
- `Doctors.jsx` — Specialist profile cards with portrait SVGs (`doctor-ananya.svg`, `doctor-rohan.svg`, `doctor-priya.svg`) and initials fallback.
- `Testimonials.jsx` — Patient stories grid with star ratings and sample treatment labels.
- `Appointment.jsx` — Validated frontend booking form generating a pre-filled WhatsApp enquiry URL (`https://wa.me/...`).
- `Contact.jsx` — Hyderabad address with clickable Google Maps search link, phone, WhatsApp, email, opening hours, optional `mapEmbedUrl` iframe, and suite photo card.
- `Footer.jsx` — Brand tagline, section links, and non-medical demo disclaimer.
- `Icon.jsx` & `SectionHeading.jsx` — Inline SVG icons and consistent section title/subtitle wrapper.

## 3. Related Folders
- [../README.md](../README.md) · [../styles/README.md](../styles/README.md) · [../assets/README.md](../assets/README.md)
