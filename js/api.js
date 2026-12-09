// POST as text/plain => no CORS preflight with Apps Script
window.S = { token: localStorage.getItem('sss_token'), user: JSON.parse(localStorage.getItem('sss_user') || 'null') };
window.sha256 = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, '0')).join('');
window.api = async (action, data = {}) => {
  if (!CFG.API_URL) return { ok: false, error: 'noApi' };
  try {
    const r = await fetch(CFG.API_URL, { method: 'POST', body: JSON.stringify({ action, token: S.token, ...data }) });
    return await r.json();
  } catch (e) { return { ok: false, error: 'net' }; }
};
window.setSession = (token, user) => {
  S.token = token; S.user = user;
  token ? (localStorage.setItem('sss_token', token), localStorage.setItem('sss_user', JSON.stringify(user)))
        : (localStorage.removeItem('sss_token'), localStorage.removeItem('sss_user'));
};

// password hash no longer depends on phone => login works with username OR phone
window.pwHash = p => sha256('sss:' + p);
