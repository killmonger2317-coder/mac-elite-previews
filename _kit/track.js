/* Preview view counter for MAC Elite Consulting previews.
   Records one line when a preview is opened: which preview, where the link came from (?src=email|text|call|qr),
   and a random id kept on that device so repeat opens within 30 minutes count once. No name, IP address or
   personal details are collected. Add ?nt=1 to a link once on a device to stop counting that device (for our own team). */
(function () {
  if (window.__macTrack) return;
  window.__macTrack = 1;
  try {
    var h = location.hostname;
    if (h !== 'previews.maceliteconsulting.com') return;
    var q = new URLSearchParams(location.search), ls = window.localStorage;
    if (q.get('nt') === '1') { try { ls.setItem('mac_nt', '1'); } catch (e) {} return; }
    try { if (ls.getItem('mac_nt') === '1') return; } catch (e) {}
    if (navigator.webdriver || /bot|crawl|spider|preview|facebookexternalhit|headless|lighthouse/i.test(navigator.userAgent || '')) return;
    var slug = location.pathname.split('/').filter(Boolean)[0] || '';
    if (!/^[a-z0-9-]{2,80}$/.test(slug)) return;
    var src = (q.get('src') || 'direct').toLowerCase();
    if (['email', 'text', 'call', 'qr', 'direct'].indexOf(src) < 0) src = 'direct';
    var vid = '';
    try {
      vid = ls.getItem('mac_vid') || '';
      if (!/^[a-z0-9]{8,40}$/.test(vid)) { vid = Math.random().toString(36).slice(2, 12) + Date.now().toString(36); ls.setItem('mac_vid', vid); }
    } catch (e) {}
    fetch('https://inpabeayftwtjqkluhja.supabase.co/rest/v1/rpc/portal_log_preview_view', {
      method: 'POST',
      keepalive: true,
      headers: { 'Content-Type': 'application/json', apikey: 'sb_publishable_AwbHNVs6rWIaoP6K59vApQ_Ms6yl-1K', 'Content-Profile': 'public', 'Accept-Profile': 'public' },
      body: JSON.stringify({ p_slug: slug, p_src: src, p_visitor: vid || null })
    }).catch(function () {});
  } catch (e) {}
})();
