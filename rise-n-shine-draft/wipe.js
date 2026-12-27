/* Wipe the oven clean. Dirty photo sits on a canvas over the clean one; dragging erases it. */
(function () {
  var box = document.querySelector('.wipe'); if (!box) return;
  var cv = box.querySelector('canvas'), src = box.querySelector('.dirty'), btn = document.querySelector('.wipe-btn'), msg = document.querySelector('.wipe-msg'), ring = box.querySelector('.ring');
  var cx = cv.getContext('2d'), N = 14, cells, last, done, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, anim = 0, touched = false;
  function draw() {
    var r = box.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    cv.width = r.width * d; cv.height = r.height * d;
    var s = Math.max(cv.width / src.naturalWidth, cv.height / src.naturalHeight), w = src.naturalWidth * s, h = src.naturalHeight * s;
    cx.globalCompositeOperation = 'source-over'; cx.drawImage(src, (cv.width - w) / 2, (cv.height - h) / 2, w, h);
    cells = {}; last = null; done = false; box.classList.remove('done'); btn.textContent = btn.dataset.clean; msg.textContent = msg.dataset.go;
  }
  function rub(x, y) { // x, y from 0 to 1
    if (done) return;
    var W = cv.width, H = cv.height, R = W * .085, a = last || [x, y];
    cx.globalCompositeOperation = 'destination-out'; cx.lineCap = 'round';
    [[1.25, .25], [1.1, .4], [.9, 1]].forEach(function (p) { cx.lineWidth = R * 2 * p[0]; cx.strokeStyle = 'rgba(0,0,0,' + p[1] + ')'; cx.beginPath(); cx.moveTo(a[0] * W, a[1] * H); cx.lineTo(x * W + .01, y * H); cx.stroke(); });
    var n = Math.ceil(Math.hypot(x - a[0], y - a[1]) * N * 2) + 1;
    for (var i = 0; i <= n; i++) { var px = a[0] + (x - a[0]) * i / n, py = a[1] + (y - a[1]) * i / n;
      for (var u = -1; u <= 1; u++) for (var v = -1; v <= 1; v++) { var gx = Math.floor(px * N + u), gy = Math.floor(py * N + v); if (gx >= 0 && gy >= 0 && gx < N && gy < N) cells[gx + ',' + gy] = 1; } }
    last = [x, y];
    if (Object.keys(cells).length > N * N * .72) finish();
  }
  function finish() { cancelAnimationFrame(anim); done = true; box.classList.add('done'); btn.textContent = btn.dataset.again; msg.textContent = msg.dataset.done; }
  function sweep(pts, ms, end) {
    cancelAnimationFrame(anim); last = null; var t0;
    (function step(t) { t0 = t0 || t; var k = Math.max(0, Math.min(1, (t - t0) / ms)), f = k * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(f)), q = f - i;
      rub(pts[i][0] + (pts[i + 1][0] - pts[i][0]) * q, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * q);
      if (k < 1 && !done) anim = requestAnimationFrame(step); else { last = null; if (end) end(); } })(performance.now());
  }
  function at(e) { var r = box.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; }
  box.addEventListener('pointerdown', function (e) { if (!cells) return; touched = true; cancelAnimationFrame(anim); last = null; var p = at(e); rub(p[0], p[1]); });
  box.addEventListener('pointermove', function (e) {
    if (!cells) return; var p = at(e); ring.style.transform = 'translate(' + (p[0] * box.clientWidth) + 'px,' + (p[1] * box.clientHeight) + 'px) translate(-50%,-50%)';
    if (e.pointerType === 'mouse' && !touched) { touched = true; cancelAnimationFrame(anim); last = null; }
    rub(p[0], p[1]);
  });
  ['pointerleave', 'pointerup', 'pointercancel'].forEach(function (n) { box.addEventListener(n, function () { last = null; }); });
  btn.addEventListener('click', function () {
    if (!cells) return; touched = true; if (done) { draw(); return; } if (calm) { finish(); return; }
    var z = []; for (var i = 0; i < 8; i++) z.push([i % 2 ? 1 : 0, .04 + i * .13]); sweep(z, 1700, finish);
  });
  function start() {
    draw(); box.classList.add('ready'); if (calm || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); if (!touched) sweep([[0.120,0.620],[0.167,0.589],[0.215,0.559],[0.263,0.531],[0.310,0.507],[0.357,0.487],[0.405,0.472],[0.453,0.463],[0.500,0.460],[0.547,0.463],[0.595,0.472],[0.642,0.487],[0.690,0.507],[0.738,0.531],[0.785,0.559],[0.833,0.589],[0.880,0.620]], 900); } }, { threshold: .55 }); io.observe(box);
  }
  var w0 = innerWidth; addEventListener('resize', function () { if (cells && innerWidth !== w0) { w0 = innerWidth; var d = done; draw(); if (d) finish(); } });
  if (src.complete && src.naturalWidth) start(); else src.addEventListener('load', start);
})();
