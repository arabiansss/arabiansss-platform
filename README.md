# ArabianSSS — setup (Phases 1–10)

## Automatic backend deploy (recommended)
`Code.gs` is pushed to Apps Script and the existing Web App deployment is updated on every push to `main`
(`.github/workflows/deploy-apps-script.yml`). Missing sheets are created automatically on the first request — no need to run `setup()`.
One-time: set Script properties `SALT` (same value as before) and `ADMIN_PASS`; enable the Apps Script API;
add repo secrets `CLASPRC_JSON`, `SCRIPT_ID`, `DEPLOYMENT_ID` (details at the top of the workflow file).

## Manual setup (first time / without the workflow)
1. Create a Google Sheet → Extensions > Apps Script → paste `Code.gs`.
2. Project Settings > Script properties: add `SALT` and `ADMIN_PASS` → run `setup()` once (authorize).
3. Deploy > New deployment > Web app > Execute as *Me*, access *Anyone* → copy the `/exec` URL.
4. Put it in `window.CFG.API_URL` at the top of `app.js`.
5. Push the repo to GitHub → Settings > Pages > deploy from `main` / root.
Re-deploy ("New version") after every Code.gs change.
Updating from an earlier phase: paste the new Code.gs, run `setup()` once (adds new sheets, e.g. `Messages`), then deploy a New version.
Phase 4 (Library) adds a `Library` sheet + Drive folder `ArabianSSS_Library`: run `setup()` and deploy a New version.
Phase 5 (Sales) adds an `Opportunities` sheet: run `setup()` and deploy a New version.
Phase 6 (Technical reports) adds a `TechReports` sheet: run `setup()` and deploy a New version.

Front-end = `index.html` (HTML + CSS) and `app.js` (all JS). See HANDOFF.md.
