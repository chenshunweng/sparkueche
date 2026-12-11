/* Privacy-conscious analytics for SparKüche (GoatCounter).
   No cookies, no personal data, no query strings. Respects Do Not Track,
   Global Privacy Control, and a local opt-out. */
(() => {
  const optKey = 'sparkueche-analytics-optout';
  try { if (localStorage.getItem(optKey) === '1') return; } catch (e) {}
  if (navigator.globalPrivacyControl === true || navigator.doNotTrack === '1' || window.doNotTrack === '1') return;
  if (!['www.chenshunweng.com', 'chenshunweng.com', 'chenshunweng.github.io'].includes(location.hostname)) return;

  const sourceNames = {instagram:'Instagram', ig:'Instagram', pinterest:'Pinterest', xiaohongshu:'Xiaohongshu', rednote:'Xiaohongshu', wechat:'WeChat', weixin:'WeChat', facebook:'Facebook', google:'Google', bing:'Bing'};
  const source = new URLSearchParams(location.search).get('utm_source')?.toLowerCase();
  let referrer = '';
  if (source && Object.prototype.hasOwnProperty.call(sourceNames, source)) referrer = sourceNames[source];
  else if (document.referrer) {
    try { const r = new URL(document.referrer); if (r.origin !== location.origin && ['http:', 'https:'].includes(r.protocol)) referrer = r.origin; } catch (e) {}
  }

  const queue = [];
  let ready = false;
  window.sparkTrack = (path, title) => emit(path, title || path);
  window.goatcounter = {no_onload: true, path: () => location.pathname, referrer};
  function count(data) { try { window.goatcounter.count(data); } catch (e) {} }
  function emit(path, title) {
    const data = {path, title, event: true, referrer: ''};
    if (ready) count(data); else if (queue.length < 40) queue.push(data);
  }

  // Feature usage: which main views people open.
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-view]');
    if (btn) emit('view-' + btn.dataset.view, 'View: ' + btn.dataset.view);
    const flyer = e.target.closest('#flyer');
    if (flyer) emit('flyer-open', 'Opened supermarket flyer');
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://gc.zgo.at/count.js';
  script.referrerPolicy = 'no-referrer';
  script.setAttribute('data-goatcounter', 'https://chenshunweng.goatcounter.com/count');
  script.addEventListener('load', () => {
    if (typeof window.goatcounter?.count !== 'function') return;
    ready = true;
    count({path: location.pathname, title: document.title, referrer});
    queue.splice(0).forEach(count);
  });
  document.head.appendChild(script);
})();
