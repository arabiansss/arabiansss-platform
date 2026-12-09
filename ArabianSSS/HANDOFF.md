# ArabianSSS — HANDOFF (read first, then continue from "Next phase")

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
**Not yet tested against a live Sheet** — first thing next time: deploy, register, approve, login.

## Next phases (in order)
2. **Drawer + My Account**: drawer w/ avatar, tiles; avatar upload to Drive (crop: drag + zoom canvas, ≤500KB, `uploadImage` action: base64 → Drive folder → lh3 URL); edit name/password/photo; logout.
3. **Messaging Center**: sheet `Messages(id, fromPhone, toPhone, body, createdAt)`; pick department → people list → write → send; inbox + sent, dated; notification on receive.
4. **Library**: sections = Companies, Technical data, Documents, HSE (+ Reports, Track Sheet later). All roles get access now (permissions later). "Add data" popup: choose type, document name, file → saved as `pending` → admin approves (notification) → shows with added date, approved date, added-by. Sheet `Library`.
5. **Sales**: sheet `Opportunities` (columns from xlsx: #, Company, Key Person, Phone, Email, Service/Interest, Stage, Priority, Last Contact, Next Step/Notes, + source (`manual`/`report`/`offer`), locked flag). Stages: Lead, First Contact, Meeting / Site Visit, Proposal Sent, Negotiation, Won, Lost, On Hold; priority High/Medium/Low auto from stage (suggest: Negotiation/Proposal Sent=High, Meeting/First Contact=Medium, Lead/On Hold=Low, Won/Lost=none) with manual override. Row colors by stage. "New opportunity" popup in My Hub. Rows created from approved reports/offers sync automatically and are **locked** for sales (they can edit only their own/manual fields). Summary = count per stage. Track sheet also viewable in Library.
6. **Technical**: "Add new technical report" form modeled on `Rotary_Furnace_Riding_Ring_Technical_Proposal.docx`: client/plant, ref/rev, date, status, service objective, reported inputs (component, material, diameter/thickness, visible indication, service history), damage hypotheses, scope work packages (WP01–06), optional services, methodology (VT/MT/UT), disposition table, ITP points. Equipment type dropdown: piping, pressure vessels, heat exchangers, PSVs, other (specify). Photos (each ≤500KB, resize client-side) each with description → Drive. Submit → notification to ALL accounts, opening it shows the report. Sheet `TechReports`.
7. **Financial**: My Hub shows reports received from technical; if none → "Request technical report" (company, nature of work…) → notifies technical. "Proceed to create commercial offer" pulls report data + asks extra data modeled on `Nile_Sugar_Final_Commercial_Offer_Rev00.docx`: prepared for, inspection company / repair org, ref, currency & VAT, item tables A (inspection) and B (repair) with LS prices, subtotals/grand total, bank details per company, terms (validity, payment, mobilization, execution period), scope basis, exclusions, deliverables, signatures. Submit → admin approves/rejects. Sheet `Offers`.
8. **Outputs/PDF**: admin approves offer → "Create outputs" → asks for other companies' logos + each company's role → generates PDF styled like the attached docs (logos, tables, green accents) → saved to Drive, listed in Library > Reports, with Share option.
9. **Edit rules & log**: only same-department can edit a report; admin edits all; every edit logged (who/when) in `EditLog`. Final polish, QA, permissions refinement.

## Gotchas
- Re-deploy Apps Script as *new version* after edits. Web app must be "Anyone".
- Password: client sends SHA-256(phone:password); server stores sha(hash+SALT). Change SALT before setup().
- Registration lets anyone request any role incl. admin (per owner) — admin approval is the gate.
- Reference files (xlsx/docx) were not stored in the zip except the logo; re-upload them with the zip when starting phase 5–8.
