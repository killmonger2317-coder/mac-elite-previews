/* Spanish version of a client preview. Loaded by kit.js when someone taps "Español" (or opens the link with ?lang=es).
   It swaps the page text for Spanish from the dictionary (es-dict.js), keeps the English to switch back, and follows
   content the page builds later (booking calendar, quote tool, sections). The quote tool's text message is built
   in Spanish through MAC_ES.msg. Keys use {N} for the business name and {P} for its phone number; [x] marks the text
   of an inline child element (link, em, span) so the styling stays on the right words. */
(function () {
  if (window.MAC_ES) return;
  var d = document, root = d.documentElement;
  var og = d.querySelector('meta[property="og:title"]'), N = og ? og.content : d.title.split('|')[0].trim();
  var tel = d.querySelector('a[href^="tel:"]'), P = tel ? tel.textContent.trim() : '';
  var INL = /^(A|EM|STRONG|B|I|SPAN|BR|SMALL|SUP|SUB|MARK|U|CODE|ABBR|TIME|S|LABEL)$/;
  var ATTR = ['placeholder', 'aria-label', 'alt', 'title', 'label'];
  var D = window.MAC_ES_DICT || {};
  var MON = { Jan: 'ene', Feb: 'feb', Mar: 'mar', Apr: 'abr', May: 'may', Jun: 'jun', Jul: 'jul', Aug: 'ago', Sep: 'sep', Oct: 'oct', Nov: 'nov', Dec: 'dic' };
  var MONL = { January: 'enero', February: 'febrero', March: 'marzo', April: 'abril', May: 'mayo', June: 'junio', July: 'julio', August: 'agosto', September: 'septiembre', October: 'octubre', November: 'noviembre', December: 'diciembre' };
  var DAY = { Mon: 'lun', Tue: 'mar', Wed: 'mié', Thu: 'jue', Fri: 'vie', Sat: 'sáb', Sun: 'dom' };
  var DAYL = { Monday: 'lunes', Tuesday: 'martes', Wednesday: 'miércoles', Thursday: 'jueves', Friday: 'viernes', Saturday: 'sábado', Sunday: 'domingo' };
  // Patterns for text that carries numbers, dates or prices. Each returns Spanish or null.
  var RULES = [
    [/^Step \[(\d)\] \[of 3\]$/, function (m) { return 'Paso [' + m[1] + '] [de 3]'; }],
    [/^\[(\d+)%\] \[shade\]$/, function (m) { return '[' + m[1] + '%] [de tono]'; }],
    [/^\[Sample estimate\](\$\d+)$/, function (m) { return '[Estimado de muestra]' + m[1]; }],
    [/^\[★ ([\d.]+)\] (\d+) Google reviews$/, function (m) { return '[★ ' + m[1] + '] ' + m[2] + ' reseñas en Google'; }],
    [/^([\d.]+) \[stars\.\]$/, function (m) { return m[1] + ' [estrellas.]'; }],
    [/^(New|Used) tires \[× (\d)\]$/, function (m) { return (m[1] === 'New' ? 'Llantas nuevas' : 'Llantas usadas') + ' [× ' + m[2] + ']'; }],
    [/^Mount & balance \[× (\d)\]$/, function (m) { return 'Montaje y balanceo [× ' + m[1] + ']'; }],
    [/^(.+), Indianapolis, IN$/, function (m) { return m[1] + ', Indianápolis, IN'; }],
    [/^\[(\d+)\] is the tire width in millimeters\.$/, function (m) { return '[' + m[1] + '] es el ancho de la llanta en milímetros.'; }],
    [/^\[(\d+)\] means the sidewall is (\d+)% as tall as the tire is wide\.$/, function (m) { return '[' + m[1] + '] significa que el costado mide el ' + m[2] + '% del ancho de la llanta.'; }],
    [/^\[R(\d+)\] means it fits a (\d+)-inch wheel\.$/, function (m) { return '[R' + m[1] + '] significa que es para un rin de ' + m[2] + ' pulgadas.'; }],
    [/^Preview only: (\d+) (photo was|photos were) picked and nothing was sent\. On the live site they go straight to the shop\.$/, function (m) { return 'Solo vista previa: ' + m[1] + (m[1] === '1' ? ' foto elegida' : ' fotos elegidas') + ' y no se mandó nada. En el sitio real llegan directo al taller.'; }],
    [/^(\d+) open$/, function (m) { return m[1] + (m[1] === '1' ? ' libre' : ' libres'); }],
    [/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)$/, function (m) { return DAY[m[1]]; }],
    [/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d+)$/, function (m) { return m[2] + ' ' + MON[m[1]]; }],
    [/^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\w+) (\d+) at (.+)$/, function (m) { return DAYL[m[1]] + ' ' + m[3] + ' de ' + MONL[m[2]] + ' a las ' + m[4]; }],
    [/^(.+) · (Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\w+) (\d+) at (.+)$/, function (m) { return m[1] + ' · ' + DAYL[m[2]] + ' ' + m[4] + ' de ' + MONL[m[3]] + ' a las ' + m[5]; }],
    [/^(.+) has your request for (\w+), (\w+) (\d+) at (.+)\. You’ll get a call or text to confirm\.$/, function (m) { return m[1] + ' recibió su solicitud para el ' + DAYL[m[2]] + ' ' + m[4] + ' de ' + MONL[m[3]] + ' a las ' + m[5] + '. Le llamaremos o le enviaremos un texto para confirmar.'; }],
    [/^\[(\d+)\] days until the April 15, (\d+) filing deadline\. Book early and skip the rush\.$/, function (m) { return '[' + m[1] + '] días para la fecha límite del 15 de abril de ' + m[2] + '. Reserve temprano y evite las prisas.'; }],
    [/^[Ff]rom (\$[\d,.]+\+?(?: – \$[\d,.]+)?)(?: \/ (mo|hr|visit))?$/, function (m) { return 'Desde ' + m[1] + (m[2] ? ' / ' + { mo: 'mes', hr: 'hora', visit: 'visita' }[m[2]] : ''); }],
    [/^Tomorrow, (.+)$/, function (m) { return 'Mañana, ' + m[1]; }],
    [/^Pay (\$[\d,.]+)$/, function (m) { return 'Pagar ' + m[1]; }],
    [/^Call (\(\d{3}\) \d{3}-\d{4})$/, function (m) { return 'Llame al ' + m[1]; }],
    [/^Call \[(.+)\] · Text \[(.+)\]$/, function (m) { return 'Llame al [' + m[1] + '] · Texto al [' + m[2] + ']'; }],
    [/^Pick a time online or call (.+)\.$/, function (m) { return 'Elija una hora en línea o llame al ' + m[1] + '.'; }],
    [/^Order ahead for pickup or call (.+)\.$/, function (m) { return 'Ordene por adelantado para recoger o llame al ' + m[1] + '.'; }],
    [/^(\d+) Google reviews? · read them on Google$/, function (m) { return m[1] + ' reseñas en Google · léalas en Google'; }],
    [/^(©.*)Serving Indianapolis and surrounding areas(.*)$/, function (m) { return m[1] + 'Servimos Indianápolis y alrededores' + m[2]; }],
    [/^Advisor: (.+)$/, function (m) { return 'Asesor: ' + m[1]; }],
    [/^(\$[\d,.]+\+?) and up$/, function (m) { return 'Desde ' + m[1]; }],
    [/^Starting at (\$[\d,.]+\+?)$/, function (m) { return 'Desde ' + m[1]; }],
    [/^(\d+(?:\.\d)?) stars?$/, function (m) { return m[1] + ' estrellas'; }],
    [/^(\d+) Google reviews?$/, function (m) { return m[1] + (m[1] === '1' ? ' reseña en Google' : ' reseñas en Google'); }],
    [/^(\d+) reviews?$/, function (m) { return m[1] + (m[1] === '1' ? ' reseña' : ' reseñas'); }]
  ];
  var REV = null;
  function norm(s) { s = String(s).replace(/\s+/g, ' ').trim(); if (N) s = s.split(N).join('{N}'); if (P && P.length > 5) s = s.split(P).join('{P}'); return s; }
  function fill(s) { return s.split('{N}').join(N).split('{P}').join(P); }
  function has(k) { return Object.prototype.hasOwnProperty.call(D, k); }
  function tr(key) {
    if (!key) return null;
    if (has(key)) return D[key];
    // Keep leading or trailing punctuation such as "·" or ":" around a known phrase.
    var m = key.match(/^([·•:–—\-\s]*)(.*?)([:·•.!?\s]*)$/);
    if (m && (m[1] || m[3]) && has(m[2])) return m[1] + D[m[2]] + m[3];
    for (var i = 0; i < RULES.length; i++) { var r = key.match(RULES[i][0]); if (r) { var v = RULES[i][1](r); if (v != null) return v; } }
    return null;
  }
  function english(key) {
    if (!REV) { REV = {}; for (var k in D) REV[D[k]] = k; }
    return Object.prototype.hasOwnProperty.call(REV, key) ? REV[key] : null;
  }
  var saved = [], done = new WeakSet(), on = false, obs = null;
  function skip(el) { return el.closest('script,style,noscript,template,.lang-sw,a.logo,[data-no-es]'); }
  function hasText(el) { for (var n = el.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && /[A-Za-z]/.test(n.nodeValue)) return true; return false; }
  function keyOf(el) {
    var s = '';
    el.childNodes.forEach(function (n) { if (n.nodeType === 3) s += n.nodeValue; else if (n.nodeType === 1) s += n.tagName === 'BR' ? '[]' : '[' + n.textContent.replace(/[\[\]]/g, '') + ']'; });
    return norm(s);
  }
  function fxHtml(text) {
    var i = 0;
    return text.trim().split(/\s+/).map(function (w) { return '<span class="fx-w" aria-hidden="true"><span style="transition-delay:' + (i++ * 0.06) + 's">' + w.replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }) + '</span></span> '; }).join('');
  }
  // Put the Spanish into a unit: text plus the unit's own inline elements, reused in order so links and styles keep working.
  function build(el, val) {
    var kids = [].filter.call(el.childNodes, function (n) { return n.nodeType === 1; });
    var parts = val.split(/(\[[^\]]*\])/), nb = 0;
    parts.forEach(function (p) { if (/^\[[^\]]*\]$/.test(p)) nb++; });
    if (nb !== kids.length) {
      if (kids.some(function (k) { return /^(A|LABEL)$/.test(k.tagName); })) return false;
      el.textContent = fill(val.replace(/\[([^\]]*)\]/g, '$1'));
      return true;
    }
    var frag = d.createDocumentFragment(), ki = 0;
    parts.forEach(function (p) {
      if (!p) return;
      if (/^\[[^\]]*\]$/.test(p)) { var k = kids[ki++]; if (k.tagName !== 'BR') k.textContent = fill(p.slice(1, -1)); frag.appendChild(k); }
      else frag.appendChild(d.createTextNode(fill(p)));
    });
    el.textContent = ''; el.appendChild(frag);
    return true;
  }
  function doEl(el, underUnit) {
    if (done.has(el) || skip(el)) return;
    // Inside an SVG (logos, icons) only the root's label is translated, never the drawn text such as a logo wordmark.
    var sv = el.closest('svg'); if (sv && sv !== el) return;
    done.add(el);
    ATTR.forEach(function (a) {
      var v = el.getAttribute(a); if (!v || !/[a-z]/i.test(v) || (a === 'aria-label' && el.dataset.fx)) return;
      var t = tr(norm(v)); if (t == null) return;
      saved.push({ el: el, attr: a, v: v }); el.setAttribute(a, fill(t));
    });
    if (underUnit || sv) return;
    if (el.dataset.fx) {
      // A heading fx.js split into animated words. Its aria-label holds the whole text.
      var al = el.getAttribute('aria-label') || '', k = norm(al), t = tr(k);
      if (t == null) { var en = english(k); if (en != null) saved.push({ el: el, html: fxHtml(fill(en)), label: fill(en) }); return 'unit'; }
      saved.push({ el: el, html: el.innerHTML, label: al });
      el.setAttribute('aria-label', fill(t)); el.innerHTML = fxHtml(fill(t));
      return 'unit';
    }
    if (!hasText(el)) return;
    if (el.tagName === 'OPTION' && !el.hasAttribute('value')) el.setAttribute('value', el.textContent);
    var kids = el.children, ok = true;
    for (var i = 0; i < kids.length; i++) { var c = kids[i]; if (!INL.test(c.tagName) || (c.tagName !== 'BR' && [].some.call(c.children, function (x) { return x.tagName !== 'BR'; }))) { ok = false; break; } }
    if (ok) {
      var key = keyOf(el), val = tr(key);
      if (val != null) {
        var rec = { el: el, nodes: [].slice.call(el.childNodes), texts: [].map.call(el.children, function (c) { return [c, [].slice.call(c.childNodes)]; }) };
        if (build(el, val)) { saved.push(rec); return 'unit'; }
      }
      if (kids.length) return;
    }
    // Fall back to translating each text node on its own.
    el.childNodes.forEach(function (n) {
      if (n.nodeType !== 3 || !/[A-Za-z]/.test(n.nodeValue)) return;
      var raw = n.nodeValue, t = tr(norm(raw)); if (t == null) return;
      saved.push({ node: n, v: raw }); n.nodeValue = raw.match(/^\s*/)[0] + fill(t) + raw.match(/\s*$/)[0];
    });
  }
  function walk(top) {
    if (!top || top.nodeType !== 1) return;
    var list = [top].concat([].slice.call(top.querySelectorAll('*'))), units = new WeakSet();
    list.forEach(function (el) {
      var p = el.parentElement, under = !!(p && units.has(p));
      if (doEl(el, under) === 'unit' || under) units.add(el);
    });
  }
  function watch() { obs.observe(d.body, { childList: true, subtree: true, characterData: true }); }
  function quiet(fn) { if (obs) obs.disconnect(); fn(); if (obs && on) { obs.takeRecords(); watch(); } }
  function onMut(ms) {
    if (!on) return;
    // Only what the page itself changed: new elements get translated; an element whose own text was replaced
    // is translated again and its old record dropped. Everything else keeps its stored English.
    var adds = [], redo = [];
    ms.forEach(function (m) {
      if (m.type === 'characterData') { var p = m.target.parentElement; if (p && redo.indexOf(p) < 0) redo.push(p); return; }
      [].forEach.call(m.addedNodes, function (n) {
        if (n.nodeType === 1) adds.push(n);
        else if (n.nodeType === 3 && m.target.nodeType === 1 && redo.indexOf(m.target) < 0) redo.push(m.target);
      });
    });
    if (!adds.length && !redo.length) return;
    quiet(function () {
      redo.forEach(function (p) {
        if (!d.body.contains(p) || skip(p)) return;
        saved = saved.filter(function (r) { return r.el !== p && !(r.node && r.node.parentNode === p); });
        done.delete(p); walk(p);
      });
      adds.forEach(function (n) { if (d.body.contains(n) && !skip(n)) walk(n); });
    });
  }
  var titleEn = d.title;
  function titleEs() {
    var p = titleEn.split('|');
    if (p.length < 2) return titleEn;
    var t = tr(norm(p.slice(1).join('|')));
    return t == null ? titleEn : p[0] + '| ' + fill(t);
  }
  function setOn(v) {
    v = !!v;
    if (v === on) return;
    on = v;
    if (!obs) obs = new MutationObserver(onMut);
    if (on) {
      quiet(function () { walk(d.body); });
      root.lang = 'es'; d.title = titleEs();
    } else {
      obs.disconnect();
      for (var i = saved.length - 1; i >= 0; i--) {
        var r = saved[i];
        if (r.attr) r.el.setAttribute(r.attr, r.v);
        else if (r.node) r.node.nodeValue = r.v;
        else if (r.html != null) { r.el.innerHTML = r.html; r.el.setAttribute('aria-label', r.label); }
        else {
          r.texts.forEach(function (t) { t[0].textContent = ''; t[1].forEach(function (n) { t[0].appendChild(n); }); });
          r.el.textContent = ''; r.nodes.forEach(function (n) { r.el.appendChild(n); });
        }
      }
      saved = []; done = new WeakSet();
      root.lang = 'en'; d.title = titleEn;
    }
    // Rebuild the quote tool's message in the new language.
    var f = d.querySelector('#tool form'); if (f) f.dispatchEvent(new Event('change'));
  }
  // Quote tool messages in Spanish. v holds the English chip values; they go through the dictionary.
  function x(s) { if (!s) return s; var w = tr(s); if (w != null) return fill(w); return s.split(', ').map(function (p) { var t = tr(p); return t == null ? p : fill(t); }).join(', '); }
  function lc(s) { return s ? s.charAt(0).toLowerCase() + s.slice(1) : s; }
  var MSG = {
    detailing: function (v) { return 'Hola ' + N + ', quisiera una cotización: ' + lc(x(v.pkg)) + ' para mi ' + lc(x(v.veh)) + (v.ext ? ' + ' + lc(x(v.ext)) : '') + (v.where ? '. Ubicación: ' + v.where : '') + '.'; },
    mechanic: function (v) { return 'Hola ' + N + ', ' + ([v.yr, v.mk, v.md].filter(Boolean).join(' ') || 'mi carro') + ': ' + lc(x(v.sym)) + '. ' + x(v.drv) + '.' + (v.where ? ' Ubicación: ' + v.where : ''); },
    appliance: function (v) { return 'Hola ' + N + ', mi ' + lc(x(v.app)) + ' ' + x(v.br) + ' necesita reparación' + (v.prob ? ': ' + v.prob : '') + '. ¿Cuándo pueden venir?'; },
    lawn: function (v) { return 'Hola ' + N + ', quisiera una cotización para ' + lc(x(v.svc) || 'cuidado del jardín') + '. Jardín: ' + lc(x(v.yd)) + '.' + (v.where ? ' Dirección: ' + v.where : ''); },
    tax: function (v) { return 'Hola ' + N + ', quisiera hacer una cita para preparar mis impuestos. Mi situación: ' + lc(x(v.sit) || 'solo W-2') + '.'; },
    wtint: function (v) { return 'Hola ' + N + ', quisiera una cotización de polarizado para mi ' + (v.car || lc(x(v.veh))) + ': ' + lc(x(v.svc) || 'polarizado completo') + '. Tono: ' + lc(x(v.sh)) + '.'; },
    audio: function (v) { return 'Hola ' + N + ', quisiera una cotización para mi ' + (v.car || 'carro') + ': ' + lc(x(v.svc) || 'un estéreo nuevo') + '. Presupuesto: ' + lc(x(v.bud)) + '.'; },
    tint: function (v) { return 'Hola ' + N + ', quisiera una cotización para mi ' + (v.car || lc(x(v.veh))) + ': ' + lc(x(v.svc) || 'polarizado') + (/tint/i.test(v.svc || 'tint') ? '. Tono: ' + lc(x(v.sh)) : '') + '.'; },
    handyman: function (v) { return 'Hola ' + N + ', necesito ayuda con: ' + lc(x(v.job) || 'una reparación') + '. Tamaño: ' + lc(x(v.sz)) + '.' + (v.where ? ' Ubicación: ' + v.where : ''); },
    tree: function (v) { return 'Hola ' + N + ', necesito un presupuesto para: ' + lc(x(v.svc) || 'trabajo de árboles') + '. Para cuándo: ' + lc(x(v.ur)) + '.' + (v.where ? ' Dirección: ' + v.where : ''); },
    roofing: function (v) { return 'Hola ' + N + ', necesito una inspección o presupuesto del techo: ' + lc(x(v.svc)) + '. Edad del techo: ' + lc(x(v.age)) + '.' + (v.where ? ' Dirección: ' + v.where : ''); },
    tire: function (v) { return 'Hola ' + N + ', necesito ' + lc(x(v.svc) || 'llantas') + '. ' + x(v.qty) + '.' + (v.size ? ' Medida / vehículo: ' + v.size : ''); },
    body: function (v) { return 'Hola ' + N + ', necesito un presupuesto para mi ' + (v.car || 'carro') + ': ' + lc(x(v.dmg) || 'daños de carrocería') + '. ' + x(v.ins) + '.'; },
    coatings: function (v) { return 'Hola ' + N + ', quisiera un precio para recubrir mi ' + lc(x(v.sp)) + '. Acabado: ' + lc(x(v.fin)) + '. Condición: ' + lc(x(v.cond)) + '.' + (v.where ? ' Código postal: ' + v.where : ''); },
    cleaning: function (v) { return 'Hola ' + N + ', quisiera un precio para ' + lc(x(v.ty)) + ' de mi ' + lc(x(v.sp)) + ', ' + lc(x(v.fr)) + '.' + (v.where ? ' Código postal: ' + v.where : ''); },
    carpet: function (v) { return 'Hola ' + N + ', quisiera limpieza de alfombras para ' + v.rooms + (v.rooms == 1 ? ' cuarto' : ' cuartos') + (v.st && v.st !== 'No stairs' ? ' + ' + lc(x(v.st)) + ' de escaleras' : '') + (v.ext ? ', más ' + lc(x(v.ext)) : '') + '.' + (v.where ? ' Código postal: ' + v.where : ''); },
    junk: function (v) { return 'Hola ' + N + ', necesito que recojan cosas: ' + lc(x(v.ld)) + (v.it ? ' (' + lc(x(v.it)) + ')' : '') + '. Cuándo: ' + lc(x(v.wh)) + '.' + (v.where ? ' Ubicación: ' + v.where : ''); },
    concrete: function (v) { return 'Hola ' + N + ', quisiera un presupuesto de concreto: ' + lc(x(v.pj)) + ', ' + lc(x(v.nw)) + ', ' + lc(x(v.sz)) + '.' + (v.where ? ' Ubicación: ' + v.where : ''); },
    heavy: function (v) { return 'Hola ' + N + ', mi ' + lc(x(v.veh)) + ' tiene un problema: ' + lc(x(v.sym)) + '. Está: ' + lc(x(v.loc)) + '.' + (v.where ? ' Ubicación: ' + v.where : ''); }
  };
  window.MAC_ES = {
    get on() { return on; },
    set: setOn,
    msg: function (ind, v) { var f = MSG[ind]; if (!f) return null; try { return f(v); } catch (e) { return null; } }
  };
  function ready(fn) { if (d.readyState !== 'loading') setTimeout(fn, 0); else d.addEventListener('DOMContentLoaded', function () { setTimeout(fn, 0); }); }
  ready(function () { if (window.MAC_ES_WANT) setOn(true); });
})();
