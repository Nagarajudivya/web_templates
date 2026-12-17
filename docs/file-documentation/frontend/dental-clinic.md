# Dental Clinic Templates (`src/templates/dental/`)

## 1. Flagship Template: `clinic-fresh` (`/dental/clinic-fresh`)

### Core Orchestration Files
- **`src/templates/dental/clinic-fresh/ClinicFreshApp.jsx`**
  - Applies `themeToCssVars(clinicConfig.theme)` to `.root`.
  - Hides `DemoTopBar` when `searchParams.get('embed') === '1'`.
  - Filters `clinicConfig.sections` by `enabled` and renders matching components via `sectionRegistry.js`.
- **`src/templates/dental/clinic-fresh/config.js`**
  - Single configuration source for `BrightSmile Dental Care`: Dilsukhnagar Metro address (`Plot 14, P&T Colony, Near Dilsukhnagar Metro Station, Hyderabad 500060`), phone (`+91 98480 43210`), WhatsApp, theme tokens (`#0b6e78` primary, `#f4b740` accent), hero copy & stats, about copy, 6 pastel 3D SVG services, 3 fictional doctor profiles, why-choose showcase, appointment intro, contact asset, and ordered `sections` list.
- **`src/templates/dental/clinic-fresh/sectionRegistry.js`**
  - Maps `'hero' | 'about' | 'services' | 'gallery' | 'doctors' | 'why' | 'testimonials' | 'appointment' | 'contact'` to components in `components/`.
- **`src/templates/dental/clinic-fresh/data/clinicGallery.js`**
  - Exports `GALLERY_FILTERS` (`All`, `Clinic Interior`, `Dental Treatments`, `Our Doctors`, `Equipment`) and 8 `CLINIC_GALLERY_ITEMS` combining real dental photography (`dental-hero.jpg`, `dental-premium.jpg`) with pastel clay-3D SVGs.

### Section Components (`components/`)
- **`Navbar.jsx`:** Sticky responsive menu built dynamically from enabled sections having `navLabel`; mobile menu toggle (`isOpen`).
- **`Hero.jsx`:** Full-width photographic banner with dark gradient scrim, eyebrow pill, primary/call CTAs, and 3 stats.
- **`About.jsx`:** Split photo collage + paragraphs + highlight checklist.
- **`Services.jsx`:** Responsive card grid showing clean unobstructed pastel 3D SVGs (`service-checkup.svg`, `service-cleaning.svg`, `gallery-smile-treatment.svg`, `service-aligners.svg`, `service-implants.svg`, `gallery-kids-corner.svg`).
- **`WhyChooseUs.jsx`:** Visual showcase (`dental-suite.svg`, `gallery-diagnostics.svg`) + 4 care pillar cards.
- **`Gallery.jsx` & `GalleryLightbox.jsx`:** Category filter chips, asymmetric 6-column bento grid (featured consultation photo hero + unobstructed pastel 3D tiles with white footers), and full-screen modal lightbox supporting `Escape`, `ArrowLeft`, and `ArrowRight` keyboard controls.
- **`Doctors.jsx`:** Circular portrait SVGs with automatic initials fallback and fictional doctor metadata.
- **`Testimonials.jsx`:** Fictional patient stories with 5-star accessibility labels.
- **`Appointment.jsx`:** Controlled form (`name`, `phone`, `service`, `date`, `message`) validating client-side and generating a `wa.me` enquiry link. *(Currently frontend-only; no automatic backend POST yet.)*
- **`Contact.jsx`:** Address + dynamic `https://www.google.com/maps/search/?api=1&query=...` link, `tel:`, `wa.me`, `mailto:`, opening hours, and optional `mapEmbedUrl` iframe slot.

## 2. Five Sister Dental Templates (`src/templates/dental/`)
Each has its own `*App.jsx`, `*.module.css`, and `config.js` with a distinct Dilsukhnagar Hyderabad address:
- `premium-luxury/PremiumLuxuryApp.jsx` (`Aurelia Dental Atelier` — Sai Nagar Main Road)
- `friendly-family/FriendlyFamilyApp.jsx` (`SunnyCare Family Dental` — Shalivahana Nagar)
- `dark-premium/DarkPremiumApp.jsx` (`Obsidian Smile Lounge` — NH 65 Dilsukhnagar Main Road)
- `minimal-professional/MinimalProfessionalApp.jsx` (`Veritas Dental Practice` — Kamalanagar Main Road)
- `tech-futuristic/TechFuturisticApp.jsx` (`NovaDent 3D Digital Clinic` — Gaddiannaram Main Road)
