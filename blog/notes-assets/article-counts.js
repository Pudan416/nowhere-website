(() => {
  'use strict'
  const hosts = ['pudan.me', 'nowhere.pudan.me', 'newtone.pudan.me', 'twelf.pudan.me']
  if (location.protocol !== 'https:' || !hosts.includes(location.hostname)) return
  const { mode, code } = document.currentScript.dataset
  function send(event, target = code) {
    if (!/^(portfolio|nowhere|newtone|twelf):[a-f0-9]{8}$/.test(target)) return
    fetch('https://newtone.kostill.chatgpt.site/article', {
      method: 'POST', body: event + ':' + target, credentials: 'omit',
      referrerPolicy: 'no-referrer', cache: 'no-store', keepalive: true, redirect: 'error',
    }).catch(() => {})
  }
  function visible() {
    if (document.visibilityState !== 'visible' || document.prerendering) return
    document.removeEventListener('visibilitychange', visible)
    document.removeEventListener('prerenderingchange', visible)
    send(mode === 'story' ? 'view' : 'index')
  }
  // The shared site counter already tracks the two original indexes and archive.
  if (mode === 'story' || mode === 'index') {
    document.addEventListener('visibilitychange', visible)
    document.addEventListener('prerenderingchange', visible)
    visible()
  }
  function click(event) {
    if (event.defaultPrevented || (event.type === 'auxclick' && event.button !== 1)) return
    const a = event.target.closest('a[href]')
    if (!a || !/^https?:$/.test(a.protocol)) return
    if (mode !== 'story' && mode !== 'legacy') {
      if (a.dataset.article) send(mode === 'hub' ? 'hub' : 'listing', a.dataset.article)
      return
    }
    if (a.hostname === 'apps.apple.com' && /\/id6753218397\/?$/.test(a.pathname) && code.startsWith('nowhere:')) {
      if (mode !== 'legacy') send('store')
    } else if (hosts.includes(a.hostname)) {
      if (a.pathname === '/' && (a.hostname !== 'pudan.me' || a.classList.contains('cta'))) send('product')
      else if (/^\/(blog|notes)\/[a-z0-9-]+\/?$/.test(a.pathname) &&
        (a.origin !== location.origin || a.pathname !== location.pathname)) send('related')
    } else send('external')
  }
  document.addEventListener('click', click)
  document.addEventListener('auxclick', click)
})()
