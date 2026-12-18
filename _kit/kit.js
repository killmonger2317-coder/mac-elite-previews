/* Industry toolkit for client previews. <script src="../_kit/kit.js" data-industry="detailing|mechanic|appliance|lawn|tax" data-accent="#hex" data-font="Google Font"> */
(function () {
  var me = document.currentScript, ind = me.dataset.industry, kind = me.dataset.kind || ind, ac = me.dataset.accent || '#0891b2', font = me.dataset.font;
  var d = document, root = d.documentElement;
  // Personal touches for one owner: colors, logo, tagline, prices and photos.
  // Source: a link ending in #p=<base64url JSON> made by the Call Desk "Personalize" panel (kept for this tab),
  // or a baked <script id="brand-kit" type="application/json"> in the page. Fields: c{bg,surface,text,muted,accent,onAccent,classic}, l logo, lt logo has the name, t tagline, s [[name,detail,price]], ph [photos].
  var BK = null;
  (function () {
    var raw = null, m = location.hash.match(/[#&]p=([A-Za-z0-9_-]+)/);
    try { if (m) { raw = m[1]; sessionStorage.setItem('bk:' + location.pathname, raw); } else raw = sessionStorage.getItem('bk:' + location.pathname); } catch (e) { raw = m ? m[1] : null; }
    try {
      if (raw) { var b = atob(raw.replace(/-/g, '+').replace(/_/g, '/')), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); BK = JSON.parse(new TextDecoder().decode(u)); }
      else { var el = d.getElementById('brand-kit'); if (el) BK = JSON.parse(el.textContent); }
    } catch (e) { BK = null; }
    if (!BK || typeof BK !== 'object') { BK = null; return; }
    var hx = /^#[0-9a-f]{6}$/i, c = BK.c || {}, map = { bg: '--bg', surface: '--surface', text: '--text', muted: '--muted', accent: '--accent', onAccent: '--on-accent', classic: '--brand-classic' };
    Object.keys(map).forEach(function (k) { if (hx.test(c[k] || '')) root.style.setProperty(map[k], c[k]); });
    if (hx.test(c.accent || '')) ac = c.accent;
  })();
  function bkImg(s) { return typeof s === 'string' && /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+\/=]+$/.test(s) ? s : (typeof s === 'string' && /^[\w.\-\/]+\.(png|jpe?g|webp|svg)$/i.test(s) && s.indexOf('..') < 0 ? s : null); }
  if (BK) {
    var bkTxt = function (el, s) { if (el && typeof s === 'string' && s.trim()) el.textContent = s.trim().slice(0, 300); };
    var bkStyle = d.createElement('style');
    bkStyle.textContent = '.bk-logo{height:52px;width:auto;max-width:180px;object-fit:contain;vertical-align:middle;margin-right:12px}.brand:has(.bk-logo){display:inline-flex;align-items:center}.bk-only .bk-logo{height:48px;margin:0}.foot-brand .bk-logo{height:32px}' +
      '.bk-own{display:inline-block;font-size:12px;font-weight:600;letter-spacing:.04em;padding:5px 10px;border-radius:999px;background:color-mix(in srgb,var(--accent) 16%,var(--surface));color:var(--text);margin:-18px 0 22px}';
    d.head.appendChild(bkStyle);
    var bkDom = function () {
      var logo = bkImg(BK.l);
      if (logo) [].forEach.call(d.querySelectorAll('.brand,.foot-brand'), function (b) {
        if (b.querySelector('.bk-logo')) return;
        var im = d.createElement('img'); im.className = 'bk-logo'; im.src = logo; im.alt = BK.lt ? b.textContent.trim() : '';
        if (BK.lt && b.classList.contains('brand')) { b.setAttribute('aria-label', b.textContent.trim()); b.textContent = ''; b.classList.add('bk-only'); }
        b.insertBefore(im, b.firstChild);
      });
      bkTxt(d.querySelector('.hero .lede'), BK.t);
      var ph = (BK.ph || []).map(bkImg).filter(Boolean).slice(0, 6), hi = d.querySelector('.hero-img img');
      if (ph.length && hi) { hi.src = ph[0]; hi.alt = 'Photo of our work'; var cap = d.querySelector('.hero-img figcaption i'); if (cap) cap.textContent = 'Your photo'; }
      return ph;
    };
    if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', bkDom); else bkDom();
    // Prices and gallery are built by sections.js, so patch them once everything has run.
    addEventListener('load', function () {
      var ph = (BK.ph || []).map(bkImg).filter(Boolean).slice(0, 6), w = d.getElementById('work');
      if (ph.length && w) {
        var ba = w.querySelector('.sx-ba'); if (ba) ba.remove();
        var g = w.querySelector('.sx-gal'), tg = w.querySelector('.sx-tag');
        if (tg) { tg.className = 'bk-own'; tg.textContent = 'Photos from your page · we only publish with your OK'; }
        if (g) g.innerHTML = ph.map(function (s) { return '<figure style="opacity:1;transform:none"><img src="' + s + '" alt="Photo of our work"></figure>'; }).join('');
      }
      var rows = (BK.s || []).filter(function (r) { return r && r[0]; }).slice(0, 12);
      if (!rows.length) return;
      var pr = d.getElementById('pricing');
      if (!pr) { pr = d.createElement('section'); pr.id = 'pricing'; pr.innerHTML = '<div class="wrap"><h2>Services &amp; prices</h2></div>'; var sv = d.getElementById('services'); if (sv && sv.parentNode) sv.parentNode.insertBefore(pr, sv.nextSibling); else (d.querySelector('main') || d.body).appendChild(pr); }
      var wr = pr.querySelector('.wrap') || pr, h2 = wr.querySelector('h2');
      [].slice.call(wr.children).forEach(function (ch) { if (ch !== h2) ch.remove(); });
      var tag = d.createElement('span'); tag.className = 'bk-own'; tag.textContent = 'Your services, from your page'; wr.appendChild(tag);
      var list = d.createElement('div'); list.className = 'sx-plist';
      rows.forEach(function (r) {
        var it = d.createElement('div'), sp = d.createElement('span'), bb = d.createElement('b'), sm = d.createElement('small'), em = d.createElement('em');
        it.className = 'sx-pi'; bb.textContent = String(r[0]).slice(0, 80); sm.textContent = String(r[1] || '').slice(0, 140); em.textContent = String(r[2] || 'Call for price').slice(0, 40);
        sp.appendChild(bb); if (r[1]) sp.appendChild(sm); it.appendChild(sp); it.appendChild(em); list.appendChild(it);
      });
      wr.appendChild(list);
      var act = d.createElement('div'); act.className = 'actions'; act.style.marginTop = '20px'; act.innerHTML = '<a class="btn" href="#book">Book now</a>'; if (d.getElementById('book')) wr.appendChild(act);
    });
  }
  root.style.setProperty('--kit-ac', ac);
  // Logo badge on the hero photo, so the picture reads as theirs. Uses the owner's real logo when the
  // Call Desk added one (.bk-logo), otherwise the page's own logo mark. Runs after the brand-kit logo is in.
  (function () {
    var st = d.createElement('style');
    st.textContent = '.hero-badge{position:absolute;z-index:3;top:16px;left:16px;display:grid;place-items:center;padding:8px;border-radius:18px;background:color-mix(in srgb,var(--bg) 88%,transparent);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);box-shadow:0 10px 30px rgba(0,0,0,.3);line-height:0}' +
      '.hero-badge img,.hero-badge svg{height:64px;width:auto;max-width:150px;margin:0;object-fit:contain}@media (max-width:860px){.hero-badge img,.hero-badge svg{height:48px}}';
    d.head.appendChild(st);
    function badge() {
      var fig = d.querySelector('.hero-img'); if (!fig || fig.querySelector('.hero-badge')) return;
      var src = d.querySelector('.brand .bk-logo') || d.querySelector('.brand svg.logo, .brand img.logo'); if (!src) return;
      var b = d.createElement('span'), c = src.cloneNode(true); b.className = 'hero-badge'; b.setAttribute('aria-hidden', 'true');
      c.removeAttribute('class'); b.appendChild(c); fig.appendChild(b);
    }
    if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', badge); else badge();
  })();
  // sections.js (fuller page: work, reviews, FAQ) must run before fx.js, which splits headings and builds the marquee.
  ['sections', 'fx'].forEach(function (n) {
    if (d.querySelector('script[src$="/_kit/' + n + '.js"]')) return;
    var s = d.createElement('script'); s.src = '../_kit/' + n + '.js'; s.async = false; d.head.appendChild(s);
  });
  if (font) {
    var l = d.createElement('link'); l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=' + font.replace(/ /g, '+') + '&display=swap';
    d.head.appendChild(l); root.style.setProperty('--kit-font', "'" + font + "'");
    root.classList.add('kit-font');
  }
  // Look switch: "Bold" is the page as designed; "Classic" is a white, calmer version for owners who want plain.
  // A link ending in ?look=classic opens the white version. The choice is remembered on this device.
  (function () {
    var KEY = 'mac-look', saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) {}
    var q = (location.search.match(/[?&]look=(classic|bold)\b/) || [])[1];
    var acc = (getComputedStyle(root).getPropertyValue('--accent') || ac).trim();
    function rgb(h) { h = h.replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); var n = parseInt(h, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
    function lum(c) { return c.map(function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }).reduce(function (s, v, i) { return s + v * [.2126, .7152, .0722][i]; }, 0); }
    function hex(c) { return '#' + c.map(function (v) { return ('0' + Math.round(v).toString(16)).slice(-2); }).join(''); }
    // Darken the brand color until it reads on white (contrast 4.5:1), so buttons and links stay legible.
    // A page can name its own white-version color (--brand-classic), e.g. a navy from the logo when the bold color is gold.
    var pick = getComputedStyle(root).getPropertyValue('--brand-classic').trim() || acc;
    var dark = /^#[0-9a-f]{3,6}$/i.test(pick) ? rgb(pick) : rgb('#0891b2'), guard = 0;
    while ((1.05 / (lum(dark) + .05)) < 4.5 && guard++ < 40) dark = dark.map(function (v) { return v * .92; });
    root.style.setProperty('--classic-accent', hex(dark));
    var bar = d.querySelector('.demo'), sw;
    function apply(l) {
      root.dataset.look = l;
      root.style.setProperty('--kit-ac', l === 'classic' ? hex(dark) : ac);
      if (sw) [].forEach.call(sw.querySelectorAll('button[data-look]'), function (b) { b.setAttribute('aria-pressed', b.dataset.look === l); });
    }
    if (bar) {
      sw = d.createElement('span'); sw.className = 'look-sw'; sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', 'Page style');
      sw.innerHTML = '<span>Style</span><button type="button" data-look="bold">Bold</button><button type="button" data-look="classic">Classic</button>';
      sw.addEventListener('click', function (e) { var b = e.target.closest('button[data-look]'); if (!b) return; apply(b.dataset.look); try { localStorage.setItem(KEY, b.dataset.look); } catch (er) {} });
      bar.appendChild(sw);
    }
    apply(q || saved || 'bold');
  })();
  // Español switch (English / Español) lives in lang.js, shared with hand-built previews that don't use this kit.
  (function () { var s = d.createElement('script'); s.src = '../_kit/lang.js'; s.async = false; d.head.appendChild(s); })();
  var og = d.querySelector('meta[property="og:title"]'), name = og ? og.content : d.title.split('|')[0].trim();
  var tel = d.querySelector('a[href^="tel:"]'), phone = tel ? tel.getAttribute('href').slice(4) : '';
  var host = d.getElementById('tool'); if (!host) return;
  // Food previews (taqueria, bakery, ice cream) get an order-ahead menu instead of a quote form.
  if (ind === 'food') { var fs = d.createElement('script'); fs.src = '../_kit/food.js'; fs.async = false; d.head.appendChild(fs); return; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function chips(nm, arr, multi) { return '<div class="kit-chips">' + arr.map(function (a, i) { return '<label><input type="' + (multi ? 'checkbox' : 'radio') + '" name="' + nm + '" value="' + esc(a) + '"' + (!multi && i === 0 ? ' checked' : '') + '><span>' + esc(a) + '</span></label>'; }).join('') + '</div>'; }
  var CC = {
    detailing: { eyebrow: 'Build your detail', h: 'Pick your vehicle and package.', p: 'Choose what you need and send it straight to ' + name + '. You get a real quote back by text.',
      f: '<b>Vehicle</b>' + chips('veh', ['Car / sedan', 'Small SUV', 'Large SUV / minivan', 'Truck']) + '<b>Package</b>' + chips('pkg', ['Exterior wash & wax', 'Interior deep clean', 'Full detail (inside + out)', 'Paint correction / ceramic']) + '<b>Extras</b>' + chips('ext', ['Pet hair', 'Stain removal', 'Headlight restore', 'Engine bay'], 1) + '<b>Where should we come?</b><input name="where" placeholder="Neighborhood or ZIP">',
      msg: function (v) { return 'Hi ' + name + ', I\'d like a quote: ' + v.pkg + ' for my ' + v.veh.toLowerCase() + (v.ext ? ' + ' + v.ext : '') + (v.where ? '. Location: ' + v.where : '') + '.'; } },
    mechanic: { eyebrow: 'What\'s it doing?', h: 'Tell us the symptom. We\'ll bring the fix.', p: 'Pick what you\'re noticing and send it to ' + name + '. Knowing the car and the symptom up front means the right parts on the first trip.',
      f: '<b>Symptom</b>' + chips('sym', ['Won\'t start / clicking', 'Check engine light', 'Brakes squeal or grind', 'Dead battery', 'Overheating', 'Strange noise', 'Routine service']) + '<b>Your car</b><div class="kit-row"><input name="yr" placeholder="Year" inputmode="numeric"><input name="mk" placeholder="Make"><input name="md" placeholder="Model"></div><b>Is it drivable?</b>' + chips('drv', ['Yes, it drives', 'No, it\'s stuck']) + '<b>Where is it?</b><input name="where" placeholder="Address, cross streets or ZIP">',
      msg: function (v) { return 'Hi ' + name + ', ' + ([v.yr, v.mk, v.md].filter(Boolean).join(' ') || 'my car') + ': ' + v.sym + '. ' + v.drv + '.' + (v.where ? ' Location: ' + v.where : ''); } },
    appliance: { eyebrow: 'Book a repair', h: 'Which appliance is acting up?', p: 'Pick the appliance, brand and problem so ' + name + ' can bring the likely parts on the first visit.',
      f: '<b>Appliance</b>' + chips('app', ['Washer', 'Dryer', 'Refrigerator', 'Oven / range', 'Dishwasher', 'Microwave', 'Freezer / ice maker']) + '<b>Brand</b>' + chips('br', ['Whirlpool', 'GE', 'Samsung', 'LG', 'Maytag', 'Frigidaire', 'KitchenAid', 'Bosch', 'Other']) + '<b>What\'s happening?</b><input name="prob" placeholder="e.g. not draining, not cooling, error code">',
      msg: function (v) { return 'Hi ' + name + ', my ' + v.br + ' ' + v.app.toLowerCase() + ' needs repair' + (v.prob ? ': ' + v.prob : '') + '. When can you come out?'; } },
    lawn: { eyebrow: 'Free quote', h: 'See what your yard needs.', p: 'Choose your services and yard size. ' + name + ' will text back a price.',
      f: '<b>Services</b>' + chips('svc', ['Weekly mowing', 'Bi-weekly mowing', 'Spring / fall cleanup', 'Mulch & beds', 'Leaf removal', 'Shrub & hedge trimming', 'Snow removal'], 1) + '<b>Yard size</b>' + chips('yd', ['Small (under 1/4 acre)', 'Medium (1/4 to 1/2 acre)', 'Large (1/2 acre+)', 'Not sure']) + '<b>Address</b><input name="where" placeholder="Street address">',
      msg: function (v) { return 'Hi ' + name + ', I\'d like a quote for ' + (v.svc || 'lawn care') + '. Yard: ' + v.yd + '.' + (v.where ? ' Address: ' + v.where : ''); } },
    tax: { eyebrow: 'Get ready to file', h: 'Your personal document checklist.', p: 'Tick what applies and we\'ll list what to bring to your appointment with ' + name + '.',
      f: '<b>This year, I…</b>' + chips('sit', ['Had a W-2 job', 'Was self-employed / 1099', 'Own a home', 'Have kids or dependents', 'Paid for college', 'Sold stocks or crypto', 'Have rental property', 'Had marketplace health coverage'], 1) + '<div class="kit-list" aria-live="polite"></div><div class="kit-count"></div>',
      msg: function (v) { return 'Hi ' + name + ', I\'d like to book a tax appointment. My situation: ' + (v.sit || 'W-2 only') + '.'; } },
    wtint: { eyebrow: 'Build your quote', h: 'Pick your vehicle and shade.', p: 'Choose what you want tinted and send it to ' + name + '. You get a price back by text.',
      f: '<b>Vehicle</b>' + chips('veh', ['Car / sedan', 'Coupe', 'SUV', 'Truck', 'Van']) + '<b>What to tint</b>' + chips('svc', ['Full tint (sides + back)', 'Front two windows', 'Windshield strip', 'Sunroof', 'Ceramic tint upgrade', 'Tint removal'], 1) + '<b>Shade</b>' + chips('sh', ['Not sure, help me pick', 'Light', 'Medium', 'Dark (where legal)']) + '<b>Year, make and model</b><input name="car" placeholder="e.g. 2019 Honda Accord">',
      msg: function (v) { return 'Hi ' + name + ', I\'d like a tint quote for my ' + (v.car || v.veh.toLowerCase()) + ': ' + (v.svc || 'full tint') + '. Shade: ' + v.sh + '.'; } },
    audio: { eyebrow: 'Build your system', h: 'What do you want to hear?', p: 'Pick the parts you want and your budget, then send it to ' + name + '. You get a price back by text.',
      f: '<b>What do you want?</b>' + chips('svc', ['Head unit / CarPlay', 'Speakers', 'Amp + subwoofer', 'Custom sub box', 'Backup camera', 'Remote start', 'Sound deadening'], 1) + '<b>Budget</b>' + chips('bud', ['Under $300', '$300 to $700', '$700 to $1,500', '$1,500+', 'Not sure']) + '<b>Year, make and model</b><input name="car" placeholder="e.g. 2017 Chevy Silverado">',
      msg: function (v) { return 'Hi ' + name + ', I\'d like a quote for my ' + (v.car || 'car') + ': ' + (v.svc || 'a new stereo') + '. Budget: ' + v.bud + '.'; } },
    tint: { eyebrow: 'Build your quote', h: 'Tint, audio or both?', p: 'Pick your vehicle and what you want done, then send it to ' + name + '. You get a price back by text.',
      f: '<b>Vehicle</b>' + chips('veh', ['Car / sedan', 'Coupe', 'SUV', 'Truck', 'Van']) + '<b>Services</b>' + chips('svc', ['Full tint (sides + back)', 'Front two windows', 'Windshield strip', 'Ceramic tint upgrade', 'Tint removal', 'Head unit / CarPlay', 'Speakers', 'Amp + subwoofer', 'Backup camera', 'Remote start'], 1) + '<b>Tint shade</b>' + chips('sh', ['Not sure, help me pick', 'Light', 'Medium', 'Dark (where legal)']) + '<b>Year, make and model</b><input name="car" placeholder="e.g. 2019 Honda Accord">',
      msg: function (v) { return 'Hi ' + name + ', I\'d like a quote for my ' + (v.car || v.veh.toLowerCase()) + ': ' + (v.svc || 'window tint') + (/tint/i.test(v.svc || 'tint') ? '. Shade: ' + v.sh : '') + '.'; } },
    handyman: { eyebrow: 'Get a quote', h: 'Tell us what needs fixing.', p: 'Pick the jobs and send them to ' + name + '. A clear list up front means an accurate quote and the right tools on the first visit.',
      f: '<b>Jobs</b>' + chips('job', ['Drywall & paint', 'Doors & windows', 'Plumbing fixtures', 'Electrical fixtures', 'Deck & fence', 'Flooring & tile', 'Mounting & assembly', 'Gutters & exterior'], 1) + '<b>How big is it?</b>' + chips('sz', ['Small, under 2 hours', 'Half day', 'Full day or more', 'Not sure']) + '<b>Where is the job?</b><input name="where" placeholder="Address or ZIP">',
      msg: function (v) { return 'Hi ' + name + ', I need help with: ' + (v.job || 'a repair') + '. Size: ' + v.sz + '.' + (v.where ? ' Location: ' + v.where : ''); } },
    tree: { eyebrow: 'Free estimate', h: 'Trees too close, too big or down?', p: 'Tell ' + name + ' what you are dealing with and how soon. Photos help, and you can text them after you send this.',
      f: '<b>What do you need?</b>' + chips('svc', ['Tree removal', 'Trimming & pruning', 'Stump grinding', 'Storm damage', 'Landscaping & cleanup'], 1) + '<b>How soon?</b>' + chips('ur', ['Not urgent', 'This week', 'Emergency, today']) + '<b>Address</b><input name="where" placeholder="Street address or ZIP">',
      msg: function (v) { return 'Hi ' + name + ', I need an estimate for: ' + (v.svc || 'tree work') + '. Timing: ' + v.ur + '.' + (v.where ? ' Address: ' + v.where : ''); } },
    roofing: { eyebrow: 'Free inspection', h: 'Know what is up there.', p: 'Tell ' + name + ' what you are seeing and how old the roof is. You get a straight answer on repair versus replace.',
      f: '<b>What is going on?</b>' + chips('svc', ['Leak', 'Storm or hail damage', 'Missing shingles', 'Full replacement quote', 'Gutters', 'Just an inspection']) + '<b>Roof age</b>' + chips('age', ['Under 10 years', '10 to 20 years', '20+ years', 'Not sure']) + '<b>Address</b><input name="where" placeholder="Street address or ZIP">',
      msg: function (v) { return 'Hi ' + name + ', I need a roof inspection or estimate: ' + v.svc + '. Roof age: ' + v.age + '.' + (v.where ? ' Address: ' + v.where : ''); } },
    tire: { eyebrow: 'Find your tires', h: 'Tell us your size. We\'ll have them ready.', p: 'Pick what you need and send it to ' + name + '. Your tire size is on the side of the tire, like 225/65R17.',
      f: '<b>What do you need?</b>' + chips('svc', ['New tires', 'Used tires', 'Flat repair', 'Mount & balance', 'Rotation', 'Alignment', 'Rims / wheels'], 1) + '<b>How many?</b>' + chips('qty', ['4 tires', '2 tires', '1 tire', 'Not sure']) + '<b>Tire size or vehicle</b><input name="size" placeholder="e.g. 225/65R17 or 2015 Honda Accord">',
      msg: function (v) { return 'Hi ' + name + ', I need ' + (v.svc || 'tires') + '. ' + v.qty + '.' + (v.size ? ' Size / vehicle: ' + v.size : ''); } },
    body: { eyebrow: 'Free estimate', h: 'Show us the damage.', p: 'Tell ' + name + ' what happened, then text photos after you send this. You get an estimate back, and we can work with your insurance.',
      f: '<b>What happened?</b>' + chips('dmg', ['Collision damage', 'Dents & dings', 'Scratches / paint', 'Bumper repair', 'Frame damage', 'Full repaint'], 1) + '<b>Insurance?</b>' + chips('ins', ['Going through insurance', 'Paying myself', 'Not sure yet']) + '<b>Year, make and model</b><input name="car" placeholder="e.g. 2019 Nissan Altima">',
      msg: function (v) { return 'Hi ' + name + ', I need an estimate for my ' + (v.car || 'car') + ': ' + (v.dmg || 'body damage') + '. ' + v.ins + '.'; } },
    coatings: { eyebrow: 'Free estimate', h: 'Pick your space and finish.', p: 'Choose the space and the look you want. ' + name + ' will text back a price.',
      f: '<b>Space</b>' + chips('sp', ['2-car garage', '1-car garage', '3-car garage', 'Basement', 'Patio or porch', 'Shop / commercial']) + '<b>Finish</b>' + chips('fin', ['Flake', 'Solid color', 'Metallic', 'Not sure']) + '<b>Floor condition</b>' + chips('cond', ['Good shape', 'Some cracks', 'Old coating to remove']) + '<b>ZIP code</b><input name="where" placeholder="ZIP">',
      msg: function (v) { return 'Hi ' + name + ', I would like a price to coat my ' + v.sp.toLowerCase() + '. Finish: ' + v.fin + '. Condition: ' + v.cond.toLowerCase() + '.' + (v.where ? ' ZIP: ' + v.where : ''); } },
    cleaning: { eyebrow: 'Get a price', h: 'Tell us about your space.', p: 'Choose the space, the type of clean and how often. ' + name + ' will text back a price.',
      f: '<b>Space</b>' + chips('sp', ['House', 'Apartment', 'Move-out', 'Airbnb / rental', 'Office']) + '<b>Type of clean</b>' + chips('ty', ['Standard clean', 'Deep clean', 'Move-in / move-out']) + '<b>How often?</b>' + chips('fr', ['One time', 'Weekly', 'Every 2 weeks', 'Monthly']) + '<b>ZIP code</b><input name="where" placeholder="ZIP">',
      msg: function (v) { return 'Hi ' + name + ', I would like a price for a ' + v.ty.toLowerCase() + ' of my ' + v.sp.toLowerCase() + ', ' + v.fr.toLowerCase() + '.' + (v.where ? ' ZIP: ' + v.where : ''); } },
    carpet: { eyebrow: 'Price builder', h: 'Count your rooms. See a sample price.', p: 'Pick how many rooms and any extras. You see a sample estimate now, and ' + name + ' texts back your real price.',
      f: '<b>How many rooms?</b><div class="kit-step"><button type="button" data-d="-1" aria-label="Fewer rooms">−</button><input name="rooms" type="number" min="1" max="12" value="3" inputmode="numeric" aria-label="Rooms"><button type="button" data-d="1" aria-label="More rooms">+</button></div>' +
        '<b>Stairs</b>' + chips('st', ['No stairs', '1 flight', '2 flights']) + '<b>Extras</b>' + chips('ext', ['Pet stain & odor', 'Carpet protector', 'Sofa or sectional'], 1) + '<b>ZIP code</b><input name="where" placeholder="ZIP">' +
        '<div class="kit-est"><span>Sample estimate</span><strong data-est>$135</strong><small>Sample prices: $45 a room, $129 minimum, stairs $40 a flight, pet treatment +$20 a room, protector +$15 a room, sofa $99. ' + name + ' sets the real prices.</small></div>',
      msg: function (v) { return 'Hi ' + name + ', I would like carpet cleaning for ' + v.rooms + ' room' + (v.rooms == 1 ? '' : 's') + (v.st && v.st !== 'No stairs' ? ' + ' + v.st + ' of stairs' : '') + (v.ext ? ', plus ' + v.ext.toLowerCase() : '') + '.' + (v.where ? ' ZIP: ' + v.where : ''); } },
    junk: { eyebrow: 'Price by the load', h: 'How much is going?', p: 'Pick about how much of the truck your stuff will fill. You get the price on site before we load.',
      f: '<b>About how much?</b>' + chips('ld', ['Single item', '1/4 truck', '1/2 truck', '3/4 truck', 'Full truck']) + '<b>What is it?</b>' + chips('it', ['Furniture', 'Mattress', 'Appliances', 'Yard waste', 'Construction debris', 'Whole cleanout'], 1) + '<b>When?</b>' + chips('wh', ['Today', 'This week', 'Just pricing it out']) + '<b>Where?</b><input name="where" placeholder="Address or ZIP">',
      msg: function (v) { return 'Hi ' + name + ', I need a junk pickup: about ' + v.ld.toLowerCase() + (v.it ? ' (' + v.it.toLowerCase() + ')' : '') + '. When: ' + v.wh.toLowerCase() + '.' + (v.where ? ' Location: ' + v.where : ''); } },
    concrete: { eyebrow: 'Free estimate', h: 'Tell us about the project.', p: 'Pick the project and rough size and send it to ' + name + '. We set a time to measure and give you a written price.',
      f: '<b>Project</b>' + chips('pj', ['Driveway', 'Patio', 'Sidewalk', 'Garage floor', 'Steps', 'Crack repair']) + '<b>New or replace?</b>' + chips('nw', ['New pour', 'Tear out and replace', 'Repair']) + '<b>Rough size</b>' + chips('sz', ['Small (under 200 sq ft)', 'Medium (200 to 600 sq ft)', 'Large (600+ sq ft)', 'Not sure']) + '<b>Where?</b><input name="where" placeholder="Address or ZIP">',
      msg: function (v) { return 'Hi ' + name + ', I would like an estimate for a ' + v.pj.toLowerCase() + ': ' + v.nw.toLowerCase() + ', ' + v.sz.toLowerCase() + '.' + (v.where ? ' Location: ' + v.where : ''); } },
    heavy: { eyebrow: 'Truck down?', h: 'Tell us what it is doing.', p: 'Pick the problem and where the truck is. ' + name + ' gets right back to you.',
      f: '<b>Problem</b>' + chips('sym', ['Air brakes / air leak', 'Won\'t start', 'Lights or wiring', 'Engine warning', 'Tires', 'PM service', 'DOT inspection']) + '<b>Vehicle</b>' + chips('veh', ['Semi tractor', 'Trailer', 'Box truck', 'Other']) + '<b>Where is it?</b>' + chips('loc', ['At your shop', 'Roadside', 'At my yard']) + '<input name="where" placeholder="Address, mile marker or ZIP">',
      msg: function (v) { return 'Hi ' + name + ', my ' + v.veh.toLowerCase() + ' has a problem: ' + v.sym.toLowerCase() + '. It is ' + v.loc.toLowerCase().replace('your shop', 'your shop (I can bring it)') + '.' + (v.where ? ' Location: ' + v.where : ''); } }
  };
  var C = CC[kind] || CC[ind];
  if (!C) return;
  host.innerHTML = '<div class="kit-wrap"><div class="kit-head"><span>' + C.eyebrow + '</span><h2>' + C.h + '</h2><p>' + esc(C.p) + '</p></div><form class="kit-form">' + C.f +
    '<div class="kit-out"><p class="kit-msg"></p><div class="kit-actions"><a class="kit-btn" data-sms>Text this to ' + esc(name) + '</a>' + (phone ? '<a class="kit-btn ghost" href="tel:' + phone + '">Or call</a>' : '') + '</div></div></form></div>';
  var form = host.querySelector('form'), msgEl = host.querySelector('.kit-msg'), sms = host.querySelector('[data-sms]');
  var DOCS = { 'Had a W-2 job': ['W-2 from each employer'], 'Was self-employed / 1099': ['1099-NEC / 1099-K forms', 'Income and expense records', 'Mileage log if you drove for work'], 'Own a home': ['Form 1098 (mortgage interest)', 'Property tax statement'], 'Have kids or dependents': ['Social Security numbers and birth dates for dependents', 'Childcare provider name, address and tax ID'], 'Paid for college': ['Form 1098-T', 'Student loan interest (1098-E)'], 'Sold stocks or crypto': ['Form 1099-B or exchange gain/loss report'], 'Have rental property': ['Rent received and expense records'], 'Had marketplace health coverage': ['Form 1095-A'] };
  function read() {
    var v = {};
    Array.prototype.forEach.call(form.elements, function (e) {
      if (!e.name || ((e.type === 'radio' || e.type === 'checkbox') && !e.checked) || !e.value) return;
      v[e.name] = v[e.name] ? v[e.name] + ', ' + e.value : e.value;
    });
    return v;
  }
  function upd() {
    var v = read(), m = (window.MAC_ES && window.MAC_ES.on && (window.MAC_ES.msg(kind, v) || (CC[kind] ? null : window.MAC_ES.msg(ind, v)))) || C.msg(v);
    msgEl.textContent = '“' + m + '”';
    if (phone) sms.href = 'sms:' + phone + '?&body=' + encodeURIComponent(m);
    if (kind === 'carpet') {
      var r = Math.max(1, Math.min(12, parseInt(v.rooms, 10) || 1)), ex = v.ext || '', t = r * 45;
      t += ({ '1 flight': 40, '2 flights': 80 })[v.st] || 0;
      if (/Pet/.test(ex)) t += 20 * r; if (/protector/.test(ex)) t += 15 * r; if (/Sofa/.test(ex)) t += 99;
      host.querySelector('[data-est]').textContent = '$' + Math.max(129, t);
    }
    if (ind === 'tax') {
      var items = ['Photo ID for you (and spouse)', 'Social Security cards or numbers', 'Last year\'s tax return', 'Bank account and routing number for direct deposit'];
      (v.sit ? v.sit.split(', ') : []).forEach(function (k) { items = items.concat(DOCS[k] || []); });
      host.querySelector('.kit-list').innerHTML = '<b>Bring these:</b><ul>' + items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>';
      var now = new Date(), y = (now.getMonth() > 3 || (now.getMonth() === 3 && now.getDate() > 15)) ? now.getFullYear() + 1 : now.getFullYear();
      host.querySelector('.kit-count').innerHTML = '<strong>' + Math.ceil((new Date(y, 3, 15) - now) / 864e5) + '</strong> days until the April 15, ' + y + ' filing deadline. Book early and skip the rush.';
    }
  }
  [].forEach.call(host.querySelectorAll('.kit-step button'), function (bt) { bt.addEventListener('click', function () { var i = host.querySelector('[name=rooms]'); i.value = Math.max(1, Math.min(12, (parseInt(i.value, 10) || 1) + +bt.dataset.d)); upd(); }); });
  form.addEventListener('input', upd); form.addEventListener('change', upd); form.addEventListener('submit', function (e) { e.preventDefault(); });
  upd();
})();
