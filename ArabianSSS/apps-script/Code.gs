/** ArabianSSS backend — Phase 1 (auth + users + notifications).
 *  1) Bound to a Google Sheet: Extensions > Apps Script, paste this file.
 *  2) Edit ADMIN_PHONE / ADMIN_PASS below, run setup() once.
 *  3) Deploy > New deployment > Web app > Execute as: Me, Access: Anyone. Copy /exec URL to js/config.js */
const SALT = 'change-this-secret-salt';
const ADMIN_PHONE = '01030764766', ADMIN_PASS = '12345678', ADMIN_NAME = 'Admin-Omar';
const SCHEMA = {
  Users: ['phone', 'name', 'role', 'passHash', 'status', 'avatar', 'createdAt', 'approvedAt'],
  Sessions: ['token', 'phone', 'expires'],
  Notifications: ['id', 'toPhone', 'toRole', 'type', 'title', 'body', 'refId', 'status', 'createdAt', 'readBy']
};
const ss = () => SpreadsheetApp.getActive();
const sha = s => Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s + SALT).map(b => ('0' + (b & 255).toString(16)).slice(-2)).join('');

function setup() {
  Object.keys(SCHEMA).forEach(n => { let sh = ss().getSheetByName(n) || ss().insertSheet(n); if (!sh.getLastRow()) { sh.appendRow(SCHEMA[n]); sh.setFrozenRows(1); } });
  if (!find('Users', 'phone', ADMIN_PHONE)) add('Users', { phone: ADMIN_PHONE, name: ADMIN_NAME, role: 'admin', passHash: sha(sha256Client(ADMIN_PHONE + ':' + ADMIN_PASS)), status: 'approved', avatar: '', createdAt: now(), approvedAt: now() });
}
const sha256Client = s => Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s).map(b => ('0' + (b & 255).toString(16)).slice(-2)).join('');
const now = () => new Date().toISOString();

// ---- sheet helpers (row objects) ----
function all(n) { const v = ss().getSheetByName(n).getDataRange().getValues(), h = v.shift(); return v.map((r, i) => { const o = { _row: i + 2 }; h.forEach((k, j) => o[k] = r[j]); return o; }); }
function find(n, k, val) { return all(n).filter(o => String(o[k]) === String(val))[0]; }
function add(n, o) { ss().getSheetByName(n).appendRow(SCHEMA[n].map(k => o[k] === undefined ? '' : o[k])); }
function set(n, row, patch) { const h = SCHEMA[n]; Object.keys(patch).forEach(k => ss().getSheetByName(n).getRange(row, h.indexOf(k) + 1).setValue(patch[k])); }
function notify(o) { add('Notifications', Object.assign({ id: Utilities.getUuid(), status: '', createdAt: now(), readBy: '' }, o)); }

function doPost(e) {
  let d; try { d = JSON.parse(e.postData.contents); } catch (x) { return out({ ok: false, error: 'bad' }); }
  try { return out(route(d)); } catch (err) { return out({ ok: false, error: String(err) }); }
}
const out = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
const pub = u => ({ phone: u.phone, name: u.name, role: u.role, avatar: u.avatar });
function authUser(d) { const s = find('Sessions', 'token', d.token); if (!s || new Date(s.expires) < new Date()) return null; const u = find('Users', 'phone', s.phone); return u && u.status === 'approved' ? u : null; }

function route(d) {
  if (d.action === 'register') {
    if (!/^[+\d]{6,15}$/.test(d.phone) || !d.passHash || !d.name) return { ok: false, error: 'req' };
    if (!['technical', 'sales', 'financial', 'admin'].includes(d.role)) return { ok: false, error: 'req' };
    const ex = find('Users', 'phone', d.phone); if (ex && ex.status !== 'rejected') return { ok: false, error: 'exists' };
    const rec = { phone: d.phone, name: d.name, role: d.role, passHash: sha(d.passHash), status: 'pending', avatar: '', createdAt: now() };
    if (ex) set('Users', ex._row, rec); else add('Users', rec);
    notify({ toRole: 'admin', type: 'registration', title: 'New account request', body: d.name + ' — ' + d.phone + ' (' + d.role + ')', refId: d.phone, status: 'pending' });
    return { ok: true };
  }
  if (d.action === 'login') {
    const u = find('Users', 'phone', d.phone);
    if (!u || u.passHash !== sha(d.passHash || '')) return { ok: false, error: 'bad' };
    if (u.status === 'pending') return { ok: false, error: 'pending' };
    if (u.status !== 'approved') return { ok: false, error: 'rej' };
    const token = Utilities.getUuid(); add('Sessions', { token, phone: u.phone, expires: new Date(Date.now() + 30 * 864e5).toISOString() });
    return { ok: true, token, user: pub(u) };
  }
  const me = authUser(d); if (!me) return { ok: false, error: 'auth' };
  if (d.action === 'me') return { ok: true, user: pub(me) };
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
  if (d.action === 'decideUser') {
    if (me.role !== 'admin') return { ok: false, error: 'forbidden' };
    const u = find('Users', 'phone', d.phone); if (!u) return { ok: false, error: 'notfound' };
    set('Users', u._row, { status: d.approve ? 'approved' : 'rejected', approvedAt: now() });
    all('Notifications').filter(n => n.type === 'registration' && n.refId === d.phone).forEach(n => set('Notifications', n._row, { status: d.approve ? 'approved' : 'rejected' }));
    return { ok: true };
  }
  return { ok: false, error: 'unknown' };
}
