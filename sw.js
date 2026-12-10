// Minimal service worker: makes the site installable and opens offline with the last loaded version.
// Network-first for this site's files, revalidated with the server every time (cache: 'no-cache') so updates show up at once; API calls (script.google.com, POST) are never touched.
const CACHE = 'sss-v3', AUTH = 'sss-auth';   // AUTH: token + API url + language, written by the app so pushes can be read while it is closed
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== AUTH).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r, { cache: 'no-cache' }).then(res => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then(ca => ca.put(r, c)); } return res; })
    .catch(() => caches.match(r).then(m => m || caches.match('./'))));
});

// ---------- phone notifications for reminders ----------
// The server sends an empty push (no payload); we ask it what is due (pushPending) and show one clear notification
// per reminder with two buttons: Call and WhatsApp (Android shows the buttons; iPhone shows the notification, tap opens the app).
const TX = {
  en: { tom: 'Tomorrow', tod: 'Today', visit: 'Site visit', call: '📞 Call', wa: '💬 WhatsApp', gen: 'You have a reminder — open the app.', ok: 'Phone notifications are working.', test: 'Test', at: ' at ',
    msg: 'Hello {p}, this is {me} from Arabian SSS. A quick reminder of our {w} with {c} on {d}. Looking forward to it. Thank you.', w: 'site visit' },
  ar: { tom: 'بكرة', tod: 'النهارده', visit: 'زيارة', call: '📞 اتصال', wa: '💬 واتساب', gen: 'عندك تذكير — افتح التطبيق.', ok: 'إشعارات الموبايل شغالة.', test: 'تجربة', at: ' الساعة ',
    msg: 'أهلاً {p}، معاك {me} من Arabian SSS. حابب أأكد ميعاد {w} مع {c} يوم {d}. في انتظار لقاء حضرتك، شكراً.', w: 'الزيارة' }
};
const BADGE = 'assets/badge-96.png';   // status-bar icon: white logo dots on transparent (Android masks it)
const authGet = () => caches.open(AUTH).then(c => c.match('/__auth')).then(r => (r ? r.json() : null)).catch(() => null);
const waNum = p => { const d = String(p || '').replace(/\D/g, ''); return /^0\d{10}$/.test(d) ? '2' + d : /^1\d{9}$/.test(d) ? '20' + d : d; };
const telNum = p => { const d = String(p || '').replace(/\D/g, ''); return /^1\d{9}$/.test(d) ? '0' + d : d; };
function niceTime(t, lang) { if (!t) return ''; const [h, m] = t.split(':').map(Number); return new Date(2000, 0, 1, h, m).toLocaleTimeString(lang === 'ar' ? 'ar-EG' : 'en-GB', { hour: 'numeric', minute: '2-digit' }); }
function niceDay(d, lang) { return new Date(d + 'T12:00:00').toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'short' }); }
self.addEventListener('push', e => e.waitUntil((async () => {
  const a = await authGet(), L = TX[(a && a.lang) === 'ar' ? 'ar' : 'en'], icon = 'assets/icon-192.png';
  let items = [];
  try {
    if (a && a.token) {
      const r = await fetch(a.api, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'pushPending', token: a.token }) }).then(x => x.json());
      if (r.ok) items = r.items.map(c => Object.assign(c, { me: r.me, today: r.today, tomorrow: r.tomorrow }));
      if (r.ok && r.test) {   // test: show the next real visit/follow-up as a reminder would look, marked as a test
        if (r.sample) items.unshift(Object.assign(r.sample, { me: r.me, today: r.today, tomorrow: r.tomorrow, test: true }));
        else return self.registration.showNotification('✅ ArabianSSS', { body: L.ok, icon, badge: BADGE, tag: 'sss-test', data: { url: './#/account' } });
      }
    }
  } catch (err) {}
  if (!items.length) return self.registration.showNotification('ArabianSSS', { body: L.gen, icon, badge: BADGE, tag: 'sss-generic', data: { url: './#/' } });
  for (const c of items) {
    const lang = (a && a.lang) || 'en', what = c.kind === 'visit' ? L.visit : c.what;
    const when = (c.date <= c.today ? L.tod : c.date === c.tomorrow ? L.tom : niceDay(c.date, lang)) + (c.time ? ' · ' + niceTime(c.time, lang) : '');
    const text = L.msg.replace('{p}', c.person || '').replace('{me}', c.me || '').replace('{w}', c.kind === 'visit' ? L.w : c.what).replace('{c}', c.company)
      .replace('{d}', niceDay(c.date, lang) + (c.time ? L.at + niceTime(c.time, lang) : '')).replace(/\s+,/g, ',').replace(/ {2,}/g, ' ') + (c.mapUrl ? '\n📍 ' + c.mapUrl : '');
    const actions = c.phone ? [{ action: 'call', title: L.call }, { action: 'wa', title: L.wa }] : [];
    await self.registration.showNotification((c.test ? '✅ ' + L.test + ' · ' : '🚩 ') + when + ' — ' + what, {
      body: [c.company, c.person, c.phone].filter(Boolean).join(' · ') + (c.location ? '\n📍 ' + c.location : ''), icon, badge: BADGE, tag: 'sss-' + c.id, renotify: false, requireInteraction: true, vibrate: [200, 100, 200],
      actions, data: { url: './#/?notif=1', tel: c.phone ? telNum(c.phone) : '', wa: c.phone ? 'https://wa.me/' + waNum(c.phone) + '?text=' + encodeURIComponent(text) : '' }
    });
  }
})()));
self.addEventListener('notificationclick', e => {
  const n = e.notification, d = n.data || {}; n.close();
  e.waitUntil((async () => {
    if (e.action === 'wa' && d.wa) return clients.openWindow(d.wa);                       // opens WhatsApp with the message ready
    if (e.action === 'call' && d.tel) {                                                   // dialer with the number; if the browser refuses tel: here, the app page dials
      try { const w = await clients.openWindow('tel:' + d.tel); if (w !== undefined) return; } catch (err) {}
      return clients.openWindow('./#/call/' + encodeURIComponent(d.tel));
    }
    const all = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    const w = all.find(c => c.url.includes(self.registration.scope));
    if (w) { await w.focus(); return w.navigate ? w.navigate(d.url || './#/') : null; }
    return clients.openWindow(d.url || './#/');
  })());
});
