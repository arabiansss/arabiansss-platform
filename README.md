# ArabianSSS — setup (Phases 1–6)
1. Create a Google Sheet → Extensions > Apps Script → paste `Code.gs`.
2. Edit SALT, ADMIN_PHONE, ADMIN_PASS → run `setup()` once (authorize).
3. Deploy > New deployment > Web app > Execute as *Me*, access *Anyone* → copy the `/exec` URL.
4. Put it in `window.CFG.API_URL` at the top of `app.js`.
5. Push the repo to GitHub → Settings > Pages > deploy from `main` / root.
Re-deploy ("New version") after every Code.gs change.
Updating from an earlier phase: paste the new Code.gs, run `setup()` once (adds new sheets, e.g. `Messages`), then deploy a New version.
Phase 4 (Library) adds a `Library` sheet + Drive folder `ArabianSSS_Library`: run `setup()` and deploy a New version.
Phase 5 (Sales) adds an `Opportunities` sheet: run `setup()` and deploy a New version.
Phase 6 (Technical reports) adds a `TechReports` sheet: run `setup()` and deploy a New version.

Front-end = `index.html` (HTML + CSS) and `app.js` (all JS). See HANDOFF.md.
