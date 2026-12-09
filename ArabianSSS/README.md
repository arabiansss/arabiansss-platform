# ArabianSSS — setup (Phase 1)
1. Create a Google Sheet → Extensions > Apps Script → paste `apps-script/Code.gs`.
2. Edit SALT, ADMIN_PHONE, ADMIN_PASS → run `setup()` once (authorize).
3. Deploy > New deployment > Web app > Execute as *Me*, access *Anyone* → copy the `/exec` URL.
4. Put it in `js/config.js` (API_URL).
5. Push the repo to GitHub → Settings > Pages > deploy from `main` / root.
Re-deploy ("New version") after every Code.gs change.
