// Phase 3: Messaging Center (inbox / sent / compose: department -> person -> write -> send)
const MSG = { tab: 'inbox', items: [], dir: null };
const WARN = '<svg viewBox="0 0 24 24"><path d="M12 7v6M12 17h.01"/></svg>';
const fmtDate = s => new Date(s).toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' });

function messagesPage() {
  return `<div class="msgs"><div class="mhead"><h1>${t('messages')}</h1><button class="btn sm" id="mNew">+ ${t('newMsg')}</button></div>
    <div class="tabs" id="mTabs"><button data-tab="inbox">${t('inbox')}<b class="cnt" id="mCnt" hidden></b></button><button data-tab="sent">${t('sentBox')}</button></div>
    <div class="card mlist" id="mList"><div class="empty">${t('loading')}</div></div></div>`;
}

function messagesBind() {
  MSG.items = []; MSG.dir = null;
  $('#mNew').onclick = () => composeMsg();
  document.querySelectorAll('#mTabs button').forEach(b => b.onclick = () => { MSG.tab = b.dataset.tab; msgPaint(); });
  document.querySelectorAll('#mTabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === MSG.tab));
  msgLoad();
}

async function msgLoad() {
  const r = await api('messages');
  if (!$('#mList')) return;                       // user left the page meanwhile
  if (!r.ok) { if (r.error === 'auth') return logout(); $('#mList').innerHTML = `<div class="empty">${esc(t(r.error))}</div>`; return; }
  MSG.items = r.items; msgPaint();
}

function msgPaint() {
  if (!$('#mList')) return;
  document.querySelectorAll('#mTabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === MSG.tab));
  const inbox = MSG.items.filter(m => !m.mine), unread = inbox.filter(m => !m.read).length;
  const c = $('#mCnt'); c.hidden = !unread; c.textContent = unread;
  const list = MSG.tab === 'inbox' ? inbox : MSG.items.filter(m => m.mine);
  $('#mList').innerHTML = list.length ? list.map(m => {
    const p = m.mine ? m.to : m.from, un = !m.mine && !m.read;
    return `<button class="mrow ${un ? 'unread' : ''}" data-id="${esc(m.id)}"><span class="avatar sm">${avatarHTML(p)}</span>
      <span class="mmain"><span class="mtop"><b>${esc(p.name)}</b><em>${t(p.role)}</em><time>${fmtDate(m.createdAt)}</time></span>
      <span class="mprev">${esc(m.body)}</span></span>${un ? '<i class="dot"></i>' : ''}</button>`;
  }).join('') : `<div class="empty">${t(MSG.tab === 'inbox' ? 'noMsgs' : 'noSent')}</div>`;
  $('#mList').querySelectorAll('.mrow').forEach(b => b.onclick = () => openMsg(MSG.items.find(m => m.id === b.dataset.id)));
}

function openMsg(m) {
  if (!m) return;
  const p = m.mine ? m.to : m.from;
  $('#modalHost').innerHTML = `<div class="pop wide"><div class="mdh"><span class="avatar sm">${avatarHTML(p)}</span>
    <div><b>${t(m.mine ? 'to' : 'from')}: ${esc(p.name)}</b><small>${t(p.role)} · ${fmtDate(m.createdAt)}</small></div></div>
    <div class="mbody">${esc(m.body)}</div>
    <div class="row2"><button class="btn ghost" id="xc">${t('close')}</button>${m.mine ? '' : `<button class="btn" id="xr">${t('reply')}</button>`}</div></div>`;
  openOverlay(closeAll); $('#xc').onclick = closeAll;
  if (!m.mine) $('#xr').onclick = () => composeMsg(m.from);
  if (!m.mine && !m.read) { m.read = true; msgPaint(); api('markMsgRead', { ids: [m.id] }); }
}

async function composeMsg(pre) {
  if (!MSG.dir) {
    const r = await api('directory');
    if (!r.ok) return modal(WARN, t('messages'), t(r.error) || r.error);
    MSG.dir = r.items;
  }
  const DEPTS = ['admin', 'technical', 'sales', 'financial'].map(r => ({ v: r, l: t(r) }));
  let dept = pre ? pre.role : '', to = pre || null;
  $('#modalHost').innerHTML = `<div class="pop wide"><h3>${t('newMsg')}</h3>
    <label>${t('selectDept')}</label>
    ${ddHTML('cD', DEPTS, dept, t('pickDept'))}
    <div id="cP" class="plist"></div>
    <label>${t('writeMsg')}</label><textarea id="cB" rows="5" maxlength="2000"></textarea>
    <div class="err" id="cE"></div>
    <div class="row2"><button class="btn ghost" id="cC">${t('cancel')}</button><button class="btn" id="cS">${t('send')}</button></div></div>`;
  openOverlay(closeAll); $('#cC').onclick = closeAll;
  const people = () => {
    const box = $('#cP'), list = MSG.dir.filter(u => u.role === dept);
    box.innerHTML = !dept ? '' : list.length ? list.map(u => `<button class="prow ${to && to.phone === u.phone ? 'on' : ''}" data-p="${esc(u.phone)}"><span class="avatar sm">${avatarHTML(u)}</span><span><b>${esc(u.name)}</b><small>${esc(u.phone)}</small></span></button>`).join('') : `<div class="empty">${t('noPeople')}</div>`;
    box.querySelectorAll('.prow').forEach(b => b.onclick = () => { to = MSG.dir.find(u => u.phone === b.dataset.p); people(); $('#cB').focus(); });
  };
  ddBind('cD', DEPTS, v => { dept = v; if (to && to.role !== dept) to = null; people(); });
  people();
  $('#cS').onclick = async () => {
    const body = $('#cB').value.trim();
    if (!to || !body) return ($('#cE').textContent = t(to ? 'req' : 'pickPerson'));
    $('#cS').disabled = true; $('#cE').textContent = '';
    const r = await api('sendMessage', { toPhone: to.phone, body });
    if (!r.ok) { $('#cS').disabled = false; return ($('#cE').textContent = t(r.error) || r.error); }
    const name = to.name; closeAll(); modal(CHECK, t('msgSent'), t('msgSentTo') + ' ' + name);
    if ($('#mList')) { MSG.tab = 'sent'; msgLoad(); }
  };
}
