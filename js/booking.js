/* MAC Elite booking widget. Markup: <div data-booking="slug"></div> + <link href="/css/booking.css"> + this script.
   Reads open slots from Supabase (booking schema in the gapem project) via public RPCs; never reads customer data. */
(function () {
  var URL_ = 'https://inpabeayftwtjqkluhja.supabase.co/rest/v1/rpc/', KEY = 'sb_publishable_AwbHNVs6rWIaoP6K59vApQ_Ms6yl-1K';
  function rpc(fn, body) {
    var ctl = window.AbortController ? new AbortController() : null, timer = setTimeout(function () { if (ctl) ctl.abort(); }, 15000);
    return fetch(URL_ + fn, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json', 'Content-Profile': 'public', 'Accept-Profile': 'public' }, body: JSON.stringify(body), signal: ctl ? ctl.signal : undefined })
      .then(function (r) { clearTimeout(timer); return r.json().then(function (j) { if (!r.ok) throw new Error(j.message || r.status); return j; }); });
  }
  function parts(date, tz) {
    var p = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }).formatToParts(date), o = {};
    p.forEach(function (x) { o[x.type] = +x.value; }); return o;
  }
  function offMin(date, tz) { var g = parts(date, tz); return (Date.UTC(g.year, g.month - 1, g.day, g.hour % 24, g.minute, g.second) - date.getTime()) / 6e4; }
  function zoned(y, m, d, h, mi, tz) {
    var guess = Date.UTC(y, m, d, h, mi), o1 = offMin(new Date(guess), tz), t = guess - o1 * 6e4, o2 = offMin(new Date(t), tz);
    return new Date(o2 === o1 ? t : guess - o2 * 6e4);
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var ERR = { slot_taken: 'Someone just took that time. Please pick another.', too_soon: 'That time is too soon to book online. Please call instead.', outside_hours: 'That time is outside business hours.', too_far: 'That date is too far out.', too_many_pending: 'You already have several pending requests. We’ll reach out soon.' };

  Array.prototype.forEach.call(document.querySelectorAll('[data-booking]'), function (host) {
    var slug = host.dataset.booking, B, busy = [], day = null, slot = null;
    host.classList.add('bk');
    host.innerHTML = '<p class="bk-load">Loading open times…</p>';
    rpc('booking_business', { p_slug: slug }).then(function (b) {
      if (!b) throw new Error('unknown');
      B = b;
      var now = new Date(), to = new Date(now.getTime() + (b.horizon_days + 1) * 864e5);
      return rpc('booking_busy', { p_slug: slug, p_from: now.toISOString(), p_to: to.toISOString() });
    }).then(function (rows) { busy = rows.map(function (r) { return [new Date(r.starts_at).getTime(), new Date(r.ends_at).getTime()]; }); render(); })
      .catch(function () { host.innerHTML = '<p class="bk-load">Online booking is unavailable right now. Please call or text to schedule.</p>'; });

    function slotsFor(dayObj) {
      var out = [], wins = B.hours[String(dayObj.iso)] || [], minStart = Date.now() + B.lead_hours * 36e5;
      wins.forEach(function (w) {
        var s = w[0].split(':'), e = w[1].split(':'), sm = +s[0] * 60 + +s[1], em = +e[0] * 60 + +e[1];
        for (var t = sm; t + B.slot_min <= em; t += B.slot_min) {
          var st = zoned(dayObj.y, dayObj.m, dayObj.d, Math.floor(t / 60), t % 60, B.tz), a = st.getTime(), z = a + B.slot_min * 6e4;
          if (a < minStart) continue;
          var taken = busy.some(function (r) { return r[0] < z && r[1] > a; });
          out.push({ t: st, taken: taken, label: st.toLocaleTimeString('en-US', { timeZone: B.tz, hour: 'numeric', minute: '2-digit' }) });
        }
      });
      return out;
    }
    function days() {
      var g = parts(new Date(), B.tz), list = [];
      for (var i = 0; i <= B.horizon_days; i++) {
        var u = new Date(Date.UTC(g.year, g.month - 1, g.day + i, 12)), iso = u.getUTCDay() || 7;
        var dObj = { y: u.getUTCFullYear(), m: u.getUTCMonth(), d: u.getUTCDate(), iso: iso, u: u };
        if (!(B.hours[String(iso)] || []).length) continue;
        var s = slotsFor(dObj); dObj.open = s.filter(function (x) { return !x.taken; }).length;
        if (s.length) list.push(dObj);
      }
      return list;
    }
    function fmt(t) { return t.toLocaleString('en-US', { timeZone: B.tz, weekday: 'long', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' }); }
    function render() {
      var D = days();
      if (!day) day = D.filter(function (x) { return x.open; })[0] || D[0];
      var S = day ? slotsFor(day) : [];
      host.innerHTML =
        '<div class="bk-step"><b>1. Pick a day</b><div class="bk-days">' + D.map(function (x, i) {
          var lbl = x.u.toLocaleDateString('en-US', { timeZone: 'UTC', weekday: 'short' }), num = x.u.toLocaleDateString('en-US', { timeZone: 'UTC', month: 'short', day: 'numeric' });
          return '<button type="button" class="bk-day' + (x === day ? ' on' : '') + '" data-i="' + i + '"' + (x.open ? '' : ' disabled') + ' aria-pressed="' + (x === day) + '"><small>' + lbl + '</small><span>' + num + '</span><em>' + (x.open ? x.open + ' open' : 'Full') + '</em></button>';
        }).join('') + '</div></div>' +
        '<div class="bk-step"><b>2. Pick a time</b> <small class="bk-tz">Indianapolis time</small><div class="bk-times">' + (S.length ? S.map(function (x, i) {
          return '<button type="button" class="bk-time' + (slot && slot.t.getTime() === x.t.getTime() ? ' on' : '') + '" data-s="' + i + '"' + (x.taken ? ' disabled title="Already booked"' : '') + '>' + x.label + '</button>';
        }).join('') : '<p>No times this day.</p>') + '</div></div>' +
        '<form class="bk-step bk-form"' + (slot ? '' : ' hidden') + '><b class="full">3. Your details</b>' +
        '<label>Service<select name="service">' + (B.services || []).map(function (s) { return '<option>' + esc(s) + '</option>'; }).join('') + '</select></label>' +
        '<label>Name *<input name="name" required autocomplete="name" maxlength="80"></label><label>Phone *<input name="phone" type="tel" required autocomplete="tel" maxlength="25"></label>' +
        '<label>Email<input name="email" type="email" autocomplete="email" maxlength="120"></label><label class="full">Notes<textarea name="notes" maxlength="1000" placeholder="Anything we should know?"></textarea></label>' +
        (B.sms_enabled ? '<label class="full bk-consent"><input type="checkbox" name="sms_ok" value="1"> Text me a confirmation and a reminder the day before. Msg &amp; data rates may apply. Reply STOP to opt out.</label>' : '') +
        '<div class="full bk-sum"></div><button class="bk-go full" type="submit">Request this time</button><p class="full bk-msg" role="status" aria-live="polite"></p></form>';
      host.querySelectorAll('.bk-day').forEach(function (b) { b.onclick = function () { day = D[+b.dataset.i]; slot = null; render(); }; });
      host.querySelectorAll('.bk-time').forEach(function (b) { b.onclick = function () { slot = S[+b.dataset.s]; render(); var f = host.querySelector('.bk-form input[name=name]'); if (f) f.focus(); }; });
      var form = host.querySelector('.bk-form');
      if (slot) host.querySelector('.bk-sum').textContent = B.name + ' · ' + fmt(slot.t);
      form.onsubmit = function (e) {
        e.preventDefault(); if (!slot) return;
        var fd = new FormData(form), btn = form.querySelector('.bk-go'), msg = form.querySelector('.bk-msg');
        btn.disabled = true; btn.textContent = 'Booking…'; msg.textContent = '';
        rpc('booking_book2', { p_slug: slug, p_start: slot.t.toISOString(), p_name: fd.get('name'), p_phone: fd.get('phone'), p_email: fd.get('email') || null, p_service: fd.get('service') || null, p_notes: fd.get('notes') || null, p_sms_ok: !!fd.get('sms_ok') })
          .then(function () {
            // Alert copy via Netlify Forms (form "booking" is defined in contact.html); fire-and-forget.
            try {
              fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({
                'form-name': 'booking', business: B.name, when: fmt(slot.t), name: fd.get('name') || '', phone: fd.get('phone') || '',
                email: fd.get('email') || '', service: fd.get('service') || '', notes: fd.get('notes') || '', page: location.pathname }).toString() }).catch(function () {});
            } catch (e) { }
            host.innerHTML = '<div class="bk-done"><b>Request received.</b><p>' + esc(B.name) + ' has your request for ' + esc(fmt(slot.t)) + '. You’ll get a call or text to confirm.</p></div>';
            host.scrollIntoView({ behavior: 'smooth', block: 'center' });
          })
          .catch(function (err) {
            msg.textContent = ERR[err.message] || 'Booking didn’t go through. Please call or text instead.';
            msg.scrollIntoView({ behavior: 'smooth', block: 'center' });
            btn.disabled = false; btn.textContent = 'Request this time';
            if (err.message === 'slot_taken') { busy.push([slot.t.getTime(), slot.t.getTime() + B.slot_min * 6e4]); slot = null; setTimeout(render, 1600); }
          });
      };
    }
  });
})();
