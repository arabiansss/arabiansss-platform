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
