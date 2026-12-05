# Repository Guidelines

## Project Structure & Module Organization

This repository is a small Node.js/Express POS and Khata ledger app. `server.js` mounts API routers from `routes/` and serves the browser app in `public/`. Keep request handling in `routes/` and reusable business logic in `lib/` (pricing, tax, inventory, orders, ledger, invoices, and reports). `config.js` contains shop and application settings. `data/db.json` is the local JSON datastore; `docs/` holds project documentation and diagrams. There is no test directory in the current checkout.

## Build, Test, and Development Commands

- `npm install` installs dependencies declared in `package.json`.
- `npm start` runs `node server.js`; the default port is 3000 and can be changed with `PORT`.
- `npm test` currently exits with “no test specified”; it does not run a test suite.

Run the server locally only when needed, and avoid committing runtime data changes to `data/db.json`.

## Coding Style & Naming Conventions

Follow the existing CommonJS style (`require`, `module.exports`) and two-space indentation. Use lower camel case for functions and variables, descriptive names for exported helpers, and route paths consistent with the existing `/api` endpoints. Keep calculations and persistence in `lib/` rather than duplicating them in route handlers. No formatter or linter is configured; keep edits consistent with nearby files.

## Testing Guidelines

No test framework, coverage target, or test naming convention is configured. For behavior changes, add focused tests when introducing a test framework, and verify affected routes and calculations—including GST slabs, coupons, inventory, and Khata behavior. Do not treat the current `npm test` placeholder as a passing test run.

## Commit & Pull Request Guidelines

Git history is not available in this checkout, so repository-specific commit conventions could not be confirmed. Use concise imperative commit subjects (for example, `Fix invoice GST calculation`). Pull requests should explain the behavior change, list verification performed, link related work when available, and include screenshots for visible UI changes.

## Security & Configuration

Do not commit secrets or real customer data. `config.js` includes operational settings and `data/db.json` may contain customer details and balances; use sanitized data for examples and reviews. Validate request input at route boundaries and preserve consistency between checkout and invoice calculations.
