# Frontend Routing (`src/App.jsx` & `DepartmentSiteRoute.jsx`)

## 1. `src/App.jsx`
- **File Path:** `src/App.jsx`
- **Purpose:** Central React Router route map, error recovery boundary, lazy suspense wrapper, and scroll manager.
- **Important Components Inside:**
  - `AppErrorBoundary`: Class error boundary receiving `resetKey={pathname}`. Resets `hasError` in `componentDidUpdate` when the URL changes and renders **Retry Page** (`window.location.reload()`) + **Reload Gallery** (`<a href="/">`).
  - `ScrollManager`: Uses `useLocation()` (`pathname`, `hash`) inside `useEffect` to scroll smoothly to hash targets or reset scroll to `(0, 0)` on route transitions.
  - `NotFoundPage`: Fallback UI for `*` routes linking back to `/`.
  - `App` (default export): Computes `availableTemplates` (`status === 'available' && component && path`) from `src/templates/registry.js` and registers static + lazy routes.
- **Dependencies:** `react` (`Component`, `Suspense`, `lazy`, `useEffect`), `react-router-dom`, `GalleryPage`, `CategoryGalleryPage`, `TemplatePreviewPage`, lazy `DepartmentSiteRoute`, `templates`.
- **Safe Modification:** Use `React.lazy(...)` for heavy template trees so broken/large sub-routes do not inflate the initial homepage bundle.

## 2. `src/templates/department/DepartmentSiteRoute.jsx`
- **File Path:** `src/templates/department/DepartmentSiteRoute.jsx`
- **Purpose:** Dynamic route handler for `/sites/:deptSlug`.
- **Input / Output:** Reads `:deptSlug` via `useParams()`, looks up `departmentConfigs[deptSlug]`, and renders `<DepartmentSiteApp config={config} />` or a structured 404 fallback linking back to `/`.
- **Related Files:** [template-registry.md](./template-registry.md) · [../../architecture/frontend-architecture.md](../../architecture/frontend-architecture.md)
