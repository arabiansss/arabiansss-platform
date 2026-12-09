const $ = s => document.querySelector(s), H = document.documentElement;
let lang = localStorage.getItem('sss_lang') || 'ar', theme = localStorage.getItem('sss_theme') || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light');
let notifs = [], poll;
const t = k => I18N[lang][k] || k;
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function applyPrefs() {
  H.lang = lang; H.dir = lang === 'ar' ? 'rtl' : 'ltr'; H.dataset.theme = theme;
  $('#langTxt').textContent = lang === 'ar' ? 'EN' : 'ع';
  $('#theme').setAttribute('aria-checked', theme === 'dark');
  localStorage.setItem('sss_lang', lang); localStorage.setItem('sss_theme', theme);
}
$('#lang').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; applyPrefs(); render(); renderNotifs(); };
$('#theme').onclick = () => { theme = theme === 'dark' ? 'light' : 'dark'; applyPrefs(); };
$('#back').onclick = () => (history.length > 1 ? history.back() : (location.hash = '#/'));

// ---------- popups (blur + elevation) ----------
function openOverlay(onClose) { const o = $('#overlay'); o.hidden = false; o.onclick = onClose; }
function closeAll() { $('#overlay').hidden = true; $('#notifPanel').hidden = true; $('#modalHost').innerHTML = ''; }
function modal(icon, title, body) {
  $('#modalHost').innerHTML = `<div class="pop"><div class="ic">${icon}</div><h3>${esc(title)}</h3><p style="color:var(--mut);margin:8px 0 0">${esc(body)}</p><button class="btn" id="mOk">${t('ok')}</button></div>`;
  openOverlay(closeAll); $('#mOk').onclick = closeAll;
}
const CHECK = '<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>';

// ---------- router (hash based => device Back goes to previous page) ----------
const routes = { '/': home, '/hub': hub };
function render() {
  closeAll();
  const path = location.hash.slice(1) || '/';
  document.body.classList.toggle('inner', path !== '/');
  if (path === '/hub' && !S.user) return (location.hash = '#/');
  $('#bell').hidden = !S.user;
  $('#view').innerHTML = `<div class="page">${(routes[path] || home)()}</div>`;
  bindPage(path);
}
window.addEventListener('hashchange', render);

function home() {
  if (S.user) return `<div class="card hello"><div><h1>${t('hi')}, ${esc(S.user.name)}</h1><span class="role">${t(S.user.role)}</span></div>
    <div style="display:flex;gap:8px"><a class="btn sm" href="#/hub" style="text-decoration:none">${t('hub')}</a><button class="btn sm no" id="out">${t('logout')}</button></div></div>`;
  return `<div class="card auth"><h1 id="aT">${t('welcome')}</h1><p class="sub" id="aS">${t('subLogin')}</p>
  <div class="tabs"><button class="on" data-m="login">${t('login')}</button><button data-m="reg">${t('create')}</button></div>
  <label>${t('phone')}</label><input id="ph" inputmode="tel" autocomplete="username">
  <div id="regOnly" hidden><label>${t('name')}</label><input id="nm" autocomplete="name">
  <label>${t('role')}</label><select id="rl">${['technical', 'sales', 'financial', 'admin'].map(r => `<option value="${r}">${t(r)}</option>`).join('')}</select></div>
  <label>${t('pass')}</label><input id="pw" type="password" autocomplete="current-password">
  <div class="err" id="er"></div><button class="btn" id="go">${t('signin')}</button></div>`;
}
function hub() { return `<div class="card"><h1>${t('hub')}</h1><p class="soon">${t('soon')}</p></div>`; }

function bindPage(path) {
  if (path === '/' && S.user) $('#out').onclick = logout;
  if (path === '/' && !S.user) {
    let mode = 'login';
    document.querySelectorAll('.tabs button').forEach(b => b.onclick = () => {
      mode = b.dataset.m; document.querySelectorAll('.tabs button').forEach(x => x.classList.toggle('on', x === b));
      $('#regOnly').hidden = mode !== 'reg'; $('#go').textContent = t(mode === 'reg' ? 'submit' : 'signin');
      $('#aT').textContent = t(mode === 'reg' ? 'create' : 'welcome'); $('#aS').textContent = t(mode === 'reg' ? 'subCreate' : 'subLogin'); $('#er').textContent = '';
    });
    $('#go').onclick = async () => {
      const phone = $('#ph').value.trim().replace(/\s/g, ''), pw = $('#pw').value, name = $('#nm').value.trim();
      if (!phone || !pw || (mode === 'reg' && !name)) return ($('#er').textContent = t('req'));
      $('#go').disabled = true; $('#er').textContent = '';
      const passHash = await sha256(phone + ':' + pw);
      const r = await api(mode, { phone, passHash, name, role: $('#rl').value });
      $('#go').disabled = false;
      if (!r.ok) return ($('#er').textContent = t(r.error) || r.error);
      if (mode === 'reg') { modal(CHECK, t('sentT'), t('sentB')); $('#pw').value = ''; }
      else { setSession(r.token, r.user); start(); render(); }
    };
  }
}
function logout() { setSession(null); clearInterval(poll); notifs = []; $('#badge').hidden = true; location.hash = '#/'; render(); }

// ---------- notifications ----------
async function loadNotifs() {
  if (!S.user) return;
  const r = await api('notifications'); if (!r.ok) return r.error === 'auth' && logout();
  notifs = r.items; const n = notifs.filter(x => !x.read).length;
  $('#badge').hidden = !n; $('#badge').textContent = n; if (!$('#notifPanel').hidden) renderNotifs();
}
function renderNotifs() {
  const p = $('#notifPanel'); if (p.hidden) return;
  p.innerHTML = `<h3>${t('notif')}</h3>` + (notifs.length ? notifs.map(n => {
    const reg = n.type === 'registration', body = reg ? `${esc(n.body)}` : esc(n.body);
    const act = reg && S.user.role === 'admin' ? (n.status === 'pending' ? `<div class="act"><button class="btn sm" data-d="1" data-p="${esc(n.refId)}">${t('approve')}</button><button class="btn sm no" data-d="0" data-p="${esc(n.refId)}">${t('reject')}</button></div>` : `<div class="act"><span>${t(n.status)}</span></div>`) : '';
    return `<div class="nitem ${n.read ? '' : 'unread'}" data-id="${n.id}"><b>${reg ? t('newReq') : esc(n.title)}</b>${body}<br><span>${new Date(n.createdAt).toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-GB')}</span>${act}</div>`;
  }).join('') : `<div class="empty">${t('none')}</div>`);
  p.querySelectorAll('[data-d]').forEach(b => b.onclick = async e => {
    e.stopPropagation(); b.parentNode.querySelectorAll('button').forEach(x => x.disabled = true);
    await api('decideUser', { phone: b.dataset.p, approve: b.dataset.d === '1' }); await loadNotifs();
  });
}
$('#bell').onclick = async () => {
  const p = $('#notifPanel'); if (!p.hidden) return closeAll();
  p.hidden = false; openOverlay(closeAll); renderNotifs();
  const ids = notifs.filter(x => !x.read).map(x => x.id);
  if (ids.length) { await api('markRead', { ids }); notifs.forEach(x => x.read = true); $('#badge').hidden = true; }
};
function start() { if (S.user) { loadNotifs(); clearInterval(poll); poll = setInterval(loadNotifs, 30000); } }

applyPrefs(); start(); render();
