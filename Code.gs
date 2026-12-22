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
  Users: ['phone', 'name', 'role', 'passHash', 'status', 'avatar', 'createdAt', 'approvedAt', 'calToken', 'gmail'],
  Sessions: ['token', 'phone', 'expires'],
  Notifications: ['id', 'toPhone', 'toRole', 'type', 'title', 'body', 'refId', 'status', 'createdAt', 'readBy', 'pushedAt'],
  PushSubs: ['endpoint', 'phone', 'createdAt', 'ua'],
  Messages: ['id', 'fromPhone', 'toPhone', 'body', 'createdAt', 'readAt', 'projId', 'voiceId', 'voiceDur', 'voiceMime', 'batchId'],
  Library: ['id', 'type', 'name', 'fileId', 'fileUrl', 'mime', 'size', 'addedBy', 'addedByName', 'addedAt', 'status', 'approvedBy', 'approvedAt', 'fileName', 'replacedBy', 'replacedAt', 'editors'],
  Opportunities: ['id', 'company', 'keyPerson', 'phone', 'email', 'service', 'stage', 'priority', 'priorityManual', 'lastContact', 'notes', 'source', 'sourceRef', 'locked', 'ownerPhone', 'ownerName', 'createdAt', 'updatedAt',
    'activity', 'location', 'needs', 'visitDate', 'visitTime', 'commitWhat', 'commitDate', 'commitTime', 'visitReportId', 'reminded', 'mapUrl', 'mapLL', 'shareToken'],
  TechReports: ['id', 'ref', 'rev', 'client', 'plant', 'date', 'status', 'equipType', 'equipOther', 'objective', 'inputs', 'hypotheses', 'wps', 'optional', 'methods', 'methNotes', 'disp', 'itp', 'photos', 'createdBy', 'createdByName', 'createdAt', 'updatedBy', 'updatedByName', 'updatedAt', 'outputId', 'outputUrl', 'libId', 'outputAt', 'oppId', 'visitDate', 'visitTime'],
  Offers: ['id', 'reportId', 'ref', 'rev', 'date', 'docStatus', 'status', 'preparedFor', 'attention', 'title', 'subtitle', 'inspCo', 'repairCo', 'currency', 'vat', 'basis', 'summary',
    'itemsA', 'itemsB', 'subA', 'subB', 'total', 'banks', 'terms', 'clauses', 'signs', 'createdBy', 'createdByName', 'createdAt', 'decidedBy', 'decidedAt', 'outputId', 'outputUrl', 'libId', 'outputAt', 'updatedBy', 'updatedByName', 'updatedAt'],
  ReportRequests: ['id', 'company', 'plant', 'work', 'notes', 'status', 'reportId', 'createdBy', 'createdByName', 'createdAt'],
  EditLog: ['id', 'at', 'byPhone', 'byName', 'byRole', 'entity', 'entityId', 'label', 'action', 'changes']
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
// ---- Visits & commitments ----
// Sheets turns '2026-12-11' / '10:00' typed into a cell into date/time values: read them back as plain text.
const CAL_TZ = 'Africa/Cairo';
const sheetTz = () => { try { return ss().getSpreadsheetTimeZone() || CAL_TZ; } catch (e) { return CAL_TZ; } };
const dv = v => v instanceof Date ? Utilities.formatDate(v, sheetTz(), 'yyyy-MM-dd') : oppDay(v);
const tv = v => v instanceof Date ? Utilities.formatDate(v, sheetTz(), 'HH:mm') : (/^\d{1,2}:\d{2}/.test(String(v || '')) ? String(v).slice(0, 5).padStart(5, '0') : '');
const oppTime = v => /^\d{2}:\d{2}$/.test(String(v || '')) ? String(v) : '';
const cairoDay = (plus) => Utilities.formatDate(new Date(Date.now() + (plus || 0) * 864e5), CAL_TZ, 'yyyy-MM-dd');
// visit + next commitment of an opportunity, as plain objects
function oppCommits(o) {
  const out = [], vd = dv(o.visitDate), cd = dv(o.commitDate);
  if (vd) out.push({ kind: 'visit', date: vd, time: tv(o.visitTime), what: 'Site visit' });
  if (cd) out.push({ kind: 'commit', date: cd, time: tv(o.commitTime), what: String(o.commitWhat || '') || 'Follow-up' });
  return out;
}
// steps a new opportunity goes through until the visit is booked (shown as progress in everyone's notifications)
function oppProgress(me, o, step) {
  notify({ toRole: 'all', type: 'oppprog', title: o.company, body: [step, o.activity || o.service || '', step === 'visit' ? dv(o.visitDate) + (tv(o.visitTime) ? ' ' + tv(o.visitTime) : '') : '', me.name].join('|'), refId: o.id });
}
// visit booked -> technical report draft prefilled from the Track Sheet, highlighted in the technical hub
function visitReport(me, o) {
  const vd = dv(o.visitDate), vt = tv(o.visitTime);
  if (o.visitReportId) {
    const r = find('TechReports', 'id', o.visitReportId);
    if (r) { if (r.status !== 'issued') set('TechReports', r._row, { visitDate: vd, visitTime: vt, date: vd }); return r.id; }
  }
  const id = Utilities.getUuid();
  const obj = [o.needs && 'Client needs / problem: ' + o.needs, o.service && 'Requested service: ' + o.service].filter(Boolean).join('\n') || 'Site visit to ' + o.company;
  const notes = [o.activity && 'Company activity: ' + o.activity, o.keyPerson && 'Key person: ' + o.keyPerson + (o.phone ? ' (' + o.phone + ')' : ''), o.notes && 'Sales notes: ' + o.notes].filter(Boolean).join('\n');
  add('TechReports', { id, ref: '', rev: '00', client: o.company, plant: o.location || '', date: vd, status: 'draft', equipType: '', equipOther: '', objective: obj, inputs: '[]', hypotheses: '', wps: JSON.stringify(o.service ? [{ title: o.service, desc: '' }] : []),
    optional: notes, methods: '[]', methNotes: '', disp: '[]', itp: '[]', photos: '[]', createdBy: me.phone, createdByName: me.name, createdAt: now(), oppId: o.id, visitDate: vd, visitTime: vt });
  set('Opportunities', find('Opportunities', 'id', o.id)._row, { visitReportId: id });
  logEdit(me, 'report', id, o.company, 'create');
  notify({ toRole: 'technical', type: 'visitrep', title: o.company, body: vd + (vt ? ' ' + vt : ''), refId: id });
  return id;
}
// day-before reminders: created lazily when anyone polls notifications (no time trigger needed). One per commitment date.
function dueReminders() {
  const lock = LockService.getScriptLock(); try { lock.waitLock(5000); } catch (e) { return; }
  try {
    const today = cairoDay(0), tomorrow = cairoDay(1);
    all('Opportunities').forEach(o => {
      if (['won', 'lost'].indexOf(o.stage) >= 0) return;
      const done = String(o.reminded || '').split(';'), add2 = [];
      oppCommits(o).forEach(c => {
        const key = c.kind + ':' + c.date + ' ' + c.time;
        if (c.date < today || c.date > tomorrow || done.indexOf(key) >= 0) return;
        const body = JSON.stringify({ kind: c.kind, date: c.date, time: c.time, what: c.what, person: o.keyPerson || '', phone: String(o.phone || ''), company: o.company });
        notify(o.ownerPhone ? { toPhone: o.ownerPhone, type: 'remind', title: o.company, body, refId: o.id, status: 'high' } : { toRole: 'sales', type: 'remind', title: o.company, body, refId: o.id, status: 'high' });
        add2.push(key);
      });
      if (add2.length) set('Opportunities', o._row, { reminded: done.filter(Boolean).concat(add2).slice(-10).join(';') });
    });
  } finally { lock.releaseLock(); }
}
// ---- calendar feed (Google / Apple Calendar subscribe to it once): GET <exec>?cal=<user token> ----
function icsText(v) { return String(v == null ? '' : v).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n'); }
function icsFold(line) {   // RFC 5545: lines of at most 75 bytes (UTF-8), continuation lines start with a space
  const out = []; let cur = '', n = 0;
  for (const ch of line) { const b = ch.charCodeAt(0) < 0x80 ? 1 : ch.charCodeAt(0) < 0x800 ? 2 : ch.length > 1 ? 4 : 3; if (n + b > (out.length ? 74 : 75)) { out.push(cur); cur = ''; n = 0; } cur += ch; n += b; }
  out.push(cur); return out.join('\r\n ');
}
function icsUtc(day, time) { return Utilities.formatDate(Utilities.parseDate(day + ' ' + time, CAL_TZ, 'yyyy-MM-dd HH:mm'), 'UTC', "yyyyMMdd'T'HHmmss'Z'"); }
function calFeed(token) {
  const u = token ? all('Users').filter(x => x.calToken && String(x.calToken) === String(token) && x.status === 'approved')[0] : null;
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//ArabianSSS//Platform//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:ArabianSSS', 'X-WR-TIMEZONE:' + CAL_TZ, 'REFRESH-INTERVAL;VALUE=DURATION:PT1H', 'X-PUBLISHED-TTL:PT1H'];
  if (u) {
    const from = cairoDay(-60), stamp = Utilities.formatDate(new Date(), 'UTC', "yyyyMMdd'T'HHmmss'Z'"), seeAll = u.role === 'admin';
    all('Opportunities').forEach(o => oppCommits(o).forEach(c => {
      if (c.date < from) return;
      if (c.kind === 'commit' && !seeAll && !(u.role === 'sales' && samePhone(o.ownerPhone, u.phone))) return;   // visits: everyone; follow-ups: their sales owner + admin
      const title = (c.kind === 'visit' ? 'Site visit — ' : c.what + ' — ') + o.company;
      const info = [['Company', o.company], ['Activity', o.activity], ['Location', o.location], ['Key person', o.keyPerson], ['Phone', o.phone], ['Email', o.email], ['Service', o.service], ['Needs / problem', o.needs], ['Stage', o.stage], ['Sales owner', o.ownerName], ['Map', o.mapUrl]]
        .filter(r => String(r[1] || '').trim()).map(r => r[0] + ': ' + r[1]);
      const desc = [title, ''].concat(info, ['', '— ArabianSSS platform']).join('\n');
      L.push('BEGIN:VEVENT', 'UID:' + o.id + '-' + c.kind + '@arabiansss', 'DTSTAMP:' + stamp, 'SUMMARY:' + icsText(title), 'DESCRIPTION:' + icsText(desc));
      if (c.time) { L.push('DTSTART:' + icsUtc(c.date, c.time), 'DURATION:' + (c.kind === 'visit' ? 'PT2H' : 'PT30M')); }
      else { const nx = Utilities.formatDate(new Date(Utilities.parseDate(c.date, CAL_TZ, 'yyyy-MM-dd').getTime() + 36 * 3600e3), CAL_TZ, 'yyyyMMdd'); L.push('DTSTART;VALUE=DATE:' + c.date.replace(/-/g, ''), 'DTEND;VALUE=DATE:' + nx); }
      if (o.location || o.mapUrl) L.push('LOCATION:' + icsText(o.location || o.mapUrl));
      if (oppLL(o.mapLL)) L.push('GEO:' + String(o.mapLL).replace(',', ';'));
      if (o.mapUrl) L.push('URL:' + o.mapUrl);
      L.push('BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsText(title), 'TRIGGER:-P1D', 'END:VALARM', 'END:VEVENT');
    }));
  }
  L.push('END:VCALENDAR');
  return L.map(icsFold).join('\r\n') + '\r\n';
}
// Google Maps location of an opportunity: only real Google Maps links are stored (they are rendered as links), plus optional "lat,lng".
const MAP_RE = /^https:\/\/((www\.)?google\.[a-z.]{2,8}\/maps|maps\.google\.[a-z.]{2,8}\/|maps\.app\.goo\.gl\/|goo\.gl\/maps\/)[^\s"'<>]*$/i;
function oppMap(u) { u = String(u || '').trim(); return u.length <= 600 && MAP_RE.test(u) ? u : ''; }
function oppLL(v) { v = String(v || '').replace(/\s/g, ''); const m = v.match(/^(-?\d{1,2}(?:\.\d{1,8})?),(-?\d{1,3}(?:\.\d{1,8})?)$/); return m && Math.abs(+m[1]) <= 90 && Math.abs(+m[2]) <= 180 ? v : ''; }
// ================= Web Push (no payload: the service worker fetches pushPending) =================
// VAPID needs an ES256 (P-256 ECDSA) signature; Apps Script has none built in, so it is done here with BigInt (RFC 6979 deterministic k).
const P256 = (() => {
  const Z0 = BigInt(0), Z1 = BigInt(1), Z2 = BigInt(2), Z3 = BigInt(3), Z8 = BigInt(8), Z255 = BigInt(255);   // no 1n literals: the Apps Script parser rejects them
  const P = BigInt('0xffffffff00000001000000000000000000000000ffffffffffffffffffffffff'), N = BigInt('0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551'), A = P - Z3;
  const G = [BigInt('0x6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296'), BigInt('0x4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5')];
  const md = (a, m) => { a %= m; return a < Z0 ? a + m : a; };
  const inv = (a, m) => { let r0 = md(a, m), r1 = m, s0 = Z1, s1 = Z0; while (r1) { const q = r0 / r1; [r0, r1] = [r1, r0 - q * r1]; [s0, s1] = [s1, s0 - q * s1]; } return md(s0, m); };
  const add = (p, q) => {
    if (!p) return q; if (!q) return p;
    let l;
    if (p[0] === q[0]) { if (md(p[1] + q[1], P) === Z0) return null; l = md((Z3 * p[0] * p[0] + A) * inv(Z2 * p[1], P), P); }
    else l = md((q[1] - p[1]) * inv(q[0] - p[0], P), P);
    const x = md(l * l - p[0] - q[0], P); return [x, md(l * (p[0] - x) - p[1], P)];
  };
  const mul = (k, p) => { let r = null; for (; k > Z0; k >>= Z1) { if (k & Z1) r = add(r, p); p = add(p, p); } return r; };
  const b2n = b => b.reduce((a, x) => (a << Z8) + BigInt(x & 255), Z0);
  const n2b = n => { const o = []; for (let i = 0; i < 32; i++) { o.unshift(Number(n & Z255)); n >>= Z8; } return o; };
  const sb = a => a.map(x => (x & 255) > 127 ? (x & 255) - 256 : x & 255);
  const hmac = (k, m) => Utilities.computeHmacSha256Signature(sb(m), sb(k)).map(x => x & 255);
  const sha = str => Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, str, Utilities.Charset.UTF_8).map(x => x & 255);
  function sign(str, d) {
    const h = sha(str), z = b2n(h), x = n2b(d), h1 = n2b(md(z, N));
    let V = Array(32).fill(1), K = Array(32).fill(0);
    K = hmac(K, V.concat([0], x, h1)); V = hmac(K, V); K = hmac(K, V.concat([1], x, h1)); V = hmac(K, V);
    for (;;) {
      V = hmac(K, V); const k = b2n(V);
      if (k > Z0 && k < N) { const R = mul(k, G), r = md(R[0], N), s = md(inv(k, N) * (z + r * d), N); if (r && s) return n2b(r).concat(n2b(s)); }
      K = hmac(K, V.concat([0])); V = hmac(K, V);
    }
  }
  function keyPair() {
    const seed = sha(Utilities.getUuid() + Utilities.getUuid() + Date.now()).concat(sha(Utilities.getUuid() + Utilities.getUuid()));
    const d = md(b2n(seed), N - Z1) + Z1, Q = mul(d, G);
    return { d: d.toString(16), pub: [4].concat(n2b(Q[0]), n2b(Q[1])) };
  }
  return { sign, keyPair, pubOf: d => { const Q = mul(BigInt('0x' + d), G); return [4].concat(n2b(Q[0]), n2b(Q[1])); } };
})();
const b64u = bytes => Utilities.base64EncodeWebSafe(bytes.map(x => (x & 255) > 127 ? (x & 255) - 256 : x & 255)).replace(/=+$/, '');
const b64uStr = str => Utilities.base64EncodeWebSafe(str, Utilities.Charset.UTF_8).replace(/=+$/, '');
function vapidKeys() {   // created once and kept in Script Properties (the private key never leaves the server)
  let d = PROPS.getProperty('VAPID_D'), pub = PROPS.getProperty('VAPID_PUB');
  if (!d || !pub) { const k = P256.keyPair(); d = k.d; pub = b64u(k.pub); PROPS.setProperty('VAPID_D', d); PROPS.setProperty('VAPID_PUB', pub); }
  return { d, pub };
}
const PUSH_HOSTS = /^https:\/\/(fcm\.googleapis\.com|[a-z0-9.-]*push\.services\.mozilla\.com|[a-z0-9.-]*notify\.windows\.com|web\.push\.apple\.com|[a-z0-9.-]*\.push\.apple\.com)\//i;
const pushHostOk = ep => ep.length < 900 && PUSH_HOSTS.test(ep);
function vapidAuth(endpoint) {
  const k = vapidKeys(), aud = endpoint.match(/^https:\/\/[^/]+/)[0];
  const head = b64uStr(JSON.stringify({ typ: 'JWT', alg: 'ES256' })), claims = b64uStr(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: 'https://arabiansss.github.io/arabiansss-platform/' }));
  const unsigned = head + '.' + claims;
  return 'vapid t=' + unsigned + '.' + b64u(P256.sign(unsigned, BigInt('0x' + k.d))) + ', k=' + k.pub;
}
function pushTo(phones) {   // wake every device of these people; dead subscriptions are cleared
  const want = phones.map(String), subs = all('PushSubs').filter(x => x.endpoint && want.some(p => samePhone(p, x.phone)));
  subs.forEach(x => {
    try {
      const r = UrlFetchApp.fetch(x.endpoint, { method: 'post', headers: { TTL: '86400', Urgency: 'high', Authorization: vapidAuth(x.endpoint) }, payload: '', muteHttpExceptions: true });
      const c = r.getResponseCode(); if (c === 404 || c === 410) set('PushSubs', x._row, { endpoint: '', phone: '' });
    } catch (e) { console.log('push: ' + e); }
  });
  return subs.length;
}
// sends a push for each reminder not pushed yet — only 8:00-21:59 Cairo time (night reminders wait for the morning)
function flushPush() {
  const h = Number(Utilities.formatDate(new Date(), CAL_TZ, 'H')); if (h < 8 || h > 21) return 0;
  const since = new Date(Date.now() - 36 * 3600e3).toISOString();
  const todo = all('Notifications').filter(n => n.type === 'remind' && !n.pushedAt && n.createdAt >= since); if (!todo.length) return 0;
  const users = all('Users').filter(u => u.status === 'approved');
  todo.forEach(n => {
    set('Notifications', n._row, { pushedAt: now() });
    pushTo(n.toPhone ? [n.toPhone] : users.filter(u => u.role === n.toRole).map(u => u.phone));
  });
  return todo.length;
}
// hourly timer (created by setupPush): reminders + pushes go out on time even when nobody has the app open
function pushCron() { ensureSetup(); dueReminders(); flushPush(); }
/** RUN ONCE from the Apps Script editor (select setupPush > Run, then allow): grants the push permission and starts the hourly timer. */
function setupPush() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'pushCron').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('pushCron').timeBased().everyHours(1).create();
  ensureSetup(); vapidKeys();
  console.log('Push ready. Timer: every hour. Test fetch: ' + UrlFetchApp.fetch('https://www.google.com', { muteHttpExceptions: true }).getResponseCode());
}
function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.cal) return ContentService.createTextOutput(calFeed(p.cal)).setMimeType(ContentService.MimeType.ICAL);
  return ContentService.createTextOutput('ArabianSSS');
}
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

// ---------- Phase 9: edit log + edit rules ----------
// Every create / update / delete / decision is written to EditLog (who, when, what changed: {field: [old, new]}).
const LOG_SKIP = ['updatedAt', 'updatedBy', 'updatedByName', '_row'];
function logEdit(me, entity, entityId, label, action, before, after) {
  const ch = {};
  if (before && after) Object.keys(after).forEach(k => { if (LOG_SKIP.indexOf(k) >= 0) return; const a = String(before[k] === undefined || before[k] === null ? '' : before[k]), b = String(after[k] === undefined || after[k] === null ? '' : after[k]); if (a !== b) ch[k] = [a.slice(0, 300), b.slice(0, 300)]; });
  if (action === 'update' && before && after && !Object.keys(ch).length) return;   // nothing really changed
  add('EditLog', { id: Utilities.getUuid(), at: now(), byPhone: me.phone, byName: me.name, byRole: me.role, entity, entityId, label: String(label || '').slice(0, 160), action, changes: Object.keys(ch).length ? JSON.stringify(ch).slice(0, 20000) : '' });
}
// edit rule: same department edits its own documents, admin edits everything
const canEditReport = me => me.role === 'technical' || me.role === 'admin';
const canEditOffer = me => me.role === 'financial' || me.role === 'admin';
const txt = (v, n) => String(v === undefined || v === null ? '' : v).trim().slice(0, n);

// technical report fields from the form (shared by trAdd / trUpdate); photos handled by the caller
function trFields(d) {
  const rows = (arr, keys) => (Array.isArray(arr) ? arr : []).slice(0, 20).map(r => { const o = {}; keys.forEach(k => o[k] = txt(r && r[k], 200)); return o; }).filter(o => keys.some(k => o[k] && !(k === 'type')));
  const client = txt(d.client, 120), objective = txt(d.objective, 3000);
  if (!client || !objective || !TR_EQ.includes(d.equipType)) return null;
  return { ref: txt(d.ref, 60), rev: txt(d.rev, 10), client, plant: txt(d.plant, 120), date: oppDay(d.date), status: TR_STATUS.includes(d.status) ? d.status : 'draft', equipType: d.equipType, equipOther: txt(d.equipOther, 100),
    objective, inputs: JSON.stringify(rows(d.inputs, ['component', 'material', 'dim', 'indication', 'history'])), hypotheses: txt(d.hypotheses, 3000), wps: JSON.stringify(rows(d.wps, ['title', 'desc'])), optional: txt(d.optional, 2000),
    methods: JSON.stringify((Array.isArray(d.methods) ? d.methods : []).filter(m => ['VT', 'MT', 'UT', 'PT', 'RT', 'Borescope'].includes(m))), methNotes: txt(d.methNotes, 1000),
    disp: JSON.stringify(rows(d.disp, ['finding', 'action'])), itp: JSON.stringify(rows(d.itp, ['point', 'type'])) };
}
// commercial offer fields from the form (shared by offAdd / offUpdate); returns { error } or the fields
function offFields(d) {
  const money = v => { const n = Math.round(Number(String(v === undefined || v === null ? '' : v).replace(/[^\d.]/g, '')) * 100) / 100; return isFinite(n) && n > 0 ? n : 0; };
  const items = arr => (Array.isArray(arr) ? arr : []).slice(0, 20).map(r => ({ desc: txt(r && r.desc, 400), basis: txt(r && r.basis, 20) || 'LS', price: money(r && r.price) })).filter(r => r.desc);
  const kv = arr => (Array.isArray(arr) ? arr : []).slice(0, 12).map(r => ({ k: txt(r && r.k, 60), v: txt(r && r.v, 120) })).filter(r => r.k && r.v);
  const preparedFor = txt(d.preparedFor, 160), title = txt(d.title, 160), A = items(d.itemsA), B = items(d.itemsB);
  if (!preparedFor || !title || !(A.length || B.length)) return { error: 'offNeed' };
  const sum = (arr, manual) => arr.some(r => r.price) ? arr.reduce((t, r) => t + r.price, 0) : money(manual);
  const subA = A.length ? sum(A, d.subA) : 0, subB = B.length ? sum(B, d.subB) : 0;
  if (!(subA + subB)) return { error: 'offPrice' };
  const T = d.terms || {}, C = d.clauses || {}, G = d.signs || {}, BK = d.banks || {};
  return { ref: txt(d.ref, 60), rev: txt(d.rev, 10), date: oppDay(d.date), docStatus: txt(d.docStatus, 80),
    preparedFor, attention: txt(d.attention, 120), title, subtitle: txt(d.subtitle, 200), inspCo: txt(d.inspCo, 160), repairCo: txt(d.repairCo, 160),
    currency: ['EGP', 'SAR', 'USD', 'EUR', 'AED'].includes(d.currency) ? d.currency : 'EGP', vat: d.vat === 'incl' ? 'incl' : 'excl', basis: txt(d.basis, 300), summary: txt(d.summary, 3000),
    itemsA: JSON.stringify(A), itemsB: JSON.stringify(B), subA, subB, total: subA + subB,
    banks: JSON.stringify({ insp: kv(BK.insp), repair: kv(BK.repair) }),
    terms: JSON.stringify({ validity: txt(T.validity, 120), payment: txt(T.payment, 400), mobilization: txt(T.mobilization, 120), execution: txt(T.execution, 120) }),
    clauses: JSON.stringify({ scope: txt(C.scope, 2000), authorization: txt(C.authorization, 2000), provisions: txt(C.provisions, 2000), exclusions: txt(C.exclusions, 2000), deliverables: txt(C.deliverables, 2000) }),
    signs: JSON.stringify({ insp: txt(G.insp, 120), repair: txt(G.repair, 120) }) };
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
      while (cur.length && cur[cur.length - 1] === '') cur.pop();   // data rows may already be wider than the old header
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
const VOICE_FOLDER = 'ArabianSSS_Voice';   // PRIVATE (not shared): voice notes are streamed through msgVoice to the two people in the chat only
function voiceFolder() {
  const it = DriveApp.getFoldersByName(VOICE_FOLDER); return it.hasNext() ? it.next() : DriveApp.createFolder(VOICE_FOLDER);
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
/** File format shown in the library: from the file name, else from the mime type. */
function libExt(x) {
  const m = String(x.fileName || '').match(/\.([A-Za-z0-9]{1,8})$/); if (m) return m[1].toUpperCase();
  const map = { 'application/pdf': 'PDF', 'image/jpeg': 'JPG', 'image/png': 'PNG', 'text/plain': 'TXT', 'text/csv': 'CSV',
    'application/msword': 'DOC', 'application/vnd.ms-excel': 'XLS', 'application/vnd.ms-powerpoint': 'PPT',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'DOCX',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'XLSX',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'PPTX' };
  return map[x.mime] || 'FILE';
}
/** Run once by hand: fills fileName for files uploaded before this column existed. */
function backfillFileNames() {
  ensureSetup();
  all('Library').filter(x => !x.fileName).forEach(x => {
    try { set('Library', x._row, { fileName: DriveApp.getFileById(x.fileId).getName() }); } catch (e) { console.log('skip ' + x.name + ': ' + e); }
  });
}
// replace / edit / delete: admin or the file owner, at any status
const libCanChange = (me, it) => me.role === 'admin' || samePhone(it.addedBy, me.phone);
/** Called once the new content is on Drive (same file id, so the link is unchanged): updates the row. */
function libReplace(me, s) {
  const it = find('Library', 'id', s.replaceId); if (!it) return { ok: false, error: 'notfound' };
  const patch = { fileName: s.name, mime: s.mime, size: s.size, replacedBy: me.phone, replacedAt: now() };
  if (me.role !== 'admin' && it.status !== 'pending') {   // changed by a non-admin: needs approval again
    Object.assign(patch, { status: 'pending', approvedBy: '', approvedAt: '' });
    notify({ toRole: 'admin', type: 'library', title: it.name, body: me.name + '|' + it.type, refId: it.id, status: 'pending' });
  }
  set('Library', it._row, patch);
  logEdit(me, 'library', it.id, it.name, 'replace');
  return { ok: true };
}
// ---- Office files: edited in Google Docs / Sheets / Slides on the same Drive file (format and link unchanged) ----
const OFFICE_APP = { DOC: 'document', DOCX: 'document', XLS: 'spreadsheets', XLSX: 'spreadsheets', PPT: 'presentation', PPTX: 'presentation' };
const libEditors = it => String(it.editors || '').split(',').filter(String);
function libRevoke(it, emails) {   // removes temporary edit access, returns who still has it
  let file = null; try { file = DriveApp.getFileById(it.fileId); } catch (e) {}
  return libEditors(it).filter(m => {
    if (emails && !emails.includes(m)) return true;
    try { if (file) file.removeEditor(m); return false; } catch (e) { console.log('revoke ' + m + ': ' + e); return true; }
  });
}
function libOffice(me, d) {
  const it = find('Library', 'id', d.id); if (!it) return { ok: false, error: 'notfound' };
  if (!libCanChange(me, it)) return { ok: false, error: 'forbidden' };
  const app = OFFICE_APP[libExt(it)]; if (!app) return { ok: false, error: 'forbidden' };
  const email = String(d.email || '').trim().toLowerCase();
  if (!/^[^\s@,]+@[^\s@,]+\.[^\s@,]+$/.test(email)) return { ok: false, error: 'badGmail' };
  const file = DriveApp.getFileById(it.fileId);
  try { file.addEditor(email); } catch (e) { console.log(String(e)); return { ok: false, error: 'badGmail' }; }
  file.setShareableByEditors(false);
  const list = libEditors(it); if (!list.includes(email)) list.push(email);
  const patch = { editors: list.join(',') };
  if (me.role !== 'admin' && it.status !== 'pending') {   // can change from this moment: needs approval again
    Object.assign(patch, { status: 'pending', approvedBy: '', approvedAt: '' });
    notify({ toRole: 'admin', type: 'library', title: it.name, body: me.name + '|' + it.type, refId: it.id, status: 'pending' });
  }
  set('Library', it._row, patch);
  set('Users', me._row || find('Users', 'phone', me.phone)._row, { gmail: email });
  logEdit(me, 'library', it.id, it.name, 'edit');
  return { ok: true, url: 'https://docs.google.com/' + app + '/d/' + it.fileId + '/edit?authuser=' + encodeURIComponent(email) };
}
function libOfficeDone(me, d) {
  const it = find('Library', 'id', d.id); if (!it) return { ok: false, error: 'notfound' };
  if (!libCanChange(me, it)) return { ok: false, error: 'forbidden' };
  const left = libRevoke(it, [String(me.gmail || '')]);
  set('Library', it._row, { editors: left.join(','), size: DriveApp.getFileById(it.fileId).getSize(), replacedBy: me.phone, replacedAt: now() });
  return { ok: true };
}
/** One 5MB piece of a PDF (base64), for the page viewer: only who may change the file. */
function libReadChunk(me, d) {
  const it = find('Library', 'id', d.id); if (!it) return { ok: false, error: 'notfound' };
  if (!libCanChange(me, it) || libExt(it) !== 'PDF') return { ok: false, error: 'forbidden' };
  const size = DriveApp.getFileById(it.fileId).getSize(), from = Math.max(0, Math.floor(Number(d.offset) || 0));
  if (from >= size) return { ok: false, error: 'bad' };
  const r = UrlFetchApp.fetch('https://www.googleapis.com/drive/v3/files/' + it.fileId + '?alt=media', { muteHttpExceptions: true,
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken(), Range: 'bytes=' + from + '-' + (Math.min(size, from + 5242880) - 1) } });
  const code = r.getResponseCode(); if (code !== 206 && code !== 200) return { ok: false, error: 'Drive ' + code };
  return { ok: true, size, fileName: it.fileName || it.name + '.pdf', data: Utilities.base64Encode(r.getContent()) };
}
/** Admin only: real size of every library file as Drive reports it (also refreshes the `size` column, stale after Office edits). */
function libStats(me) {
  if (me.role !== 'admin') return { ok: false, error: 'forbidden' };
  const ids = all('Library').map(x => String(x.fileId || '')).filter((v, i, a) => v && a.indexOf(v) === i), real = {};
  const headers = { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() };
  for (let i = 0; i < ids.length; i += 50) {
    const part = ids.slice(i, i + 50);
    UrlFetchApp.fetchAll(part.map(id => ({ url: 'https://www.googleapis.com/drive/v3/files/' + id + '?fields=size,trashed', headers, muteHttpExceptions: true }))).forEach((r, n) => {
      const code = r.getResponseCode();
      if (code === 404) { real[part[n]] = -1; return; }   // gone from Drive
      if (code !== 200) return;                           // temporary error: keep the stored size
      const f = JSON.parse(r.getContentText());
      real[part[n]] = f.trashed ? -1 : Number(f.size) || 0;
    });
  }
  const items = all('Library').map(x => {   // read again: rows may have moved while Drive was answering
    const n = real[x.fileId], old = Number(x.size) || 0, size = n === undefined ? old : Math.max(0, n);
    if (n >= 0 && n !== old) set('Library', x._row, { size: n });
    return { id: x.id, type: x.type, ext: libExt(x), size, missing: n === -1 };
  });
  return { ok: true, items };
}
/** Last step of uploadChunk. A retry after a failed save lands here again. */
function uploadDone(me, id, s) {
  if (s.replaceId && !s.saved) {
    const r = libReplace(me, s); if (!r.ok) return r;
    s.saved = true; upPut(id, s);
  }
  return { ok: true, done: true, next: s.size };
}
// ---- Chunked upload to Drive (resumable session): no app-side size limit ----
const UP_TTL = 21600;   // 6 hours (CacheService maximum), renewed on every chunk
const upGet = (me, id) => { const s = JSON.parse(CacheService.getScriptCache().get('up_' + id) || 'null'); return s && s.phone === String(me.phone) ? s : null; };
const upPut = (id, s) => CacheService.getScriptCache().put('up_' + id, JSON.stringify(s), UP_TTL);
function uploadStart(me, d) {
  const size = Number(d.size), name = String(d.fileName || '').slice(0, 150), mime = String(d.mime || 'application/octet-stream');
  if (!name || !(size > 0)) return { ok: false, error: 'req' };
  const replaceId = String(d.replaceId || ''); let target = '';
  if (replaceId) {
    const it = find('Library', 'id', replaceId); if (!it) return { ok: false, error: 'notfound' };
    if (!libCanChange(me, it)) return { ok: false, error: 'forbidden' };
    if (/^image\//.test(it.mime) !== /^image\//.test(mime)) return { ok: false, error: 'repKind' };   // image links use a different URL
    target = '/' + it.fileId;
  }
  const r = UrlFetchApp.fetch('https://www.googleapis.com/upload/drive/v3/files' + target + '?uploadType=resumable', {
    method: target ? 'patch' : 'post', contentType: 'application/json; charset=UTF-8', muteHttpExceptions: true,
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken(), 'X-Upload-Content-Type': mime, 'X-Upload-Content-Length': String(size) },
    payload: JSON.stringify(Object.assign({ name, mimeType: mime }, target ? {} : { parents: [libFolder().getId()] })) });
  const h = r.getHeaders(), url = h.Location || h.location;
  if (r.getResponseCode() !== 200 || !url) return { ok: false, error: 'Drive ' + r.getResponseCode() + ': ' + r.getContentText().slice(0, 200) };
  const uploadId = Utilities.getUuid();
  upPut(uploadId, { url, size, name, mime, phone: String(me.phone), fileId: '', replaceId });
  return { ok: true, uploadId };
}
/** Sends one chunk. Without d.data it only asks Drive how much has arrived (used to resume). */
function uploadChunk(me, d) {
  const s = upGet(me, d.uploadId); if (!s) return { ok: false, error: 'expired' };
  if (s.fileId) return uploadDone(me, d.uploadId, s);
  if (s.replaceId) {   // permission can change while uploading (e.g. the admin approves the item)
    const it = find('Library', 'id', s.replaceId); if (!it) return { ok: false, error: 'notfound' };
    if (!libCanChange(me, it)) return { ok: false, error: 'forbidden' };
  }
  const opt = { method: 'put', muteHttpExceptions: true, followRedirects: false, headers: { 'Content-Range': 'bytes */' + s.size } };
  if (d.data) {
    const bytes = Utilities.base64Decode(d.data), from = Number(d.offset);
    opt.headers['Content-Range'] = 'bytes ' + from + '-' + (from + bytes.length - 1) + '/' + s.size;
    opt.contentType = s.mime; opt.payload = bytes;
  }
  const r = UrlFetchApp.fetch(s.url, opt), code = r.getResponseCode();
  if (code === 200 || code === 201) { s.fileId = JSON.parse(r.getContentText()).id; upPut(d.uploadId, s); return uploadDone(me, d.uploadId, s); }
  if (code !== 308) return { ok: false, error: 'Drive ' + code };
  upPut(d.uploadId, s);
  const h = r.getHeaders(), m = String(h.Range || h.range || '').match(/-(\d+)$/);
  return { ok: true, done: false, next: m ? Number(m[1]) + 1 : 0 };
}
/** Turns a finished upload into a shared Drive file, same shape as saveFile(). */
function uploadTake(me, uploadId) {
  const s = upGet(me, uploadId); if (!s || !s.fileId || s.replaceId) return null;
  const file = DriveApp.getFileById(s.fileId);
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  CacheService.getScriptCache().remove('up_' + uploadId);
  return { id: s.fileId, name: s.name, mime: s.mime, size: file.getSize(), url: /^image\//.test(s.mime) ? 'https://lh3.googleusercontent.com/d/' + s.fileId : 'https://drive.google.com/file/d/' + s.fileId + '/view' };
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
  if (d.action === 'oppPublic') {   // shared project link: read-only, no login; only an unguessable token opens it
    const tok = String(d.token || ''); if (tok.length < 20) return { ok: false, error: 'notfound' };
    const o = all('Opportunities').filter(x => x.shareToken && String(x.shareToken) === tok)[0];
    if (!o) return { ok: false, error: 'notfound' };
    return { ok: true, item: { id: o.id, company: o.company, activity: o.activity, stage: o.stage, keyPerson: o.keyPerson, phone: String(o.phone || ''), email: o.email, service: o.service, location: o.location, needs: o.needs,
      visitDate: dv(o.visitDate), visitTime: tv(o.visitTime), ownerName: o.ownerName, mapUrl: o.mapUrl || '', mapLL: String(o.mapLL || ''), updatedAt: o.updatedAt } };
  }
  const me = authUser(d); if (!me) return { ok: false, error: 'auth' };
  if (d.action === 'oppShare') {    // anyone on the team can share a Track Sheet project; owner/admin can stop the link (stop) or replace it (reset)
    const o = find('Opportunities', 'id', d.id); if (!o) return { ok: false, error: 'notfound' };
    const boss = me.role === 'admin' || (me.role === 'sales' && samePhone(o.ownerPhone, me.phone));
    if ((d.stop || d.reset) && !boss) return { ok: false, error: 'forbidden' };
    if (d.stop) { set('Opportunities', o._row, { shareToken: '' }); return { ok: true, token: '' }; }
    let token = String(o.shareToken || '');
    if (!token || d.reset) { token = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '').slice(0, 8); set('Opportunities', o._row, { shareToken: token }); }
    return { ok: true, token };
  }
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
    try { dueReminders(); } catch (e) { console.log('dueReminders: ' + e); }
    try { flushPush(); } catch (e) { console.log('flushPush: ' + e); }
    const items = all('Notifications').filter(n => n.toPhone === me.phone || n.toRole === me.role || n.toRole === 'all')
      .sort((a, b) => b.createdAt < a.createdAt ? -1 : 1).slice(0, 50)
      .map(n => ({ id: n.id, type: n.type, title: n.title, body: n.body, refId: n.refId, status: n.status, createdAt: n.createdAt, read: String(n.readBy).split(',').includes(me.phone) }));
    const unreadMsgs = all('Messages').filter(m => String(m.toPhone) === String(me.phone) && !m.readAt).length;   // drives the Messages pill on home + the bottom-nav badge
    return { ok: true, items, unreadMsgs };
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
    const body = String(d.body || '').trim(), voice = String(d.voice || '');
    if (!body && !voice) return { ok: false, error: 'req' };
    if (voice.length > 2800000) return { ok: false, error: 'vnTooLong' };   // ~2 MB of audio
    const vMime = /^audio\/[\w.+-]+$/.test(String(d.voiceMime || '')) ? String(d.voiceMime) : 'audio/webm';
    if (body.length > 2000) return { ok: false, error: 'tooLong' };
    // one or many recipients (toPhones[]); each gets their own copy, the sender's copies share one batchId
    const want = (Array.isArray(d.toPhones) && d.toPhones.length ? d.toPhones : [d.toPhone]).map(String).filter((v, i, a) => v && a.indexOf(v) === i);
    if (want.length > 60) return { ok: false, error: 'forbidden' };
    const users = all('Users'), tos = want.map(ph => users.filter(u => String(u.phone) === ph)[0]);
    if (!tos.length || tos.some(u => !u || u.status !== 'approved' || String(u.phone) === String(me.phone))) return { ok: false, error: 'notfound' };
    const proj = d.projId ? find('Opportunities', 'id', d.projId) : null; if (d.projId && !proj) return { ok: false, error: 'notfound' };
    const batchId = tos.length > 1 ? Utilities.getUuid() : '', id = Utilities.getUuid(), dur = Math.max(0, Math.min(600, Math.round(Number(d.voiceDur) || 0)));
    let voiceId = '';
    if (voice) voiceId = voiceFolder().createFile(Utilities.newBlob(Utilities.base64Decode(voice), vMime, 'voice-' + id + (/mp4|aac|m4a/.test(vMime) ? '.m4a' : /ogg/.test(vMime) ? '.ogg' : '.webm'))).getId();
    const ids = [], at = now();
    tos.forEach((to, i) => {
      const mid = i ? Utilities.getUuid() : id; ids.push(mid);
      add('Messages', { id: mid, fromPhone: me.phone, toPhone: to.phone, body, createdAt: at, readAt: '', projId: proj ? proj.id : '', voiceId, voiceDur: voice ? dur : '', voiceMime: voice ? vMime : '', batchId });
      notify({ toPhone: to.phone, type: 'message', title: me.name, body: body ? body.slice(0, 80) : '🎤 ' + Math.floor(dur / 60) + ':' + ('0' + dur % 60).slice(-2), refId: mid });
    });
    return { ok: true, id, ids, count: ids.length };
  }
  if (d.action === 'messages') {    // inbox + sent in one call (latest 300)
    const users = {}; all('Users').forEach(u => users[String(u.phone)] = pub(u));
    const who = p => users[String(p)] || { phone: String(p), name: String(p), role: '', avatar: '' };
    const items = all('Messages').filter(m => String(m.fromPhone) === String(me.phone) || String(m.toPhone) === String(me.phone))
      .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1)).slice(0, 300)
      .map(m => ({ id: m.id, from: who(m.fromPhone), to: who(m.toPhone), body: m.body, createdAt: m.createdAt, read: !!m.readAt, mine: String(m.fromPhone) === String(me.phone), projId: m.projId || '', voice: !!m.voiceId, voiceDur: Number(m.voiceDur) || 0, batchId: m.batchId || '' }));
    // attached projects (Track Sheet rows), summarized once
    const ids = {}; items.forEach(m => { if (m.projId) ids[m.projId] = 1; });
    const projects = {}; if (Object.keys(ids).length) all('Opportunities').filter(o => ids[o.id]).forEach(o => projects[o.id] = { id: o.id, company: o.company, stage: o.stage, keyPerson: o.keyPerson, phone: String(o.phone || ''), email: o.email, service: o.service, activity: o.activity, location: o.location, visitDate: dv(o.visitDate), visitTime: tv(o.visitTime), ownerName: o.ownerName, mapUrl: o.mapUrl || '', mapLL: String(o.mapLL || '') });
    items.forEach(m => { if (m.projId) m.proj = projects[m.projId] || null; });
    return { ok: true, items };
  }
  if (d.action === 'msgVoice') {    // the audio of one voice note, only for its sender / recipient
    const m = find('Messages', 'id', d.id);
    if (!m || !m.voiceId || (String(m.fromPhone) !== String(me.phone) && String(m.toPhone) !== String(me.phone))) return { ok: false, error: 'notfound' };
    const b = DriveApp.getFileById(m.voiceId).getBlob();
    return { ok: true, data: Utilities.base64Encode(b.getBytes()), mime: m.voiceMime || b.getContentType() || 'audio/webm' };
  }
  if (d.action === 'markMsgRead') {
    all('Messages').filter(m => (d.ids || []).includes(m.id) && String(m.toPhone) === String(me.phone) && !m.readAt).forEach(m => set('Messages', m._row, { readAt: now() }));
    return { ok: true };
  }
  // ---- Phase 4: Library ----
  if (d.action === 'libList') {     // approved = everyone; pending/rejected = admin sees all, others see their own
    const items = all('Library').filter(x => x.status === 'approved' || me.role === 'admin' || String(x.addedBy) === String(me.phone))
      .sort((a, b) => (a.addedAt < b.addedAt ? 1 : -1))
      .map(x => ({ id: x.id, type: x.type, name: x.name, url: x.fileUrl, ext: libExt(x), mime: x.mime, size: Number(x.size) || 0, addedBy: x.addedBy, addedByName: x.addedByName, addedAt: x.addedAt, status: x.status, approvedAt: x.approvedAt, mine: String(x.addedBy) === String(me.phone) }));
    return { ok: true, items };
  }
  if (d.action === 'libReadFile') {   // text editor: only who may change the file
    const it = find('Library', 'id', d.id); if (!it) return { ok: false, error: 'notfound' };
    if (!libCanChange(me, it)) return { ok: false, error: 'forbidden' };
    if (!['TXT', 'CSV'].includes(libExt(it))) return { ok: false, error: 'forbidden' };
    const file = DriveApp.getFileById(it.fileId);
    if (file.getSize() > 1048576) return { ok: false, error: 'editBig' };
    return { ok: true, data: Utilities.base64Encode(file.getBlob().getBytes()), fileName: it.fileName || file.getName(), mime: it.mime };
  }
  if (d.action === 'libStats') return libStats(me);
  if (d.action === 'libGmail') return { ok: true, email: String(me.gmail || '') };
  if (d.action === 'libOffice') return libOffice(me, d);
  if (d.action === 'libOfficeDone') return libOfficeDone(me, d);
  if (d.action === 'libReadChunk') return libReadChunk(me, d);
  if (d.action === 'uploadStart') return uploadStart(me, d);
  if (d.action === 'uploadChunk') return uploadChunk(me, d);
  if (d.action === 'libAdd') {
    const type = String(d.type || ''), name = String(d.name || '').trim().replace(/\s+/g, ' ').slice(0, 120);
    if (!LIB_TYPES.includes(type) || !name || !d.uploadId) return { ok: false, error: 'req' };
    const f = uploadTake(me, d.uploadId); if (!f) return { ok: false, error: 'expired' };
    const adm = me.role === 'admin', id = Utilities.getUuid();
    add('Library', { id, type, name, fileName: f.name, fileId: f.id, fileUrl: f.url, mime: f.mime, size: f.size, addedBy: me.phone, addedByName: me.name, addedAt: now(), status: adm ? 'approved' : 'pending', approvedBy: adm ? me.phone : '', approvedAt: adm ? now() : '' });
    if (!adm) notify({ toRole: 'admin', type: 'library', title: name, body: me.name + '|' + type, refId: id, status: 'pending' });
    return { ok: true, id, status: adm ? 'approved' : 'pending' };
  }
  if (d.action === 'libDecide') {
    if (me.role !== 'admin') return { ok: false, error: 'forbidden' };
    const it = find('Library', 'id', d.id); if (!it) return { ok: false, error: 'notfound' };
    const st = d.approve ? 'approved' : 'rejected';
    set('Library', it._row, { status: st, approvedBy: me.phone, approvedAt: now(), editors: libRevoke(it).join(',') });
    logEdit(me, 'library', it.id, it.name, st === 'approved' ? 'approve' : 'reject');
    all('Notifications').filter(n => n.type === 'library' && n.refId === d.id).forEach(n => set('Notifications', n._row, { status: st }));
    if (String(it.addedBy) !== String(me.phone)) notify({ toPhone: it.addedBy, type: 'libres', title: it.name, body: st + '|' + it.type, refId: it.id });
    return { ok: true };
  }
  if (d.action === 'libDelete') {
    const it = find('Library', 'id', d.id); if (!it) return { ok: false, error: 'notfound' };
    if (!libCanChange(me, it)) return { ok: false, error: 'forbidden' };
    try { DriveApp.getFileById(it.fileId).setTrashed(true); } catch (x) {}
    ss().getSheetByName('Library').deleteRow(it._row);
    logEdit(me, 'library', it.id, it.name, 'delete');
    return { ok: true };
  }
  // ---- Phase 5: Sales (opportunities) ----
  if (d.action === 'trList') {      // everyone can read reports
    return { ok: true, items: all('TechReports').sort((x, y) => (x.createdAt < y.createdAt ? 1 : -1)).map(r => ({ id: r.id, ref: r.ref, rev: r.rev, client: r.client, plant: r.plant, date: dv(r.date), status: r.status, equipType: r.equipType, equipOther: r.equipOther, oppId: r.oppId || '', visitDate: dv(r.visitDate), visitTime: tv(r.visitTime), createdBy: r.createdBy, createdByName: r.createdByName })) };
  }
  if (d.action === 'trGet') {
    const r = find('TechReports', 'id', d.id); if (!r) return { ok: false, error: 'notfound' };
    const J = s => { try { return JSON.parse(s || '[]'); } catch (e) { return []; } };
    return { ok: true, item: Object.assign({}, r, { date: dv(r.date), visitDate: dv(r.visitDate), visitTime: tv(r.visitTime), inputs: J(r.inputs), wps: J(r.wps), methods: J(r.methods), disp: J(r.disp), itp: J(r.itp), photos: J(r.photos), canEdit: canEditReport(me) }) };
  }
  if (d.action === 'trAdd') {
    if (!canEditReport(me)) return { ok: false, error: 'forbidden' };
    const F = trFields(d); if (!F) return { ok: false, error: 'req' };
    const id = Utilities.getUuid(), photos = [];
    try { (Array.isArray(d.photos) ? d.photos : []).slice(0, 8).forEach((p, i) => { if (p && p.data) photos.push({ url: saveImage(p.data, 'report_' + id + '_' + (i + 1) + '.jpg').url, desc: txt(p.desc, 200) }); }); }
    catch (e) { return { ok: false, error: 'photoBig' }; }
    const rec = Object.assign({ id }, F, { photos: JSON.stringify(photos), createdBy: me.phone, createdByName: me.name, createdAt: now() }), client = F.client;
    add('TechReports', rec);
    logEdit(me, 'report', id, client + (rec.ref ? ' — ' + rec.ref : ''), 'create');
    notify({ toRole: 'all', type: 'report', title: client + (rec.ref ? ' — ' + rec.ref : ''), body: me.name, refId: id });
    const rq = d.reqId ? find('ReportRequests', 'id', d.reqId) : null;   // report made for a financial request -> close it and tell the requester
    if (rq && rq.status === 'open') { set('ReportRequests', rq._row, { status: 'done', reportId: id }); notify({ toPhone: rq.createdBy, type: 'reqdone', title: client + (rec.ref ? ' — ' + rec.ref : ''), body: me.name, refId: id }); }
    // feeds the Track Sheet (locked row, stage = lead); owner left empty so only admin edits it fully, sales edit contact/stage/notes only if they own it
    upsertOpportunity({ source: 'report', sourceRef: id, company: client, service: d.equipType === 'other' ? rec.equipOther : d.equipType, notes: 'Technical report ' + rec.ref, ownerName: me.name });
    return { ok: true, id };
  }
  if (d.action === 'trUpdate') {    // technical (same department) or admin; every change logged
    if (!canEditReport(me)) return { ok: false, error: 'forbidden' };
    const r = find('TechReports', 'id', d.id); if (!r) return { ok: false, error: 'notfound' };
    const F = trFields(d); if (!F) return { ok: false, error: 'req' };
    let old = []; try { old = JSON.parse(r.photos || '[]'); } catch (e) {}
    const keep = (Array.isArray(d.keep) ? d.keep : []).map(k => { const o = old.filter(p => p.url === (k && k.url))[0]; return o ? { url: o.url, desc: txt(k.desc, 200) } : null; }).filter(Boolean);
    const photos = keep.slice(0, 8);
    try { (Array.isArray(d.photos) ? d.photos : []).forEach((p, i) => { if (p && p.data && photos.length < 8) photos.push({ url: saveImage(p.data, 'report_' + r.id + '_e' + Date.now() + '_' + (i + 1) + '.jpg').url, desc: txt(p.desc, 200) }); }); }
    catch (e) { return { ok: false, error: 'photoBig' }; }
    const patch = Object.assign({}, F, { photos: JSON.stringify(photos), updatedBy: me.phone, updatedByName: me.name, updatedAt: now() });
    logEdit(me, 'report', r.id, F.client + (F.ref ? ' — ' + F.ref : ''), 'update', r, patch);
    set('TechReports', r._row, patch);
    if (String(r.createdBy) !== String(me.phone)) notify({ toPhone: r.createdBy, type: 'repedit', title: F.client + (F.ref ? ' — ' + F.ref : ''), body: me.name, refId: r.id });
    return { ok: true, id: r.id };
  }
  // ---------- Phase 7: financial — commercial offers + technical report requests ----------
  const isFin = me.role === 'financial' || me.role === 'admin';
  if (d.action === 'offList') {     // financial + admin
    if (!isFin) return { ok: false, error: 'forbidden' };
    return { ok: true, items: all('Offers').sort((x, y) => (x.createdAt < y.createdAt ? 1 : -1)).map(o => ({ id: o.id, reportId: o.reportId, ref: o.ref, rev: o.rev, date: o.date, status: o.status, preparedFor: o.preparedFor, title: o.title, currency: o.currency, total: Number(o.total) || 0, createdBy: o.createdBy, createdByName: o.createdByName, createdAt: o.createdAt })) };
  }
  if (d.action === 'offGet') {
    if (!isFin) return { ok: false, error: 'forbidden' };
    const o = find('Offers', 'id', d.id); if (!o) return { ok: false, error: 'notfound' };
    const J = (s, def) => { try { return JSON.parse(s || ''); } catch (e) { return def; } };
    return { ok: true, item: Object.assign({}, o, { itemsA: J(o.itemsA, []), itemsB: J(o.itemsB, []), banks: J(o.banks, {}), terms: J(o.terms, {}), clauses: J(o.clauses, {}), signs: J(o.signs, {}), subA: Number(o.subA) || 0, subB: Number(o.subB) || 0, total: Number(o.total) || 0, canDecide: me.role === 'admin' && o.status === 'pending', canOutput: o.status === 'approved', canEdit: canEditOffer(me) }) };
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
    const F = offFields(d); if (F.error) return { ok: false, error: F.error };
    const rep = d.reportId ? find('TechReports', 'id', d.reportId) : null;
    const adm = me.role === 'admin', id = Utilities.getUuid();
    add('Offers', Object.assign({ id, reportId: rep ? rep.id : '', status: adm ? 'approved' : 'pending' }, F, { createdBy: me.phone, createdByName: me.name, createdAt: now(), decidedBy: adm ? me.phone : '', decidedAt: adm ? now() : '' }));
    logEdit(me, 'offer', id, F.preparedFor + ' — ' + F.title, 'create');
    if (adm) offerApproved(find('Offers', 'id', id), me);
    else notify({ toRole: 'admin', type: 'offer', title: F.preparedFor + ' — ' + F.title, body: me.name, refId: id, status: 'pending' });
    return { ok: true, id, status: adm ? 'approved' : 'pending' };
  }
  if (d.action === 'offUpdate') {   // financial (same department) or admin. A non-admin edit sends the offer back to the admin for approval.
    if (!canEditOffer(me)) return { ok: false, error: 'forbidden' };
    const o = find('Offers', 'id', d.id); if (!o) return { ok: false, error: 'notfound' };
    const F = offFields(d); if (F.error) return { ok: false, error: F.error };
    const adm = me.role === 'admin', patch = Object.assign({}, F, { updatedBy: me.phone, updatedByName: me.name, updatedAt: now() });
    if (!adm && o.status !== 'pending') Object.assign(patch, { status: 'pending', decidedBy: '', decidedAt: '' });
    logEdit(me, 'offer', o.id, F.preparedFor + ' — ' + F.title, 'update', o, patch);
    set('Offers', o._row, patch);
    if (!adm) { all('Notifications').filter(n => n.type === 'offer' && n.refId === o.id && n.status === 'pending').forEach(n => set('Notifications', n._row, { status: 'superseded' }));
      notify({ toRole: 'admin', type: 'offer', title: F.preparedFor + ' — ' + F.title, body: me.name, refId: o.id, status: 'pending' }); }
    else if (o.status === 'approved') offerApproved(find('Offers', 'id', o.id), me);
    return { ok: true, id: o.id, status: patch.status || o.status };
  }
  if (d.action === 'offDecide') {
    if (me.role !== 'admin') return { ok: false, error: 'forbidden' };
    const o = find('Offers', 'id', d.id); if (!o) return { ok: false, error: 'notfound' };
    if (o.status !== 'pending') return { ok: true, status: o.status };
    const st = d.approve ? 'approved' : 'rejected';
    set('Offers', o._row, { status: st, decidedBy: me.phone, decidedAt: now() });
    logEdit(me, 'offer', o.id, o.preparedFor + ' — ' + o.title, st === 'approved' ? 'approve' : 'reject');
    all('Notifications').filter(n => n.type === 'offer' && n.refId === o.id).forEach(n => set('Notifications', n._row, { status: st }));
    notify({ toPhone: o.createdBy, type: 'offres', title: o.preparedFor + ' — ' + o.title, body: st, refId: o.id });
    if (st === 'approved') offerApproved(o, me);
    return { ok: true, status: st };
  }
  if (d.action === 'trPhotos') {    // report photos as base64, so the browser can put them in the PDF (Drive images are not readable cross-origin)
    if (!canEditReport(me)) return { ok: false, error: 'forbidden' };
    const r = find('TechReports', 'id', d.id); if (!r) return { ok: false, error: 'notfound' };
    let ph = []; try { ph = JSON.parse(r.photos || '[]'); } catch (e) {}
    return { ok: true, items: ph.map(p => { const m = String(p.url || '').match(/\/d\/([\w-]+)/); if (!m) return null;
      try { const b = DriveApp.getFileById(m[1]).getBlob(); return { data: Utilities.base64Encode(b.getBytes()), mime: b.getContentType() || 'image/jpeg', desc: p.desc || '' }; } catch (e) { return null; } }).filter(Boolean) };
  }
  if (d.action === 'trOutput') {    // technical report PDF built in the browser -> Drive + Library > Technical (replaces an earlier output of the same report)
    if (!canEditReport(me)) return { ok: false, error: 'forbidden' };
    const r = find('TechReports', 'id', d.id); if (!r) return { ok: false, error: 'notfound' };
    if (!d.data || String(d.data).length > 30000000) return { ok: false, error: 'req' };
    const name = String(d.name || 'Technical Report.pdf').replace(/[\\/:*?"<>|]+/g, ' ').slice(0, 140);
    const f = saveFile(d.data, /\.pdf$/i.test(name) ? name : name + '.pdf', 'application/pdf');
    if (r.outputId) { try { DriveApp.getFileById(r.outputId).setTrashed(true); } catch (e) {} }
    if (r.libId) { const old = find('Library', 'id', r.libId); if (old) ss().getSheetByName('Library').deleteRow(old._row); }
    const libId = Utilities.getUuid();
    add('Library', { fileName: name.replace(/\.pdf$/i, '') + '.pdf', id: libId, type: 'technical', name: name.replace(/\.pdf$/i, ''), fileId: f.id, fileUrl: f.url, mime: f.mime, size: f.size, addedBy: me.phone, addedByName: me.name, addedAt: now(), status: 'approved', approvedBy: me.phone, approvedAt: now() });
    set('TechReports', find('TechReports', 'id', r.id)._row, { outputId: f.id, outputUrl: f.url, libId, outputAt: now() });
    logEdit(me, 'report', r.id, r.client, 'output');
    if (!samePhone(r.createdBy, me.phone)) notify({ toPhone: r.createdBy, type: 'trout', title: r.client, body: me.name, refId: r.id });
    return { ok: true, url: f.url, libId };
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
    add('Library', { fileName: name.replace(/\.pdf$/i, '') + '.pdf', id: libId, type: 'reports', name: name.replace(/\.pdf$/i, ''), fileId: f.id, fileUrl: f.url, mime: f.mime, size: f.size, addedBy: me.phone, addedByName: me.name, addedAt: now(), status: 'approved', approvedBy: me.phone, approvedAt: now() });
    set('Offers', find('Offers', 'id', o.id)._row, { outputId: f.id, outputUrl: f.url, libId, outputAt: now() });
    logEdit(me, 'offer', o.id, o.preparedFor + ' — ' + o.title, 'output');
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
  if (d.action === 'calLink') {     // personal token for the calendar feed (created once)
    let tok = String(me.calToken || ''); if (!tok || d.reset) { tok = Utilities.getUuid().replace(/-/g, ''); set('Users', me._row, { calToken: tok }); }
    return { ok: true, token: tok };
  }
  if (d.action === 'visits') {       // everyone: upcoming visits timeline (today and later), details from the Track Sheet
    const today = cairoDay(0);
    const items = all('Opportunities').filter(o => dv(o.visitDate) && dv(o.visitDate) >= today && o.stage !== 'lost').map(o => ({ id: o.id, company: o.company, activity: o.activity, location: o.location, needs: o.needs, keyPerson: o.keyPerson, phone: String(o.phone || ''), email: o.email,
      service: o.service, stage: o.stage, notes: o.notes, ownerName: o.ownerName, visitDate: dv(o.visitDate), visitTime: tv(o.visitTime), reportId: o.visitReportId || '', mapUrl: o.mapUrl || '', mapLL: String(o.mapLL || '') }))
      .sort((a, b) => (a.visitDate + a.visitTime < b.visitDate + b.visitTime ? -1 : 1));
    return { ok: true, items, today };
  }
  if (d.action === 'oppList') {      // everyone can read (Library > Track Sheet); only sales/admin can write
    const items = all('Opportunities').sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1)).map(o => {
      const own = String(o.ownerPhone) === String(me.phone), adm = me.role === 'admin', locked = o.locked === 'yes';
      return { id: o.id, company: o.company, keyPerson: o.keyPerson, phone: o.phone, email: o.email, service: o.service, stage: o.stage, priority: o.priority, priMan: o.priorityManual === 'yes', lastContact: dv(o.lastContact), notes: o.notes, source: o.source || 'manual', activity: o.activity, location: o.location, needs: o.needs, visitDate: dv(o.visitDate), visitTime: tv(o.visitTime), commitWhat: o.commitWhat, commitDate: dv(o.commitDate), commitTime: tv(o.commitTime), reportId: o.visitReportId || '', mapUrl: o.mapUrl || '', mapLL: String(o.mapLL || ''), shared: !!o.shareToken, locked, ownerName: o.ownerName, createdAt: o.createdAt, updatedAt: o.updatedAt,
        canEdit: adm || (me.role === 'sales' && own), fullEdit: adm || (me.role === 'sales' && own && !locked), canDel: adm || (me.role === 'sales' && own && !locked) };
    });
    return { ok: true, items };
  }
  if (d.action === 'oppAdd') {
    const mp = oppMap(d.mapUrl);
    if (!isSales(me)) return { ok: false, error: 'forbidden' };
    const company = oppTxt(d.company, 120); if (!company) return { ok: false, error: 'req' };
    const stage = OPP_STAGES.includes(d.stage) ? d.stage : 'lead', man = OPP_PRI.includes(d.priority);
    const id = Utilities.getUuid();
    add('Opportunities', { id, company, keyPerson: oppTxt(d.keyPerson, 80), phone: oppPhone(d.phone), email: oppTxt(d.email, 80), service: oppTxt(d.service, 200), stage, priority: man ? d.priority : autoPri(stage), priorityManual: man ? 'yes' : '', lastContact: oppDay(d.lastContact), notes: oppTxt(d.notes, 600), source: 'manual', sourceRef: '', locked: '', ownerPhone: me.phone, ownerName: me.name, createdAt: now(), updatedAt: now(),
      activity: oppTxt(d.activity, 200), location: oppTxt(d.location, 160), needs: oppTxt(d.needs, 1000), visitDate: oppDay(d.visitDate), visitTime: oppTime(d.visitTime), commitWhat: oppTxt(d.commitWhat, 120), commitDate: oppDay(d.commitDate), commitTime: oppTime(d.commitTime), visitReportId: '', reminded: '', mapUrl: mp, mapLL: mp ? oppLL(d.mapLL) : '' });
    logEdit(me, 'opportunity', id, company, 'create');
    const o = find('Opportunities', 'id', id);
    oppProgress(me, o, 'created'); if (o.needs) oppProgress(me, o, 'details');
    if (dv(o.visitDate)) { oppProgress(me, o, 'visit'); visitReport(me, o); }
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
    ['activity:200', 'location:160', 'needs:1000', 'commitWhat:120'].forEach(f => { const [k, n] = f.split(':'); if (d[k] !== undefined) patch[k] = oppTxt(d[k], n); });
    ['visitDate', 'commitDate'].forEach(k => { if (d[k] !== undefined) patch[k] = oppDay(d[k]); });
    if (d.mapUrl !== undefined) { patch.mapUrl = oppMap(d.mapUrl); patch.mapLL = patch.mapUrl ? oppLL(d.mapLL) : ''; }
    ['visitTime', 'commitTime'].forEach(k => { if (d[k] !== undefined) patch[k] = oppTime(d[k]); });
    const stage = OPP_STAGES.includes(d.stage) ? d.stage : o.stage; patch.stage = stage;
    if (d.priority === 'auto') { patch.priority = autoPri(stage); patch.priorityManual = ''; }
    else if (OPP_PRI.includes(d.priority)) { patch.priority = d.priority; patch.priorityManual = 'yes'; }
    else if (o.priorityManual !== 'yes') patch.priority = autoPri(stage);
    patch.updatedAt = now(); logEdit(me, 'opportunity', o.id, patch.company || o.company, 'update', Object.assign({}, o, { visitDate: dv(o.visitDate), visitTime: tv(o.visitTime), commitDate: dv(o.commitDate), commitTime: tv(o.commitTime), lastContact: dv(o.lastContact) }), patch); set('Opportunities', o._row, patch);
    // progress until the visit is booked; booking (or moving) the visit prepares / updates the technical report
    const n = find('Opportunities', 'id', o.id), hadVisit = dv(o.visitDate), hasVisit = dv(n.visitDate);
    if (!hadVisit && !o.needs && n.needs) oppProgress(me, n, 'details');
    if (hasVisit && (hasVisit !== hadVisit || tv(n.visitTime) !== tv(o.visitTime))) { oppProgress(me, n, hadVisit ? 'moved' : 'visit'); visitReport(me, n); }
    return { ok: true };
  }
  if (d.action === 'oppDelete') {
    const o = find('Opportunities', 'id', d.id); if (!o) return { ok: false, error: 'notfound' };
    const adm = me.role === 'admin', own = me.role === 'sales' && String(o.ownerPhone) === String(me.phone) && o.locked !== 'yes';
    if (!adm && !own) return { ok: false, error: 'forbidden' };
    logEdit(me, 'opportunity', o.id, o.company, 'delete'); ss().getSheetByName('Opportunities').deleteRow(o._row); return { ok: true };
  }
  if (d.action === 'decideUser') {
    if (me.role !== 'admin') return { ok: false, error: 'forbidden' };
    const u = all('Users').filter(x => samePhone(x.phone, d.phone))[0]; if (!u) return { ok: false, error: 'notfound' };
    set('Users', u._row, { status: d.approve ? 'approved' : 'rejected', approvedAt: now() });
    logEdit(me, 'user', String(u.phone), u.name + ' (' + u.role + ')', d.approve ? 'approve' : 'reject');
    all('Notifications').filter(n => n.type === 'registration' && samePhone(n.refId, d.phone)).forEach(n => set('Notifications', n._row, { status: d.approve ? 'approved' : 'rejected' }));
    return { ok: true };
  }
  if (d.action === 'logList') {     // admin: whole log (latest 300, optional entity filter); others: history of one report/offer they can open
    const one = d.entity && d.entityId;
    if (!one && me.role !== 'admin') return { ok: false, error: 'forbidden' };
    if (one && d.entity === 'offer' && !isFin) return { ok: false, error: 'forbidden' };
    if (one && ['report', 'offer'].indexOf(d.entity) < 0 && me.role !== 'admin') return { ok: false, error: 'forbidden' };
    const items = all('EditLog').filter(x => one ? x.entity === d.entity && String(x.entityId) === String(d.entityId) : (!d.entity || x.entity === d.entity))
      .sort((a, b) => (a.at < b.at ? 1 : -1)).slice(0, 300)
      .map(x => { let ch = null; try { ch = x.changes ? JSON.parse(x.changes) : null; } catch (e) {} return { at: x.at, byName: x.byName, byRole: x.byRole, entity: x.entity, entityId: x.entityId, label: x.label, action: x.action, changes: ch }; });
    return { ok: true, items };
  }
  // ---- Phase 10.7: phone push notifications (reminders) ----
  if (d.action === 'pushKey') return { ok: true, key: vapidKeys().pub };
  if (d.action === 'pushSub') {
    const ep = String((d.sub && d.sub.endpoint) || ''); if (!pushHostOk(ep)) return { ok: false, error: 'forbidden' };
    const ex = find('PushSubs', 'endpoint', ep), rec = { endpoint: ep, phone: me.phone, createdAt: now(), ua: String(d.ua || '').slice(0, 120) };
    if (ex) set('PushSubs', ex._row, rec); else add('PushSubs', rec);
    return { ok: true };
  }
  if (d.action === 'pushUnsub') { const ex = find('PushSubs', 'endpoint', String(d.endpoint || '')); if (ex && samePhone(ex.phone, me.phone)) set('PushSubs', ex._row, { endpoint: '', phone: '' }); return { ok: true }; }
  if (d.action === 'pushTest') { PROPS.setProperty('pushTest_' + me.phone, String(Date.now())); return { ok: true, devices: pushTo([me.phone]) }; }
  if (d.action === 'pushPending') {   // the service worker asks what to show after a (payload-less) push
    const since = new Date(Date.now() - 36 * 3600e3).toISOString(), opps = {};
    all('Opportunities').forEach(o => opps[o.id] = o);
    const items = all('Notifications').filter(n => n.type === 'remind' && n.createdAt >= since && (samePhone(n.toPhone, me.phone) || n.toRole === me.role) && !String(n.readBy).split(',').includes(me.phone))
      .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1)).slice(0, 4)
      .map(n => { let c = {}; try { c = JSON.parse(n.body); } catch (e) {} const o = opps[n.refId] || {}; return Object.assign(c, { id: n.id, oppId: n.refId, mapUrl: o.mapUrl || '', location: o.location || '' }); });
    const tt = Number(PROPS.getProperty('pushTest_' + me.phone) || 0), test = Date.now() - tt < 5 * 60e3;
    if (test) PROPS.setProperty('pushTest_' + me.phone, '0');
    let sample = null;   // the test notification shows the next real visit / follow-up, exactly like a reminder will look
    if (test) {
      const today = cairoDay(0), mine = o => me.role !== 'sales' || samePhone(o.ownerPhone, me.phone);
      all('Opportunities').filter(o => ['won', 'lost'].indexOf(o.stage) < 0).forEach(o => oppCommits(o).forEach(c => {
        if (c.date < today || (c.kind === 'commit' && !mine(o))) return;
        if (!sample || c.date + c.time < sample.date + sample.time) sample = { id: 'test', oppId: o.id, kind: c.kind, date: c.date, time: c.time, what: c.what, person: o.keyPerson || '', phone: String(o.phone || ''), company: o.company, mapUrl: o.mapUrl || '', location: o.location || '' };
      }));
    }
    return { ok: true, items, me: me.name, today: cairoDay(0), tomorrow: cairoDay(1), test, sample };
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
