/* MAC Elite "Signature" layer for client previews (2026-12-31). Ports the Motion Lab techniques to every story-style preview:
   counting preloader curtain, cinematic scroll-pinned circle reveal, sticky stacking service cards, cursor image trail,
   cursor ring with labels, masked headline rise, magnetic buttons, review-card tilt, velocity skew on the ribbons.
   Adapts to each page's own variables (--ac, --on, --ink, --ink2, --tx, --paper, --ptx, --D). Every piece is optional:
   a missing element just skips that effect. Reduced-motion visitors get the static page. */
(function () {
  var d = document, r = d.documentElement;
  if (r.getAttribute('data-sig')) return;
  r.setAttribute('data-sig', '1');
  var reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  var wideMQ = matchMedia('(min-width:900px)');
  function $(s, c) { return (c || d).querySelector(s); }
  function $$(s, c) { return [].slice.call((c || d).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var css = d.createElement('style');
  css.textContent =
    /* curtain */
    '.sigc{position:fixed;inset:0;z-index:9999;background:var(--ink,#0b0b0c);color:var(--tx,#fff);display:grid;align-content:end;padding:5vw;clip-path:inset(0 0 0 0);transition:clip-path 1s cubic-bezier(.8,0,.2,1)}' +
    '.sigc.done{clip-path:inset(0 0 100% 0)}' +
    '.sigc b{display:block;font:800 clamp(90px,24vw,340px)/.8 var(--D,Georgia,serif);letter-spacing:-.05em}' +
    '.sigc span{display:block;margin-top:2.4vh;font:600 13px/1 var(--B,system-ui,sans-serif);letter-spacing:.24em;text-transform:uppercase;opacity:.75}' +
    '.sigc i{display:block;height:2px;margin-top:2.4vh;background:color-mix(in srgb,var(--tx,#fff) 18%,transparent)}.sigc i s{display:block;height:100%;width:0;background:var(--ac,#fff)}' +
    'html.sigp body::before{content:"";position:fixed;inset:0;z-index:9998;background:var(--ink,#0b0b0c)}' +
    'html.sigp .hero *{animation-play-state:paused!important}' +
    /* pinned circle reveal */
    '.sigrv{position:relative;height:250vh;background:var(--ink,#0b0b0c)}' +
    '.sigrv .pin{position:sticky;top:0;height:100vh;overflow:hidden;display:grid;place-items:center;text-align:center}' +
    '.sigrv .pic{position:absolute;inset:0;clip-path:circle(var(--c,6%) at 50% 50%);will-change:clip-path}' +
    '.sigrv .pic img{width:100%;height:100%;object-fit:cover;transform:scale(var(--z,1.3));will-change:transform}' +
    '.sigrv .pic::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.25),rgba(0,0,0,.6))}' +
    '.sigrv .tx{position:relative;z-index:2;padding:0 6vw;opacity:var(--o,0);transform:translateY(calc((1 - var(--o,0)) * 28px));color:#fff;text-shadow:0 6px 40px rgba(0,0,0,.5)}' +
    '.sigrv .tx small{display:block;font:700 13px/1 var(--B,system-ui,sans-serif);letter-spacing:.26em;text-transform:uppercase;color:var(--ac,#fff);margin-bottom:2.2vh}' +
    '.sigrv .tx h2{margin:0;font:var(--dw,800) clamp(44px,8vw,140px)/.92 var(--D,Georgia,serif);letter-spacing:-.04em;text-transform:none}' +
    '.sigrv .tx h2 em{font-style:italic;color:var(--ac,#fff)}' +
    '.sigrv .cap{position:absolute;left:max(16px,3vw);bottom:max(14px,2.6vh);z-index:2;font:600 11px/1 var(--B,system-ui,sans-serif);letter-spacing:.14em;text-transform:uppercase;color:#fff;opacity:.7}' +
    '.sigrv .go{position:absolute;right:max(16px,3vw);bottom:max(14px,2.6vh);z-index:2;display:flex;gap:8px;align-items:center;font:600 11px/1 var(--B,system-ui,sans-serif);letter-spacing:.2em;text-transform:uppercase;color:#fff;opacity:var(--g,1)}' +
    '.sigrv .go::after{content:"";width:1px;height:34px;background:#fff;animation:sigdrop 1.6s ease-in-out infinite;transform-origin:top}' +
    '@keyframes sigdrop{0%{transform:scaleY(0)}60%{transform:scaleY(1)}100%{transform:scaleY(1);opacity:0}}' +
    '@media(max-width:899px){.sigrv{height:210vh}}' +
    /* stacking cards (desktop) */
    '@media(min-width:900px){' +
    '.sigstack .cards{display:block!important;counter-reset:sc;padding-bottom:6vh}' +
    '.sigstack .card{counter-increment:sc;position:sticky;top:calc(10vh + var(--i,0) * 26px);display:grid!important;grid-template-columns:1fr 1fr!important;gap:3.5vw!important;align-items:center;min-height:58vh;margin:0 0 5vh!important;padding:3vw!important;border-radius:28px!important;background:var(--cb)!important;color:var(--ct)!important;border:0!important;box-shadow:0 -24px 60px rgba(0,0,0,.35)!important;transform-origin:top center;will-change:transform}' +
    '.sigstack .card:nth-child(4n+1){--cb:var(--ink2,#151517);--ct:var(--tx,#fff)}' +
    '.sigstack .card:nth-child(4n+2){--cb:var(--ac,#fff);--ct:var(--on,#000)}' +
    '.sigstack .card:nth-child(4n+3){--cb:var(--paper,#efe9dd);--ct:var(--ptx,#111)}' +
    '.sigstack .card:nth-child(4n+4){--cb:var(--ink,#0b0b0c);--ct:var(--tx,#fff)}' +
    '.sigstack .card .ph{order:2;margin:0!important;height:100%;max-height:50vh;border-radius:18px;overflow:hidden;aspect-ratio:auto!important}' +
    '.sigstack .card .ph img{width:100%;height:100%;object-fit:cover;aspect-ratio:auto!important;transform:none!important}' +
    '.sigstack .card>div{min-width:0}' +
    '.sigstack .card>div::before{content:counter(sc,decimal-leading-zero);display:block;font:700 13px/1 var(--B,system-ui,sans-serif);letter-spacing:.24em;opacity:.65;margin-bottom:2vh}' +
    '.sigstack .card h3{font:var(--dw,800) clamp(30px,3.8vw,62px)/1 var(--D,Georgia,serif)!important;letter-spacing:-.03em;margin:0 0 .35em!important;color:inherit!important}' +
    '.sigstack .card p{font-size:clamp(16px,1.35vw,21px)!important;line-height:1.55;opacity:.85;color:inherit!important;max-width:34ch}' +
    '.sigstack .card b{display:inline-block;margin-top:1.4vh;color:inherit!important;border-bottom:2px solid currentColor;padding-bottom:3px}' +
    '}' +
    /* headings rise */
    '.sigh{clip-path:inset(0 0 100% 0);transform:translateY(.35em);transition:clip-path .9s cubic-bezier(.2,.8,.2,1),transform .9s cubic-bezier(.2,.8,.2,1)}' +
    '.sigh.in{clip-path:inset(-12% -2% -12% -2%);transform:none}' +
    /* cursor ring + trail */
    '.sigcur{position:fixed;left:0;top:0;width:38px;height:38px;margin:-19px 0 0 -19px;border:1.5px solid var(--ac,#fff);border-radius:50%;pointer-events:none;z-index:9990;display:grid;place-items:center;font:700 10px/1 var(--B,system-ui,sans-serif);letter-spacing:.14em;color:var(--on,#000);transition:width .3s,height .3s,margin .3s,background .3s,opacity .3s;opacity:0}' +
    '.sigcur.on{opacity:1}.sigcur.big{width:84px;height:84px;margin:-42px 0 0 -42px;background:var(--ac,#fff)}' +
    '.sigt{position:absolute;width:clamp(120px,14vw,220px);aspect-ratio:3/4;object-fit:cover;border-radius:6px;pointer-events:none;z-index:0;transform:translate(-50%,-50%) scale(.6) rotate(var(--r));opacity:0;animation:sigtr 1.1s cubic-bezier(.2,.7,.2,1) forwards;box-shadow:0 20px 50px rgba(0,0,0,.4)}' +
    '@keyframes sigtr{15%{opacity:1;transform:translate(-50%,-50%) scale(1) rotate(var(--r))}70%{opacity:1}100%{opacity:0;transform:translate(-50%,-40%) scale(.85) rotate(var(--r))}}' +
    '.hero{position:relative}' +
    '.btn{will-change:transform}' +
    '.sigrc{transition:transform .5s cubic-bezier(.2,.8,.2,1),box-shadow .3s}' +
    '@media(prefers-reduced-motion:reduce){.sigc{display:none}.sigrv{height:auto}.sigrv .pin{position:relative;height:70vh}.sigrv .pic{clip-path:none}.sigrv .tx{opacity:1;transform:none}.sigh{clip-path:none;transform:none}}';
  d.head.appendChild(css);

  function ready(fn) { if (d.readyState !== 'loading') fn(); else d.addEventListener('DOMContentLoaded', fn); }

  ready(function () {
    var hero = $('.hero');
    if (!hero) { r.classList.remove('sigp'); return; }
    var ticks = [];
    function tick(fn) { ticks.push(fn); }

    /* ---------- 1. counting curtain ---------- */
    var key = 'sig:' + location.pathname;
    var seen = false; try { seen = !!sessionStorage.getItem(key); sessionStorage.setItem(key, '1'); } catch (e) {}
    function start() { r.classList.remove('sigp'); }
    if (reduce || seen) { start(); } else {
      var nm = (d.title || '').split(/\s[|\u2014\u00b7-]\s/)[0] || '';
      var cur = d.createElement('div'); cur.className = 'sigc'; cur.setAttribute('aria-hidden', 'true');
      cur.innerHTML = '<b>0</b><span>' + esc(nm) + '</span><i><s></s></i>';
      d.body.appendChild(cur);
      var cb = cur.firstChild, bar = cur.lastChild.firstChild, t0 = performance.now(), fin = false;
      var finish = function () { if (fin) return; fin = true; start(); cur.classList.add('done'); setTimeout(function () { cur.remove(); }, 1150); };
      (function c(now) {
        var t = Math.min(1, ((now || performance.now()) - t0) / 1100), n = Math.round((1 - Math.pow(1 - t, 3)) * 100);
        cb.textContent = n; bar.style.width = n + '%';
        if (t < 1) requestAnimationFrame(c); else setTimeout(finish, 150);
      })(t0);
      setTimeout(finish, 3500);
    }

    /* ---------- 2. pinned circle reveal ---------- */
    var svcImgs = $$('#services .ph img'), heroImg = $('.hshot img,.shot img', hero);
    var pick = svcImgs[1] || svcImgs[0] || heroImg;
    var sh2 = $('#services h2'), kick = $('.kick', hero);
    var rv = null, rvPin = null;
    if (pick && sh2) {
      rv = d.createElement('section'); rv.className = 'sigrv'; rv.setAttribute('aria-label', sh2.textContent.trim());
      var sample = pick.closest('figure') && $('figcaption', pick.closest('figure'));
      rv.innerHTML = '<div class="pin"><div class="pic"><img alt="" decoding="async"></div><div class="tx"><small></small><h2 class="D"></h2></div>' +
        (sample ? '<div class="cap">Sample photo</div>' : '') + '<div class="go" aria-hidden="true">Scroll</div></div>';
      var im = $('img', rv); im.src = pick.currentSrc || pick.src;
      $('small', rv).textContent = kick ? kick.textContent.replace(/^\d+\s*[\u2014-]\s*/, '') : '';
      $('h2', rv).innerHTML = sh2.innerHTML;
      var anchor = $('.tick,.v3rib', hero.parentNode) || hero;
      var after = anchor; while (after.nextElementSibling && /tick|v3rib/.test(after.nextElementSibling.className || '')) after = after.nextElementSibling;
      after.parentNode.insertBefore(rv, after.nextSibling);
      rvPin = $('.pin', rv);
    }

    /* ---------- 3. stacking service cards ---------- */
    var cards = $$('#services .cards .card'), stackOn = false;
    if (cards.length >= 3 && cards.length <= 6 && !reduce) {
      var sec = $('#services'); sec.classList.add('sigstack');
      cards.forEach(function (c, i) { c.style.setProperty('--i', i); });
      stackOn = true;
    }

    /* ---------- 4. headings rise ---------- */
    /* observe the heading's parent: the heading itself is fully clipped until it reveals, so it can never "intersect" */
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.sigh.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: 0, rootMargin: '0px 0px -12% 0px' });
    if (!reduce) $$('.sec h2').forEach(function (h) { if (h.closest('.sigrv')) return; var host = h.parentElement; if (!host) return; h.classList.add('sigh'); host.sigh = h; io.observe(host); });

    /* ---------- 5. cursor ring, trail, magnet, tilt (mouse devices only) ---------- */
    if (fine && !reduce) {
      var ring = d.createElement('div'); ring.className = 'sigcur'; d.body.appendChild(ring);
      var mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
      addEventListener('pointermove', function (e) { mx = e.clientX; my = e.clientY; ring.classList.add('on'); }, { passive: true });
      d.addEventListener('pointerleave', function () { ring.classList.remove('on'); });
      var labels = [['.btn,a.tel', 'GO'], ['#services .card', 'VIEW'], ['.chip', 'PICK']];
      d.addEventListener('pointerover', function (e) {
        var hit = null, i;
        for (i = 0; i < labels.length; i++) { var m = e.target.closest && e.target.closest(labels[i][0]); if (m) { hit = labels[i][1]; break; } }
        var lk = e.target.closest && e.target.closest('a,button');
        ring.classList.toggle('big', !!(hit || lk));
        ring.textContent = hit || '';
      });
      tick(function () { cx += (mx - cx) * 0.2; cy += (my - cy) * 0.2; ring.style.transform = 'translate(' + cx + 'px,' + cy + 'px)'; });

      /* image trail in the hero, from this page's own photos */
      var srcs = []; $$('img').forEach(function (i) { var s = i.currentSrc || i.src; if (s && srcs.indexOf(s) < 0 && !/logo|favicon|\.svg/.test(s)) srcs.push(s); });
      if (srcs.length >= 2) {
        srcs.forEach(function (s) { var i = new Image(); i.src = s; });
        var lx = null, ly = 0, k = 0;
        hero.addEventListener('pointermove', function (e) {
          if (lx === null) { lx = e.clientX; ly = e.clientY; return; }
          if (Math.hypot(e.clientX - lx, e.clientY - ly) > 110) {
            var rc = hero.getBoundingClientRect(), t = d.createElement('img');
            t.className = 'sigt'; t.alt = ''; t.src = srcs[k++ % srcs.length];
            t.style.left = (e.clientX - rc.left) + 'px'; t.style.top = (e.clientY - rc.top) + 'px'; t.style.setProperty('--r', (Math.random() * 16 - 8) + 'deg');
            hero.appendChild(t); setTimeout(function () { t.remove(); }, 1150); lx = e.clientX; ly = e.clientY;
          }
        });
      }
      /* magnetic buttons */
      $$('.hero .btn,.sec .btn,.book .btn').forEach(function (b) {
        b.addEventListener('pointermove', function (e) { var rc = b.getBoundingClientRect(); b.style.transform = 'translate(' + ((e.clientX - rc.left - rc.width / 2) * 0.22) + 'px,' + ((e.clientY - rc.top - rc.height / 2) * 0.3) + 'px)'; });
        b.addEventListener('pointerleave', function () { b.style.transform = ''; });
      });
      /* review card tilt */
      $$('.rc').forEach(function (c) {
        c.classList.add('sigrc');
        c.addEventListener('pointermove', function (e) { var rc = c.getBoundingClientRect(), x = (e.clientX - rc.left) / rc.width, y = (e.clientY - rc.top) / rc.height; c.style.transform = 'perspective(900px) rotateX(' + ((0.5 - y) * 7) + 'deg) rotateY(' + ((x - 0.5) * 9) + 'deg) translateY(-4px)'; });
        c.addEventListener('pointerleave', function () { c.style.transform = ''; });
      });
    }

    /* ---------- frame loop ---------- */
    var ribs = $$('.tick,.v3rib'), lastY = scrollY, vel = 0, skew = 0;
    function pin(el) { var rc = el.getBoundingClientRect(), span = rc.height - innerHeight; return span > 0 ? Math.min(1, Math.max(0, -rc.top / span)) : 0; }
    if (!reduce) {
      (function loop() {
        var y = scrollY; vel += ((y - lastY) - vel) * 0.15; lastY = y;
        if (rv && rvPin) {
          var p = pin(rv), e = Math.min(1, p * 1.5);
          rvPin.style.setProperty('--c', (6 + e * 76) + '%');
          rvPin.style.setProperty('--z', (1.3 - e * 0.3).toFixed(3));
          rvPin.style.setProperty('--o', Math.max(0, Math.min(1, (p - 0.5) * 4)).toFixed(2));
          rvPin.style.setProperty('--g', Math.max(0, 1 - p * 6).toFixed(2));
        }
        if (stackOn && wideMQ.matches) {
          for (var i = 0; i < cards.length; i++) {
            var c = cards[i], nx = cards[i + 1];
            if (!nx) { c.style.transform = ''; c.style.filter = ''; continue; }
            var a = nx.getBoundingClientRect(), b = c.getBoundingClientRect(), kk = Math.max(0, Math.min(1, 1 - (a.top - b.top) / b.height));
            c.style.transform = 'scale(' + (1 - kk * 0.06) + ')'; c.style.filter = 'brightness(' + (1 - kk * 0.25) + ')';
          }
        } else if (stackOn) { cards.forEach(function (c) { c.style.transform = ''; c.style.filter = ''; }); }
        skew += (Math.max(-8, Math.min(8, -vel * 0.18)) - skew) * 0.12;
        for (var j = 0; j < ribs.length; j++) ribs[j].style.transform = 'skewX(' + skew.toFixed(2) + 'deg)';
        for (var q = 0; q < ticks.length; q++) ticks[q](y, vel);
        requestAnimationFrame(loop);
      })();
    }
  });
})();
