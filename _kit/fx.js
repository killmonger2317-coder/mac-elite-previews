/* Motion layer for client previews (loaded by kit.js). Award-style touches that adapt to each demo's own
   --accent and --display font: scroll progress, masked headline rise, cursor spotlight, hero parallax,
   speed-reactive services marquee, word-by-word section titles, card tilt + glow, magnetic buttons.
   Everything is skipped when the visitor prefers reduced motion. */
(function () {
  var d = document, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, hover = matchMedia('(hover:hover)').matches;
  var css = d.createElement('style');
  css.textContent =
    '.fx-bar{position:fixed;left:0;top:0;height:3px;width:100%;transform-origin:left;transform:scaleX(0);background:var(--accent,#0891b2);z-index:200;pointer-events:none}' +
    '.fx-w{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.06em;margin-bottom:-.06em}.fx-w>span{display:inline-block;transform:translateY(105%);transition:transform .9s cubic-bezier(.2,.8,.2,1)}' +
    '.fx-in .fx-w>span{transform:none}' +
    '.fx-spot{position:absolute;width:520px;height:520px;left:0;top:0;margin:-260px 0 0 -260px;border-radius:50%;pointer-events:none;background:radial-gradient(circle,color-mix(in srgb,var(--accent,#0891b2) 22%,transparent),transparent 65%);opacity:0;transition:opacity .4s;z-index:0}' +
    '.hero:hover .fx-spot{opacity:1}.hero .wrap{position:relative;z-index:1}' +
    '.fx-mq{overflow:hidden;padding:26px 0;border-block:1px solid color-mix(in srgb,var(--text,#fff) 12%,transparent);background:var(--bg,transparent)}' +
    '.fx-mq>div{display:flex;width:max-content;align-items:center;gap:34px;white-space:nowrap;will-change:transform}' +
    '.fx-mq span{font:700 clamp(30px,5vw,64px)/1 var(--display,inherit);letter-spacing:-.02em;text-transform:uppercase}' +
    '.fx-mq span:nth-of-type(even){color:transparent;-webkit-text-stroke:1.5px var(--text,currentColor)}' +
    '.fx-mq b{color:var(--accent,#0891b2);font-size:26px}' +
    '.fx-card{transform-style:preserve-3d;transition:transform .5s cubic-bezier(.2,.8,.2,1),box-shadow .3s;position:relative;isolation:isolate}' +
    '.fx-card::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .3s;background:radial-gradient(420px circle at var(--mx,50%) var(--my,50%),color-mix(in srgb,var(--accent,#0891b2) 20%,transparent),transparent 60%);z-index:-1}' +
    '.fx-card:hover::after{opacity:1}' +
    '.btn{will-change:transform}';
  d.head.appendChild(css);
  function ready(fn) { if (d.readyState !== 'loading') fn(); else d.addEventListener('DOMContentLoaded', fn); }
  ready(function () {
    if (reduce) return;
    var bar = d.createElement('div'); bar.className = 'fx-bar'; d.body.appendChild(bar);
    function words(el) {
      if (!el || el.dataset.fx) return; el.dataset.fx = 1; el.setAttribute('aria-label', el.textContent.trim());
      var html = '', i = 0;
      el.textContent.trim().split(/\s+/).forEach(function (w) { html += '<span class="fx-w" aria-hidden="true"><span style="transition-delay:' + (i++ * 0.06) + 's">' + w.replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }) + '</span></span> '; });
      el.innerHTML = html;
    }
    var hero = d.querySelector('.hero'), h1 = hero && hero.querySelector('h1'), hwrap = hero && hero.querySelector('.wrap');
    if (h1 && !h1.children.length) { words(h1); requestAnimationFrame(function () { setTimeout(function () { h1.classList.add('fx-in'); }, 80); }); }
    var spot = null;
    if (hero && hover) {
      spot = d.createElement('div'); spot.className = 'fx-spot'; hero.prepend(spot);
      hero.addEventListener('pointermove', function (e) { var r = hero.getBoundingClientRect(); spot.style.transform = 'translate(' + (e.clientX - r.left) + 'px,' + (e.clientY - r.top) + 'px)'; });
    }
    // Services marquee from the first grid of card titles
    var titles = [].slice.call(d.querySelectorAll('.grid .card h3')).slice(0, 6).map(function (h) { return h.textContent.trim(); }).filter(Boolean);
    var row = null;
    if (hero && titles.length >= 2) {
      var mq = d.createElement('div'); mq.className = 'fx-mq'; mq.setAttribute('aria-hidden', 'true');
      var seq = titles.map(function (t) { return '<span>' + t.replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }) + '</span><b>✦</b>'; }).join('');
      mq.innerHTML = '<div>' + seq + seq + seq + seq + '</div>';
      hero.parentNode.insertBefore(mq, hero.nextSibling); row = mq.firstChild;
    }
    // Section titles rise word by word
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('fx-in'); io.unobserve(e.target); } }); }, { threshold: 0.3 });
    d.querySelectorAll('section h2').forEach(function (h) { if (h.children.length) return; words(h); io.observe(h); });
    // Card tilt + glow
    if (hover) d.querySelectorAll('.card').forEach(function (c) {
      c.addEventListener('pointerenter', function () { c.classList.add('fx-card'); });
      c.addEventListener('pointermove', function (e) { var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
        c.style.transform = 'perspective(900px) rotateX(' + ((0.5 - y) * 8) + 'deg) rotateY(' + ((x - 0.5) * 10) + 'deg) translateY(-4px)'; });
      c.addEventListener('pointerleave', function () { c.style.transform = ''; });
    });
    // Magnetic buttons
    if (hover) d.querySelectorAll('.hero .btn, section .btn').forEach(function (b) {
      b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * 0.25) + 'px,' + ((e.clientY - r.top - r.height / 2) * 0.35) + 'px)'; });
      b.addEventListener('pointerleave', function () { b.style.transform = ''; });
    });
    var x = 0, lastY = scrollY, vel = 0;
    (function loop() {
      var y = scrollY, max = d.documentElement.scrollHeight - innerHeight; vel += ((y - lastY) - vel) * 0.12; lastY = y;
      bar.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
      if (hwrap && y < innerHeight * 1.2) { hwrap.style.transform = 'translate3d(0,' + y * 0.18 + 'px,0)'; hwrap.style.opacity = Math.max(0.15, 1 - y / (innerHeight * 1.1)); }
      if (row) { var half = row.scrollWidth / 2; x -= 0.8 + Math.abs(vel) * 0.35; if (x < -half) x += half; row.style.transform = 'translate3d(' + x + 'px,0,0) skewX(' + Math.max(-12, Math.min(12, -vel * 0.25)) + 'deg)'; }
      requestAnimationFrame(loop);
    })();
  });
})();
