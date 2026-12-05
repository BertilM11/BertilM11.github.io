/* Rueda de premios — Bertil Raxon
   Todo corre en el navegador: los nombres, el logo y los ganadores se guardan solo en este dispositivo (localStorage).
   Los textos que escribe la persona se muestran con textContent o en el canvas, nunca como HTML. */
(function () {
  'use strict';

  var KEY = 'ruedaPremios.v1';
  var MAX_NAMES = 2000;
  var MAX_LEN = 80;
  var TAU = Math.PI * 2;
  var $ = function (id) { return document.getElementById(id); };
  var reduceMotion = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

  var EXAMPLE = ['Ana López', 'Carlos Méndez', 'María José Pérez', 'Luis García', 'Sofía Ramírez', 'Diego Hernández',
    'Andrea Castillo', 'Jorge Morales', 'Gabriela Ruiz', 'Pablo Estrada', 'Lucía Fuentes', 'Fernando Ortiz'];

  /* ---------- Azar ---------- */
  function rnd() {
    if (window.crypto && crypto.getRandomValues) { var a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] / 4294967296; }
    return Math.random();
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  /* ---------- Estado y guardado ---------- */
  function cleanName(s) {
    return String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f​-‏‪-‮]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, MAX_LEN);
  }
  var state = { title: 'Rifa de premios', all: EXAMPLE.slice(), remaining: shuffle(EXAMPLE.slice()), winners: [], logo: null, color: null, sound: true };

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return;
      var s = JSON.parse(raw);
      if (!s || typeof s !== 'object') return;
      var arr = function (a) { return Array.isArray(a) ? a.map(cleanName).filter(Boolean).slice(0, MAX_NAMES) : null; };
      var all = arr(s.all);
      if (all) {
        state.all = all;
        state.remaining = arr(s.remaining) || shuffle(all.slice());
        state.winners = arr(s.winners) || [];
      }
      if (typeof s.title === 'string') state.title = cleanName(s.title).slice(0, 60);
      if (typeof s.logo === 'string' && /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(s.logo)) state.logo = s.logo;
      if (typeof s.color === 'string' && /^#[0-9a-f]{6}$/i.test(s.color)) state.color = s.color;
      if (typeof s.sound === 'boolean') state.sound = s.sound;
    } catch (e) { /* datos dañados o almacenamiento bloqueado: se empieza de cero */ }
  }
  var warnedLogo = false;
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); return true; } catch (e) {
      if (state.logo) {
        try {
          var copy = {}; for (var k in state) copy[k] = state[k]; copy.logo = null;
          localStorage.setItem(KEY, JSON.stringify(copy));
          if (!warnedLogo) { warnedLogo = true; toast('El logo pesa mucho para guardarse: se verá hasta que cierres esta página.'); }
          return true;
        } catch (e2) { /* sigue abajo */ }
      }
      return false;
    }
  }

  /* ---------- Colores ---------- */
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function hue2(p, q, t) { if (t < 0) t += 1; if (t > 1) t -= 1; if (t < 1 / 6) return p + (q - p) * 6 * t; if (t < 1 / 2) return q; if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6; return p; }
  function hsl2rgb(h, s, l) {
    h = (((h % 360) + 360) % 360) / 360; var r, g, b;
    if (!s) { r = g = b = l; } else { var q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q; r = hue2(p, q, h + 1 / 3); g = hue2(p, q, h); b = hue2(p, q, h - 1 / 3); }
    return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
  }
  function rgb2hsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, h = 0, s = 0, d = mx - mn;
    if (d) {
      s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
      if (mx === r) h = (g - b) / d + (g < b ? 6 : 0); else if (mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4;
      h *= 60;
    }
    return { h: h, s: s, l: l };
  }
  function toHex(c) { return '#' + c.map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join(''); }
  function hex(h, s, l) { return toHex(hsl2rgb(h, s, l)); }
  function hexToRgb(x) { var n = parseInt(x.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
  function rgba(x, a) { var c = hexToRgb(x); return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }
  function lum(c) {
    var v = c.map(function (x) { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); });
    return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
  }
  function inkOn(x) { var L = lum(hexToRgb(x)); return (1.05 / (L + 0.05)) >= ((L + 0.05) / 0.058) ? '#FFFFFF' : '#141414'; }

  /* Saca los colores principales del logo: agrupa los píxeles con color por tono y se queda con los dos más fuertes. */
  function extract(img) {
    var N = 80, c = document.createElement('canvas'); c.width = N; c.height = N;
    var x = c.getContext('2d', { willReadFrequently: true });
    var iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
    if (!iw || !ih) return null;
    var sc = Math.min(N / iw, N / ih), w = Math.max(1, Math.round(iw * sc)), h = Math.max(1, Math.round(ih * sc));
    var d;
    try { x.drawImage(img, 0, 0, w, h); d = x.getImageData(0, 0, w, h).data; } catch (e) { return null; }
    var bins = [], i, opaque = 0, clear = 0, lsum = 0, chroma = 0;
    for (i = 0; i < 36; i++) bins.push({ w: 0, x: 0, y: 0, s: 0, l: 0 });
    for (i = 0; i < d.length; i += 4) {
      if (d[i + 3] < 128) { clear++; continue; }
      opaque++;
      var k = rgb2hsl(d[i], d[i + 1], d[i + 2]);
      lsum += k.l;
      if (k.s > 0.22 && k.l > 0.1 && k.l < 0.9) {
        chroma++;
        var b = bins[Math.floor(k.h / 10) % 36], wt = k.s * (1 - Math.abs(k.l - 0.5)), rad = k.h * Math.PI / 180;
        b.w += wt; b.x += Math.cos(rad) * wt; b.y += Math.sin(rad) * wt; b.s += k.s * wt; b.l += k.l * wt;
      }
    }
    if (!opaque) return null;
    var avgL = lsum / opaque;
    var plateDark = avgL > 0.8 && clear / (opaque + clear) > 0.08; // logo claro sobre fondo transparente
    if (chroma / opaque < 0.03) return { p: { h: 0, s: 0, l: avgL }, s2: null, plateDark: plateDark };
    var win = function (j) { return bins[(j + 36) % 36]; };
    var score = function (j) { return win(j).w + 0.5 * (win(j - 1).w + win(j + 1).w); };
    var colorOf = function (j) {
      var t = { w: 0, x: 0, y: 0, s: 0, l: 0 };
      [j - 1, j, j + 1].forEach(function (q) { var o = win(q); t.w += o.w; t.x += o.x; t.y += o.y; t.s += o.s; t.l += o.l; });
      var hh = Math.atan2(t.y, t.x) * 180 / Math.PI; if (hh < 0) hh += 360;
      return { h: hh, s: t.s / t.w, l: t.l / t.w };
    };
    var best = 0, bw = -1, second = -1, sw = 0;
    for (i = 0; i < 36; i++) { var sc1 = score(i); if (sc1 > bw) { bw = sc1; best = i; } }
    for (i = 0; i < 36; i++) {
      var dist = Math.min(Math.abs(i - best), 36 - Math.abs(i - best));
      if (dist >= 4) { var sc2 = score(i); if (sc2 > sw) { sw = sc2; second = i; } }
    }
    return { p: colorOf(best), s2: second >= 0 && sw >= 0.12 * bw ? colorOf(second) : null, plateDark: plateDark };
  }

  var logoImg = null, extracted = null, theme = null;

  function buildTheme() {
    var p, sec = null;
    if (state.color) { var c = hexToRgb(state.color); p = rgb2hsl(c[0], c[1], c[2]); sec = state.logo && extracted ? extracted.s2 : null; }
    else if (state.logo && extracted) { p = extracted.p; sec = extracted.s2; }
    else { p = { h: 40, s: 0.52, l: 0.56 }; sec = { h: 222, s: 0.42, l: 0.34 }; } // por defecto: dorado y azul noche
    if (sec && state.color) {
      var dh = Math.abs(sec.h - p.h); dh = Math.min(dh, 360 - dh);
      if (dh < 30) sec = null;
    }
    var t = {};
    if (p.s < 0.12) {
      t.bg = '#0D0D0E'; t.bg2 = '#1C1C1F'; t.accent = '#F2F1EC'; t.hi = '#EDEBE4';
      t.seg = ['#1E1E21', '#E8E7E2', '#46464C', '#B8B7B1'];
    } else {
      var h = p.h, s = p.s, bs = Math.min(s, 0.55) * 0.55;
      t.bg = hex(h, bs, 0.075); t.bg2 = hex(h, bs, 0.15);
      // El color de la marca se usa tal cual (solo se corrige si es demasiado oscuro o claro para verse).
      var brand = hex(h, s, clamp(p.l, 0.36, 0.6));
      t.accent = hex(h, s, clamp(p.l, 0.42, 0.6));
      t.hi = hex(h, clamp(s * 0.6, 0.2, 0.6), 0.82);
      if (sec) {
        var ss = clamp(sec.s, 0.25, 0.85);
        t.seg = [brand, hex(sec.h, ss, clamp(sec.l, 0.22, 0.34)), hex(h, s * 0.45, 0.82), hex(sec.h, ss, clamp(sec.l + 0.12, 0.42, 0.56))];
      } else {
        t.seg = [brand, hex(h, 0.16, 0.17), hex(h, s * 0.45, 0.82), hex(h, 0.1, 0.9)];
      }
    }
    t.accentInk = inkOn(t.accent);
    t.segInk = t.seg.map(inkOn);
    t.hiA = rgba(t.hi, 0.28);
    t.hiDim = rgba(t.hi, 0.22);
    t.rim = t.bg2;
    t.primary = state.color || hex(p.h, p.s, p.l);
    return t;
  }

  function applyTheme() {
    theme = buildTheme();
    var r = document.documentElement.style;
    r.setProperty('--bg', theme.bg); r.setProperty('--bg2', theme.bg2); r.setProperty('--accent', theme.accent);
    r.setProperty('--accentInk', theme.accentInk); r.setProperty('--hi', theme.hi); r.setProperty('--hiA', theme.hiA);
    $('themeColor').setAttribute('content', theme.bg);
    $('inColor').value = /^#[0-9a-f]{6}$/i.test(theme.primary) ? theme.primary : '#c9a04f';
    renderWheel(); draw();
  }

  /* ---------- Logo ---------- */
  function setLogoUI() {
    var has = !!(state.logo && logoImg);
    var dark = !!(extracted && extracted.plateDark);
    [['topPlate', 'topLogo'], ['winPlate', 'winLogo'], ['endPlate', 'endLogo']].forEach(function (p) {
      $(p[0]).hidden = !has; $(p[0]).classList.toggle('dark', dark);
      if (has) $(p[1]).src = state.logo; else $(p[1]).removeAttribute('src');
    });
    var sp = $('setPlate');
    sp.classList.toggle('none', !has); sp.classList.toggle('dark', has && dark);
    $('setLogo').hidden = !has; $('noLogo').hidden = has;
    if (has) $('setLogo').src = state.logo; else $('setLogo').removeAttribute('src');
    $('btnRemoveLogo').disabled = !has;
    $('btnAutoColor').textContent = has ? 'Usar colores del logo' : 'Usar colores por defecto';
  }

  function useLogo(dataUrl, done) {
    var img = new Image();
    img.onload = function () {
      logoImg = img; extracted = extract(img);
      setLogoUI(); applyTheme();
      if (done) done(true);
    };
    img.onerror = function () { if (done) done(false); };
    img.src = dataUrl;
  }

  function onLogoFile(file) {
    if (!file) return;
    if (!/^image\/(png|jpeg|webp|gif|svg\+xml)$/.test(file.type)) { toast('Ese archivo no es una imagen compatible (PNG, JPG, WebP o SVG).'); return; }
    if (file.size > 15 * 1024 * 1024) { toast('La imagen pesa más de 15 MB. Usa una más liviana.'); return; }
    var url = URL.createObjectURL(file);
    var img = new Image();
    img.onload = function () {
      var iw = img.naturalWidth || 512, ih = img.naturalHeight || 512, max = 600;
      var sc = Math.min(1, max / Math.max(iw, ih));
      var c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(iw * sc)); c.height = Math.max(1, Math.round(ih * sc));
      var x = c.getContext('2d');
      var data = null;
      try {
        x.drawImage(img, 0, 0, c.width, c.height);
        data = c.toDataURL('image/png');
        if (data.length > 1600000) data = c.toDataURL('image/webp', 0.9);
        if (!/^data:image\/(png|webp)/.test(data)) data = c.toDataURL('image/jpeg', 0.9);
      } catch (e) { data = null; }
      URL.revokeObjectURL(url);
      if (!data) { toast('No se pudo leer esa imagen. Prueba con un PNG o JPG.'); return; }
      state.logo = data; state.color = null;
      useLogo(data, function (ok) { if (ok) { save(); toast('Logo listo: los colores se ajustaron.'); } });
    };
    img.onerror = function () { URL.revokeObjectURL(url); toast('No se pudo abrir esa imagen.'); };
    img.src = url;
  }

  /* ---------- Rueda ---------- */
  var cv = $('wheel'), ctx = cv.getContext('2d');
  var off = document.createElement('canvas'), offCtx = off.getContext('2d');
  var size = 0, dpr = 1, R = 0, rimW = 0;
  var rot = rnd() * TAU, vel = 0, phase = 'idle', decel = 0, targetV = 0, lastT = 0, lastIdx = -1, raf = 0, spinning = false, canStop = false, bulbStep = 0;
  var pendingIdx = -1;

  function segColor(i, n) {
    var L = theme.seg.length, idx = i % L;
    if (n > 1 && i === n - 1 && idx === 0) {
      var prev = (n - 2) % L;
      for (var k = 1; k < L; k++) if (k !== prev) { idx = k; break; }
    }
    return idx;
  }

  function fitText(c, text, max) {
    if (c.measureText(text).width <= max) return text;
    var lo = 0, hi = text.length;
    while (lo < hi) { var mid = (lo + hi + 1) >> 1; if (c.measureText(text.slice(0, mid) + '…').width <= max) lo = mid; else hi = mid - 1; }
    return text.slice(0, lo).trim() + '…';
  }

  function renderWheel() {
    if (!size || !theme) return;
    var rr = R - rimW, n = state.remaining.length, o = offCtx;
    off.width = off.height = Math.ceil(rr * 2);
    o.clearRect(0, 0, off.width, off.height);
    o.save(); o.translate(rr, rr);
    if (!n) {
      o.beginPath(); o.arc(0, 0, rr, 0, TAU); o.fillStyle = theme.bg2; o.fill();
      o.restore(); return;
    }
    var seg = TAU / n, i;
    for (i = 0; i < n; i++) {
      o.beginPath(); o.moveTo(0, 0);
      o.arc(0, 0, rr, i * seg - Math.PI / 2, (i + 1) * seg - Math.PI / 2);
      o.closePath(); o.fillStyle = theme.seg[segColor(i, n)]; o.fill();
    }
    if (n > 1 && n <= 160) {
      o.strokeStyle = 'rgba(0,0,0,.16)'; o.lineWidth = Math.max(1, dpr * 0.8);
      for (i = 0; i < n; i++) { var a = i * seg - Math.PI / 2; o.beginPath(); o.moveTo(0, 0); o.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); o.stroke(); }
    }
    // sombra interior suave para dar volumen
    var g = o.createRadialGradient(0, 0, rr * 0.2, 0, 0, rr);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.82, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.22)');
    o.beginPath(); o.arc(0, 0, rr, 0, TAU); o.fillStyle = g; o.fill();
    var fs = Math.min(rr * 0.072, seg * rr * 0.5);
    if (fs >= 6 * dpr) {
      o.font = '600 ' + fs.toFixed(1) + 'px Archivo, system-ui, sans-serif';
      o.textAlign = 'right'; o.textBaseline = 'middle';
      var maxW = rr * (n === 1 ? 0.55 : 0.66), edge = rr * 0.92;
      for (i = 0; i < n; i++) {
        o.save(); o.rotate((i + 0.5) * seg - Math.PI / 2);
        o.fillStyle = theme.segInk[segColor(i, n)];
        o.fillText(fitText(o, state.remaining[i], maxW), edge, 0);
        o.restore();
      }
    }
    o.restore();
  }

  function draw() {
    if (!size || !theme) return;
    var c = ctx, rr = R - rimW, i;
    c.clearRect(0, 0, size, size);
    c.save(); c.translate(R, R);
    // aro
    c.beginPath(); c.arc(0, 0, R - 1, 0, TAU);
    var rg = c.createLinearGradient(0, -R, 0, R); rg.addColorStop(0, theme.bg2); rg.addColorStop(1, theme.bg);
    c.fillStyle = rg; c.fill();
    c.lineWidth = Math.max(1, dpr); c.strokeStyle = theme.hiA; c.stroke();
    // rueda
    c.save(); c.rotate(rot); c.drawImage(off, -rr, -rr, rr * 2, rr * 2); c.restore();
    c.beginPath(); c.arc(0, 0, rr, 0, TAU); c.lineWidth = Math.max(1.5, dpr * 1.6); c.strokeStyle = theme.hi; c.stroke();
    // luces del aro
    var nb = 28, br = Math.max(2 * dpr, rimW * 0.15), mid = R - rimW / 2 - 0.5;
    for (i = 0; i < nb; i++) {
      var a = i * TAU / nb, on = !spinning || ((i + bulbStep) % 2 === 0);
      c.beginPath(); c.arc(Math.cos(a) * mid, Math.sin(a) * mid, br, 0, TAU);
      c.fillStyle = on ? theme.hi : theme.hiDim; c.fill();
    }
    // centro
    var hasLogo = !!(state.logo && logoImg);
    var hr = rr * (hasLogo ? 0.23 : 0.11);
    c.save();
    c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 16 * dpr; c.shadowOffsetY = 4 * dpr;
    c.beginPath(); c.arc(0, 0, hr, 0, TAU);
    c.fillStyle = hasLogo ? (extracted && extracted.plateDark ? theme.bg2 : '#FFFFFF') : theme.bg; c.fill();
    c.restore();
    c.beginPath(); c.arc(0, 0, hr, 0, TAU); c.lineWidth = Math.max(2, dpr * 2.2); c.strokeStyle = theme.hi; c.stroke();
    if (hasLogo) {
      var w = logoImg.naturalWidth || logoImg.width, h = logoImg.naturalHeight || logoImg.height, box = hr * 1.32;
      var s = Math.min(box / w, box / h);
      c.save(); c.beginPath(); c.arc(0, 0, hr * 0.96, 0, TAU); c.clip();
      try { c.drawImage(logoImg, -w * s / 2, -h * s / 2, w * s, h * s); } catch (e) { /* imagen no disponible */ }
      c.restore();
    } else {
      var d = hr * 0.42;
      c.beginPath(); c.moveTo(0, -d); c.lineTo(d * 0.62, 0); c.lineTo(0, d); c.lineTo(-d * 0.62, 0); c.closePath();
      c.fillStyle = theme.hi; c.fill();
    }
    c.restore();
  }

  function currentIndex() {
    var n = state.remaining.length;
    if (!n) return -1;
    var rel = ((-rot) % TAU + TAU) % TAU;
    return Math.min(n - 1, Math.floor(rel / (TAU / n)));
  }

  function resize() {
    var box = $('wheelBox');
    var css = box.clientWidth;
    if (!css) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    size = Math.round(css * dpr);
    cv.width = cv.height = size;
    R = size / 2; rimW = Math.max(12 * dpr, size * 0.04);
    renderWheel(); draw();
  }

  /* ---------- Giro ---------- */
  var lastFlick = 0;
  function onPointerChange(idx) {
    $('liveName').textContent = idx >= 0 ? state.remaining[idx] : '—';
    if (!spinning) return;
    tick();
    var now = performance.now();
    if (!reduceMotion && now - lastFlick > 45) {
      lastFlick = now;
      var p = $('pointer'); p.classList.remove('flick'); void p.getBoundingClientRect(); p.classList.add('flick');
    }
  }

  function frame(t) {
    var dt = lastT ? Math.min(0.05, (t - lastT) / 1000) : 0; lastT = t;
    if (phase === 'accel') { vel += 22 * dt; if (vel >= targetV) { vel = targetV; phase = 'cruise'; } }
    else if (phase === 'decel') { vel -= decel * dt; if (vel <= 0) { vel = 0; phase = 'idle'; } }
    rot = (rot + vel * dt) % TAU;
    bulbStep = Math.floor(t / (vel > 6 ? 90 : 180)) % 2;
    var idx = currentIndex();
    if (idx !== lastIdx) { lastIdx = idx; onPointerChange(idx); }
    draw();
    if (phase === 'idle') { raf = 0; lastT = 0; if (spinning) { spinning = false; landed(); } }
    else raf = requestAnimationFrame(frame);
  }

  function spin() {
    if (phase !== 'idle' || spinning || state.remaining.length < 1 || overlayOpen()) return;
    audio();
    spinning = true; canStop = false; phase = 'accel'; targetV = 12 + rnd() * 5;
    updateUI();
    setTimeout(function () { if (spinning && phase !== 'decel') { canStop = true; updateUI(); } }, 700);
    if (!raf) raf = requestAnimationFrame(frame);
  }

  function stop() {
    if (!spinning || !canStop || phase === 'decel') return;
    var T = 3.2 + rnd() * 3.2;
    decel = vel / T; phase = 'decel'; canStop = false;
    updateUI();
  }

  function landed() {
    pendingIdx = currentIndex();
    updateUI();
    if (pendingIdx < 0) return;
    chime();
    setTimeout(showWinner, reduceMotion ? 150 : 450);
  }

  /* ---------- Ganador ---------- */
  function overlayOpen() { return !$('winOverlay').hidden || !$('endOverlay').hidden || !$('drawer').hidden; }

  function showWinner() {
    var name = state.remaining[pendingIdx];
    if (!name) return;
    $('winName').textContent = name;
    $('winSub').textContent = 'Premio ' + (state.winners.length + 1) + ' de ' + state.all.length;
    $('btnKeep').hidden = false;
    $('winOverlay').hidden = false;
    confetti();
    setTimeout(function () { $('btnContinue').focus(); }, 50);
    updateUI();
  }

  function continueWinner() {
    var name = state.remaining[pendingIdx];
    if (name != null) {
      state.remaining.splice(pendingIdx, 1);
      state.winners.push(name);
      save();
    }
    pendingIdx = -1;
    $('winOverlay').hidden = true;
    stopConfetti();
    renderWheel(); lastIdx = -1;
    var idx = currentIndex(); lastIdx = idx; $('liveName').textContent = idx >= 0 ? state.remaining[idx] : '—';
    draw(); updateUI();
    if (!state.remaining.length && state.winners.length) showEnd();
    else $('btnSpin').focus();
  }

  function keepInWheel() {
    pendingIdx = -1;
    $('winOverlay').hidden = true;
    stopConfetti(); updateUI();
    $('btnSpin').focus();
  }

  function showEnd() {
    $('endSub').textContent = state.winners.length === 1 ? 'Se entregó 1 premio.' : 'Se entregaron ' + state.winners.length + ' premios.';
    $('endOverlay').hidden = false;
    confetti();
    setTimeout(function () { $('btnEndExport').focus(); }, 50);
  }

  /* ---------- Interfaz ---------- */
  function updateUI() {
    var n = state.remaining.length;
    $('nLeft').textContent = n;
    $('nWon').textContent = state.winners.length;
    $('btnSpin').disabled = spinning || n < 1 || overlayOpen();
    $('btnStop').disabled = !spinning || !canStop;
    $('hint').textContent = n < 1
      ? (state.all.length ? 'Ya salieron todos. Reinicia la ronda en Ajustes.' : 'Agrega los nombres en Ajustes.')
      : 'Tecla espacio: girar y parar · F: pantalla completa';
    $('hint').classList.toggle('kb', n >= 1);
    var list = $('winList');
    if (list.childElementCount !== state.winners.length) {
      list.textContent = '';
      for (var i = state.winners.length - 1; i >= 0; i--) {
        var li = document.createElement('li'), num = document.createElement('span');
        num.textContent = (i + 1) + '.';
        li.appendChild(num); li.appendChild(document.createTextNode(state.winners[i]));
        list.appendChild(li);
      }
    }
    $('winEmpty').hidden = state.winners.length > 0;
    $('btnExport').hidden = state.winners.length === 0;
  }

  function setTitle() {
    var t = state.title || 'Rueda de premios';
    $('title').textContent = t;
    document.title = t + ' · Rueda de premios';
  }

  var toastT = 0;
  function toast(msg) {
    var el = $('toast'); el.textContent = msg; el.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove('show'); }, 3800);
  }

  function confirmTap(btn, fn) {
    if (btn.dataset.armed === '1') {
      btn.dataset.armed = ''; btn.textContent = btn.dataset.label; clearTimeout(btn._t); fn(); return;
    }
    btn.dataset.label = btn.dataset.label || btn.textContent;
    btn.dataset.armed = '1'; btn.textContent = '¿Seguro? Toca otra vez';
    btn._t = setTimeout(function () { btn.dataset.armed = ''; btn.textContent = btn.dataset.label; }, 3500);
  }

  /* ---------- Nombres ---------- */
  function parseNames(text) { return String(text).split(/\r?\n/).map(cleanName).filter(Boolean).slice(0, MAX_NAMES); }
  function countNote() {
    var names = parseNames($('inNames').value), seen = {}, dup = 0;
    names.forEach(function (n) { var k = n.toLocaleLowerCase('es'); if (seen[k]) dup++; else seen[k] = 1; });
    var txt = names.length === 1 ? '1 nombre' : names.length + ' nombres';
    if (dup) txt += ' · ' + dup + (dup === 1 ? ' repetido' : ' repetidos') + ' (revisa si son personas distintas)';
    $('namesCount').textContent = txt;
  }
  function applyNames() {
    var names = parseNames($('inNames').value);
    if (!names.length) { toast('Escribe o pega al menos un nombre.'); return; }
    state.all = names; state.remaining = shuffle(names.slice()); state.winners = []; pendingIdx = -1;
    save(); renderWheel(); lastIdx = -1; draw(); updateUI();
    var idx = currentIndex(); $('liveName').textContent = idx >= 0 ? state.remaining[idx] : '—';
    toast(names.length + (names.length === 1 ? ' nombre en la rueda.' : ' nombres en la rueda.'));
    closeDrawer();
  }
  function fromFile(text, isCsv) {
    var lines = String(text).replace(/^﻿/, '').split(/\r?\n/);
    if (isCsv) {
      lines = lines.map(function (line) {
        var d = line.indexOf('\t') >= 0 ? '\t' : line.indexOf(';') >= 0 ? ';' : ',';
        var m = line.match(/^\s*"((?:[^"]|"")*)"/);
        return m ? m[1].replace(/""/g, '"') : line.split(d)[0];
      });
    }
    lines = lines.map(cleanName).filter(Boolean);
    if (lines.length && /^(nombres?|names?|empleados?|colaboradores?)$/i.test(lines[0])) lines.shift();
    return lines.join('\n');
  }

  /* ---------- Ajustes ---------- */
  var lastFocus = null;
  function openDrawer() {
    if (spinning) return;
    lastFocus = document.activeElement;
    $('inTitle').value = state.title;
    $('inNames').value = state.all.join('\n');
    countNote();
    $('scrim').hidden = false; $('drawer').hidden = false;
    updateUI();
    setTimeout(function () { $('btnClose').focus(); }, 30);
  }
  function closeDrawer() {
    $('scrim').hidden = true; $('drawer').hidden = true;
    updateUI();
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------- Exportar ---------- */
  function exportCSV() {
    if (!state.winners.length) { toast('Todavía no hay ganadores.'); return; }
    var esc = function (s) { s = String(s); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
    var lines = ['Orden,Nombre'].concat(state.winners.map(function (n, i) { return (i + 1) + ',' + esc(n); }));
    var blob = new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    var url = URL.createObjectURL(blob), a = document.createElement('a');
    var base = (state.title || 'Rueda de premios').replace(/[^\p{L}\p{N} _.-]/gu, '').trim() || 'Rueda de premios';
    a.href = url; a.download = base + ' - ganadores.csv';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 3000);
  }

  /* ---------- Sonido ---------- */
  var ac = null, lastTick = 0;
  function audio() {
    if (!state.sound) return null;
    try {
      if (!ac) { var A = window.AudioContext || window.webkitAudioContext; if (!A) return null; ac = new A(); }
      if (ac.state === 'suspended') ac.resume();
    } catch (e) { return null; }
    return ac;
  }
  function tick() {
    var a = audio(); if (!a) return;
    var now = a.currentTime; if (now - lastTick < 0.035) return; lastTick = now;
    var o = a.createOscillator(), g = a.createGain();
    o.type = 'triangle'; o.frequency.value = 1500;
    g.gain.setValueAtTime(0.0001, now); g.gain.exponentialRampToValueAtTime(0.09, now + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
    o.connect(g); g.connect(a.destination); o.start(now); o.stop(now + 0.06);
  }
  function chime() {
    var a = audio(); if (!a) return;
    var now = a.currentTime;
    [659.25, 830.61, 987.77, 1318.51].forEach(function (f, i) {
      var o = a.createOscillator(), g = a.createGain(), t = now + i * 0.09;
      o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.13, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
      o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + 1.2);
    });
  }

  /* ---------- Confeti ---------- */
  var cf = $('confetti'), cfx = cf.getContext('2d'), parts = [], cfRaf = 0, cfEnd = 0;
  function confetti() {
    if (reduceMotion) return;
    var d = Math.min(window.devicePixelRatio || 1, 2);
    cf.width = innerWidth * d; cf.height = innerHeight * d;
    var cols = theme.seg.concat([theme.hi, theme.accent]);
    parts = [];
    for (var i = 0; i < 160; i++) {
      var side = i % 2 ? 1 : -1;
      parts.push({
        x: cf.width / 2 + side * cf.width * (0.15 + rnd() * 0.25), y: cf.height * (0.55 + rnd() * 0.2),
        vx: -side * (2 + rnd() * 7) * d, vy: -(10 + rnd() * 11) * d, r: rnd() * TAU, vr: (rnd() - 0.5) * 0.35,
        w: (5 + rnd() * 7) * d, h: (8 + rnd() * 10) * d, c: cols[Math.floor(rnd() * cols.length)]
      });
    }
    cfEnd = performance.now() + 3200;
    if (!cfRaf) cfRaf = requestAnimationFrame(cfFrame);
  }
  function cfFrame(t) {
    cfx.clearRect(0, 0, cf.width, cf.height);
    var d = Math.min(window.devicePixelRatio || 1, 2), fade = Math.max(0, Math.min(1, (cfEnd - t) / 700));
    cfx.globalAlpha = fade;
    parts.forEach(function (p) {
      p.vy += 0.38 * d; p.vx *= 0.985; p.vy *= 0.985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      cfx.save(); cfx.translate(p.x, p.y); cfx.rotate(p.r); cfx.scale(1, Math.cos(p.r * 2));
      cfx.fillStyle = p.c; cfx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); cfx.restore();
    });
    if (t < cfEnd) cfRaf = requestAnimationFrame(cfFrame); else stopConfetti();
  }
  function stopConfetti() { if (cfRaf) cancelAnimationFrame(cfRaf); cfRaf = 0; parts = []; cfx.clearRect(0, 0, cf.width, cf.height); }

  /* ---------- Eventos ---------- */
  $('btnSpin').addEventListener('click', spin);
  $('btnStop').addEventListener('click', stop);
  $('btnContinue').addEventListener('click', continueWinner);
  $('btnKeep').addEventListener('click', keepInWheel);
  $('btnExport').addEventListener('click', exportCSV);
  $('btnEndExport').addEventListener('click', exportCSV);
  $('btnEndClose').addEventListener('click', function () { $('endOverlay').hidden = true; stopConfetti(); updateUI(); });
  $('btnSettings').addEventListener('click', openDrawer);
  $('btnClose').addEventListener('click', closeDrawer);
  $('scrim').addEventListener('click', closeDrawer);

  $('btnSound').addEventListener('click', function () {
    state.sound = !state.sound; this.setAttribute('aria-pressed', String(state.sound)); save();
    if (state.sound) audio();
  });

  var fsOK = document.fullscreenEnabled || document.webkitFullscreenEnabled;
  function isFull() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  function toggleFull() {
    var d = document, el = d.documentElement;
    if (isFull()) (d.exitFullscreen || d.webkitExitFullscreen).call(d);
    else { var req = el.requestFullscreen || el.webkitRequestFullscreen; if (req) { var r = req.call(el); if (r && r.catch) r.catch(function () { toast('Este navegador no dejó poner pantalla completa.'); }); } }
  }
  function onFullChange() {
    var on = isFull();
    document.body.classList.toggle('isFull', on);
    $('fullLabel').textContent = on ? 'Salir de pantalla completa' : 'Pantalla completa';
    $('btnFull').setAttribute('aria-label', on ? 'Salir de pantalla completa' : 'Pantalla completa');
  }
  if (!fsOK) { $('btnFull').hidden = true; $('btnFull2').hidden = true; }
  $('btnFull').addEventListener('click', toggleFull);
  $('btnFull2').addEventListener('click', function () { toggleFull(); this.blur(); });
  document.addEventListener('fullscreenchange', onFullChange);
  document.addEventListener('webkitfullscreenchange', onFullChange);

  var titleT = 0;
  $('inTitle').addEventListener('input', function () {
    state.title = cleanName(this.value).slice(0, 60); setTitle();
    clearTimeout(titleT); titleT = setTimeout(save, 300);
  });
  $('inNames').addEventListener('input', countNote);
  $('btnSaveNames').addEventListener('click', function () {
    if (state.winners.length) confirmTap(this, applyNames); else applyNames();
  });
  $('inFile').addEventListener('change', function () {
    var f = this.files && this.files[0]; this.value = '';
    if (!f) return;
    if (f.size > 2 * 1024 * 1024) { toast('El archivo pesa más de 2 MB.'); return; }
    var isCsv = /\.csv$/i.test(f.name) || f.type === 'text/csv';
    var r = new FileReader();
    r.onload = function () { $('inNames').value = fromFile(r.result, isCsv); countNote(); toast('Revisa la lista y toca «Usar esta lista».'); };
    r.onerror = function () { toast('No se pudo leer el archivo.'); };
    r.readAsText(f, 'utf-8');
  });
  $('inLogo').addEventListener('change', function () { var f = this.files && this.files[0]; this.value = ''; onLogoFile(f); });
  $('btnRemoveLogo').addEventListener('click', function () {
    state.logo = null; state.color = null; logoImg = null; extracted = null;
    save(); setLogoUI(); applyTheme(); toast('Logo quitado.');
  });
  var colorT = 0;
  $('inColor').addEventListener('input', function () {
    if (!/^#[0-9a-f]{6}$/i.test(this.value)) return;
    state.color = this.value.toLowerCase();
    theme = buildTheme();
    var r = document.documentElement.style;
    r.setProperty('--bg', theme.bg); r.setProperty('--bg2', theme.bg2); r.setProperty('--accent', theme.accent);
    r.setProperty('--accentInk', theme.accentInk); r.setProperty('--hi', theme.hi); r.setProperty('--hiA', theme.hiA);
    $('themeColor').setAttribute('content', theme.bg);
    renderWheel(); draw();
    clearTimeout(colorT); colorT = setTimeout(save, 300);
  });
  $('btnAutoColor').addEventListener('click', function () { state.color = null; save(); applyTheme(); });
  $('btnReset').addEventListener('click', function () {
    confirmTap(this, function () {
      state.remaining = shuffle(state.all.slice()); state.winners = []; pendingIdx = -1;
      save(); renderWheel(); lastIdx = -1; draw(); updateUI();
      var idx = currentIndex(); $('liveName').textContent = idx >= 0 ? state.remaining[idx] : '—';
      toast('Ronda reiniciada: todos de vuelta en la rueda.');
      closeDrawer();
    });
  });

  document.addEventListener('keydown', function (e) {
    var tag = e.target && e.target.tagName;
    if (e.key === 'Escape') { if (!$('drawer').hidden) closeDrawer(); return; }
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (overlayOpen()) return;
    if ((e.key === 'f' || e.key === 'F') && fsOK && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); toggleFull(); return; }
    if (e.code === 'Space' || e.key === ' ') {
      // Girar y Parar ya responden solos al espacio; en otros botones (Ajustes, sonido…) el espacio también gira.
      if (e.target === $('btnSpin') || e.target === $('btnStop')) return;
      e.preventDefault();
      if (tag === 'BUTTON') e.target.blur();
      if (!spinning) spin(); else stop();
    }
  });
  // Mantener el foco dentro de Ajustes con Tab
  $('drawer').addEventListener('keydown', function (e) {
    if (e.key !== 'Tab') return;
    var f = this.querySelectorAll('button:not([disabled]),input,textarea');
    var vis = Array.prototype.filter.call(f, function (el) { return el.offsetParent !== null || el.type === 'file'; });
    if (!vis.length) return;
    var first = vis[0], last = vis[vis.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  if (window.ResizeObserver) new ResizeObserver(function () { resize(); }).observe($('wheelBox'));
  else window.addEventListener('resize', resize);

  /* ---------- Inicio ---------- */
  load();
  // Si alguien recargó a media ronda, la persona pendiente sigue en la rueda (no se pierde nadie).
  $('btnSound').setAttribute('aria-pressed', String(state.sound));
  setTitle();
  theme = buildTheme();
  applyTheme();
  setLogoUI();
  resize();
  lastIdx = currentIndex();
  $('liveName').textContent = lastIdx >= 0 ? state.remaining[lastIdx] : '—';
  updateUI();
  if (state.logo) useLogo(state.logo);
  if (document.fonts && document.fonts.load) {
    document.fonts.load('600 20px Archivo').then(function () { renderWheel(); draw(); }, function () {});
  }
})();
