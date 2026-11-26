# COCOCARA Admin

React + Vite admin portal, organised by feature module.

## Structure

```
src/
  app/                       App shell
    App.jsx, ErrorBoundary.jsx
    layout/                  Dashboard shell: AppLayout, Header, Sidebar, Footer, icons, layout.css
    config/navigation.js     Left-menu items (one line per module)
    routes/AppRoutes.jsx     Central route table (public / protected + layout)
    styles/App.css           Design tokens, global styles, .btn classes
  shared/                    Cross-module code (no business logic)
    components/              PageHeader, FormField, DataTable, PageLoader
    hooks/                   useForm (form state + submit), useFetch (load list)
    services/httpClient.js   The only place that calls fetch()
    utils/                   api.js (list/trim helpers), validators.js (email/phone)
    config/                  env.js, paths.js, app.js
  modules/                   One folder per feature
    auth/                    Login, session store, route guards
    dashboard/               Home page (body only; the shell lives in app/layout)
    suppliers/               List + Add supplier
    companies/               List + Add company
```

Every feature module has the same shape:

```
modules/<name>/
  config/       routes, API endpoints, messages, empty form values
  services/     API calls (via shared/services/httpClient)
  validators/   form validation -> { field: "message" }
  hooks/        use<Name>s (list), use<Name>Form (add form)
  components/   <Name>Table, <Name>Form (presentational)
  pages/        <Name>sPage, Add<Name>Page (compose components + hooks)
  styles/       module CSS (only when needed)
  routes.jsx    lazy-loaded routes owned by the module
  index.js      public API (other modules import only from here)
```

Data flows one way: `page -> hook -> service -> httpClient`. Pages and components never call `fetch`.

### Adding a new module (e.g. Products)

1. Copy `modules/suppliers` to `modules/products` and rename files/identifiers.
2. Edit `config/products.config.js` (routes, endpoints, fields), the validator, the form and the table columns.
3. Register it: add `{productRoutes}` in `app/routes/AppRoutes.jsx` and one line in `app/config/navigation.js`.

Rules of thumb
- A module imports another module only through its `index.js`.
- Env vars are read in one place: `src/shared/config/env.js`.
- API calls go through `shared/services/httpClient.js`, from a module's `services/`.
- `@` is an alias for `src`.
- Shared URL paths live in `shared/config/paths.js`; module-specific paths live in the module's config. Pages are lazy-loaded (`React.lazy`) in each module's `routes.jsx`.
- Auth state: `session.service.js` is an external store read via `useSession()` (`useSyncExternalStore`), so login/logout/cross-tab changes re-render guards automatically.
- Header / sidebar / footer are written once in `app/layout`; pages render only their body.

## Environments

| Command            | Mode        | Env file           |
| ------------------ | ----------- | ------------------ |
| `npm run dev`      | development | `.env.development` |
| `npm run dev:qa`   | qa          | `.env.qa`          |
| `npm run build:qa` | qa          | `.env.qa`          |
| `npm run build`    | production  | `.env.production`  |

Variables (must start with `VITE_`):

- `VITE_APP_ENV`: development | qa | production
- `VITE_API_BASE_URL`: API root, e.g. `http://localhost:3000/api`
- `VITE_API_TIMEOUT_MS`: request timeout

Personal overrides go in `.env.local` (git-ignored). `VITE_*` values are bundled into
the browser, so never store secrets in any env file.

## Getting started

```bash
npm install
npm run dev
```
