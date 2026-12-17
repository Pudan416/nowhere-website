(() => {
  'use strict';
  const host = location.hostname;
  if (location.protocol !== 'https:' || !["nowhere.pudan.me"].includes(host)) return;
  const page = document.currentScript.dataset.page;
  // Expire only the former analytics settings. Never read or create a visitor ID.
  try {
    localStorage.removeItem('nowhere-analytics-consent');
    for (const name of ['_ga', '_ga_HX6C8CTSVR']) {
      const expired = name + '=; Max-Age=0; Path=/; Secure; SameSite=Lax';
      document.cookie = expired;
      document.cookie = expired + '; Domain=pudan.me';
    }
  } catch {}

  function send(event) {
    fetch('https://newtone.kostill.chatgpt.site/count', {
      method: 'POST', body: event + ':' + page, credentials: 'omit',
      referrerPolicy: 'no-referrer', cache: 'no-store', keepalive: true, redirect: 'error'
    }).catch(() => {});
  }
  function visible() {
    if (document.visibilityState !== 'visible' || document.prerendering) return;
    document.removeEventListener('visibilitychange', visible);
    document.removeEventListener('prerenderingchange', visible);
    send('view');
  }
  document.addEventListener('visibilitychange', visible);
  document.addEventListener('prerenderingchange', visible);
  visible();
  function click(e) {
    const link = e.target.closest('a[href]');
    if (!link || e.defaultPrevented || (e.type === 'auxclick' && e.button !== 1)) return;
    if (link.hostname === 'apps.apple.com' && /\/id6753218397\/?$/.test(link.pathname)) send('store');
    if (['pudan.me','www.pudan.me'].includes(host) &&
        ['newtone.pudan.me','nowhere.pudan.me','twelf.pudan.me'].includes(link.hostname)) send('project');
  }
  document.addEventListener('click', click);
  document.addEventListener('auxclick', click);
})();
