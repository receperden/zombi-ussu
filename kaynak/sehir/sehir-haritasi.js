/* KONU: Şehrin harita ekranı */
/* zemin maskesi */
function cityPaint(k, b, MU, WE) {
  k.fillStyle = 'rgb(0,255,0)';
  for (let y = 0; y < G.h; y++)
    for (let x = 0; x < G.w; x++) if (!green(x + .5, y + .5)) k.fillRect(x, y, 1.08, 1.08);
  const f = (x, y, w, h) => k.fillRect(x, y, w, h);
  f(AV[0] + 2, -5, AV[1] - AV[0] - 4, G.h + 10);
  for (const [a, c]of ST) f(-5, a + 1.5, G.w + 10, c - a - 3);
  f(LOT.x, LOT.y, LOT.w, LOT.h + 4);
  f(110, 95, 56, 20);
  f(5, 152, 86, 6);
  k.beginPath();
  k.arc(SQ[0], SQ[1], 12, 0, 7);
  k.fill();
  for (let i = 0; i < 520; i++) {
    const x = rnd(0, G.w), y = rnd(0, G.h), r = rnd(1, 3.5);
    if (green(x, y) && green(x + r, y) && green(x - r, y) && green(x, y + r) && green(x, y - r))
      b(x, y, r, MU, rnd(.15, .5));
      else if (i % 3 == 0) b(x, y, r * .35, MU, .25)
  }
  for (let i = 0; i < 120; i++) b(99.5 + rnd(-5, 5), rnd(0, G.h), rnd(.3, 1.1), WE, .5);
  for (let y = 136; y < 178; y += .5) b(133 + rnd(-.5, .5), y, rnd(1, 2), MU, .4);
  for (let x = 112; x < 154; x += .5) b(x, 157 + rnd(-.5, .5), rnd(1, 2), MU, .4);
  for (let i = 0; i < 150; i++) b(rnd(5, 66), rnd(159, 183), rnd(1, 3), MU, .45)
}
/* harita ekranı: şehrin tepeden çekilmiş görüntüsü (assets/sehir-harita.webp, 200 m genişlik, eğim .42).
   Dünya noktası (x, y metre, h yükseklik) -> resim: x, y*cos-h*sin */
const HC2 = Math.cos(.42), HS2 = Math.sin(.42), hImg = new Image();
let HW = 200, HH = 188 * HC2;
let hm = null;
const hMin = () => Math.min(hm.w / HW, hm.h / HH);
function cityMap() {
  if (paused) return;
  if (G.avm) return avmMap();
  HW = 200;
  HH = 188 * HC2;
  $('mapl').hidden = false;
  const mk = $('mapk');
  if (mk) mk.hidden = true;
  const mg = $('mapg');
  if (mg) mg.hidden = true;
  snd('harita');
  paused = true;
  calm0();
  stick.x = stick.y = 0;
  for (const k in keys) keys[k] = 0;
  if (!hImg.src) hImg.src = 'assets/sehir-harita.webp';
  hImg.onload = () => hm && hDraw();
  hImg.onerror = () => {hImg.bad = 1; hm && hDraw()};
  $('mapv').hidden = false;
  hm = {p: new Map, z: 0, cx: P.x / T, cy: P.y / T * HC2, w: 1, h: 1};
  hSize();
  hm.z = Math.max(hMin(), Math.min(hm.w, hm.h) > 560 ? hMin(): Math.max(hm.w / HW, hm.h / HH));
  hDraw();
  $('mapx').focus({preventScroll: true})
}
function hSize() {
  const q = $('mapc'), d = Math.min(2, devicePixelRatio || 1);
  hm.w = innerWidth;
  hm.h = innerHeight;
  q.width = hm.w * d;
  q.height = hm.h * d;
  hm.d = d
}
function mapClose() {
  hm = null;
  $('mapv').hidden = true;
  paused = false;
  hud()
}
function hZoom(k, x = hm.w / 2, y = hm.h / 2) {
  const z = clamp(hm.z * k, hMin(), hMin() * 7), f = 1 / hm.z - 1 / z;
  hm.cx += (x - hm.w / 2) * f;
  hm.cy += (y - hm.h / 2) * f;
  hm.z = z;
  hDraw()
}
function hDraw() {
  if (G.avm) return avmDraw();
  const {w, h, z, d} = hm, q = $('mapc').getContext('2d'), fx = w / 2 / z, fy = h / 2 / z;
  hm.cx = fx * 2 >= HW ? HW / 2: clamp(hm.cx, fx, HW - fx);
  hm.cy = fy * 2 >= HH ? HH / 2: clamp(hm.cy, fy, HH - fy);
  const X = x => (x - hm.cx) * z + w / 2, Y = (y, e = 0) => (y * HC2 - e * HS2 - hm.cy) * z + h / 2;
  q.setTransform(d, 0, 0, d, 0, 0);
  q.fillStyle = '#0b0c0a';
  q.fillRect(0, 0, w, h);
  q.imageSmoothingQuality = 'high';
  if (hImg.complete && hImg.naturalWidth) q.drawImage(hImg, X(0), Y(0), HW * z, HH * z); else {
    q.fillStyle = '#e8e6d8';
    q.textAlign = 'center';
    q.font = '600 20px "Barlow Condensed",sans-serif';
    q.fillText(hImg.bad ? 'Harita görüntüsü yüklenemedi': 'Harita yükleniyor', w / 2, h / 2)
  }
  q.textAlign = 'center';
  q.textBaseline = 'middle';
  q.lineJoin = 'round';
  const yaz = (t, x, y, s, c) => {
    q.font = `700 ${s}px "Barlow Condensed",sans-serif`;
    q.lineWidth = s * .26;
    q.strokeStyle = '#0a0b08e6';
    q.strokeText(t, x, y);
    q.fillStyle = c;
    q.fillText(t, x, y)
  }, yazi = (n, x, y, g, c) => {
    let s = clamp(z * 3.4, 12, 24);
    q.font = `700 ${s}px "Barlow Condensed",sans-serif`;
    const t = q.measureText(n).width > g * z * 1.02 ? n.split(' '): [n],
      m = Math.max(...t.map(r => q.measureText(r).width));
    if (m > g * z * 1.15) s = Math.max(9.5, s * g * z * 1.15 / m);
    t.forEach((r, i) => yaz(r, x, y + (i - (t.length - 1) / 2) * s, s, c))
  };
  for (const e of G.exits) {
    const x = X(clamp(e.x / T, 3, 197)), y = Y(clamp(e.y / T, 4, 184)), r = clamp(z * 8, 26, 64);
    if (e.on) {
      const g = q.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, '#62ff4ad0');
      g.addColorStop(1, '#62ff4a00');
      q.fillStyle = g;
      q.beginPath();
      q.arc(x, y, r, 0, 7);
      q.fill()
    }
    const s = clamp(z * 3.2, 13, 21), l = e.on ? 'METRO': 'Kapalı';
    q.font = `700 ${s}px "Barlow Condensed",sans-serif`;
    const m = q.measureText(l).width / 2 + 6;
    yaz(l, clamp(x, m, Math.max(m, w - m)), y, e.on ? s: s * .8, e.on ? '#dcffd2': '#a9a79a')
  }
  for (const b of CITY)
    if (b.n) yazi(b.n, X(b.x + b.w / 2), Y(b.y + b.h / 2, b.H || 0), b.w, b.in ? '#fff': '#ff9a80');
  yazi('Park', X(133), Y(157), 44, '#fff');
  yazi('Otopark', X(185), Y(31), 18, '#fff');
  yazi('Meydan', X(SQ[0]), Y(SQ[1] + 6.5), 18, '#ffe9b0');
  const px = X(P.x / T), py = Y(P.y / T), a = Math.atan2(Math.sin(P.va || 0), -Math.cos(P.va || 0) * HC2),
    r = clamp(z * 3, 11, 17);
  q.save();
  q.translate(px, py);
  q.fillStyle = '#ffd13b40';
  q.beginPath();
  q.arc(0, 0, r * 1.7, 0, 7);
  q.fill();
  q.rotate(a);
  q.fillStyle = '#ffd13b';
  q.strokeStyle = '#14150f';
  q.lineWidth = 2.5;
  q.beginPath();
  q.moveTo(0, -r);
  q.lineTo(r * .75, r * .8);
  q.lineTo(0, r * .42);
  q.lineTo(-r * .75, r * .8);
  q.closePath();
  q.stroke();
  q.fill();
  q.restore()
}
{
  const q = $('mapc');
  q.onpointerdown = e => {
    if (!hm) return;
    q.setPointerCapture(e.pointerId);
    hm.p.set(e.pointerId, [e.clientX, e.clientY])
  };
  q.onpointermove = e => {
    const o = hm && hm.p.get(e.pointerId);
    if (!o) return;
    const n = [e.clientX, e.clientY];
    if (hm.p.size == 1) {
      hm.cx -= (n[0] - o[0]) / hm.z;
      hm.cy -= (n[1] - o[1]) / hm.z;
      hm.p.set(e.pointerId, n);
      hDraw()
    } else {
      const b = [...hm.p].find(([i]) => i != e.pointerId)[1], L0 = Math.hypot(o[0] - b[0], o[1] - b[1]),
        L1 = Math.hypot(n[0] - b[0], n[1] - b[1]);
      hm.cx -= (n[0] - o[0]) / 2 / hm.z;
      hm.cy -= (n[1] - o[1]) / 2 / hm.z;
      hm.p.set(e.pointerId, n);
      if (L0 > 12) hZoom(L1 / L0, (n[0] + b[0]) / 2, (n[1] + b[1]) / 2)
    }
  };
  q.onpointerup = q.onpointercancel = e => hm && hm.p.delete(e.pointerId);
  q.addEventListener('wheel', e => {
    e.preventDefault();
    hm && hZoom(Math.exp(-e.deltaY * .0014), e.clientX, e.clientY)
  }, {passive: false});
  $('mapx').onclick = () => hm && mapClose();
  $('mapa').onclick = () => hm && hZoom(1.5);
  $('mape').onclick = () => hm && hZoom(1 / 1.5);
  addEventListener('resize', () => {
    if (hm) {hSize(); hZoom(1)}
  })
}
