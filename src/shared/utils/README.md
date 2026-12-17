# `src/shared/utils/` — Pure Utility Functions

## 1. Purpose
Provides small, framework-agnostic helper functions reused across template apps.

## 2. Important Files
- `themeToCssVars.js` — Exports `themeToCssVars(theme)`, which converts camelCase JS theme objects (e.g. `{ primaryDark: '#084f57' }`) into CSS custom property maps (`{ '--color-primary-dark': '#084f57' }`).

## 3. How It Connects to the Application
Template roots apply `<div style={themeToCssVars(config.theme)}>` so CSS Modules can read `var(--color-primary)` and `var(--color-primary-dark)`. Changing colours in `config.js` updates the UI without modifying stylesheets.

## 4. Dependencies
- Zero external dependencies.

## 5. Extending or Modifying
Keep helpers pure functions with clear JSDoc/comments and no side effects.

## 6. Related Folders
- [../README.md](../README.md) · [../../templates/dental/clinic-fresh/README.md](../../templates/dental/clinic-fresh/README.md)
