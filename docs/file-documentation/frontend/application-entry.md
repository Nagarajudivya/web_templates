# Frontend Application Entry (`index.html`, `src/main.jsx`, `src/index.css`)

## 1. `index.html`
- **File Path:** `index.html`
- **Purpose:** Single-page HTML shell served by Vite.
- **Main Responsibilities:** Declares UTF-8 viewport metadata, page title (`Local Business Website Templates`), SVG favicon (`/favicon.svg`), `<div id="root"></div>`, and `<script type="module" src="/src/main.jsx"></script>`.
- **Modify Safely:** Update `<title>`, `<meta name="description">`, or favicon links here without breaking React mounting as long as `#root` remains intact.

## 2. `src/main.jsx`
- **File Path:** `src/main.jsx`
- **Purpose:** JavaScript bootstrap initializing React 19 and client-side routing.
- **Dependencies:** `StrictMode` (`react`), `createRoot` (`react-dom/client`), `BrowserRouter` (`react-router-dom`), `./App.jsx`, `./index.css`.
- **Execution Flow:** `createRoot(document.getElementById('root')).render(...)` wraps `<App />` in `<BrowserRouter>` and `<StrictMode>`.
- **Modify Safely:** Wrap future global context providers (e.g., Auth or Theme context) around `<App />` inside `<BrowserRouter>`.

## 3. `src/index.css`
- **File Path:** `src/index.css`
- **Purpose:** Global baseline reset and accessibility styles.
- **Responsibilities:** Sets `box-sizing: border-box`, smooth anchor scrolling (`scroll-behavior: smooth`), `prefers-reduced-motion` override (`scroll-behavior: auto`), base `body` font (`system-ui`), `img { max-width: 100%; display: block; }`, and `a { color: inherit; }`.
- **Related Files:** [routing.md](./routing.md) · [../../architecture/frontend-architecture.md](../../architecture/frontend-architecture.md)
