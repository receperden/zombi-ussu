/* KONU: Sığınağın düğmeyle ağır ağır açılan hangar kapıları */
/* İki kanat ortadan ayrılıp duvarın içine kayar. Düğme direği kapının iki yanında da vardır, düğmesi kapalıyken kırmızı,
   açıkken yeşil, kapı yürürken sarı yanıp söner. Açılan kapı açık kalır, yeniden kapanmaz. Zombiler bu kapıyı açamaz ve kıramaz; motorun sesi onları çeker.
   h: yatay mı, n: kaç kare, s: açılma süresi (saniye), D: düğmelerin yeri */
const HGL = [{x: 22, y: 42, h: 1, n: 4, s: 7, D: [[21.3, 43.5], [22.3, 41.5]]},
  {x: 22, y: 19, h: 1, n: 4, s: 7, D: [[22.3, 20.5], [22.3, 18.5]]},
  {x: 21, y: 3, h: 0, n: 3, s: 5.5, D: [[22.3, 6.6], [20.6, 6.5]]},
  {x: 36, y: 13, h: 0, n: 3, s: 5.5, D: [[35.6, 16.5], [37.4, 16.5]]},
  {x: 37, y: 3, h: 0, n: 3, s: 5.5, D: [[36.6, 6.6], [38.4, 6.6]]}],
  HGR = {kapali: hx('#ff2a14').multiplyScalar(2.2), acik: hx('#2cff52').multiplyScalar(1.7), yurur: hx('#ffb010').multiplyScalar(2.6)};
function hgKur() {
  G.hg = HGL.map(q => {
    const k = {...q, ac: 0, o: 0, ses: 0, E: []};
    for (let i = 0; i < q.n; i++) {
      const X = q.x + (q.h ? i: 0), Y = q.y + (q.h ? 0: i);
      k.E.push({x: X, y: Y, t: 'brick', nat: 1, sk: 1, v: .5, dvr: 1})
    }
    k.c = {x: (q.x + (q.h ? q.n / 2: .5)) * T, y: (q.y + (q.h ? .5: q.n / 2)) * T};
    k.D = q.D.map(([x, y]) => ({t: 'hangar', kapi: k, x: x - .5, y: y - .5}));
    for (const e of k.E) set(e.x, e.y, e);
    return k
  })
}
function hgYakin(m) {
  let b = null;
  /* açılmış kapının düğmesi artık seçilmez */
  for (const k of G.hg) if (k.o < 1) for (const e of k.D) {
    const d = dist(P, mid(e));
    if (d < m && los(P, mid(e))) {m = d; b = e}
  }
  return b
}
const hgYurur = k => k.o != k.ac, hgYaz = e => e.kapi.ac ? 'Kapı açılıyor…': 'Kapıyı aç';
function hgKul(e) {
  const k = e.kapi;
  if (k.ac) return;
  k.ac = 1;
  k.ses = .35;
  snd('tik', mid(e), 1.6);
  snd('kilit', k.c, 1, .7);
  hark(k.c.x, k.c.y, 780, P)
}
/* kanadın geçtiği kareler sırayla açılır: önce ortası */
function hgKare(k) {
  let n = 0;
  k.E.forEach((e, i) => {
    const ic = Math.abs(i + .5 - k.n / 2) + .5, bos = k.o * k.n / 2 >= Math.min(ic, k.n / 2) - .06, v = bos ? null: e;
    if (at(e.x, e.y) != v) {set(e.x, e.y, v); n = 1}
  });
  if (n) {G.nc = null; G.field = null}
}
function hgTik(dt) {
  for (const k of G.hg) {
    if (!hgYurur(k)) continue;
    k.o = Math.min(1, k.o + dt / k.s);
    hgKare(k);
    if ((k.ses -= dt) < 0) {
      k.ses = .5;
      snd('kurdemir', k.c, .8, .5);
      snd('demv', k.c, .35, .45)
    }
    if (hgYurur(k)) continue;
    snd('task', k.c, .9, .55);
    hark(k.c.x, k.c.y, 780, P);
    if (dist(P, k.c) < 200 && !calm) shake = Math.max(shake, 3)
  }
}
/* ---- çizim ---- */
/* taban 0, duvarlarla birlikte alçalan kutu */
function hgKutu(l, C, w, h, d, x, y, z, c) {
  const a = y - h / 2, e = y + h / 2;
  for (const [p, q]of a < ALC - .01 && e > ALC + .01 ? [[a, ALC], [ALC, e]]: [[a, e]])
    l.push([new THREE.BoxGeometry(w, q - p, d), new THREE.Matrix4().makeTranslation(x, (p + q) / 2, z), hx(c), C])
}
function hgGeo(l) {
  const g = birles(l), a = [];
  for (const [b, , , C]of l) for (let i = 0; i < b.attributes.position.count; i++) a.push(...C);
  g.setAttribute('aC', new THREE.Float32BufferAttribute(a, 3));
  return g
}
function hgSahne(add0) {
  const S = [];
  for (const k of G.hg) {
    const X = k.c.x / T, Z = k.c.y / T, L = k.n / 2, C = [X, Z, k.h ? 0: 1], y0 = YUK - .06;
    k.M = [-1, 1].map(s => {
      const l = [], b = (w, h, d, x, y, c) => hgKutu(l, C, w, h, d, s * x, y, 0, c);
      b(L, y0 - .1, .3, L / 2, y0 / 2 + .05, '#66716f');
      for (let i = 0; i < 4; i++) b(L - .3, .09, .4, L / 2 + .06, .36 + i * .55, '#4b5553');
      b(.09, y0 - .12, .4, L - .1, y0 / 2 + .05, '#4b5553');
      for (let i = 0; i < 9; i++) b(.16, y0 / 9, .37, .08, .06 + (i + .5) * (y0 - .06) / 9, i % 2 ? '#1b1c1a': '#c9991f');
      const m = add0(hgGeo(l), icBoya, 0);
      m.castShadow = true;
      /* alçalan duvarın üstüyle aynı düzlemde titremesin */
      m.scale.y = .985;
      m.s = s;
      if (!k.h) m.rotation.y = -Math.PI / 2;
      return m
    });
    /* pervaz, üst kiriş, düğme direkleri */
    const K = (w, h, d, a, y, c, C1 = C) => hgKutu(S, C1, k.h ? w: d, h, k.h ? d: w, X + (k.h ? a: 0), y, Z + (k.h ? 0: a), c);
    for (const s of[-1, 1]) K(.1, YUK - .02, .76, s * (L + .02), YUK / 2, '#3c4442');
    K(k.n, .24, .76, 0, YUK - .12, '#3c4442', [C[0], C[1], C[2] + 2]);
    K(k.n, .02, .5, 0, .1, '#2d3230');
    const t = [];
    for (const e of k.D) {
      const x = e.x + .5, z = e.y + .5;
      hgKutu(S, C, .3, .05, .3, x, .11, z, '#2f3534');
      hgKutu(S, C, .11, .8, .11, x, .5, z, '#c9991f');
      hgKutu(S, C, .34, .14, .34, x, .96, z, '#3c4442');
      t.push([new THREE.CylinderGeometry(.1, .115, .08, 14), new THREE.Matrix4().makeTranslation(x, 1.07, z)])
    }
    k.isk = new THREE.MeshBasicMaterial({color: HGR.kapali.clone(), fog: false});
    add0(merge(t), k.isk, 0).receiveShadow = false
  }
  add0(hgGeo(S), icBoya, 0).castShadow = true;
  hgCiz()
}
function hgCiz() {
  for (const k of G.hg) {
    const q = k.o * (k.n / 2 + .04), sal = hgYurur(k) && !calm ? Math.sin(time * 47) * .006: 0;
    for (const m of k.M) m.position.set(k.c.x / T + (k.h ? m.s * q: sal), 0, k.c.y / T + (k.h ? sal: m.s * q));
    k.isk.color.copy(hgYurur(k) ? time * 3 % 1 < .5 ? HGR.yurur: HGR.kapali: k.ac ? HGR.acik: HGR.kapali)
  }
}
