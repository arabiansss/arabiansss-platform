// Phase 4: Library  (#/library = sections, #/library/<type> = list). Add data -> pending -> admin approves.
const LIB_TYPES = ['companies', 'technical', 'documents', 'hse'];   // Reports + Track Sheet arrive in phases 5-8
const LIB = { items: [], loaded: false, tab: 'approved', q: '' };
const MAX_FILE = 10 * 1024 * 1024;
const LI = {
  companies: '<path d="M4 21V7l8-4 8 4v14M9 21v-6h6v6M8 10h1M12 10h1M16 10h1"/>',
  technical: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
  documents: '<path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6"/>',
  track: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  hse: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  file: '<path d="M7 3h7l5 5v13H7zM14 3v5h5"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  clip: '<path d="M20 11l-8.5 8.5a5 5 0 01-7-7L13 4a3.5 3.5 0 015 5l-8.5 8.5a2 2 0 01-3-3L14 7"/>'
};
const lico = k => `<svg viewBox="0 0 24 24">${LI[k]}</svg>`;
const fmtD = s => s ? new Date(s).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { dateStyle: 'medium' }) : '—';
const fmtSize = n => !n ? '' : n < 1048576 ? Math.max(1, Math.round(n / 1024)) + ' KB' : (n / 1048576).toFixed(1) + ' MB';
const libType = () => { const p = location.hash.split('/')[2]; return LIB_TYPES.includes(p) || p === 'track' ? p : ''; };

const libraryOpen = () => location.hash.startsWith('#/library') && !!$('#lAdd');
function libraryPage() {
  const ty = libType();
  if (ty === 'track') return salesPage(true);
  if (!ty) return `<div class="lib"><div class="mhead"><div><h1>${t('library')}</h1><p class="sub" style="margin:2px 0 0">${t('libSub')}</p></div>
      <button class="btn sm" id="lAdd">${lico('plus')} ${t('addData')}</button></div>
    <div class="lgrid" id="lGrid">${[...LIB_TYPES, 'track'].map(k => `<a class="lcard" href="#/library/${k}"><span class="lic">${lico(k)}</span><b>${t('lib_' + k)}</b><small id="lc_${k}">&nbsp;</small></a>`).join('')}</div></div>`;
  const adm = S.user.role === 'admin';
  return `<div class="lib"><div class="mhead"><h1>${t('lib_' + ty)}</h1><button class="btn sm" id="lAdd">${lico('plus')} ${t('addData')}</button></div>
    <div class="tabs" id="lTabs"><button data-tab="approved">${t('tabApproved')}</button><button data-tab="pending">${t(adm ? 'tabPending' : 'tabMine')}<b class="cnt" id="lCnt" hidden></b></button></div>
    <input id="lQ" class="lsearch" type="search" placeholder="${t('search')}" value="${esc(LIB.q)}">
    <div class="card mlist" id="lList"><div class="empty">${t('loading')}</div></div></div>`;
}

function libraryBind() {
  const ty = libType();
  if (ty === 'track') return salesBind();
  $('#lAdd').onclick = () => libAddPop(ty);
  if (ty) {
    LIB.tab = 'approved';
    document.querySelectorAll('#lTabs button').forEach(b => b.onclick = () => { LIB.tab = b.dataset.tab; libPaint(); });
    $('#lQ').oninput = e => { LIB.q = e.target.value; libPaint(); };
  }
  libLoad();
}

async function libLoad() {
  const r = await api('libList');
  if (!$('#lAdd')) return;                       // user left the page meanwhile
  if (!r.ok) { if (r.error === 'auth') return logout(); const l = $('#lList') || $('#lGrid'); if (l) l.innerHTML = `<div class="empty">${esc(t(r.error))}</div>`; return; }
  LIB.items = r.items; LIB.loaded = true; libPaint();
}

function libPaint() {
  if (!LIB.loaded) return;
  const ty = libType(), adm = S.user.role === 'admin';
  if (!ty) {
    LIB_TYPES.forEach(k => {
      const el = $('#lc_' + k); if (!el) return;
      const n = LIB.items.filter(x => x.type === k && x.status === 'approved').length, p = adm ? LIB.items.filter(x => x.type === k && x.status === 'pending').length : 0;
      el.innerHTML = `${n} ${t('items')}${p ? ` · <span class="pn">${p} ${t('pendingN')}</span>` : ''}`;
    });
    return;
  }
  if (!$('#lList')) return;
  const all = LIB.items.filter(x => x.type === ty);
  const approved = all.filter(x => x.status === 'approved'), other = all.filter(x => x.status !== 'approved');
  const pend = other.filter(x => x.status === 'pending').length, c = $('#lCnt'); c.hidden = !pend; c.textContent = pend;
  document.querySelectorAll('#lTabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === LIB.tab));
  const q = LIB.q.trim().toLowerCase(), list = (LIB.tab === 'approved' ? approved : other).filter(x => !q || x.name.toLowerCase().includes(q));
  $('#lList').innerHTML = list.length ? list.map(libRow).join('') : `<div class="empty">${t('libEmpty')}</div>`;
  $('#lList').querySelectorAll('[data-dec]').forEach(b => b.onclick = async () => {
    b.parentNode.querySelectorAll('button').forEach(x => x.disabled = true);
    const r = await api('libDecide', { id: b.dataset.id, approve: b.dataset.dec === '1' });
    if (!r.ok) return modal(WARN, t('library'), t(r.error) || r.error);
    libLoad();
  });
  $('#lList').querySelectorAll('[data-del]').forEach(b => b.onclick = () => libConfirmDel(b.dataset.del));
}

function libRow(x) {
  const adm = S.user.role === 'admin', img = /^image\//.test(x.mime);
  const thumb = img ? `<img src="${esc(x.url)}" referrerpolicy="no-referrer" loading="lazy" alt="">` : lico('file');
  const st = x.status === 'pending' ? `<span class="chip wait">${t('stPending')}</span>` : x.status === 'rejected' ? `<span class="chip bad">${t('stRejected')}</span>` : '';
  const meta = `${t('addedBy')}: ${esc(x.addedByName)} · ${t('addedOn')}: ${fmtD(x.addedAt)}${x.status === 'approved' ? ` · ${t('approvedOn')}: ${fmtD(x.approvedAt)}` : ''}${x.size ? ` · ${fmtSize(x.size)}` : ''}`;
  const canDel = adm || (x.mine && x.status !== 'approved');
  const act = (adm && x.status === 'pending' ? `<button class="btn sm" data-dec="1" data-id="${esc(x.id)}">${t('approve')}</button><button class="btn sm no" data-dec="0" data-id="${esc(x.id)}">${t('reject')}</button>` : '')
    + (canDel ? `<button class="icon-btn lx" data-del="${esc(x.id)}" aria-label="${t('del')}">${lico('trash')}</button>` : '');
  return `<div class="lrow"><a class="lfile" href="${esc(x.url)}" target="_blank" rel="noopener"><span class="lthumb">${thumb}</span>
    <span class="lmain"><b>${esc(x.name)}</b><small>${meta}</small>${st}</span></a>${act ? `<div class="lact">${act}</div>` : ''}</div>`;
}

function libConfirmDel(id) {
  $('#modalHost').innerHTML = `<div class="pop"><div class="ic">${WARN}</div><h3>${t('del')}</h3><p style="color:var(--mut);margin:8px 0 0">${t('confirmDel')}</p>
    <div class="row2"><button class="btn ghost" id="dC">${t('cancel')}</button><button class="btn no" id="dY">${t('del')}</button></div></div>`;
  openOverlay(closeAll); $('#dC').onclick = closeAll;
  $('#dY').onclick = async () => { $('#dY').disabled = true; const r = await api('libDelete', { id }); closeAll(); if (!r.ok) return modal(WARN, t('library'), t(r.error) || r.error); libLoad(); };
}

// ---------- read file (images are shrunk client-side to keep uploads light) ----------
const toB64 = f => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.onerror = rej; r.readAsDataURL(f); });
function shrinkImage(f) {
  return new Promise(res => {
    const im = new Image(); im.onerror = () => res(null);
    im.onload = () => {
      const k = Math.min(1, 2000 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
      const cx = c.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, c.width, c.height); cx.drawImage(im, 0, 0, c.width, c.height);
      res(c.toDataURL('image/jpeg', .85).split(',')[1]);
    };
    im.src = URL.createObjectURL(f);
  });
}

// ---------- Add data popup ----------
function libAddPop(pre) {
  const TYPES = LIB_TYPES.map(k => ({ v: k, l: t('lib_' + k) })); let file = null;
  $('#modalHost').innerHTML = `<div class="pop wide"><h3>${t('addData')}</h3>
    <label>${t('docType')}</label>${ddHTML('aT', TYPES, pre || '', t('pickType'))}
    <label for="aNm">${t('docName')}</label><input id="aNm" maxlength="120" autocomplete="off">
    <label>${t('chooseFile')}</label>
    <button type="button" class="filebtn" id="aF">${lico('clip')}<span id="aFn">${t('noFile')}</span></button>
    <div class="err" id="aEr"></div>
    <div class="row2"><button class="btn ghost" id="aC">${t('cancel')}</button><button class="btn" id="aS2">${t('submit')}</button></div></div>`;
  openOverlay(closeAll); $('#aC').onclick = closeAll; ddBind('aT', TYPES);
  $('#aF').onclick = () => {
    const f = document.createElement('input'); f.type = 'file';
    f.onchange = () => {
      const x = f.files[0]; if (!x) return;
      if (x.size > MAX_FILE) { $('#aEr').textContent = t('fileBig'); return; }
      file = x; $('#aEr').textContent = ''; $('#aFn').textContent = x.name + ' · ' + fmtSize(x.size);
      if (!$('#aNm').value.trim()) $('#aNm').value = x.name.replace(/\.[^.]+$/, '').slice(0, 120);
    };
    f.click();
  };
  $('#aS2').onclick = async () => {
    const type = $('#aT').dataset.v, name = $('#aNm').value.trim();
    if (!type || !name) return ($('#aEr').textContent = t('req'));
    if (!file) return ($('#aEr').textContent = t('needFile'));
    $('#aS2').disabled = true; $('#aS2').textContent = t('uploading'); $('#aEr').textContent = '';
    let data, fileName = file.name, mime = file.type || 'application/octet-stream';
    if (/^image\/(jpeg|png|webp|bmp)$/.test(mime)) { const s = await shrinkImage(file); if (s) { data = s; mime = 'image/jpeg'; fileName = fileName.replace(/\.[^.]+$/, '') + '.jpg'; } }
    if (!data) data = await toB64(file);
    const r = await api('libAdd', { type, name, data, fileName, mime });
    if (!r.ok) { $('#aS2').disabled = false; $('#aS2').textContent = t('submit'); return ($('#aEr').textContent = t(r.error) || r.error); }
    closeAll(); modal(CHECK, t(r.status === 'approved' ? 'libAddedT' : 'libSubT'), t(r.status === 'approved' ? 'libAddedB' : 'libSubB'));
    if ($('#lAdd')) libLoad();
  };
}
