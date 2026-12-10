# ArabianSSS — HANDOFF (read first, then continue from "Next phases" → #6 Technical)

## Stack / rules
Static web app (vanilla HTML/CSS/JS, hash router) on GitHub Pages · DB = Google Sheet · backend = Apps Script Web App (`doPost`, JSON as text/plain to avoid CORS preflight) · files = Google Drive, shown via `https://lh3.googleusercontent.com/d/<FILE_ID>` (set sharing "anyone with link", store only the URL/ID in sheets).
Build in small phases (chat limit). Arabic + English (RTL/LTR), dark/light, fully responsive, mobile Back = previous page (hash routing, never exit app).

## Global UX requirements (from owner)
- Home: elegant login inspired by logo (black/white serif + green dots, green #3f9d1f). Logo top-left; top-right: language icon, dark/light toggle, notification bell (after login).
- Any inner page: Back button replaces logo spot; logo glides to center (ease in/out). ✅ done
- All popups: light elevation + blurred background. ✅ done (overlay + .pop)
- Notification bell → dropdown list from the icon. ✅ done
- Drawer (avatar; tap avatar to change photo with drag-to-reposition + zoom in/out) tiles: **My Hub, Library, My Account, Messaging Center, Log out**.
- Roles: admin (everything), sales, technical, financial. Phone number = unique ID.
- Company name: ArabianSSS (Steam System Solutions). Logo file: assets/logo-original.jpg (black bg) — header uses a CSS/SVG logo that adapts to theme; use the jpg for PDFs.

## Done — Phase 1 ✅
Project skeleton; i18n (ar/en); theme; header + animated logo/back; hash router; login + create-account (phone, name, password, role dropdown technical/sales/financial/admin) → "Request sent / Awaiting approval" popup; admin receives request in notifications and Approve/Reject; login only when approved; sessions (30-day token); notifications (polling 30s, unread badge, mark read); Apps Script helpers (`all/find/add/set/notify`) + sheets `Users, Sessions, Notifications`; `/hub` placeholder; README with deploy steps.
## Done — Phase 2 ✅
Drawer (avatar, name, role, phone; tiles My Hub / Library / My Account / Messaging Center / Log out) opened from avatar button in header; avatar photo change with drag + zoom (slider, +/−, wheel) → exported 400×400 JPEG ≤500KB → Apps Script `uploadAvatar` → Drive folder `ArabianSSS_Images` (auto-shared "anyone with link") → lh3 URL saved in Users.avatar. My Account page (`#/account`): edit name, avatar, change password (requires current). Placeholder routes `#/library`, `#/messages`. Reusable server helper `saveImage(b64,name)` for report photos later. New file: `js/ui2.js`.
**Deploy note:** Code.gs now uses DriveApp → re-run any function once to authorize Drive scope, then Deploy > Manage deployments > edit > New version.

## Done — Phase 3 ✅ (Messaging Center)
`#/messages`: tabs Inbox / Sent (unread count badge + green dot), "New message" popup = department dropdown → people list (approved users of that role, excluding me) → text (≤2000) → send; tap a message → popup with Reply (prefills recipient) and auto mark-read; notification `type:'message'` to receiver (bell item is clickable → opens Messaging Center); list auto-refreshes when a new message notification arrives (30s poll). New files/parts: `js/messages.js`; Code.gs actions `directory, sendMessage, messages, markMsgRead` + sheet `Messages(id, fromPhone, toPhone, body, createdAt, readAt)`.
Also: `setup()` now formats all sheet columns as plain text (prevents Sheets dropping the leading 0 of phones / turning ISO dates into Date objects). Header fix: on phones ≤480px inner pages show compact logo mark (dots + S) so it no longer collides with the 4 header tools.
**Deploy note (phase 3):** paste new Code.gs → run `setup()` once (creates `Messages` sheet + text formats) → Deploy > Manage deployments > edit > New version. UI tested in headless browser with a mocked API only.

**Not yet tested against a live Sheet** (phases 1–3) — first thing next time: deploy, register, approve, login, send a message between two accounts.

## Next phases (in order)
2. ~~Drawer + My Account~~ DONE.
3. ~~Messaging Center~~ DONE. (original spec: sheet `Messages(id, fromPhone, toPhone, body, createdAt)`; pick department → people list → write → send; inbox + sent, dated; notification on receive.)
4. ~~Library~~ DONE (see Phase 4 below). Original spec: sections = Companies, Technical data, Documents, HSE (+ Reports, Track Sheet later). All roles get access now (permissions later). "Add data" popup: choose type, document name, file → saved as `pending` → admin approves (notification) → shows with added date, approved date, added-by. Sheet `Library`.
5. ~~Sales~~ DONE (see Phase 5 below). Original spec: **Sales**: sheet `Opportunities` (columns from xlsx: #, Company, Key Person, Phone, Email, Service/Interest, Stage, Priority, Last Contact, Next Step/Notes, + source (`manual`/`report`/`offer`), locked flag). Stages: Lead, First Contact, Meeting / Site Visit, Proposal Sent, Negotiation, Won, Lost, On Hold; priority High/Medium/Low auto from stage (suggest: Negotiation/Proposal Sent=High, Meeting/First Contact=Medium, Lead/On Hold=Low, Won/Lost=none) with manual override. Row colors by stage. "New opportunity" popup in My Hub. Rows created from approved reports/offers sync automatically and are **locked** for sales (they can edit only their own/manual fields). Summary = count per stage. Track sheet also viewable in Library.
6. **Technical**: "Add new technical report" form modeled on `Rotary_Furnace_Riding_Ring_Technical_Proposal.docx`: client/plant, ref/rev, date, status, service objective, reported inputs (component, material, diameter/thickness, visible indication, service history), damage hypotheses, scope work packages (WP01–06), optional services, methodology (VT/MT/UT), disposition table, ITP points. Equipment type dropdown: piping, pressure vessels, heat exchangers, PSVs, other (specify). Photos (each ≤500KB, resize client-side) each with description → Drive. Submit → notification to ALL accounts, opening it shows the report. Sheet `TechReports`.
7. **Financial**: My Hub shows reports received from technical; if none → "Request technical report" (company, nature of work…) → notifies technical. "Proceed to create commercial offer" pulls report data + asks extra data modeled on `Nile_Sugar_Final_Commercial_Offer_Rev00.docx`: prepared for, inspection company / repair org, ref, currency & VAT, item tables A (inspection) and B (repair) with LS prices, subtotals/grand total, bank details per company, terms (validity, payment, mobilization, execution period), scope basis, exclusions, deliverables, signatures. Submit → admin approves/rejects. Sheet `Offers`.
8. **Outputs/PDF**: admin approves offer → "Create outputs" → asks for other companies' logos + each company's role → generates PDF styled like the attached docs (logos, tables, green accents) → saved to Drive, listed in Library > Reports, with Share option.
9. **Edit rules & log**: only same-department can edit a report; admin edits all; every edit logged (who/when) in `EditLog`. Final polish, QA, permissions refinement.

## Gotchas
- Re-deploy Apps Script as *new version* after edits. Web app must be "Anyone".
- Password: client sends SHA-256(phone:password); server stores sha(hash+SALT). Change SALT before setup().
- Registration lets anyone request any role incl. admin (per owner) — admin approval is the gate.
- Reference files (xlsx/docx) were not stored in the zip except the logo; re-upload them with the zip when starting phase 5–8.

## Phase 3.1 — UI polish + username login ✅
- Header tools never mirror: back/logo stay left, language + theme + bell + avatar stay right in AR and EN (`#bar{direction:ltr}`, fixed-width language button).
- Password eye (show/hide) on login, signup and My Account.
- Field is now **Username**: login accepts username OR phone; signup username = English letters, space, `_`, `-` only (2–40, starts with a letter), unique (case-insensitive). Phone still the unique ID, entered at signup (digits/+ only).
- **Password hash changed** to `sha256('sss:' + password)` (no longer depends on phone) → existing test accounts/admin must be recreated: paste new Code.gs, clear `Users` rows, run `setup()` again.
- Role/department dropdowns are custom popups (`ddHTML/ddBind` in ui2.js) with elevation + blurred backdrop. Typed values survive a language switch.
- Visual polish: ambient background, field icons, gradient buttons, card/popup elevation.

## Done — Phase 4 ✅ (Library)
`#/library` = 4 section cards (Companies, Technical data, Documents, HSE) with approved count (+ pending count for admin); `#/library/<type>` = list with tabs **Approved** / **Pending** (admin: all pending with Approve/Reject; others: "My submissions" incl. rejected), search by name, thumbnails for images, tap a row → opens the file (new tab). Each row shows added-by, added date, approved date, size. Delete: admin any item; owner only while not approved (file is trashed in Drive).
**Add data** popup (all roles): type dropdown → document name → file (≤10 MB; images auto-shrunk to ≤2000px JPEG) → `libAdd`. Admin uploads are auto-approved; others are `pending` + notification (`type:'library'`) to admins with Approve/Reject buttons inside the bell dropdown; decision notifies the submitter (`type:'libres'`). Bell items open the right section.
Backend: sheet `Library(id,type,name,fileId,fileUrl,mime,size,addedBy,addedByName,addedAt,status,approvedBy,approvedAt)`; actions `libList, libAdd, libDecide, libDelete`; helper `saveFile(b64,name,mime)` → Drive folder `ArabianSSS_Library` (shared "anyone with link"; images → lh3 URL, others → Drive viewer URL). `LIB_TYPES` in Code.gs and js/library.js — add `reports`/`track` there later (phase 5/8).
New file: `js/library.js` (loaded before app.js). app.js: router maps any `/library/*` to the library page; notification renderer handles `library`/`libres`.
**Deploy note (phase 4):** paste new Code.gs → run `setup()` once (creates `Library` sheet; **re-authorize Drive** if prompted) → Deploy > Manage deployments > edit > New version. UI smoke-tested in headless browser with mocked API only (admin + sales); still **not tested against a live Sheet**.

## Done — Phase 5 ✅ (Sales pipeline)
**My Hub** (`#/hub`) for roles `sales` + `admin` = opportunities tracker: stage summary chips (count per stage, tap = filter), search (company/person/service/phone/email), cards colored by stage, priority pill, last contact, owner, lock badge for synced rows. **New opportunity** popup (company*, key person, phone, email, service, stage, priority [Auto/High/Medium/Low/None], last contact date, next step/notes). Technical/financial still see the placeholder hub (phases 6–7).
**Track Sheet** = 5th Library card (`#/library/track`): same list, **read-only for everyone** (no add button; popup opens in view mode).
Stages (keys): lead, first, meeting, proposal, negotiation, won, lost, hold. Auto priority: negotiation/proposal=high, meeting/first=medium, lead/hold=low, won/lost=none; picking a priority manually sets `priorityManual='yes'` (stops auto), choosing "Auto" resets it.
**Edit rules (my assumption — change if owner disagrees):** admin edits/deletes everything; sales edit only rows they own (others' rows view-only); on **locked** rows (source `report`/`offer`) sales can edit only contact, stage, priority, last contact, notes — not company/service, and cannot delete. Server returns `canEdit/fullEdit/canDel` per row.
Backend: sheet `Opportunities(id,company,keyPerson,phone,email,service,stage,priority,priorityManual,lastContact,notes,source,sourceRef,locked,ownerPhone,ownerName,createdAt,updatedAt)`; actions `oppList` (all roles), `oppAdd/oppUpdate/oppDelete` (sales/admin). **`upsertOpportunity({source,sourceRef,company,keyPerson,phone,email,service,notes,stage,ownerPhone,ownerName})`** in Code.gs is the hook for phases 6–7: call it when a tech report / offer is approved → creates/updates ONE locked row per `sourceRef` (stage defaults to `lead`).
New file: `js/sales.js` (loaded before app.js). `hub()` in app.js routes sales/admin to it; library.js treats `track` as a read-only view (not in `LIB_TYPES`, so it can't be uploaded to).
**Deploy note (phase 5):** paste new Code.gs → run `setup()` once (creates `Opportunities`) → Deploy > Manage deployments > edit > New version.
Tested in headless browser with mocked API only (list, filter, locked-row edit limits, read-only view, add payload, Track Sheet); **still not tested against a live Sheet** (phases 1–5).

## File structure note (merged build)
Whole front-end = 2 files: `index.html` (HTML + all CSS inline in `<style>`) and `app.js` (config + i18n + api + ui2 + messages + library + sales + app, concatenated in that order, each section marked `/* ===== name.js ===== */`). The Apps Script URL is at the TOP of `app.js` (`window.CFG`). Logic unchanged. New phases: append before the final `app.js` (router) section.

## Login speed + loader (post phase 5)
- `loading(on)` in app.js = full-screen blurred overlay with a bare spinner (no container); used on Sign in / Submit.
- Code.gs: login reads `Users` once (was up to twice); new `ping` action (no sheet access) — the page fires it on load when logged out to wake Apps Script before the user taps Sign in. **Redeploy Code.gs as a new version.**

## Post phase 5 — theme intro + logo glide fix
- Default theme is **dark**. On open (when dark), the whole app flips to light for 1s then back to dark (`th-anim` class, smooth colour transitions, nothing saved; tapping the toggle cancels it).
- Logo glide fixed: header is always LTR so logo uses physical `left` (14px → 50% + translateX(-50%)) with `right:auto`; previously `inset-inline-start:auto` after `left:14px` reset `left` to auto in LTR → wrong/no animation. Same motion in Arabic and English; back button stays left.

## Done — Phase 6 ✅ (Technical reports)
**My Hub for `technical`** = report list (search client/ref/plant/by; status chip) + **New technical report** → full page `#/report/new` (technical + admin only). Form: client*, plant, ref, rev, date, status (draft/review/issued), equipment type* (piping, pressure vessels, heat exchangers, PSVs, other + specify), service objective*, reported inputs rows (component, material, diameter/thickness, visible indication, service history), damage hypotheses, scope work packages rows (auto WP01…), optional services, methodology (VT/MT/UT checkboxes + notes), disposition rows, ITP rows (point + Hold/Witness/Review), photos (≤8, each client-shrunk to ≤~480KB, each with description → Drive `ArabianSSS_Images` via `saveImage`). Dynamic rows are limited to 20 each.
**View:** `#/report/<id>` read-only for every role (opened from the bell notification; submit → `notify({toRole:'all', type:'report'})`, title = client — ref, body = author).
Backend: sheet `TechReports(id, ref, rev, client, plant, date, status, equipType, equipOther, objective, inputs, hypotheses, wps, optional, methods, methNotes, disp, itp, photos, createdBy, createdByName, createdAt)` (list-like columns are JSON text); actions `trList` (all roles), `trGet` (all roles), `trAdd` (technical/admin).
**Assumptions to confirm with owner:** (1) submitting a report immediately calls `upsertOpportunity` (source `report`, stage `lead`, locked, no owner phone → only admin has full edit; sales can't edit it until an owner is assigned) — change if the Track Sheet should only be fed after offer approval; (2) no editing of a submitted report yet (phase 9: same-department edit + `EditLog`); (3) admin sees the sales hub, so admin reaches reports via notifications only (could add a Reports list to Library later); (4) the reference .docx was not in the zip, so fields follow this handoff's spec — re-upload `Rotary_Furnace_Riding_Ring_Technical_Proposal.docx` to refine labels/sections.
**Deploy note (phase 6):** paste new Code.gs → run `setup()` once (creates `TechReports`) → Deploy > Manage deployments > edit > New version. Syntax-checked only; **not run in a browser or against a live Sheet** (phases 1–6).
**Next: #7 Financial** (My Hub shows reports; "Request technical report"; offer form modeled on Nile_Sugar docx — re-upload that file with the zip).

## Auto-deploy of Code.gs (post phase 6)
- `.github/workflows/deploy-apps-script.yml`: on push to `main` touching `Code.gs` → `clasp pull` (keeps live manifest) → replace code with repo `Code.gs` → `clasp push` → `clasp deploy --deploymentId` (same /exec URL). Skips with a warning until repo secrets `CLASPRC_JSON`, `SCRIPT_ID`, `DEPLOYMENT_ID` exist.
- Secrets left the code: `SALT` and `ADMIN_PASS` are read from Script properties (`SALT` falls back to the old placeholder `change-this-secret-salt`). The repo is public — never put real secrets in Code.gs.
- `ensureSetup()` runs `setupSheets()` (sheets/headers/text format only, never users) once per SCHEMA change, on the first non-ping request. So new phases need no manual `setup()`. `setup()`/`resetAdmin()` still exist for the admin account and need `ADMIN_PASS`.

## Login polish + installable app (PWA)
- Login title: "Team Portal" / "بوابة الفريق", subtitle: inspection, sales and offers in one place. Card narrower (max 340px) and tighter.
- **Install app** button under the login card (hidden when already running as installed app). Uses `beforeinstallprompt` (Android/Chrome/Edge); iOS or unsupported browsers get a popup with manual steps.
- Files: `manifest.webmanifest`, `sw.js` (network-first for site files, offline fallback, never touches API calls), icons `assets/icon-192.png`, `icon-512.png`, `apple-touch-icon.png` (dots + S cut from the logo).
- Inline busy indicator `busyRow(row)` (green dots) used on approve/reject in the bell and Library.

## Rules from owner (apply to every future phase)
- **Phone fields: digits only, max 11** — everywhere, current and future. Front-end: any `<input inputmode="tel">` (or `type="tel"`) is enforced automatically by the global listener in app.js (`PHONE_MAX`, `PHONE_RE = /^\d{6,11}$/`); just give new phone inputs `inputmode="tel" maxlength="11"`. Back-end: save phones through `cleanPhone()` (alias `oppPhone`) in Code.gs; register validates `/^\d{6,11}$/`.
- **Default language = English** (saved choice still wins).
- Login: install button has no subtitle; login card fonts are smaller (`.auth` font rules in index.html).
- Caching: GitHub Pages sends `max-age=600`. `sw.js` fetches site files with `cache:'no-cache'` (revalidate each time) — bump `CACHE` in sw.js when changing it. `index.html` loads `app.js?v=N`: **bump N on every app.js change** so browsers without the service worker don't keep an old copy for 10 min.
- Theme intro waits for `load` + page visible (`waitIntro`/`themeIntro` in app.js).
- Install button: compact (auto width), pinned to the bottom of the login screen (`.authwrap` flex column, `.inst{margin-top:auto}`).

## Done — Phase 7 ✅ (Financial: commercial offers)
**My Hub for `financial`** (`finPage` in app.js `fin.js` section) = 3 tabs: **Reports** (all technical reports, "Offer created" chip, buttons Open / Create offer, plus "+ Offer without a report"), **My offers** (status chip pending/approved/rejected, total), **Requests** (report requests and their status). Header button **Request technical report** (popup: company*, plant, nature of work*, notes) → notifies all `technical` (`type:'reqrep'`). Technical hub shows open requests on top with **Start report** → `#/report/new/<reqId>` prefills client/plant/objective; submitting that report closes the request and notifies the requester (`type:'reqdone'`).
**Offer form** `#/offer/new[/<reportId>]` modeled on `Nile_Sugar_Final_Commercial_Offer_Rev00.docx`: parties (prepared for*, attention, inspection company, repair organization), details (title*, subtitle, ref/rev, date, document status, currency EGP/SAR/USD/EUR/AED, VAT excl/incl, commercial basis, executive summary), items **A (inspection)** and **B (repair)** rows (description, basis LS, price) — section subtotal = sum of item prices, or a manual section lump sum when no item has a price (as in the docx), live totals; bank details per company (label/value rows), terms (validity, payment, mobilization, execution), clauses (included basis, repair authorization, client provisions, exclusions, deliverables), signatories. From a report: client, title (equipment), plant, basis and WP rows → items A are prefilled. Company names, banks, terms, clauses and signatories prefill from the **last offer** (`offDefaults`) — bank details are deliberately NOT in the repo (it is public).
**Approval:** non-admin submit → `pending` + notification to admins (`type:'offer'`, Approve/Reject inside the bell and on the offer page). Admin submit = auto-approved. Decision notifies the creator (`type:'offres'`). **On approval** → Track Sheet: the report's opportunity row (source `report`) moves forward to stage **proposal** (never backwards / out of won-lost-hold, contact fields sales entered are kept); without a report a new locked row (source `offer`) is created at `proposal`.
**View** `#/offer/<id>` (financial + admin): document-style read-only page with A/B tables, totals, banks, terms, clauses.
Backend: sheets `Offers(...)` (items/banks/terms/clauses/signs are JSON text) and `ReportRequests(id, company, plant, work, notes, status open|done, reportId, ...)`; actions `offList, offGet, offDefaults, offAdd, offDecide, reqAdd, reqList`; helper `offerApproved()`; `upsertOpportunity` gained `stageUp`.
Tested in headless browser with a mocked API (financial hub, offer from report, totals/payload, view, admin buttons, technical request prefill). Not yet tested against the live Sheet.
**Next: #8 Outputs/PDF** (admin "Create outputs" on approved offer → logos + roles → PDF like the docx → Drive → Library > Reports). The docx has a cover band (Prepared for / Inspection company / Repair organization logos), figure photo, green section headers — reuse for the PDF.

## Done — Phase 8 ✅ (Outputs / PDF)
On an **approved** offer (`#/offer/<id>`, financial + admin) → **Create outputs (PDF)** popup: per company (Prepared for / Inspection company / Repair organization) an editable role label + logo upload (Arabian logo `assets/logo-original.jpg` preloaded for the inspection company), optional cover photo + caption → PDF built **in the browser** with pdfmake (self-hosted `vendor/pdfmake.min.js` + `vendor/vfs_fonts.js`, v0.2.20, loaded only when needed) → uploaded with `offOutput` → Drive (`ArabianSSS_Library`, anyone-with-link) + Library row type **`reports`** (approved). Re-creating replaces the previous PDF (old Drive file trashed, old Library row removed). Offer page then shows **Open PDF / Share**; creator gets `type:'offout'` notification.
PDF layout follows the Nile Sugar docx: logo band with role labels, "COMMERCIAL OFFER / 01-03" kickers, title/subtitle, cover figure, offer details table, executive summary box, pricing schedule A/B with subtotals, commercial summary, bank tables, terms table, scope & conditions, signature blocks, footer with company · ref · page n/N. Green #3f9d1f accents. Font = Roboto (pdfmake default) → **Arabic text in an offer will not shape correctly**; add an Arabic TTF to vfs if Arabic offers are needed.
**Share**: `shareLink()` = native share sheet (phones) or copy link. Library rows that are approved now have a Share button. Library has a 5th upload type **Reports** (`LIB_TYPES` in Code.gs and app.js).
Backend: Offers gained `outputId, outputUrl, libId, outputAt`; `setupSheets()` now **extends the header row** of an existing sheet when SCHEMA gets new trailing columns (safe migration for future phases).
Logos are not stored — they are picked each time a PDF is generated.
Tested in headless browser (mocked API): popup, PDF generation (3 pages, ~140 KB), upload payload; PDF rendered and checked visually. Not tested against the live Sheet/Drive.
**Next: #9** edit rules (same-department edit, admin edits all) + `EditLog`, final QA/permissions.

## Done — Phase 9 ✅ (Edit rules + EditLog + QA)
**Who can edit:** technical reports → `technical` + `admin` (`canEditReport`); offers → `financial` + `admin` (`canEditOffer`). Everyone else is read-only (server checks; the UI hides the Edit button using `canEdit` from `trGet`/`offGet`).
**Report edit** `#/report/edit/<id>`: the form is prefilled (`trForm(x)`, `trEditLoad`); existing photos can be kept/removed (`keep:[{url,desc}]`) plus new uploads (max 8 total) → `trUpdate`; the creator is notified (`type:'repedit'`) when someone else edits.
**Offer edit** `#/offer/edit/<id>` (`ofFormLoad(reportId, editId)`) → `offUpdate`. A non-admin edit sends the offer back to **pending** (the user gets a warning first), old offer notifications are marked `superseded`, and admin is notified again. When admin edits an approved offer, it stays approved and `offerApproved()` runs again (Track Sheet). Existing PDF outputs stay until they are regenerated.
**EditLog** sheet `(id, at, byPhone, byName, byRole, entity, entityId, label, action, changes)`. `logEdit()` stores a field diff `{field:[old,new]}` and skips no-op updates. Logged actions: trAdd/trUpdate, offAdd/offUpdate/offDecide/offOutput, libDecide/libDelete, oppAdd/oppUpdate/oppDelete, decideUser. TechReports and Offers gained `updatedBy, updatedByName, updatedAt`.
**History:** report and offer pages show an **Edit history** box (`histLoad` → `logList{entity,id}`). **Admin Activity log** `#/log` (drawer tile) shows the latest 300 entries with entity filters (`logPage/logPaint`).
**Header migration fix:** `setupSheets()` trims trailing empty header cells before comparing, so old sheets whose data rows were wider than the header (e.g. Offers v13→v14) now migrate.
**QA:** on phones ≤480px the inner-page logo sits next to the back button instead of the center, so it never overlaps the header tools.
Tested with a Node fake of Apps Script (25 checks, permissions included) plus a headless browser running the real Code.gs (edit report, fin edit → re-approval, history, activity log). Not tested against the live Sheet.

## Done — Phase 9.1 ✅ (Home dashboard, menu, bell)
- **App bar**: avatar removed → **burger menu** button `#menuBtn` (3 lines morph into an X). The drawer always slides in from the **right** in both languages, just under the app bar (so the X stays reachable), with a spring slide, profile pop and staggered tiles; it slides out on close (`closeAll`, `drawerT`).
- **Bell** moved out of the app bar onto the **home page**, as a pill above the "Hello" card (`.nbar #bell`, ringing while unread). The panel opens right under it (`openNotifs`). `setBadge(n)`/`unreadN` keep the count when the home page re-renders.
- **Continue your work** (`homeWork()` in the `work.js` section) under the hello card:
  - everyone: **unsaved drafts**. The report and offer forms autosave to localStorage per user (`sss_drafts_<phone>`, `draftWatch`) on every change; a draft is restored when the same form opens again (with a "Discard" line) and is cleared after a successful submit. Keys: `report:new[:reqId]`, `report:edit:<id>`, `offer:new:<reportId>`, `offer:edit:<id>`. Photos are dropped from a draft if storage is full.
  - technical: open report requests (Start report) + my reports not issued yet (Finish → edit).
  - financial: my rejected offers (Fix), reports without an offer (Create offer), my offers awaiting approval.
  - sales: active opportunities (mine or unowned) with no contact for 7+ days (Follow up opens that opportunity).
  - admin: offers waiting for approval, pending account / library requests (open the bell), last 5 activity entries.
- `trList`/`offList` now also return `createdBy`.

## Done — Phase 9.2 ✅ (Bottom nav + smooth gradients)
- **Bottom nav** `#bnav` (logged-in only): Home / My Hub / Messages. Floating glass bar, a green pill slides to the active tab (spring easing), the active icon bounces, and Messages shows an unread badge (`#bmsg`, from unread `message` notifications). `navPaint(path)` runs in `render()`: report/offer pages count as My Hub, other pages hide the pill. The bar hides while an input is focused (`body.kb`) so it never sits on top of the keyboard. `body.nav main` gets extra bottom padding. Note: don't use the class `pop` for anything else; it is the popup class.
- **Gradient banding fix**: the background glows use eased multi-stop radial gradients plus a light SVG noise layer (`body::after`, dithering). The hello card and drawer header use eased multi-stop gradients only (no noise: on phones the noise rendered as a heavy grain on the semi-transparent drawer header).

## Done — Phase 9.3 ✅ (Technical report PDF)
- Report page `#/report/<id>` has an **Outputs** section. Technical + admin (`canEdit`) get **Create report PDF** / **Re-create PDF**; everyone sees **Open PDF / Share** once a PDF exists.
- The popup (`trOutputsPopup`, `trout.js` section) asks for a role label + logo for the Client and the Inspection company (Arabian logo preloaded), optional *Reviewed by* / *Approved by* names, and two options: include photos, and use the first photo on the cover.
- `techPdf()` (pdfmake, same look as the offer PDF) builds:
  - **01** logo band, title, cover photo, report details table and service objective box;
  - **02** reported inputs + damage hypotheses;
  - **03** work packages, optional services and methodology;
  - **04** disposition + ITP with an H/W/R legend;
  - **05** a 2-column photo record with captions;
  - an authorization block (prepared / reviewed / approved) and the footer.
  Sections 03 and 04 flow on the same page as 02.
- Backend:
  - `trPhotos` returns the report photos as base64, because Drive images can't be read cross-origin.
  - `trOutput` saves the PDF to Drive and adds a Library row of type **`technical`** (approved). A newer PDF replaces the old one.
  - Logged as `output`; the report's creator is notified (`type:'trout'`).
  - TechReports gained `outputId, outputUrl, libId, outputAt` (header migration adds them).
- Same limit as the offer PDF: Arabic text does not shape (Roboto font).

## Done — Phase 10 ✅ (Visits, commitments, reminders, calendar)
- **Opportunity form** gained: what the company does (`activity`), location, problem / needs, **site visit** (date + time) and **next commitment** (what + date + time). Track Sheet rows show visit / commitment chips (red when due within a day).
- **Progress notifications to everyone** (`toRole:'all'`, `type:'oppprog'`, body `step|activity|when|by`): `created` → `details` (needs added) → `visit` (booked); `moved` when the visit changes. Shown with a 3-step progress bar.
- **Visit booked → technical report draft** (`visitReport()`): client, location, date, objective (needs + service), sales notes / activity / key person (in *Optional services*), service as WP01. Linked by `TechReports.oppId` and `Opportunities.visitReportId`; moving the visit updates the draft (no duplicates). Technical users are notified (`visitrep`). In the technical hub the report is highlighted (orange) and sorted on top with a **Finish** button; it is also on Home › Continue your work.
- **Upcoming visits** pill next to Notifications (everyone, count badge) → timeline (`openVisits`) sorted by date, the next visit highlighted; tap → details from the Track Sheet with Call / WhatsApp, Open visit report and Add to Google Calendar.
- **Day-before reminders** (`dueReminders()`), created when anyone polls `notifications` (no time trigger needed), once per commitment/date (`Opportunities.reminded`). They go to the sales owner (or all sales), `type:'remind'`, `status:'high'`, and render as a red-flag notification with **Call** (`tel:`, opens the dialer) and **WhatsApp** (`wa.me` with a ready message in the app language; Egyptian 01… → 201…). Dates use Africa/Cairo.
- **Calendar**: personal feed `GET <exec>?cal=<Users.calToken>` (`doGet` → `calFeed`, iCalendar). Visits are for everyone; follow-up commitments are for their sales owner + admin. Events have full details and end with "— ArabianSSS platform", with a 1-day alarm. Times are sent in UTC. After the first login a popup offers **Google Calendar** (`calendar.google.com/calendar/r?cid=webcal://…`) / **Apple Calendar** (`webcal://…`) / copy link; it is also in My Account › Calendar. `calLink` creates the token once (`reset:true` makes a new one).
- Sheets turn typed dates/times into date cells: `dv()` / `tv()` read them back as `yyyy-MM-dd` / `HH:mm` (also used for lastContact and report dates).
- Limits: a web app cannot place a call by itself (the dialer opens with the number) and cannot write into a calendar directly (subscription instead). Google refreshes subscribed calendars every few hours; Apple about hourly. Reminders appear inside the app (no push when the app is closed); the calendar alarm covers that case.

## Phase 10.1 — Projects in messages + smart actions
- **Attach a project:** the New message popup has an "Attach a project" button. It opens a picker with tabs (current opportunities / past projects: Won, Lost or On hold), plus a search box. Only one project per message. The server checks `projId` against Opportunities and stores it in the `projId` column of the Messages sheet.
- **Recipient:** `messages` returns a `proj` summary (company, stage, key person, phone, email, service, activity, location, visit, sales owner).
  - The message shows a project card that links to `#/project/<id>`, a read-only project page with call/WhatsApp buttons, an edit option for the owner, and a "Send in a message" button.
  - The list shows a 📎 company label.
- **Smart actions** (`msgIntents`, rule-based, no AI):
  - It detects a request to call / WhatsApp / email, in Arabic or English.
  - It then finds who the request is about, in this order:
    1. Names or companies mentioned in the text, looked up in the team directory and the Track Sheet contacts. Arabic prefixes are handled (لمنى, بهاني) and titles such as Eng./م. are ignored.
    2. Phone numbers written in the message.
    3. "call me / كلمني" means the sender.
    4. Otherwise, the attached project's key person.
  - The buttons are `tel:` (opens the dialer), `wa.me` and `mailto:`.

## Phase 10.2 — Voice notes + real calendar icons
- **Voice notes:** New message has a 🎤 "Voice note" button (`voice.js` section: `vnRecorder`, `vnPlayerHTML/vnPlayerBind`, `vnRemote`).
  - Recording uses MediaRecorder at 32 kbps, max 3 minutes. Formats: mp4/AAC where supported (iPhone, new Chrome), else webm/opus.
  - The recording bar shows a live level meter and a timer, with Cancel (×) and Done. You can play the clip back before sending, or delete it.
  - The text is optional when a voice note is attached.
- **Server:** the Messages sheet gets new columns `voiceId, voiceDur, voiceMime`.
  - `sendMessage` accepts `voice` as base64, up to about 2 MB (otherwise error `vnTooLong`). The file goes to the **private** Drive folder `ArabianSSS_Voice`, which is NOT shared by link.
  - The `msgVoice {id}` action returns the audio only to the sender or the recipient.
  - The notification body is `🎤 m:ss`.
- **Player:** custom design (play/pause, seek bar, timer). It shows "Can't play" if the device can't decode the format.
- **Calendar icons:** `assets/cal-google.png` and `assets/cal-apple.png` are used in the calendar popup and the visit "Add to calendar" button.

## Phase 10.3 — Opportunity location from Google Maps
- **Form:** under "Location / site" in the opportunity form (`maps.js` section: `mapField`) there are two options:
  - **My current location**: uses GPS and saves a coordinates link.
  - **Choose on Google Maps**: opens Google Maps (the app on phones), searching for the typed location or company. The user taps Share › Copy link, then pastes the link back (Paste button or the input field).
    - Coordinates are read from the link when it has them (`!3d!4d`, `@lat,lng`, `q=`).
    - The place name fills Location if it is empty.
- **Preview:** a keyless `maps.google.com/maps?q=…&output=embed` iframe, plus "Open in Google Maps" and ×.
- **Data:** the Opportunities sheet gets new columns `mapUrl, mapLL`.
  - The server stores only real Google Maps links (`MAP_RE`), so nothing like `javascript:` can get in, and validates `lat,lng`.
  - Short `maps.app.goo.gl` links are kept as they are. They are not resolved, because UrlFetchApp would need a new OAuth scope and the owner would have to re-authorize; the preview then falls back to the location text.
- **Shown in:** a pin chip on the hub card; visit details and the project page (map plus a **Directions** button); the calendar feed (Map line in the description, `GEO`, `URL`).

## Phase 10.4 — Share a project by link (view only) + save indicator
- **Share:** a share icon on every Track Sheet / hub card, plus a Share button in the opportunity popup and on the project page.
  - `oppShare {id}` creates an unguessable `shareToken` once, stored in a new `shareToken` column on Opportunities. Anyone on the team can share.
  - The link is `<site>#/p/<token>`. The Web Share sheet opens on phones; elsewhere the link is copied.
  - The owner or admin can **Stop sharing** (`stop`) on the project page, which kills the link. `reset` gives a new link.
- **Public page** `#/p/<token>` (`share.js`: `pubPage/pubBind`): works without logging in, through the `oppPublic` action, which sits before auth on the server.
  - Shows company, activity, stage, key person, phone, email, service, location, needs, visit, sales contact and map.
  - Leaves out internal notes, priority and owner phone. There are no inputs or actions; the server has no write path without a session.
  - Logged-in team members get an "Open in the app" button that goes to `#/project/<id>`.
  - Logged-out visitors see the page with no bottom nav or drawer (`body.pubmode`).
- **Busy buttons:** `btnBusy(btn, on, label)` shows a spinner plus "Saving…" and disables the button. Used for saving an opportunity, sending a message and sharing.

## Phase 10.5 — Messages to several people
- **Compose:** recipients are multi-select across departments. Each person row has a checkbox, and "Select all · n" picks a whole department. Picked people show as chips under the list ("To (n)", × removes one). Reply still pre-selects the sender.
- **Server:** `sendMessage` accepts `toPhones[]` (deduplicated, max 60; `toPhone` still works).
  - It validates every recipient first; one bad recipient means nothing is sent.
  - Each recipient gets their own row and notification. A voice note is uploaded once and shared through the same `voiceId`.
  - Copies of one send share a `batchId`, a new column on the Messages sheet.
- **Sent tab:** copies with the same `batchId` show as one row ("A, B · n recipients" with a count avatar). Opening it lists all recipients.

## Phase 10.6 — Messages button on home
- **Home tiles:** the home bar is now three equal tiles: Notifications · Visits · **Messages** (`#mbtn` goes to `#/messages`).
- **Unread messages:** the `notifications` response now also returns `unreadMsgs`, the real number of unread messages, refreshed by the 30-second poll.
  - `setMsgBadge(n)` updates the Messages tile badge and the bottom-nav badge `#bmsg`.
  - When a new message arrives, the tile is highlighted and pulses.
  - Reading messages in the Messaging Center lowers the count right away (`msgPaint`).

## Phase 10.7 — Phone push notifications for reminders (Call / WhatsApp on the notification)
- **How it works:** standard Web Push with VAPID, no Firebase.
  - The server sends an **empty** push. On `push`, `sw.js` reads the token, API URL and language from the `sss-auth` cache (written by `authSync()` in the app), calls `pushPending`, and shows one notification per reminder.
  - Each notification has a 🚩 title (Tomorrow/Today · time — what), a body (company · key person · phone), `requireInteraction`, and two actions: **📞 Call** and **💬 WhatsApp**.
  - WhatsApp opens `wa.me` with the reminder text plus the map link. Call opens `tel:`; if the browser refuses `tel:` from a notification, it opens `#/call/<number>`, which dials or shows a big Call button.
  - Android shows the action buttons. iPhone (iOS 16.4+, installed app only) shows the notification without buttons, and tapping it opens the app.
- **Server:** `P256` does ES256 in pure JS with BigInt and RFC 6979, verified against Node crypto.
  - `vapidKeys()` creates the key pair once and keeps it in Script Properties (`VAPID_D`, `VAPID_PUB`).
  - Actions: `pushKey`, `pushSub`, `pushUnsub`, `pushPending`, and `pushTest` (sends a "✅ working" notification).
  - New sheet `PushSubs`. New `pushedAt` column on Notifications.
  - `flushPush()` sends each reminder once, only between 8:00 and 21:59 Cairo time (night reminders wait for the morning). Dead subscriptions (404/410) are cleared.
  - Only known push hosts are accepted (FCM, Mozilla, Windows, Apple).
- **Timer:** `pushCron()` runs every hour once `setupPush()` has been run once from the editor. Pushes also go out when anyone opens the app (the lazy `notifications` path).
- **⚠ One-time owner step after deploying:** this adds the `UrlFetchApp` (external request) and `ScriptApp` (triggers) permissions. Until the owner approves them, the web app returns an authorization error.
  - Open the Apps Script project.
  - Choose function `setupPush` › **Run** › Review permissions › Allow.
  - Done: the timer is created and the app works again.
- **App side:**
  - Sales and admin get a one-time "Turn on phone reminders" popup, after the calendar popup.
  - My Account › Phone notifications card: Turn on / On ✓ / Send a test, with hints when notifications are blocked or on iPhone before the app is installed.
  - `pushResync()` re-sends the subscription on each start.
- **10.7.1:** the status-bar icon (`badge`) is `assets/badge-96.png`, the three logo dots in white on transparent (Android masks the badge to a silhouette, so an opaque square image showed as a square).
  - "Send a test" now shows the **next real visit / follow-up** as a reminder would look, titled "✅ Test · …", with Call/WhatsApp buttons. It falls back to "working" when there is nothing upcoming.
  - Dates later than tomorrow show the weekday and date. The location is added on a second line of the body.
