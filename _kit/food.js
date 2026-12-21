/* Order ahead for food previews (taqueria, bakery, ice cream). Loaded by kit.js when data-industry="food".
   Renders into #tool: a sample menu with + buttons, a cart, pickup name/phone/time and a preview-only confirmation.
   Text is written in English; es.js translates it (dictionary lines live in es-dict.js). Prices and hours are samples. */
(function () {
  var d = document, kit = d.querySelector('script[src$="/_kit/kit.js"], script[src$="/_kit/food.js"]'), host = d.getElementById('tool');
  if (!kit || !host) return;
  var sub = kit.dataset.sub || 'taqueria', hrs = (kit.dataset.hours || '11-21').split('-').map(Number);
  // [category, [[item, detail, cents], ...]]
  var MENUS = {
    taqueria: [['Tacos', [['Taco al pastor', 'Pork, pineapple, onion and cilantro', 300], ['Taco de asada', 'Grilled steak, onion and cilantro', 325], ['Taco de birria', 'With consomé for dipping', 350], ['Taco de lengua', 'Beef tongue, onion and cilantro', 375]]],
      ['Plates & more', [['Burrito', 'Rice, beans, your meat and salsa', 1100], ['Quesadilla', 'Flour tortilla, cheese and your meat', 950], ['Torta', 'Mexican sandwich with beans and avocado', 1050], ['Birria plate', 'Three tacos with consomé', 1400]]],
      ['Drinks', [['Horchata', 'Rice and cinnamon, 16 oz', 400], ['Agua de jamaica', 'Hibiscus, 16 oz', 400], ['Mexican Coke', 'Glass bottle', 350]]]],
    bakery: [['Pan dulce', [['Concha', 'Sweet bread, vanilla or chocolate', 150], ['Cuerno', 'Buttery horn-shaped roll', 175], ['Oreja', 'Crisp, sugared puff pastry', 175], ['Empanada de piña', 'Pineapple turnover', 225]]],
      ['Cakes & desserts', [['Tres leches slice', 'Soaked sponge cake with cream', 550], ['Flan', 'Caramel custard', 450], ['Whole tres leches cake', '8 inch, order a day ahead', 3800]]],
      ['Hot drinks', [['Café de olla', 'Coffee with cinnamon and piloncillo', 300], ['Champurrado', 'Thick chocolate and corn drink', 350], ['Hot chocolate', 'Mexican chocolate', 350]]]],
    icecream: [['Paletas', [['Fruit paleta', 'Mango, strawberry, lime and more', 300], ['Cream paleta', 'Strawberries and cream, coconut, pecan', 375], ['Mangonada', 'Mango sorbet, chamoy and Tajín', 800]]],
      ['Ice cream', [['1 scoop', 'Cup or cone', 450], ['2 scoops', 'Mix any two flavors', 650], ['Banana split', 'Three scoops, fruit and cream', 950]]],
      ['Snacks & drinks', [['Elote en vaso', 'Corn, mayo, cheese and chile', 550], ['Fresas con crema', 'Strawberries in sweet cream', 750], ['Agua fresca', 'Horchata, jamaica or pineapple', 400]]]]
  };
  var MENU = MENUS[sub] || MENUS.taqueria, CART = [];
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function money(c) { return '$' + (c / 100).toFixed(2); }
  function hr(h) { return (h % 12 || 12) + (h < 12 ? ' AM' : ' PM'); }
  var css = d.createElement('style');
  css.textContent = '.kit-wrap.fo-wrap{grid-template-columns:1fr;max-width:1160px;gap:22px}.fo-wrap .kit-head{max-width:640px}.fo-grid{display:grid;grid-template-columns:1.25fr 1fr;gap:22px;align-items:start}@media(max-width:860px){.fo-grid{grid-template-columns:1fr}}' +
    '.fo-cat{background:var(--surface);border-radius:18px;padding:18px 18px 8px;margin-bottom:14px}.fo-cat h3{margin:0 0 6px;font-family:var(--display)}' +
    '.fo-row{display:flex;gap:12px;align-items:center;padding:10px 0;border-top:1px dashed color-mix(in srgb,var(--text) 15%,transparent)}.fo-row:first-of-type{border-top:0}' +
    '.fo-row span{flex:1;min-width:0}.fo-row small,.fo-ci small{display:block;color:var(--muted);font-size:13px;line-height:1.35}.fo-row b,.fo-ci b{white-space:nowrap}' +
    '.fo-add{flex:none;width:36px;height:36px;border-radius:50%;border:0;background:var(--accent);color:var(--on-accent);font:800 20px/1 var(--body);cursor:pointer}.fo-add.done{filter:brightness(1.25)}' +
    '.fo-side{position:sticky;top:76px;display:grid;gap:14px;min-width:0}.fo-box{background:var(--surface);border-radius:18px;padding:18px;min-width:0}.fo-box h3{margin:0 0 8px;font-family:var(--display)}' +
    '.fo-ci{display:flex;gap:10px;align-items:center;padding:8px 0;border-top:1px dashed color-mix(in srgb,var(--text) 15%,transparent)}.fo-ci span{flex:1;min-width:0}' +
    '.fo-q{display:inline-flex;align-items:center;gap:6px}.fo-q button{width:28px;height:28px;border-radius:50%;border:1px solid color-mix(in srgb,var(--text) 25%,transparent);background:transparent;color:var(--text);font:700 15px/1 var(--body);cursor:pointer}' +
    '.fo-tot{display:flex;justify-content:space-between;font-weight:800;font-size:20px;margin-top:10px}.fo-empty,.fo-fine{color:var(--muted);font-size:14px}' +
    '.fo-form{display:grid;gap:10px}.fo-form label{display:grid;gap:4px;font-size:13px;font-weight:700;min-width:0}.fo-two{display:grid;grid-template-columns:1fr 1fr;gap:10px}@media(max-width:420px){.fo-two{grid-template-columns:1fr}}' +
    '.fo-form input,.fo-form select,.fo-form textarea{font:16px var(--body);padding:10px 12px;border-radius:10px;border:1px solid color-mix(in srgb,var(--text) 22%,transparent);background:var(--bg);color:var(--text);width:100%;min-width:0}' +
    '.fo-msg{border-radius:12px;padding:12px;font-weight:600}.fo-msg.bad{background:#fde8e8;color:#7f1d1d}.fo-msg.ok{background:#e7f8ef;color:#14532d}.fo-msg ul{margin:6px 0;padding-left:18px;font-weight:500}.fo-msg table{border-collapse:collapse}.fo-msg td{padding:2px 10px 2px 0}' +
    '.fo-pill{position:fixed;right:16px;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:40;display:none;text-decoration:none}.fo-pill.on{display:inline-flex}';
  d.head.appendChild(css);
  host.innerHTML = '<div class="kit-wrap fo-wrap"><div class="kit-head"><span>Order ahead</span><h2>Order ahead for pickup.</h2><p>Tap + to add items, pick a pickup time, and your order is ready when you walk in.</p></div>' +
    '<div class="fo-grid"><div>' + MENU.map(function (cat, ci) {
      return '<div class="fo-cat"><h3>' + esc(cat[0]) + '</h3>' + cat[1].map(function (it, ii) {
        return '<div class="fo-row"><span><span>' + esc(it[0]) + '</span><small>' + esc(it[1]) + '</small></span><b>' + money(it[2]) + '</b><button type="button" class="fo-add" data-fa="' + ci + ',' + ii + '" aria-label="Add to order">+</button></div>'; }).join('') + '</div>'; }).join('') +
    '<p class="fo-fine">Sample menu and prices · your real menu goes here</p></div>' +
    '<div class="fo-side"><div class="fo-box" aria-live="polite"><h3>Your order</h3><div class="fo-cart"></div><div class="fo-tot"><span>Total</span><span class="fo-sum">$0.00</span></div><p class="fo-fine">Pay when you pick up.</p></div>' +
    '<form class="fo-box fo-form" novalidate><h3>Pickup details</h3><div class="fo-two"><label><span>Name</span><input name="name" autocomplete="name"></label><label><span>Phone</span><input name="phone" type="tel" autocomplete="tel"></label></div>' +
    '<label><span>Pickup time</span><select name="time"></select></label><label><span>Notes (optional)</span><textarea name="notes" rows="2"></textarea></label>' +
    '<button class="btn" type="submit">Place order</button><p class="fo-fine">Sample hours: <span>' + hr(hrs[0]) + ' to ' + hr(hrs[1]) + '</span>, every day</p><div class="fo-out" role="status"></div></form></div></div></div>';
  var pill = d.createElement('a'); pill.className = 'btn fo-pill'; pill.href = '#tool'; d.body.appendChild(pill);
  var form = host.querySelector('form'), F = form.elements, out = host.querySelector('.fo-out');
  function render() {
    var tot = 0, n = 0;
    host.querySelector('.fo-cart').innerHTML = CART.length ? CART.map(function (c, i) { tot += c.c * c.q; n += c.q;
      return '<div class="fo-ci"><span>' + esc(c.n) + '</span><span class="fo-q"><button type="button" data-fd="' + i + '" aria-label="One less">−</button><b>' + c.q + '</b><button type="button" data-fi="' + i + '" aria-label="One more">+</button></span><b>' + money(c.c * c.q) + '</b></div>'; }).join('')
      : '<p class="fo-empty">Nothing yet. Tap + on the menu to start your order.</p>';
    host.querySelector('.fo-sum').textContent = money(tot);
    pill.innerHTML = '<span>View order</span>&nbsp;· ' + n + ' · ' + money(tot); pill.classList.toggle('on', n > 0);
  }
  function slots() {
    var now = new Date(), open = new Date(now), close = new Date(now), list = [], tomorrow = false;
    open.setHours(hrs[0], 0, 0, 0); close.setHours(hrs[1], 0, 0, 0); close = new Date(close.getTime() - 15 * 60000);
    var s = new Date(now.getTime() + 20 * 60000); s.setSeconds(0, 0); s.setMinutes(Math.ceil(s.getMinutes() / 15) * 15);
    if (now >= open && s <= close) list.push('<option value="asap">As soon as possible (about 15 min)</option>');
    if (s < open) s = open;
    if (s > close) { open.setDate(open.getDate() + 1); close.setDate(close.getDate() + 1); s = open; tomorrow = true; }
    var opts = '';
    for (var x = new Date(s); x <= close; x = new Date(x.getTime() + 15 * 60000)) opts += '<option>' + x.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) + '</option>';
    var keep = F.time.value;
    F.time.innerHTML = list.join('') + (tomorrow ? '<optgroup label="Tomorrow">' + opts + '</optgroup>' : opts);
    if (keep) F.time.value = keep;
  }
  host.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var a = b.dataset;
    if (a.fa) { var p = a.fa.split(','), it = MENU[+p[0]][1][+p[1]], have = CART.filter(function (c) { return c.n === it[0]; })[0];
      if (have) have.q++; else CART.push({ n: it[0], c: it[2], q: 1 }); render(); b.classList.add('done'); b.textContent = '✓'; setTimeout(function () { b.classList.remove('done'); b.textContent = '+'; }, 800); }
    else if (a.fi != null) { CART[+a.fi].q++; render(); }
    else if (a.fd != null) { if (--CART[+a.fd].q < 1) CART.splice(+a.fd, 1); render(); }
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!CART.length) { out.innerHTML = '<div class="fo-msg bad">Add at least one item first.</div>'; return; }
    if (!F.name.value.trim() || !F.phone.value.trim()) { out.innerHTML = '<div class="fo-msg bad">Please add your name and phone.</div>'; return; }
    var tot = CART.reduce(function (s, c) { return s + c.c * c.q; }, 0), sel = F.time, when = sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].text : '';
    out.innerHTML = '<div class="fo-msg ok"><table><tr><td>Order number</td><td><b>#' + (1000 + Math.floor(Math.random() * 9000)) + '</b></td></tr><tr><td>Name</td><td>' + esc(F.name.value.trim()) + '</td></tr><tr><td>Pickup time</td><td>' + esc(when) + '</td></tr><tr><td>Total</td><td>' + money(tot) + '</td></tr></table>' +
      '<ul>' + CART.map(function (c) { return '<li>' + c.q + ' × <span>' + esc(c.n) + '</span></li>'; }).join('') + '</ul>' +
      '<p>Preview only, nothing was sent. On a live site, new orders can text your phone the moment they come in.</p></div>';
  });
  render(); slots(); setInterval(slots, 5 * 60000);
})();
