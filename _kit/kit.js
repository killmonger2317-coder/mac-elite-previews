/* Industry toolkit for client previews. <script src="../_kit/kit.js" data-industry="detailing|mechanic|appliance|lawn|tax" data-accent="#hex" data-font="Google Font"> */
(function () {
  var me = document.currentScript, ind = me.dataset.industry, ac = me.dataset.accent || '#0891b2', font = me.dataset.font;
  var d = document, root = d.documentElement;
  root.style.setProperty('--kit-ac', ac);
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
      if (sw) [].forEach.call(sw.querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', b.dataset.look === l); });
    }
    if (bar) {
      sw = d.createElement('span'); sw.className = 'look-sw'; sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', 'Page style');
      sw.innerHTML = '<span>Style</span><button type="button" data-look="bold">Bold</button><button type="button" data-look="classic">Classic</button>';
      sw.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; apply(b.dataset.look); try { localStorage.setItem(KEY, b.dataset.look); } catch (er) {} });
      bar.appendChild(sw);
    }
    apply(q || saved || 'bold');
  })();
  var og = d.querySelector('meta[property="og:title"]'), name = og ? og.content : d.title.split('|')[0].trim();
  var tel = d.querySelector('a[href^="tel:"]'), phone = tel ? tel.getAttribute('href').slice(4) : '';
  var host = d.getElementById('tool'); if (!host) return;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function chips(nm, arr, multi) { return '<div class="kit-chips">' + arr.map(function (a, i) { return '<label><input type="' + (multi ? 'checkbox' : 'radio') + '" name="' + nm + '" value="' + esc(a) + '"' + (!multi && i === 0 ? ' checked' : '') + '><span>' + esc(a) + '</span></label>'; }).join('') + '</div>'; }
  var C = {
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
    handyman: { eyebrow: 'Get a quote', h: 'Tell us what needs fixing.', p: 'Pick the jobs and send them to ' + name + '. A clear list up front means an accurate quote and the right tools on the first visit.',
      f: '<b>Jobs</b>' + chips('job', ['Drywall & paint', 'Doors & windows', 'Plumbing fixtures', 'Electrical fixtures', 'Deck & fence', 'Flooring & tile', 'Mounting & assembly', 'Gutters & exterior'], 1) + '<b>How big is it?</b>' + chips('sz', ['Small, under 2 hours', 'Half day', 'Full day or more', 'Not sure']) + '<b>Where is the job?</b><input name="where" placeholder="Address or ZIP">',
      msg: function (v) { return 'Hi ' + name + ', I need help with: ' + (v.job || 'a repair') + '. Size: ' + v.sz + '.' + (v.where ? ' Location: ' + v.where : ''); } },
    tree: { eyebrow: 'Free estimate', h: 'Trees too close, too big or down?', p: 'Tell ' + name + ' what you are dealing with and how soon. Photos help, and you can text them after you send this.',
      f: '<b>What do you need?</b>' + chips('svc', ['Tree removal', 'Trimming & pruning', 'Stump grinding', 'Storm damage', 'Landscaping & cleanup'], 1) + '<b>How soon?</b>' + chips('ur', ['Not urgent', 'This week', 'Emergency, today']) + '<b>Address</b><input name="where" placeholder="Street address or ZIP">',
      msg: function (v) { return 'Hi ' + name + ', I need an estimate for: ' + (v.svc || 'tree work') + '. Timing: ' + v.ur + '.' + (v.where ? ' Address: ' + v.where : ''); } },
    roofing: { eyebrow: 'Free inspection', h: 'Know what is up there.', p: 'Tell ' + name + ' what you are seeing and how old the roof is. You get a straight answer on repair versus replace.',
      f: '<b>What is going on?</b>' + chips('svc', ['Leak', 'Storm or hail damage', 'Missing shingles', 'Full replacement quote', 'Gutters', 'Just an inspection']) + '<b>Roof age</b>' + chips('age', ['Under 10 years', '10 to 20 years', '20+ years', 'Not sure']) + '<b>Address</b><input name="where" placeholder="Street address or ZIP">',
      msg: function (v) { return 'Hi ' + name + ', I need a roof inspection or estimate: ' + v.svc + '. Roof age: ' + v.age + '.' + (v.where ? ' Address: ' + v.where : ''); } },
    cleaning: { eyebrow: 'Get a price', h: 'Tell us about your space.', p: 'Choose the space, the type of clean and how often. ' + name + ' will text back a price.',
      f: '<b>Space</b>' + chips('sp', ['House', 'Apartment', 'Move-out', 'Airbnb / rental', 'Office']) + '<b>Type of clean</b>' + chips('ty', ['Standard clean', 'Deep clean', 'Move-in / move-out']) + '<b>How often?</b>' + chips('fr', ['One time', 'Weekly', 'Every 2 weeks', 'Monthly']) + '<b>ZIP code</b><input name="where" placeholder="ZIP">',
      msg: function (v) { return 'Hi ' + name + ', I would like a price for a ' + v.ty.toLowerCase() + ' of my ' + v.sp.toLowerCase() + ', ' + v.fr.toLowerCase() + '.' + (v.where ? ' ZIP: ' + v.where : ''); } }
  }[ind];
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
    var v = read(), m = C.msg(v);
    msgEl.textContent = '“' + m + '”';
    if (phone) sms.href = 'sms:' + phone + '?&body=' + encodeURIComponent(m);
    if (ind === 'tax') {
      var items = ['Photo ID for you (and spouse)', 'Social Security cards or numbers', 'Last year\'s tax return', 'Bank account and routing number for direct deposit'];
      (v.sit ? v.sit.split(', ') : []).forEach(function (k) { items = items.concat(DOCS[k] || []); });
      host.querySelector('.kit-list').innerHTML = '<b>Bring these:</b><ul>' + items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>';
      var now = new Date(), y = (now.getMonth() > 3 || (now.getMonth() === 3 && now.getDate() > 15)) ? now.getFullYear() + 1 : now.getFullYear();
      host.querySelector('.kit-count').innerHTML = '<strong>' + Math.ceil((new Date(y, 3, 15) - now) / 864e5) + '</strong> days until the April 15, ' + y + ' filing deadline. Book early and skip the rush.';
    }
  }
  form.addEventListener('input', upd); form.addEventListener('change', upd); form.addEventListener('submit', function (e) { e.preventDefault(); });
  upd();
})();
