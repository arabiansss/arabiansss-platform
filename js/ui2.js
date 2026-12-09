// Phase 2: drawer, avatar (crop + upload), My Account
const IC = {
 hub:'<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-6h4v6"/>',
 library:'<path d="M4 5h4v15H4zM10 5h4v15h-4zM16 6l4 1-3 13-4-1z"/>',
 account:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
 messages:'<path d="M4 5h16v11H9l-5 4z"/>',
 logout:'<path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"/>'
};
const ico = k => `<svg viewBox="0 0 24 24">${IC[k]}</svg>`;
function avatarHTML(u, cls = '') {
  const ini = esc((u.name || '?').trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase());
  return u.avatar ? `<img class="av-img" src="${esc(u.avatar)}" referrerpolicy="no-referrer" alt="">` : `<span class="av-ini">${ini}</span>`;
}
function refreshAvatarBtn() { const b = $('#avBtn'); b.hidden = !S.user; if (S.user) b.innerHTML = avatarHTML(S.user); }
function soonPage(k) { return `<div class="card"><h1>${t(k)}</h1><p class="soon">${t('soonPage')}</p></div>`; }

function initDrawer() {
  $('#avBtn').onclick = openDrawer;
}
function openDrawer() {
  const d = $('#drawer'), u = S.user; if (!u) return;
  d.innerHTML = `<div class="dh"><button class="avatar lg" id="dAv" aria-label="${t('changePhoto')}">${avatarHTML(u)}<i class="cam"><svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg></i></button>
    <h3>${esc(u.name)}</h3><span class="role">${t(u.role)}</span><small>${esc(u.phone)}</small></div>
    <nav>${[['hub', '#/hub'], ['library', '#/library'], ['account', '#/account'], ['messages', '#/messages']].map(([k, h]) => `<a class="tile" href="${h}" data-k="${k}">${ico(k)}<span>${t(k)}</span></a>`).join('')}
    <button class="tile out" id="dOut">${ico('logout')}<span>${t('logout')}</span></button></nav>`;
  d.hidden = false; openOverlay(closeAll);
  d.querySelectorAll('a.tile').forEach(a => a.addEventListener('click', () => setTimeout(closeAll, 0)));
  $('#dOut').onclick = logout; $('#dAv').onclick = () => pickPhoto();
}

// ---------- photo picker + cropper ----------
function pickPhoto() {
  const f = document.createElement('input'); f.type = 'file'; f.accept = 'image/*';
  f.onchange = () => f.files[0] && cropAvatar(f.files[0]); f.click();
}
function cropAvatar(file) {
  const img = new Image(); img.onload = () => {
    const SZ = 280; let zoom = 1, ox = 0, oy = 0;
    $('#drawer').hidden = true;
    $('#modalHost').innerHTML = `<div class="pop"><h3>${t('changePhoto')}</h3><p class="hint">${t('dragHint')}</p>
      <canvas id="cv" width="${SZ}" height="${SZ}" class="crop"></canvas>
      <div class="zoom"><button class="icon-btn" id="zm">−</button><input id="zr" type="range" min="1" max="3" step="0.01" value="1"><button class="icon-btn" id="zp">+</button></div>
      <div class="err" id="cer"></div><div class="row2"><button class="btn no" id="cc">${t('cancel')}</button><button class="btn" id="cs">${t('save')}</button></div></div>`;
    openOverlay(closeAll);
    const cv = $('#cv'), cx = cv.getContext('2d'), base = Math.max(SZ / img.width, SZ / img.height);
    const clamp = () => { const mx = (img.width * base * zoom - SZ) / 2, my = (img.height * base * zoom - SZ) / 2; ox = Math.max(-mx, Math.min(mx, ox)); oy = Math.max(-my, Math.min(my, oy)); };
    const draw = (c, k) => { const w = img.width * base * zoom * k, h = img.height * base * zoom * k; c.fillStyle = '#fff'; c.fillRect(0, 0, SZ * k, SZ * k); c.drawImage(img, SZ * k / 2 - w / 2 + ox * k, SZ * k / 2 - h / 2 + oy * k, w, h); };
    const redraw = () => { clamp(); draw(cx, 1); }; redraw();
    const setZ = v => { zoom = Math.max(1, Math.min(3, v)); $('#zr').value = zoom; redraw(); };
    $('#zr').oninput = e => setZ(+e.target.value); $('#zp').onclick = () => setZ(zoom + .2); $('#zm').onclick = () => setZ(zoom - .2);
    let drag = null;
    cv.onpointerdown = e => { drag = [e.clientX - ox, e.clientY - oy]; cv.setPointerCapture(e.pointerId); };
    cv.onpointermove = e => { if (drag) { ox = e.clientX - drag[0]; oy = e.clientY - drag[1]; redraw(); } };
    cv.onpointerup = () => drag = null;
    cv.onwheel = e => { e.preventDefault(); setZ(zoom - Math.sign(e.deltaY) * .1); };
    $('#cc').onclick = closeAll;
    $('#cs').onclick = async () => {
      $('#cs').disabled = true; $('#cs').textContent = t('uploading');
      const o = document.createElement('canvas'); o.width = o.height = 400; draw(o.getContext('2d'), 400 / SZ);
      let q = .9, url = o.toDataURL('image/jpeg', q);
      while (url.length * .75 > 500 * 1024 && q > .3) { q -= .1; url = o.toDataURL('image/jpeg', q); }
      const r = await api('uploadAvatar', { data: url.split(',')[1] });
      if (!r.ok) { $('#cs').disabled = false; $('#cs').textContent = t('save'); return ($('#cer').textContent = t(r.error) || r.error); }
      setSession(S.token, r.user); refreshAvatarBtn(); closeAll(); render();
    };
  };
  img.src = URL.createObjectURL(file);
}

// ---------- My Account ----------
function accountPage() {
  const u = S.user;
  return `<div class="card auth" style="margin-top:0"><div style="text-align:center"><button class="avatar lg" id="aAv">${avatarHTML(u)}<i class="cam"><svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg></i></button>
    <p><span class="role">${t(u.role)}</span></p></div><h1 style="margin-top:12px">${t('profile')}</h1>
    ${field('aPh', 'phone', t('phoneId'), `value="${esc(u.phone)}" disabled`)}
    ${field('aN', 'user', t('username'), `value="${esc(u.name)}" maxlength="40" autocapitalize="off" spellcheck="false"`)}
    <div class="hint">${t('unRule')}</div>
    ${field('aO', 'lock', t('oldPass'), 'type="password" autocomplete="current-password"', true)}
    ${field('aP', 'lock', t('newPass'), 'type="password" autocomplete="new-password"', true)}
    <div class="err" id="aE"></div><button class="btn" id="aS">${t('save')}</button></div>`;
}
function accountBind() {
  $('#aAv').onclick = pickPhoto; limitInput($('#aN'), /[^A-Za-z _-]/g);
  $('#aS').onclick = async () => {
    const name = $('#aN').value.trim().replace(/\s+/g, ' '), np = $('#aP').value, op = $('#aO').value;
    if (!name || (np && !op)) return ($('#aE').textContent = t('req'));
    if (!NAME_RE.test(name)) return ($('#aE').textContent = t('badName'));
    $('#aS').disabled = true;
    const r = await api('updateProfile', { name, oldPassHash: op ? await pwHash(op) : '', newPassHash: np ? await pwHash(np) : '' });
    $('#aS').disabled = false;
    if (!r.ok) return ($('#aE').textContent = t(r.error) || r.error);
    setSession(S.token, r.user); refreshAvatarBtn(); $('#aO').value = $('#aP').value = ''; $('#aE').textContent = ''; modal(CHECK, t('saved'), '');
  };
}

// ---------- Phase 3.1: custom dropdown (same elevated + blurred popup look) & password eye ----------
const CHEV = '<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>', TICK = '<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>';
function ddHTML(id, opts, val, ph) {
  const o = opts.find(x => x.v === val);
  return `<button type="button" class="dd-btn ${o ? '' : 'ph'}" id="${id}" data-v="${esc(o ? o.v : '')}" aria-haspopup="listbox"><span>${esc(o ? o.l : (ph || '—'))}</span>${CHEV}</button>`;
}
function closeDd() { const c = $('#ddCatch'), m = $('#ddMenu'); c && c.remove(); m && m.remove(); const b = document.querySelector('.dd-btn.open'); b && b.classList.remove('open'); }
function ddBind(id, opts, cb) {
  const btn = $('#' + id); if (!btn) return;
  btn.onclick = () => {
    closeDd(); btn.classList.add('open');
    const c = document.createElement('div'); c.id = 'ddCatch'; c.className = 'dd-catch';
    const m = document.createElement('div'); m.id = 'ddMenu'; m.className = 'pop dd'; m.setAttribute('role', 'listbox');
    m.innerHTML = opts.map(o => `<button type="button" class="dd-item ${o.v === btn.dataset.v ? 'on' : ''}" data-v="${esc(o.v)}"><span>${esc(o.l)}</span>${TICK}</button>`).join('');
    document.body.append(c, m);
    const r = btn.getBoundingClientRect(), h = m.offsetHeight, room = innerHeight - r.bottom;
    const top = room >= h + 14 || room >= r.top ? r.bottom + 6 : r.top - h - 6;
    m.style.cssText = `left:${Math.max(8, Math.min(r.left, innerWidth - r.width - 8))}px;top:${Math.max(8, top)}px;width:${r.width}px`;
    c.onclick = closeDd;
    m.querySelectorAll('.dd-item').forEach(i => i.onclick = () => {
      const o = opts.find(x => x.v === i.dataset.v);
      btn.dataset.v = o.v; btn.classList.remove('ph'); btn.firstElementChild.textContent = o.l; closeDd(); cb && cb(o.v);
    });
  };
}
document.addEventListener('keydown', e => e.key === 'Escape' && closeDd());

const EYE = '<svg viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
const EYE_OFF = '<svg viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 5.1A10 10 0 0112 5c6.4 0 10 7 10 7a17 17 0 01-3.2 4M6.5 6.6C3.7 8.4 2 12 2 12s3.6 7 10 7c1.6 0 3-.4 4.3-1M9.9 9.9a3 3 0 004.2 4.2"/></svg>';
const FI = {
  user: '<path d="M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>'
};
function field(id, icon, label, attrs = '', pw = false) {
  return `<label for="${id}">${label}</label><div class="fld ${pw ? 'pw' : ''}"><svg viewBox="0 0 24 24">${FI[icon]}</svg><input id="${id}" ${attrs}>${pw ? `<button type="button" class="eye" data-eye="${id}" aria-label="${t('showPw')}">${EYE}</button>` : ''}</div>`;
}
function bindEyes() {
  document.querySelectorAll('[data-eye]').forEach(b => b.onclick = () => {
    const i = $('#' + b.dataset.eye), show = i.type === 'password';
    i.type = show ? 'text' : 'password'; b.innerHTML = show ? EYE_OFF : EYE; b.setAttribute('aria-label', t(show ? 'hidePw' : 'showPw'));
  });
}
// username filter: English letters + space + _ + - only
const NAME_RE = /^[A-Za-z][A-Za-z _-]{1,39}$/;
function limitInput(el, re) { el.addEventListener('input', () => { const v = el.value.replace(re, ''); if (v !== el.value) { el.value = v; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); } }); }
