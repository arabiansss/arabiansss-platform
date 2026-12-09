const $ = s => document.querySelector(s), H = document.documentElement;
let lang = localStorage.getItem('sss_lang') || 'ar', theme = localStorage.getItem('sss_theme') || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light');
let notifs = [], poll, msgSig = null;
const t = k => I18N[lang][k] || k;
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function applyPrefs() {
  H.lang = lang; H.dir = lang === 'ar' ? 'rtl' : 'ltr'; H.dataset.theme = theme;
  $('#langTxt').textContent = lang === 'ar' ? 'EN' : 'ع';
  $('#theme').setAttribute('aria-checked', theme === 'dark');
  localStorage.setItem('sss_lang', lang); localStorage.setItem('sss_theme', theme);
}
const AUTH = { mode: 'login', role: 'technical', un: '', ph: '', pw: '' };
$('#lang').onclick = () => {
  if ($('#un') && $('#go')) Object.assign(AUTH, { un: $('#un').value, ph: $('#ph').value, pw: $('#pw').value, role: $('#rl').dataset.v });
  lang = lang === 'ar' ? 'en' : 'ar'; applyPrefs(); render(); renderNotifs();
};
$('#theme').onclick = () => { theme = theme === 'dark' ? 'light' : 'dark'; applyPrefs(); };
$('#back').onclick = () => (history.length > 1 ? history.back() : (location.hash = '#/'));

// ---------- popups (blur + elevation) ----------
function openOverlay(onClose) { const o = $('#overlay'); o.hidden = false; o.onclick = onClose; }
function closeAll() { closeDd(); $('#drawer').hidden = true; $('#overlay').hidden = true; $('#notifPanel').hidden = true; $('#modalHost').innerHTML = ''; }
function modal(icon, title, body) {
  $('#modalHost').innerHTML = `<div class="pop"><div class="ic">${icon}</div><h3>${esc(title)}</h3><p style="color:var(--mut);margin:8px 0 0">${esc(body)}</p><button class="btn" id="mOk">${t('ok')}</button></div>`;
  openOverlay(closeAll); $('#mOk').onclick = closeAll;
}
const CHECK = '<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>';

// ---------- router (hash based => device Back goes to previous page) ----------
const routes = { '/': home, '/hub': hub, '/account': accountPage, '/library': libraryPage, '/messages': messagesPage };
function render() {
  closeAll();
  const path = location.hash.slice(1) || '/';
  document.body.classList.toggle('inner', path !== '/');
  if (path !== '/' && !S.user) return (location.hash = '#/');
  $('#bell').hidden = !S.user; refreshAvatarBtn();
  const key = path.startsWith('/library') ? '/library' : path;   // /library/<section> shares one page
  $('#view').innerHTML = `<div class="page">${(routes[key] || home)()}</div>`;
  bindPage(path); if (path === '/account') accountBind(); if (path === '/messages') messagesBind(); if (key === '/library') libraryBind(); if (path === '/hub' && isSalesUser()) salesBind();
  bindEyes();
}
window.addEventListener('hashchange', render);

function home() {
  if (S.user) return `<div class="card hello"><div><h1>${t('hi')}, ${esc(S.user.name)}</h1><span class="role">${t(S.user.role)}</span></div>
    <div style="display:flex;gap:8px"><a class="btn sm" href="#/hub" style="text-decoration:none">${t('hub')}</a><button class="btn sm no" id="out">${t('logout')}</button></div></div>`;
  const reg = AUTH.mode === 'reg';
  return `<div class="card auth"><h1 id="aT">${t(reg ? 'create' : 'welcome')}</h1><p class="sub" id="aS">${t(reg ? 'subCreate' : 'subLogin')}</p>
  <div class="tabs"><button class="${reg ? '' : 'on'}" data-m="login">${t('login')}</button><button class="${reg ? 'on' : ''}" data-m="reg">${t('create')}</button></div>
  ${field('un', 'user', t('username'), `placeholder="${t(reg ? 'username' : 'unPh')}" autocomplete="username" autocapitalize="off" spellcheck="false" maxlength="40" value="${esc(AUTH.un)}"`)}
  <div class="hint" id="unHint" ${reg ? '' : 'hidden'}>${t('unRule')}</div>
  <div id="regOnly" ${reg ? '' : 'hidden'}>${field('ph', 'phone', t('phone'), `inputmode="tel" autocomplete="tel" maxlength="15" value="${esc(AUTH.ph)}"`)}
  <label>${t('role')}</label>${ddHTML('rl', ['technical', 'sales', 'financial', 'admin'].map(r => ({ v: r, l: t(r) })), AUTH.role)}</div>
  ${field('pw', 'lock', t('pass'), `type="password" autocomplete="${reg ? 'new-password' : 'current-password'}" value="${esc(AUTH.pw)}"`, true)}
  <div class="err" id="er"></div><button class="btn" id="go">${t(reg ? 'submit' : 'signin')}</button></div>`;
}
function hub() { return isSalesUser() ? salesPage(false) : `<div class="card"><h1>${t('hub')}</h1><p class="soon">${t('soon')}</p></div>`; }

function bindPage(path) {
  if (path === '/' && S.user) $('#out').onclick = logout;
  if (path === '/' && !S.user) {
    ddBind('rl', ['technical', 'sales', 'financial', 'admin'].map(r => ({ v: r, l: t(r) })), v => AUTH.role = v);
    const nameRe = () => AUTH.mode === 'reg' ? /[^A-Za-z _-]/g : /[^A-Za-z0-9 _+-]/g;
    $('#un').addEventListener('input', e => { const v = e.target.value.replace(nameRe(), ''); if (v !== e.target.value) { e.target.value = v; e.target.classList.remove('shake'); void e.target.offsetWidth; e.target.classList.add('shake'); } });
    limitInput($('#ph'), /[^\d+]/g);
    document.querySelectorAll('.tabs button').forEach(b => b.onclick = () => {
      AUTH.mode = b.dataset.m; const reg = AUTH.mode === 'reg';
      document.querySelectorAll('.tabs button').forEach(x => x.classList.toggle('on', x === b));
      $('#regOnly').hidden = $('#unHint').hidden = !reg; $('#go').textContent = t(reg ? 'submit' : 'signin');
      $('#un').placeholder = t(reg ? 'username' : 'unPh'); $('#un').value = $('#un').value.replace(nameRe(), '');
      $('#pw').autocomplete = reg ? 'new-password' : 'current-password';
      $('#aT').textContent = t(reg ? 'create' : 'welcome'); $('#aS').textContent = t(reg ? 'subCreate' : 'subLogin'); $('#er').textContent = '';
    });
    $('#go').onclick = async () => {
      const reg = AUTH.mode === 'reg', un = $('#un').value.trim().replace(/\s+/g, ' '), phone = $('#ph').value.trim(), pw = $('#pw').value;
      if (!un || !pw || (reg && !phone)) return ($('#er').textContent = t('req'));
      if (reg && !NAME_RE.test(un)) return ($('#er').textContent = t('badName'));
      if (reg && !/^\+?\d{6,15}$/.test(phone)) return ($('#er').textContent = t('badPhone'));
      $('#go').disabled = true; $('#er').textContent = '';
      const passHash = await pwHash(pw);
      const r = await api(reg ? 'register' : 'login', reg ? { name: un, phone, passHash, role: $('#rl').dataset.v } : { ident: un, passHash });
      $('#go').disabled = false;
      if (!r.ok) return ($('#er').textContent = t(r.error) || r.error);
      if (reg) { modal(CHECK, t('sentT'), t('sentB')); $('#pw').value = AUTH.pw = ''; }
      else { Object.assign(AUTH, { un: '', ph: '', pw: '' }); setSession(r.token, r.user); start(); render(); }
    };
    [$('#un'), $('#ph'), $('#pw')].forEach(i => i.addEventListener('keydown', e => e.key === 'Enter' && $('#go').click()));
  }
}
function logout() { closeAll(); setSession(null); clearInterval(poll); notifs = []; msgSig = null; $('#badge').hidden = true; location.hash = '#/'; render(); }

// ---------- notifications ----------
async function loadNotifs() {
  if (!S.user) return;
  const r = await api('notifications'); if (!r.ok) return r.error === 'auth' && logout();
  notifs = r.items; const n = notifs.filter(x => !x.read).length;
  const sig = notifs.filter(x => x.type === 'message').map(x => x.id).join();   // new message arrived while Messaging Center is open => refresh it
  if (msgSig !== null && sig !== msgSig && location.hash === '#/messages') msgLoad();
  msgSig = sig;
  $('#badge').hidden = !n; $('#badge').textContent = n; if (!$('#notifPanel').hidden) renderNotifs();
}
function renderNotifs() {
  const p = $('#notifPanel'); if (p.hidden) return;
  p.innerHTML = `<h3>${t('notif')}</h3>` + (notifs.length ? notifs.map(n => {
    const reg = n.type === 'registration', msg = n.type === 'message', lib = n.type === 'library', res = n.type === 'libres', adm = S.user.role === 'admin';
    let title = esc(n.title), body = esc(n.body), go = msg ? '#/messages' : '', act = '';
    if (reg) title = t('newReq');
    if (msg) title = t('newMsgFrom') + ' ' + esc(n.title);
    if (lib) { const [by, ty] = String(n.body).split('|'); title = t('newLib'); body = esc(n.title) + ' — ' + esc(by) + ' (' + t('lib_' + ty) + ')'; go = '#/library/' + ty; }
    if (res) { const [st, ty] = String(n.body).split('|'); title = t(st === 'approved' ? 'libApproved' : 'libRejected'); body = esc(n.title); go = '#/library/' + ty; }
    if ((reg || lib) && adm) act = n.status === 'pending' ? `<div class="act"><button class="btn sm" data-d="1" data-p="${esc(n.refId)}" ${lib ? 'data-l="1"' : ''}>${t('approve')}</button><button class="btn sm no" data-d="0" data-p="${esc(n.refId)}" ${lib ? 'data-l="1"' : ''}>${t('reject')}</button></div>` : `<div class="act"><span>${t(n.status)}</span></div>`;
    return `<div class="nitem ${n.read ? '' : 'unread'} ${go ? 'go' : ''}" data-id="${n.id}" ${go ? `data-go="${go}"` : ''}><b>${title}</b>${body}<br><span>${new Date(n.createdAt).toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-GB')}</span>${act}</div>`;
  }).join('') : `<div class="empty">${t('none')}</div>`);
  p.querySelectorAll('[data-go]').forEach(el => el.onclick = () => { const g = el.dataset.go; if (location.hash === g) render(); else location.hash = g; });
  p.querySelectorAll('[data-d]').forEach(b => b.onclick = async e => {
    e.stopPropagation(); b.parentNode.querySelectorAll('button').forEach(x => x.disabled = true);
    await (b.dataset.l ? api('libDecide', { id: b.dataset.p, approve: b.dataset.d === '1' }) : api('decideUser', { phone: b.dataset.p, approve: b.dataset.d === '1' })); await loadNotifs(); if (b.dataset.l && libraryOpen()) libLoad();
  });
}
$('#bell').onclick = async () => {
  const p = $('#notifPanel'); if (!p.hidden) return closeAll();
  p.hidden = false; openOverlay(closeAll); renderNotifs();
  const ids = notifs.filter(x => !x.read).map(x => x.id);
  if (ids.length) { await api('markRead', { ids }); notifs.forEach(x => x.read = true); $('#badge').hidden = true; }
};
function start() { if (S.user) { loadNotifs(); clearInterval(poll); poll = setInterval(loadNotifs, 30000); } }

initDrawer(); applyPrefs(); start(); render();
