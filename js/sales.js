// Phase 5: Sales pipeline (My Hub for sales/admin) + read-only Track Sheet in Library
const OPP = { items: [], loaded: false, stage: '', q: '', ro: false };
const STAGES = [['lead', '#6b7a99'], ['first', '#3b82c4'], ['meeting', '#8b5cf6'], ['proposal', '#d9822b'], ['negotiation', '#e0a800'], ['won', '#3f9d1f'], ['lost', '#e5484d'], ['hold', '#8a8f98']];
const STAGE_COLOR = Object.fromEntries(STAGES);
const PRIS = ['high', 'medium', 'low', 'none'];
const LOCK = '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>';
const isSalesUser = () => S.user && (S.user.role === 'sales' || S.user.role === 'admin');
const fmtDay = s => s ? new Date(s + 'T12:00:00').toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { dateStyle: 'medium' }) : '—';

function salesPage(ro) {
  OPP.ro = !!ro;
  return `<div class="sales"><div class="mhead"><div><h1>${t(ro ? 'lib_track' : 'hub')}</h1><p class="sub" style="margin:2px 0 0">${t('oSub')}</p></div>
    ${ro ? '' : `<button class="btn sm" id="oNew">${lico('plus')} ${t('oNew')}</button>`}</div>
    <div class="osum" id="oSum"></div>
    <input id="oQ" class="lsearch" type="search" placeholder="${t('oSearch')}" value="${esc(OPP.q)}">
    <div class="olist" id="oList"><div class="empty card">${t('loading')}</div></div></div>`;
}
function salesBind() {
  if (!$('#oList')) return;
  OPP.stage = ''; OPP.loaded = false;
  if ($('#oNew')) $('#oNew').onclick = () => oppPop(null);
  $('#oQ').oninput = e => { OPP.q = e.target.value; oppPaint(); };
  oppLoad();
}
async function oppLoad() {
  const r = await api('oppList');
  if (!$('#oList')) return;
  if (!r.ok) { if (r.error === 'auth') return logout(); $('#oList').innerHTML = `<div class="empty card">${esc(t(r.error) || r.error)}</div>`; return; }
  OPP.items = r.items; OPP.loaded = true; oppPaint();
}
function oppPaint() {
  if (!OPP.loaded || !$('#oList')) return;
  const cnt = k => OPP.items.filter(o => o.stage === k).length;
  $('#oSum').innerHTML = `<button class="ochip ${OPP.stage ? '' : 'on'}" data-s=""><b>${OPP.items.length}</b>${t('all')}</button>` +
    STAGES.map(([k, c]) => `<button class="ochip ${OPP.stage === k ? 'on' : ''}" data-s="${k}" style="--sc:${c}"><b>${cnt(k)}</b>${t('st_' + k)}</button>`).join('');
  $('#oSum').querySelectorAll('.ochip').forEach(b => b.onclick = () => { OPP.stage = OPP.stage === b.dataset.s ? '' : b.dataset.s; oppPaint(); });
  const q = OPP.q.trim().toLowerCase();
  const list = OPP.items.filter(o => (!OPP.stage || o.stage === OPP.stage) && (!q || [o.company, o.keyPerson, o.service, o.phone, o.email].some(v => String(v || '').toLowerCase().includes(q))));
  $('#oList').innerHTML = list.length ? list.map(oppRow).join('') : `<div class="empty card">${t('oEmpty')}</div>`;
  $('#oList').querySelectorAll('.orow').forEach(r => r.onclick = () => oppPop(OPP.items.find(o => o.id === r.dataset.id)));
  $('#oList').querySelectorAll('.orow a').forEach(a => a.onclick = e => e.stopPropagation());
}
function oppRow(o) {
  const pri = o.priority && o.priority !== 'none' ? `<span class="pri p-${o.priority}">${t('pr_' + o.priority)}</span>` : '';
  const contact = [o.keyPerson && esc(o.keyPerson), o.phone && `<a href="tel:${esc(o.phone)}">${esc(o.phone)}</a>`, o.email && `<a href="mailto:${esc(o.email)}">${esc(o.email)}</a>`].filter(Boolean).join(' · ');
  return `<div class="orow" data-id="${esc(o.id)}" style="--sc:${STAGE_COLOR[o.stage] || '#888'}">
    <div class="otop"><b>${esc(o.company)}</b><span class="chip st">${t('st_' + o.stage)}</span></div>
    ${contact ? `<div class="osub">${contact}</div>` : ''}${o.service ? `<div class="osvc">${esc(o.service)}</div>` : ''}
    <div class="ometa">${pri}<span>${t('oLast')}: ${fmtDay(o.lastContact)}</span>${o.source !== 'manual' ? `<span class="olock" title="${t('oLocked')}">${LOCK}${t('src_' + o.source)}</span>` : ''}<span class="oown">${esc(o.ownerName || '')}</span></div>
    ${o.notes ? `<div class="onote">${esc(o.notes)}</div>` : ''}</div>`;
}

// ---------- add / edit / view popup ----------
function oppPop(o) {
  const isNew = !o, ro = !isNew && (OPP.ro || !o.canEdit), full = isNew || o.fullEdit;
  const stOpts = STAGES.map(([k]) => ({ v: k, l: t('st_' + k) }));
  const prOpts = [{ v: 'auto', l: t('pr_auto') }, ...PRIS.map(k => ({ v: k, l: t('pr_' + k) }))];
  const stage = o ? o.stage : 'lead', pri = o && o.priMan ? o.priority : 'auto';
  const inp = (id, label, val, extra = '', dis = false) => `<label for="${id}">${label}</label><input id="${id}" value="${esc(val || '')}" ${extra} ${dis ? 'disabled' : ''}>`;
  $('#modalHost').innerHTML = `<div class="pop wide"><h3>${t(isNew ? 'oNew' : ro ? 'oView' : 'oEdit')}</h3>
    ${!isNew && o.source !== 'manual' ? `<div class="chip wait" style="margin-top:6px">${LOCK} ${t('oLockedHint')}</div>` : ''}
    ${inp('oCo', t('oCompany'), o && o.company, 'maxlength="120" autocomplete="off"', ro || !full)}
    ${inp('oKp', t('oKey'), o && o.keyPerson, 'maxlength="80" autocomplete="off"', ro)}
    ${inp('oPh', t('phone'), o && o.phone, 'inputmode="tel" maxlength="30"', ro)}
    ${inp('oEm', t('oEmail'), o && o.email, 'type="email" maxlength="80" autocapitalize="off"', ro)}
    ${inp('oSv', t('oService'), o && o.service, 'maxlength="200" autocomplete="off"', ro || !full)}
    <label>${t('oStage')}</label>${ddHTML('oSt', stOpts, stage)}
    <label>${t('oPri')}</label>${ddHTML('oPr', prOpts, pri)}
    ${inp('oLc', t('oLast'), o && o.lastContact, 'type="date"', ro)}
    <label for="oNt">${t('oNotes')}</label><textarea id="oNt" rows="3" maxlength="600" ${ro ? 'disabled' : ''}>${esc(o ? o.notes : '')}</textarea>
    <div class="err" id="oEr"></div>
    <div class="row2"><button class="btn ghost" id="oC">${t(ro ? 'close' : 'cancel')}</button>${ro ? '' : `<button class="btn" id="oS">${t('save')}</button>`}</div>
    ${!isNew && o.canDel ? `<button class="btn no" id="oD" style="margin-top:10px">${t('del')}</button>` : ''}</div>`;
  openOverlay(closeAll); $('#oC').onclick = closeAll;
  ddBind('oSt', stOpts); ddBind('oPr', prOpts);
  if (ro) { $('#oSt').disabled = $('#oPr').disabled = true; return; }
  limitInput($('#oPh'), /[^\d+\-\s()]/g);
  $('#oS').onclick = async () => {
    const data = { company: $('#oCo').value, keyPerson: $('#oKp').value, phone: $('#oPh').value, email: $('#oEm').value, service: $('#oSv').value, stage: $('#oSt').dataset.v, priority: $('#oPr').dataset.v, lastContact: $('#oLc').value, notes: $('#oNt').value };
    if (!data.company.trim()) return ($('#oEr').textContent = t('oNeedCo'));
    if (data.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email.trim())) return ($('#oEr').textContent = t('oBadEmail'));
    $('#oS').disabled = true; $('#oEr').textContent = '';
    const r = await api(isNew ? 'oppAdd' : 'oppUpdate', isNew ? data : { id: o.id, ...data });
    if (!r.ok) { $('#oS').disabled = false; return ($('#oEr').textContent = t(r.error) || r.error); }
    closeAll(); oppLoad();
  };
  if ($('#oD')) $('#oD').onclick = () => {
    $('#modalHost').innerHTML = `<div class="pop"><div class="ic">${WARN}</div><h3>${t('del')}</h3><p style="color:var(--mut);margin:8px 0 0">${t('confirmDel')}</p>
      <div class="row2"><button class="btn ghost" id="dC">${t('cancel')}</button><button class="btn no" id="dY">${t('del')}</button></div></div>`;
    $('#dC').onclick = closeAll;
    $('#dY').onclick = async () => { $('#dY').disabled = true; const r = await api('oppDelete', { id: o.id }); closeAll(); if (!r.ok) return modal(WARN, t('hub'), t(r.error) || r.error); oppLoad(); };
  };
}
