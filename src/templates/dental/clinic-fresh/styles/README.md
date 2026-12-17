# `src/templates/dental/clinic-fresh/styles/` — Template CSS Modules

## 1. Purpose
Defines scoped CSS Modules for the `clinic-fresh` template layout, responsive grids, buttons, cards, and photographic banners.

## 2. Files
- `ClinicFresh.module.css` — Root wrapper (`.root`) applying `var(--color-text)` and accessible skip-to-content link (`.skipLink`).
- `sections.module.css` — Shared styling across `Hero`, `About`, `Services`, `WhyChooseUs`, `Doctors`, `Testimonials`, `Appointment`, `Contact`, and `Footer` using `--color-*` CSS custom properties injected from `config.js` via `themeToCssVars`.

## 3. Extending Safely
Preserve CSS custom property lookups (`var(--color-primary)`, `var(--color-primary-dark)`, `var(--color-accent)`) so per-client colour updates in `config.js` continue propagating automatically.

## 4. Related Folders
- [../README.md](../README.md) · [../components/README.md](../components/README.md)
