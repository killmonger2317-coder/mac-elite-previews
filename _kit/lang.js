/* English / Español switch for client previews. kit.js loads it; a hand-built preview can include it directly.
   It joins the Bold / Classic pill in the top bar (or makes its own pill there), and loads es-dict.js + es.js only when
   Spanish is picked. A link ending in ?lang=es opens in Spanish; the choice is kept for this page on this device. */
(function () {
  var d = document, me = d.currentScript, base = me && me.src ? me.src.replace(/lang\.js[^/]*$/, '') : '../_kit/';
  if (!window.__macTrack) { var tr = d.createElement('script'); tr.src = base + 'track.js'; tr.async = true; d.head.appendChild(tr); }
  if (d.querySelector('.lang-sw')) return;
  var KEY = 'mac-lang:' + location.pathname, want = null, wrap = null, loading = false;
  try { want = localStorage.getItem(KEY); } catch (e) {}
  var q = (location.search.match(/[?&]lang=(es|en)\b/) || [])[1]; if (q) want = q;
  function mark(l) { if (wrap) [].forEach.call(wrap.querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', b.dataset.lang === l); }); }
  function load(cb) {
    if (window.MAC_ES) return cb();
    if (loading) return; loading = true;
    var n = 0;
    ['es-dict', 'es'].forEach(function (f) { var s = d.createElement('script'); s.src = base + f + '.js'; s.async = false; s.onload = function () { if (++n === 2) cb(); }; d.head.appendChild(s); });
  }
  function set(l) {
    mark(l);
    if (l === 'es') { window.MAC_ES_WANT = true; load(function () { window.MAC_ES.set(true); }); }
    else { window.MAC_ES_WANT = false; if (window.MAC_ES) window.MAC_ES.set(false); }
  }
  function mount() {
    var bar = d.querySelector('.demo'); if (!bar) return;
    var pill = bar.querySelector('.look-sw');
    if (!pill) {
      pill = d.createElement('span'); pill.className = 'look-sw';
      if (!d.querySelector('link[href*="_kit/kit.css"]')) {
        var st = d.createElement('style');
        st.textContent = '.demo .look-sw{display:inline-flex;align-items:center;gap:2px;margin-left:10px;padding:2px;border-radius:999px;background:color-mix(in srgb,currentColor 16%,transparent);vertical-align:middle;white-space:nowrap}' +
          '.demo .look-sw button{font:600 12px Inter,system-ui,sans-serif;border:0;background:transparent;color:inherit;padding:4px 11px;border-radius:999px;cursor:pointer}' +
          '.demo .look-sw button[aria-pressed="true"]{background:#fff;color:#111827}';
        d.head.appendChild(st);
      }
      bar.appendChild(pill);
    }
    wrap = d.createElement('i'); wrap.className = 'lang-sw'; wrap.setAttribute('role', 'group'); wrap.setAttribute('aria-label', 'Language / Idioma');
    if (pill.children.length) wrap.style.cssText = 'display:inline-flex;gap:2px;margin-left:4px;padding-left:4px;border-left:1px solid color-mix(in srgb,currentColor 30%,transparent);font-style:normal';
    else wrap.style.cssText = 'display:inline-flex;gap:2px;font-style:normal';
    wrap.innerHTML = '<button type="button" data-lang="en" lang="en">English</button><button type="button" data-lang="es" lang="es">Español</button>';
    wrap.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; set(b.dataset.lang); try { localStorage.setItem(KEY, b.dataset.lang); } catch (er) {} });
    pill.appendChild(wrap);
    mark(want === 'es' ? 'es' : 'en');
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', mount); else mount();
  if (want === 'es') { window.MAC_ES_WANT = true; load(function () {}); }
})();
