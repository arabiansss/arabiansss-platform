/** ArabianSSS backend.
 *  Deployed automatically from GitHub (.github/workflows/deploy-apps-script.yml): every push to main
 *  that changes Code.gs replaces the script code and updates the existing Web App deployment (same /exec URL).
 *  Secrets are NOT in this file: set them once in Apps Script > Project Settings > Script properties:
 *    SALT        – must equal the SALT the live sheet was set up with (else existing passwords stop working)
 *    ADMIN_PASS  – admin password, used by setup()/resetAdmin() only
 *  Sheets are created automatically on the first request after a new version (ensureSetup), no need to run setup(). */
const PROPS = PropertiesService.getScriptProperties();
const SALT = PROPS.getProperty('SALT') || 'change-this-secret-salt';
const ADMIN_PHONE = '01030764766', ADMIN_NAME = 'Admin-Omar';
const ADMIN_PASS = PROPS.getProperty('ADMIN_PASS') || '';
const SCHEMA = {
  Users: ['phone', 'name', 'role', 'passHash', 'status', 'avatar', 'createdAt', 'approvedAt'],
  Sessions: ['token', 'phone', 'expires'],
  Notifications: ['id', 'toPhone', 'toRole', 'type', 'title', 'body', 'refId', 'status', 'createdAt', 'readBy'],
  Messages: ['id', 'fromPhone', 'toPhone', 'body', 'createdAt', 'readAt'],
  Library: ['id', 'type', 'name', 'fileId', 'fileUrl', 'mime', 'size', 'addedBy', 'addedByName', 'addedAt', 'status', 'approvedBy', 'approvedAt'],
  Opportunities: ['id', 'company', 'keyPerson', 'phone', 'email', 'service', 'stage', 'priority', 'priorityManual', 'lastContact', 'notes', 'source', 'sourceRef', 'locked', 'ownerPhone', 'ownerName', 'createdAt', 'updatedAt'],
  TechReports: ['id', 'ref', 'rev', 'client', 'plant', 'date', 'status', 'equipType', 'equipOther', 'objective', 'inputs', 'hypotheses', 'wps', 'optional', 'methods', 'methNotes', 'disp', 'itp', 'photos', 'createdBy', 'createdByName', 'createdAt'],
  Offers: ['id', 'reportId', 'ref', 'rev', 'date', 'docStatus', 'status', 'preparedFor', 'attention', 'title', 'subtitle', 'inspCo', 'repairCo', 'currency', 'vat', 'basis', 'summary',
    'itemsA', 'itemsB', 'subA', 'subB', 'total', 'banks', 'terms', 'clauses', 'signs', 'createdBy', 'createdByName', 'createdAt', 'decidedBy', 'decidedAt', 'outputId', 'outputUrl', 'libId', 'outputAt'],
  ReportRequests: ['id', 'company', 'plant', 'work', 'notes', 'status', 'reportId', 'createdBy', 'createdByName', 'createdAt']
};
const LIB_TYPES = ['companies', 'technical', 'documents', 'hse', 'reports'];   // reports = offer PDFs (phase 8) + uploads
// ---- Phase 5: Sales pipeline ----
const TR_EQ = ['piping', 'vessels', 'hx', 'psv', 'other'], TR_STATUS = ['draft', 'review', 'issued'];
const OPP_STAGES = ['lead', 'first', 'meeting', 'proposal', 'negotiation', 'won', 'lost', 'hold'];
const OPP_PRI = ['high', 'medium', 'low', 'none'];
const autoPri = st => ({ negotiation: 'high', proposal: 'high', meeting: 'medium', first: 'medium', lead: 'low', hold: 'low' }[st] || 'none');
const oppTxt = (v, n) => String(v === undefined || v === null ? '' : v).trim().replace(/\s+/g, ' ').slice(0, n);
const oppDay = v => /^\d{4}-\d{2}-\d{2}$/.test(String(v || '')) ? String(v) : '';
const isSales = u => u.role === 'sales' || u.role === 'admin';
// Rows created from approved reports/offers (phases 6-7) call this: one row per sourceRef, locked for sales (they keep editing contact/stage/notes only).
function upsertOpportunity(src) {
  const ex = src.sourceRef ? all('Opportunities').filter(o => o.source === src.source && o.sourceRef === src.sourceRef)[0] : null;
  const rec = { company: oppTxt(src.company, 120), keyPerson: oppTxt(src.keyPerson, 80), phone: oppPhone(src.phone), email: oppTxt(src.email, 80), service: oppTxt(src.service, 200), notes: oppTxt(src.notes, 600), updatedAt: now() };
  if (ex) {
    // stageUp: move the row forward (e.g. offer approved -> proposal), never backwards and never out of won/lost/hold
    const i = OPP_STAGES.indexOf(src.stageUp);
    if (i >= 0 && OPP_STAGES.indexOf(ex.stage) < i && ['won', 'lost', 'hold'].indexOf(ex.stage) < 0) { rec.stage = src.stageUp; if (ex.priorityManual !== 'yes') rec.priority = autoPri(src.stageUp); }
    if (!rec.keyPerson) delete rec.keyPerson; if (!rec.phone) delete rec.phone; if (!rec.email) delete rec.email;   // don't wipe contact data sales already entered
    set('Opportunities', ex._row, rec); return ex.id;
  }
  const stage = OPP_STAGES.includes(src.stage) ? src.stage : 'lead', id = Utilities.getUuid();
  add('Opportunities', Object.assign(rec, { id, stage, priority: autoPri(stage), priorityManual: '', lastContact: oppDay(src.lastContact), source: src.source || 'report', sourceRef: src.sourceRef || '', locked: 'yes', ownerPhone: src.ownerPhone || '', ownerName: src.ownerName || '', createdAt: now() }));
  return id;
}
// approved offer -> Track Sheet: moves the report's row (or a new offer row) to stage "proposal"
function offerApproved(o, me) {
  const rep = o.reportId ? all('Opportunities').filter(x => x.source === 'report' && x.sourceRef === o.reportId)[0] : null;
  const fmt = n => Number(n || 0).toLocaleString('en-US');
  const base = { company: o.preparedFor, service: o.title, notes: 'Offer ' + (o.ref || '') + ' — ' + fmt(o.total) + ' ' + o.currency, stageUp: 'proposal', stage: 'proposal' };
  if (rep) upsertOpportunity(Object.assign(base, { source: 'report', sourceRef: o.reportId }));
  else upsertOpportunity(Object.assign(base, { source: 'offer', sourceRef: o.id, ownerName: o.createdByName }));
}
const ss = () => SpreadsheetApp.getActive();
const sha = s => Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s + SALT).map(b => ('0' + (b & 255).toString(16)).slice(-2)).join('');

function setup() {
  setupSheets();
  if (!ADMIN_PASS) throw new Error('Set the ADMIN_PASS script property first');
  if (!find('Users', 'phone', ADMIN_PHONE)) add('Users', { phone: ADMIN_PHONE, name: ADMIN_NAME, role: 'admin', passHash: sha(sha256Client('sss:' + ADMIN_PASS)), status: 'approved', avatar: '', createdAt: now(), approvedAt: now() });
}
// creates missing sheets + headers + text formats; never touches users
function setupSheets() {
  Object.keys(SCHEMA).forEach(n => {
    let sh = ss().getSheetByName(n) || ss().insertSheet(n);
    // plain-text columns: stops Sheets turning "0100…" into a number (drops the leading 0) or ISO dates into Date objects
    sh.getRange(1, 1, sh.getMaxRows(), SCHEMA[n].length).setNumberFormat('@');
    if (!sh.getLastRow()) { sh.appendRow(SCHEMA[n]); sh.setFrozenRows(1); }
    else {   // new columns added to SCHEMA later (e.g. Offers output columns): extend the header row, never reorder existing data
      const cur = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(String);
      if (cur.length < SCHEMA[n].length && cur.every((h, i) => h === SCHEMA[n][i])) sh.getRange(1, 1, 1, SCHEMA[n].length).setValues([SCHEMA[n]]);
    }
  });
}
// runs setupSheets() once per SCHEMA change (first request after a deploy), so nobody has to run setup() by hand
function ensureSetup() {
  const v = JSON.stringify(SCHEMA);
  if (PROPS.getProperty('setupVer') === v) return;
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try { if (PROPS.getProperty('setupVer') !== v) { setupSheets(); PROPS.setProperty('setupVer', v); } } finally { lock.releaseLock(); }
}
const sha256Client = s => Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s).map(b => ('0' + (b & 255).toString(16)).slice(-2)).join('');
const now = () => new Date().toISOString();
// username rules: English letters, space, _ and - only (2-40, starts with a letter). Login accepts phone OR username.
const NAME_RE = /^[A-Za-z][A-Za-z _-]{1,39}$/;
const normName = s => String(s || '').trim().replace(/\s+/g, ' ').toLowerCase();
const nameTaken = (name, exceptPhone) => all('Users').some(u => normName(u.name) === normName(name) && String(u.phone) !== String(exceptPhone) && u.status !== 'rejected');

// ---- sheet helpers (row objects) ----
function all(n) { const v = ss().getSheetByName(n).getDataRange().getValues(), h = v.shift(); return v.map((r, i) => { const o = { _row: i + 2 }; h.forEach((k, j) => o[k] = r[j]); return o; }); }
// phones may lose their leading 0 if a cell was ever formatted as a number (and refId can come back as a Number)
// PHONE RULE: every phone value saved anywhere = digits only, max 11 (use oppPhone/cleanPhone for new fields too)
const cleanPhone = v => String(v || '').replace(/\D/g, '').slice(0, 11), oppPhone = cleanPhone;
const samePhone = (a, b) => { const x = String(a == null ? '' : a).trim().replace(/^0+/, ''), y = String(b == null ? '' : b).trim().replace(/^0+/, ''); return x !== '' && x === y; };
function find(n, k, val) { const ph = /phone$/i.test(k); return all(n).filter(o => ph ? samePhone(o[k], val) : String(o[k]) === String(val))[0]; }
function add(n, o) { ss().getSheetByName(n).appendRow(SCHEMA[n].map(k => o[k] === undefined ? '' : o[k])); }
function set(n, row, patch) { const h = SCHEMA[n]; Object.keys(patch).forEach(k => ss().getSheetByName(n).getRange(row, h.indexOf(k) + 1).setValue(patch[k])); }
function notify(o) { add('Notifications', Object.assign({ id: Utilities.getUuid(), status: '', createdAt: now(), readBy: '' }, o)); }

const IMG_FOLDER = 'ArabianSSS_Images';
function imgFolder() {
  const it = DriveApp.getFoldersByName(IMG_FOLDER); if (it.hasNext()) return it.next();
  const f = DriveApp.createFolder(IMG_FOLDER); f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); return f;
}
/** Saves a base64 JPEG (max ~500KB) to Drive; returns lh3 URL. Reused by later phases (report photos, library images). */
function saveImage(b64, name) {
  if (!b64 || b64.length > 720000) throw 'tooBig';
  const file = imgFolder().createFile(Utilities.newBlob(Utilities.base64Decode(b64), 'image/jpeg', name));
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  return { id: file.getId(), url: 'https://lh3.googleusercontent.com/d/' + file.getId() };
}
const LIB_FOLDER = 'ArabianSSS_Library';
function libFolder() {
  const it = DriveApp.getFoldersByName(LIB_FOLDER); if (it.hasNext()) return it.next();
  const f = DriveApp.createFolder(LIB_FOLDER); f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); return f;
}
/** Saves any base64 file to Drive (shared "anyone with link"); images get an lh3 URL, other files the Drive viewer URL. */
function saveFile(b64, name, mime) {
  mime = mime || 'application/octet-stream';
  const file = libFolder().createFile(Utilities.newBlob(Utilities.base64Decode(b64), mime, name));
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  const id = file.getId();
  return { id, mime, size: file.getSize(), url: /^image\//.test(mime) ? 'https://lh3.googleusercontent.com/d/' + id : 'https://drive.google.com/file/d/' + id + '/view' };
}
function doPost(e) {
  let d; try { d = JSON.parse(e.postData.contents); } catch (x) { return out({ ok: false, error: 'bad' }); }
  try { if (d.action !== 'ping') ensureSetup(); return out(route(d)); } catch (err) { return out({ ok: false, error: String(err) }); }
}
const out = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
const pub = u => ({ phone: u.phone, name: u.name, role: u.role, avatar: u.avatar });
function authUser(d) {
  const s = find('Sessions', 'token', d.token);
  if (!s || new Date(s.expires) < new Date()) return null;
  const p = x => String(x).replace(/^0+/, '');      // tolerate a lost leading zero in phone cells
  const u = all('Users').filter(x => p(x.phone) === p(s.phone))[0];
  return u && u.status === 'approved' ? u : null;
}

function route(d) {
  if (d.action === 'ping') return { ok: true };   // warm-up: wakes the script, touches no sheet
  if (d.action === 'register') {
    d.name = String(d.name || '').trim().replace(/\s+/g, ' ');
    if (!d.passHash || !d.name || !d.phone) return { ok: false, error: 'req' };
    if (!NAME_RE.test(d.name)) return { ok: false, error: 'badName' };
    if (!/^\d{6,11}$/.test(d.phone)) return { ok: false, error: 'badPhone' };
    if (!['technical', 'sales', 'financial', 'admin'].includes(d.role)) return { ok: false, error: 'req' };
    const ex = find('Users', 'phone', d.phone); if (ex && ex.status !== 'rejected') return { ok: false, error: 'exists' };
    if (nameTaken(d.name, d.phone)) return { ok: false, error: 'nameTaken' };
    const rec = { phone: d.phone, name: d.name, role: d.role, passHash: sha(d.passHash), status: 'pending', avatar: '', createdAt: now() };
    if (ex) set('Users', ex._row, rec); else add('Users', rec);
    notify({ toRole: 'admin', type: 'registration', title: 'New account request', body: d.name + ' — ' + d.phone + ' (' + d.role + ')', refId: d.phone, status: 'pending' });
    return { ok: true };
  }
  if (d.action === 'login') {
    const id = String(d.ident || d.phone || '').trim();
    const users = all('Users');   // single sheet read (was up to two)
    let u = /^\d{6,11}$/.test(id) ? users.filter(x => samePhone(x.phone, id))[0] : null;   // phone login tolerates a lost leading 0 in the sheet
    if (!u) { const n = normName(id), m = users.filter(x => normName(x.name) === n); u = m.filter(x => x.status !== 'rejected')[0] || m[0]; }
    if (!u || u.passHash !== sha(d.passHash || '')) return { ok: false, error: 'bad' };
    if (u.status === 'pending') return { ok: false, error: 'pending' };
    if (u.status !== 'approved') return { ok: false, error: 'rej' };
    const token = Utilities.getUuid(); add('Sessions', { token, phone: u.phone, expires: new Date(Date.now() + 30 * 864e5).toISOString() });
    return { ok: true, token, user: pub(u) };
  }
  const me = authUser(d); if (!me) return { ok: false, error: 'auth' };
  if (d.action === 'me') return { ok: true, user: pub(me) };
  if (d.action === 'uploadAvatar') {
    const img = saveImage(d.data, 'avatar_' + me.phone + '_' + Date.now() + '.jpg');
    set('Users', me._row, { avatar: img.url }); me.avatar = img.url; return { ok: true, user: pub(me) };
  }
  if (d.action === 'updateProfile') {
    const patch = {};
    if (d.name && String(d.name).trim() !== String(me.name)) {
      const nm = String(d.name).trim().replace(/\s+/g, ' ');
      if (!NAME_RE.test(nm)) return { ok: false, error: 'badName' };
      if (nameTaken(nm, me.phone)) return { ok: false, error: 'nameTaken' };
      patch.name = nm; me.name = nm;
    }
    if (d.newPassHash) { if (me.passHash !== sha(d.oldPassHash || '')) return { ok: false, error: 'badOld' }; patch.passHash = sha(d.newPassHash); }
    set('Users', me._row, patch); return { ok: true, user: pub(me) };
  }
  if (d.action === 'notifications') {
    const items = all('Notifications').filter(n => n.toPhone === me.phone || n.toRole === me.role || n.toRole === 'all')
      .sort((a, b) => b.createdAt < a.createdAt ? -1 : 1).slice(0, 50)
      .map(n => ({ id: n.id, type: n.type, title: n.title, body: n.body, refId: n.refId, status: n.status, createdAt: n.createdAt, read: String(n.readBy).split(',').includes(me.phone) }));
    return { ok: true, items };
  }
  if (d.action === 'markRead') {
    all('Notifications').filter(n => (d.ids || []).includes(n.id)).forEach(n => set('Notifications', n._row, { readBy: String(n.readBy ? n.readBy + ',' : '') + me.phone }));
    return { ok: true };
  }
  // ---- Phase 3: Messaging Center ----
  if (d.action === 'directory') {   // approved people (everyone except me) to pick a recipient from
    return { ok: true, items: all('Users').filter(u => u.status === 'approved' && String(u.phone) !== String(me.phone)).map(pub) };
  }
  if (d.action === 'sendMessage') {
    const body = String(d.body || '').trim();
    if (!body) return { ok: false, error: 'req' };
    if (body.length > 2000) return { ok: false, error: 'tooLong' };
    const to = find('Users', 'phone', d.toPhone);
    if (!to || to.status !== 'approved' || String(to.phone) === String(me.phone)) return { ok: false, error: 'notfound' };
    const id = Utilities.getUuid();
    add('Messages', { id, fromPhone: me.phone, toPhone: to.phone, body, createdAt: now(), readAt: '' });
    notify({ toPhone: to.phone, type: 'message', title: me.name, body: body.slice(0, 80), refId: id });
    return { ok: true, id };
  }
  if (d.action === 'messages') {    // inbox + sent in one call (latest 300)
    const users = {}; all('Users').forEach(u => users[String(u.phone)] = pub(u));
    const who = p => users[String(p)] || { phone: String(p), name: String(p), role: '', avatar: '' };
    const items = all('Messages').filter(m => String(m.fromPhone) === String(me.phone) || String(m.toPhone) === String(me.phone))
      .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1)).slice(0, 300)
      .map(m => ({ id: m.id, from: who(m.fromPhone), to: who(m.toPhone), body: m.body, createdAt: m.createdAt, read: !!m.readAt, mine: String(m.fromPhone) === String(me.phone) }));
    return { ok: true, items };
  }
  if (d.action === 'markMsgRead') {
    all('Messages').filter(m => (d.ids || []).includes(m.id) && String(m.toPhone) === String(me.phone) && !m.readAt).forEach(m => set('Messages', m._row, { readAt: now() }));
    return { ok: true };
  }
  // ---- Phase 4: Library ----
  if (d.action === 'libList') {     // approved = everyone; pending/rejected = admin sees all, others see their own
    const items = all('Library').filter(x => x.status === 'approved' || me.role === 'admin' || String(x.addedBy) === String(me.phone))
      .sort((a, b) => (a.addedAt < b.addedAt ? 1 : -1))
      .map(x => ({ id: x.id, type: x.type, name: x.name, url: x.fileUrl, mime: x.mime, size: Number(x.size) || 0, addedBy: x.addedBy, addedByName: x.addedByName, addedAt: x.addedAt, status: x.status, approvedAt: x.approvedAt, mine: String(x.addedBy) === String(me.phone) }));
    return { ok: true, items };
  }
  if (d.action === 'libAdd') {
    const type = String(d.type || ''), name = String(d.name || '').trim().replace(/\s+/g, ' ').slice(0, 120);
    if (!LIB_TYPES.includes(type) || !name || !d.data) return { ok: false, error: 'req' };
    if (String(d.data).length > 14200000) return { ok: false, error: 'fileBig' };
    const f = saveFile(d.data, String(d.fileName || name).slice(0, 150), String(d.mime || ''));
    const adm = me.role === 'admin', id = Utilities.getUuid();
    add('Library', { id, type, name, fileId: f.id, fileUrl: f.url, mime: f.mime, size: f.size, addedBy: me.phone, addedByName: me.name, addedAt: now(), status: adm ? 'approved' : 'pending', approvedBy: adm ? me.phone : '', approvedAt: adm ? now() : '' });
    if (!adm) notify({ toRole: 'admin', type: 'library', title: name, body: me.name + '|' + type, refId: id, status: 'pending' });
    return { ok: true, id, status: adm ? 'approved' : 'pending' };
  }
  if (d.action === 'libDecide') {
    if (me.role !== 'admin') return { ok: false, error: 'forbidden' };
    const it = find('Library', 'id', d.id); if (!it) return { ok: false, error: 'notfound' };
    const st = d.approve ? 'approved' : 'rejected';
    set('Library', it._row, { status: st, approvedBy: me.phone, approvedAt: now() });
    all('Notifications').filter(n => n.type === 'library' && n.refId === d.id).forEach(n => set('Notifications', n._row, { status: st }));
    if (String(it.addedBy) !== String(me.phone)) notify({ toPhone: it.addedBy, type: 'libres', title: it.name, body: st + '|' + it.type, refId: it.id });
    return { ok: true };
  }
  if (d.action === 'libDelete') {
    const it = find('Library', 'id', d.id); if (!it) return { ok: false, error: 'notfound' };
    if (me.role !== 'admin' && !(String(it.addedBy) === String(me.phone) && it.status !== 'approved')) return { ok: false, error: 'forbidden' };
    try { DriveApp.getFileById(it.fileId).setTrashed(true); } catch (x) {}
    ss().getSheetByName('Library').deleteRow(it._row);
    return { ok: true };
  }
  // ---- Phase 5: Sales (opportunities) ----
  if (d.action === 'trList') {      // everyone can read reports
    return { ok: true, items: all('TechReports').sort((x, y) => (x.createdAt < y.createdAt ? 1 : -1)).map(r => ({ id: r.id, ref: r.ref, rev: r.rev, client: r.client, plant: r.plant, date: r.date, status: r.status, equipType: r.equipType, equipOther: r.equipOther, createdByName: r.createdByName })) };
  }
  if (d.action === 'trGet') {
    const r = find('TechReports', 'id', d.id); if (!r) return { ok: false, error: 'notfound' };
    const J = s => { try { return JSON.parse(s || '[]'); } catch (e) { return []; } };
    return { ok: true, item: Object.assign({}, r, { inputs: J(r.inputs), wps: J(r.wps), methods: J(r.methods), disp: J(r.disp), itp: J(r.itp), photos: J(r.photos) }) };
  }
  if (d.action === 'trAdd') {
    if (me.role !== 'technical' && me.role !== 'admin') return { ok: false, error: 'forbidden' };
    const tx = (v, n) => String(v === undefined || v === null ? '' : v).trim().slice(0, n);
    const rows = (arr, keys) => (Array.isArray(arr) ? arr : []).slice(0, 20).map(r => { const o = {}; keys.forEach(k => o[k] = tx(r && r[k], 200)); return o; }).filter(o => keys.some(k => o[k] && !(k === 'type')));
    const client = tx(d.client, 120), objective = tx(d.objective, 3000);
    if (!client || !objective || !TR_EQ.includes(d.equipType)) return { ok: false, error: 'req' };
    const id = Utilities.getUuid(), photos = [];
    try { (Array.isArray(d.photos) ? d.photos : []).slice(0, 8).forEach((p, i) => { if (p && p.data) photos.push({ url: saveImage(p.data, 'report_' + id + '_' + (i + 1) + '.jpg').url, desc: tx(p.desc, 200) }); }); }
    catch (e) { return { ok: false, error: 'photoBig' }; }
    const rec = { id, ref: tx(d.ref, 60), rev: tx(d.rev, 10), client, plant: tx(d.plant, 120), date: oppDay(d.date), status: TR_STATUS.includes(d.status) ? d.status : 'draft', equipType: d.equipType, equipOther: tx(d.equipOther, 100),
      objective, inputs: JSON.stringify(rows(d.inputs, ['component', 'material', 'dim', 'indication', 'history'])), hypotheses: tx(d.hypotheses, 3000), wps: JSON.stringify(rows(d.wps, ['title', 'desc'])), optional: tx(d.optional, 2000),
      methods: JSON.stringify((Array.isArray(d.methods) ? d.methods : []).filter(m => ['VT', 'MT', 'UT'].includes(m))), methNotes: tx(d.methNotes, 1000),
      disp: JSON.stringify(rows(d.disp, ['finding', 'action'])), itp: JSON.stringify(rows(d.itp, ['point', 'type'])), photos: JSON.stringify(photos), createdBy: me.phone, createdByName: me.name, createdAt: now() };
    add('TechReports', rec);
    notify({ toRole: 'all', type: 'report', title: client + (rec.ref ? ' — ' + rec.ref : ''), body: me.name, refId: id });
    const rq = d.reqId ? find('ReportRequests', 'id', d.reqId) : null;   // report made for a financial request -> close it and tell the requester
    if (rq && rq.status === 'open') { set('ReportRequests', rq._row, { status: 'done', reportId: id }); notify({ toPhone: rq.createdBy, type: 'reqdone', title: client + (rec.ref ? ' — ' + rec.ref : ''), body: me.name, refId: id }); }
    // feeds the Track Sheet (locked row, stage = lead); owner left empty so only admin edits it fully, sales edit contact/stage/notes only if they own it
    upsertOpportunity({ source: 'report', sourceRef: id, company: client, service: d.equipType === 'other' ? rec.equipOther : d.equipType, notes: 'Technical report ' + rec.ref, ownerName: me.name });
    return { ok: true, id };
  }
  // ---------- Phase 7: financial — commercial offers + technical report requests ----------
  const isFin = me.role === 'financial' || me.role === 'admin';
  if (d.action === 'offList') {     // financial + admin
    if (!isFin) return { ok: false, error: 'forbidden' };
    return { ok: true, items: all('Offers').sort((x, y) => (x.createdAt < y.createdAt ? 1 : -1)).map(o => ({ id: o.id, reportId: o.reportId, ref: o.ref, rev: o.rev, date: o.date, status: o.status, preparedFor: o.preparedFor, title: o.title, currency: o.currency, total: Number(o.total) || 0, createdByName: o.createdByName, createdAt: o.createdAt })) };
  }
  if (d.action === 'offGet') {
    if (!isFin) return { ok: false, error: 'forbidden' };
    const o = find('Offers', 'id', d.id); if (!o) return { ok: false, error: 'notfound' };
    const J = (s, def) => { try { return JSON.parse(s || ''); } catch (e) { return def; } };
    return { ok: true, item: Object.assign({}, o, { itemsA: J(o.itemsA, []), itemsB: J(o.itemsB, []), banks: J(o.banks, {}), terms: J(o.terms, {}), clauses: J(o.clauses, {}), signs: J(o.signs, {}), subA: Number(o.subA) || 0, subB: Number(o.subB) || 0, total: Number(o.total) || 0, canDecide: me.role === 'admin' && o.status === 'pending', canOutput: o.status === 'approved' }) };
  }
  if (d.action === 'offDefaults') { // last offer's company/bank/terms/clauses/signatures to prefill a new one (bank details never live in the public repo)
    if (!isFin) return { ok: false, error: 'forbidden' };
    const last = all('Offers').sort((x, y) => (x.createdAt < y.createdAt ? 1 : -1))[0];
    if (!last) return { ok: true, item: null };
    const J = (s, def) => { try { return JSON.parse(s || ''); } catch (e) { return def; } };
    return { ok: true, item: { inspCo: last.inspCo, repairCo: last.repairCo, currency: last.currency, vat: last.vat, banks: J(last.banks, {}), terms: J(last.terms, {}), clauses: J(last.clauses, {}), signs: J(last.signs, {}) } };
  }
  if (d.action === 'offAdd') {
    if (!isFin) return { ok: false, error: 'forbidden' };
    const tx = (v, n) => String(v === undefined || v === null ? '' : v).trim().slice(0, n);
    const money = v => { const n = Math.round(Number(String(v === undefined || v === null ? '' : v).replace(/[^\d.]/g, '')) * 100) / 100; return isFinite(n) && n > 0 ? n : 0; };
    const items = arr => (Array.isArray(arr) ? arr : []).slice(0, 20).map(r => ({ desc: tx(r && r.desc, 400), basis: tx(r && r.basis, 20) || 'LS', price: money(r && r.price) })).filter(r => r.desc);
    const kv = arr => (Array.isArray(arr) ? arr : []).slice(0, 12).map(r => ({ k: tx(r && r.k, 60), v: tx(r && r.v, 120) })).filter(r => r.k && r.v);
    const preparedFor = tx(d.preparedFor, 160), title = tx(d.title, 160);
    const A = items(d.itemsA), B = items(d.itemsB);
    if (!preparedFor || !title || !(A.length || B.length)) return { ok: false, error: 'offNeed' };
    const sum = (arr, manual) => arr.some(r => r.price) ? arr.reduce((t, r) => t + r.price, 0) : money(manual);
    const subA = A.length ? sum(A, d.subA) : 0, subB = B.length ? sum(B, d.subB) : 0;
    if (!(subA + subB)) return { ok: false, error: 'offPrice' };
    const rep = d.reportId ? find('TechReports', 'id', d.reportId) : null;
    const adm = me.role === 'admin', id = Utilities.getUuid(), T = d.terms || {}, C = d.clauses || {}, G = d.signs || {}, BK = d.banks || {};
    add('Offers', { id, reportId: rep ? rep.id : '', ref: tx(d.ref, 60), rev: tx(d.rev, 10), date: oppDay(d.date), docStatus: tx(d.docStatus, 80), status: adm ? 'approved' : 'pending',
      preparedFor, attention: tx(d.attention, 120), title, subtitle: tx(d.subtitle, 200), inspCo: tx(d.inspCo, 160), repairCo: tx(d.repairCo, 160),
      currency: ['EGP', 'SAR', 'USD', 'EUR', 'AED'].includes(d.currency) ? d.currency : 'EGP', vat: d.vat === 'incl' ? 'incl' : 'excl', basis: tx(d.basis, 300), summary: tx(d.summary, 3000),
      itemsA: JSON.stringify(A), itemsB: JSON.stringify(B), subA, subB, total: subA + subB,
      banks: JSON.stringify({ insp: kv(BK.insp), repair: kv(BK.repair) }),
      terms: JSON.stringify({ validity: tx(T.validity, 120), payment: tx(T.payment, 400), mobilization: tx(T.mobilization, 120), execution: tx(T.execution, 120) }),
      clauses: JSON.stringify({ scope: tx(C.scope, 2000), authorization: tx(C.authorization, 2000), provisions: tx(C.provisions, 2000), exclusions: tx(C.exclusions, 2000), deliverables: tx(C.deliverables, 2000) }),
      signs: JSON.stringify({ insp: tx(G.insp, 120), repair: tx(G.repair, 120) }),
      createdBy: me.phone, createdByName: me.name, createdAt: now(), decidedBy: adm ? me.phone : '', decidedAt: adm ? now() : '' });
    if (adm) offerApproved(find('Offers', 'id', id), me);
    else notify({ toRole: 'admin', type: 'offer', title: preparedFor + ' — ' + title, body: me.name, refId: id, status: 'pending' });
    return { ok: true, id, status: adm ? 'approved' : 'pending' };
  }
  if (d.action === 'offDecide') {
    if (me.role !== 'admin') return { ok: false, error: 'forbidden' };
    const o = find('Offers', 'id', d.id); if (!o) return { ok: false, error: 'notfound' };
    if (o.status !== 'pending') return { ok: true, status: o.status };
    const st = d.approve ? 'approved' : 'rejected';
    set('Offers', o._row, { status: st, decidedBy: me.phone, decidedAt: now() });
    all('Notifications').filter(n => n.type === 'offer' && n.refId === o.id).forEach(n => set('Notifications', n._row, { status: st }));
    notify({ toPhone: o.createdBy, type: 'offres', title: o.preparedFor + ' — ' + o.title, body: st, refId: o.id });
    if (st === 'approved') offerApproved(o, me);
    return { ok: true, status: st };
  }
  if (d.action === 'offOutput') {   // PDF built in the browser -> Drive + Library > Reports (replaces an earlier output of the same offer)
    if (!isFin) return { ok: false, error: 'forbidden' };
    const o = find('Offers', 'id', d.id); if (!o) return { ok: false, error: 'notfound' };
    if (o.status !== 'approved') return { ok: false, error: 'forbidden' };
    if (!d.data || String(d.data).length > 30000000) return { ok: false, error: 'req' };
    const name = String(d.name || 'Commercial Offer.pdf').replace(/[\\/:*?"<>|]+/g, ' ').slice(0, 140);
    const f = saveFile(d.data, /\.pdf$/i.test(name) ? name : name + '.pdf', 'application/pdf');
    if (o.outputId) { try { DriveApp.getFileById(o.outputId).setTrashed(true); } catch (e) {} }
    if (o.libId) { const old = find('Library', 'id', o.libId); if (old) ss().getSheetByName('Library').deleteRow(old._row); }
    const libId = Utilities.getUuid();
    add('Library', { id: libId, type: 'reports', name: name.replace(/\.pdf$/i, ''), fileId: f.id, fileUrl: f.url, mime: f.mime, size: f.size, addedBy: me.phone, addedByName: me.name, addedAt: now(), status: 'approved', approvedBy: me.phone, approvedAt: now() });
    set('Offers', find('Offers', 'id', o.id)._row, { outputId: f.id, outputUrl: f.url, libId, outputAt: now() });
    if (String(o.createdBy) !== String(me.phone)) notify({ toPhone: o.createdBy, type: 'offout', title: o.preparedFor + ' — ' + o.title, body: me.name, refId: o.id });
    return { ok: true, url: f.url, libId };
  }
  if (d.action === 'reqAdd') {      // financial asks the technical team for a report
    if (!isFin) return { ok: false, error: 'forbidden' };
    const tx = (v, n) => String(v === undefined || v === null ? '' : v).trim().slice(0, n);
    const company = tx(d.company, 120), work = tx(d.work, 1000);
    if (!company || !work) return { ok: false, error: 'req' };
    const id = Utilities.getUuid();
    add('ReportRequests', { id, company, plant: tx(d.plant, 120), work, notes: tx(d.notes, 1000), status: 'open', reportId: '', createdBy: me.phone, createdByName: me.name, createdAt: now() });
    notify({ toRole: 'technical', type: 'reqrep', title: company, body: me.name, refId: id });
    return { ok: true, id };
  }
  if (d.action === 'reqList') {     // technical sees open requests; financial/admin see all
    if (!isFin && me.role !== 'technical') return { ok: false, error: 'forbidden' };
    return { ok: true, items: all('ReportRequests').filter(r => isFin || r.status === 'open').sort((x, y) => (x.createdAt < y.createdAt ? 1 : -1))
      .map(r => ({ id: r.id, company: r.company, plant: r.plant, work: r.work, notes: r.notes, status: r.status, reportId: r.reportId, createdByName: r.createdByName, createdAt: r.createdAt })) };
  }
  if (d.action === 'oppList') {      // everyone can read (Library > Track Sheet); only sales/admin can write
    const items = all('Opportunities').sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1)).map(o => {
      const own = String(o.ownerPhone) === String(me.phone), adm = me.role === 'admin', locked = o.locked === 'yes';
      return { id: o.id, company: o.company, keyPerson: o.keyPerson, phone: o.phone, email: o.email, service: o.service, stage: o.stage, priority: o.priority, priMan: o.priorityManual === 'yes', lastContact: o.lastContact, notes: o.notes, source: o.source || 'manual', locked, ownerName: o.ownerName, createdAt: o.createdAt, updatedAt: o.updatedAt,
        canEdit: adm || (me.role === 'sales' && own), fullEdit: adm || (me.role === 'sales' && own && !locked), canDel: adm || (me.role === 'sales' && own && !locked) };
    });
    return { ok: true, items };
  }
  if (d.action === 'oppAdd') {
    if (!isSales(me)) return { ok: false, error: 'forbidden' };
    const company = oppTxt(d.company, 120); if (!company) return { ok: false, error: 'req' };
    const stage = OPP_STAGES.includes(d.stage) ? d.stage : 'lead', man = OPP_PRI.includes(d.priority);
    const id = Utilities.getUuid();
    add('Opportunities', { id, company, keyPerson: oppTxt(d.keyPerson, 80), phone: oppPhone(d.phone), email: oppTxt(d.email, 80), service: oppTxt(d.service, 200), stage, priority: man ? d.priority : autoPri(stage), priorityManual: man ? 'yes' : '', lastContact: oppDay(d.lastContact), notes: oppTxt(d.notes, 600), source: 'manual', sourceRef: '', locked: '', ownerPhone: me.phone, ownerName: me.name, createdAt: now(), updatedAt: now() });
    return { ok: true, id };
  }
  if (d.action === 'oppUpdate') {
    const o = find('Opportunities', 'id', d.id); if (!o) return { ok: false, error: 'notfound' };
    const adm = me.role === 'admin', own = me.role === 'sales' && String(o.ownerPhone) === String(me.phone);
    if (!adm && !own) return { ok: false, error: 'forbidden' };
    const full = adm || o.locked !== 'yes', patch = {};
    ['keyPerson:80', 'email:80', 'notes:600'].forEach(f => { const [k, n] = f.split(':'); if (d[k] !== undefined) patch[k] = oppTxt(d[k], n); });
    if (d.phone !== undefined) patch.phone = oppPhone(d.phone);
    if (full) { if (d.company !== undefined) { const c = oppTxt(d.company, 120); if (!c) return { ok: false, error: 'req' }; patch.company = c; } if (d.service !== undefined) patch.service = oppTxt(d.service, 200); }
    if (d.lastContact !== undefined) patch.lastContact = oppDay(d.lastContact);
    const stage = OPP_STAGES.includes(d.stage) ? d.stage : o.stage; patch.stage = stage;
    if (d.priority === 'auto') { patch.priority = autoPri(stage); patch.priorityManual = ''; }
    else if (OPP_PRI.includes(d.priority)) { patch.priority = d.priority; patch.priorityManual = 'yes'; }
    else if (o.priorityManual !== 'yes') patch.priority = autoPri(stage);
    patch.updatedAt = now(); set('Opportunities', o._row, patch);
    return { ok: true };
  }
  if (d.action === 'oppDelete') {
    const o = find('Opportunities', 'id', d.id); if (!o) return { ok: false, error: 'notfound' };
    const adm = me.role === 'admin', own = me.role === 'sales' && String(o.ownerPhone) === String(me.phone) && o.locked !== 'yes';
    if (!adm && !own) return { ok: false, error: 'forbidden' };
    ss().getSheetByName('Opportunities').deleteRow(o._row); return { ok: true };
  }
  if (d.action === 'decideUser') {
    if (me.role !== 'admin') return { ok: false, error: 'forbidden' };
    const u = all('Users').filter(x => samePhone(x.phone, d.phone))[0]; if (!u) return { ok: false, error: 'notfound' };
    set('Users', u._row, { status: d.approve ? 'approved' : 'rejected', approvedAt: now() });
    all('Notifications').filter(n => n.type === 'registration' && samePhone(n.refId, d.phone)).forEach(n => set('Notifications', n._row, { status: d.approve ? 'approved' : 'rejected' }));
    return { ok: true };
  }
  return { ok: false, error: 'unknown' };
}

/** Run once (after setting the ADMIN_PASS script property): creates/overwrites the admin account with the correct password hash. */
function resetAdmin() {
  if (!ADMIN_PASS) throw new Error('Set the ADMIN_PASS script property first');
  setup();
  const rec = { name: ADMIN_NAME, role: 'admin', status: 'approved', approvedAt: now(),
    passHash: sha(sha256Client('sss:' + ADMIN_PASS)) };
  const u = find('Users', 'phone', ADMIN_PHONE);
  if (u) set('Users', u._row, rec);
  else add('Users', Object.assign({ phone: ADMIN_PHONE, avatar: '', createdAt: now() }, rec));
  Logger.log('OK -> user: ' + ADMIN_NAME + ' | phone: ' + ADMIN_PHONE);
}
