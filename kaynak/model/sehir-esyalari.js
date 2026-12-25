/* KONU: Tabela, sokak eşyaları, şehir parçaları */
/* ---- şehrin 3B parçaları ---- */
const kb = (w, h, d, x, y, z, ry = 0, rx = 0, rz = 0) => {
  const g = new THREE.BoxGeometry(w, h, d), u = g.attributes.uv, S = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let i = 0; i < 24; i++) {const [a, b] = S[i >> 2]; u.setXY(i, u.getX(i) * a * .6, u.getY(i) * b * .6)}
  return [g, new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)).setPosition(x, y, z)]
};
const cm = (m, c, o) =>
  Object.assign(m.clone(), {color: c.isColor ? c: Array.isArray(c) ? new THREE.Color(...c): hx(c), ...o}),
  flat3 = (c, o) => MS({color: hx(c), roughness: .75, ...o}),
  CM = {kerb: cm(mConc, [1.05, 1.05, 1]), pave: cm(mConc, [.62, .62, .6]), ray: cm(mConc, [.95, .93, .86]),
    cel: flat3('#5b5d5c', {metalness: .7, roughness: .4}), cam: flat3('#1a2226', {metalness: .5, roughness: .18}),
    cz: flat3('#c9c6b8', {roughness: .9}), sari: flat3('#c79a2e'), siyah: flat3('#1b1b1a'), tel: flat3('#16171a'),
    su: flat3('#26383a', {metalness: .3, roughness: .12})};
for (const k in CM) MATS.add(CM[k]);
for (const k of['kerb', 'pave', 'ray', 'cz', 'sari']) {
  CM[k].polygonOffset = true;
  CM[k].polygonOffsetFactor = k == 'cz' || k == 'sari' ? -4: -2
}
/* araçlar: gövde +z yönüne uzanır */
const wheels = (W, zs, r = .3) =>
  zs.flatMap(z =>
    [-1, 1].map(s =>
      [new THREE.CylinderGeometry(r, r, .2, 14),
        new THREE.Matrix4().makeRotationZ(1.57).setPosition(s * (W / 2 - .08), r, z)]));
for (const [c, col]of[[0, '#6f9440'], [1, '#b07a2c']]) {
  const L = 8.4, W = 1.86, n = 6;
  LIB['bus' +
    c] = [geoM(merge([kb(W, .72, L, 0, .74, 0), kb(W, .34, L, 0, 2, 0), kb(W - .16, .08, L - .3, 0, 2.2, 0),
      ...arr(n + 1, i => kb(W + .01, .8, .12, 0, 1.45, -L / 2 + .06 + i * (L - .12) / n))]),
    cm(mRust, hx(col).multiplyScalar(2.1), {metalness: .15})),
    geoM(merge([kb(W - .06, .76, L - .08, 0, 1.47, 0)]), CM.cam),
    geoM(merge([...wheels(W, [-2.7, 2.6]), kb(W + .03, .2, L + .03, 0, .42, 0)]), CM.siyah),
    geoM(merge([kb(1, .2, 1.4, 0, 2.32, -1.5), kb(1, .2, 1.4, 0, 2.32, 1.2),
      kb(.03, .1, .26, -W / 2 - .01, .8, L / 2 - .3), kb(.24, .12, .04, -.62, .72, L / 2 + .01),
      kb(.24, .12, .04, .62, .72, L / 2 + .01)]),
      CM.kerb)]
}
for (const [c, col, box]of[[0, '#c9c9c2', '#7da23e'], [1, '#8d3b2c', '#a9a89d']]) {
  LIB['kamyon' +
    c] = [geoM(merge([kb(1.8, 1.75, 3.7, 0, 1.5, -.95), ...arr(7, i => kb(1.84, 1.7, .05, 0, 1.5, -2.65 + i * .56))]),
    cm(mCorr, hx(box).multiplyScalar(2.3), {side: 0, metalness: .1})),
    geoM(merge([kb(1.7, .72, 1.6, 0, .82, 1.95), kb(1.6, .62, 1.05, 0, 1.42, 1.7)]),
      cm(mRust, hx(col).multiplyScalar(2), {metalness: .15})),
    geoM(merge([kb(1.63, .46, .98, 0, 1.44, 1.78), kb(1.4, .2, .03, 0, .95, 2.77)]), CM.cam),
    geoM(merge([...wheels(1.7, [-1.9, 1.9], .34), kb(1.2, .16, 5.2, 0, .48, -.1)]), CM.siyah)]
}
[['#7a3b28'], ['#2f5b74'], ['#6b6a3e']].forEach(([c], i) =>
  LIB['kont' +
    i] = [geoM(merge([kb(1.95, 1.95, 5.7, 0, 1, 0), ...arr(20, j => kb(2.01, 1.7, .1, 0, 1, -2.7 + j * .284))]),
    cm(mCorr, hx(c).multiplyScalar(2.6), {side: 0})),
    geoM(merge([...[-1, 1].flatMap(s => [-1, 1].map(q => kb(.12, 2.05, .12, s * .96, 1.02, q * 2.82))),
      ...[-.5, -.15, .15, .5].map(x => kb(.04, 1.8, .05, x, 1, 2.89))]),
      CM.cel)]);
LIB.blok0 = [geoM(merge([kb(.42, .5, 1.8, 0, .27, 0), kb(.6, .16, 1.86, 0, .08, 0)]), cm(mConc, [1.3, 1.28, 1.2]))];
LIB.blok1 = [LIB.blok0[0], geoM(merge([-.75, -.25, .25, .75].map(z => kb(.44, .3, .2, 0, .34, z, 0, .5))), CM.sari),
  geoM(merge([-.5, 0, .5].map(z => kb(.435, .3, .2, 0, .34, z, 0, .5))), CM.siyah)];
LIB.koltuk = [geoM(merge([kb(.6, .16, .5, 0, .3, .05), kb(.6, .5, .12, 0, .5, -.2),
  kb(.08, .42, .5, -.32, .26, .02), kb(.08, .42, .5, .32, .26, .02)]),
  flat3('#6b1f1c', {roughness: .9}))];
LIB.bank = [geoM(merge([kb(1.6, .06, .4, 0, .36, 0), kb(1.6, .3, .05, 0, .58, -.2), kb(.08, .36, .36, -.6, .18, 0),
  kb(.08, .36, .36, .6, .18, 0)]),
  cm(mPlank, [1.3, 1, .75]))];
for (const k in LIB) if (/^(bus|tram|kamyon|kont|blok|koltuk|bank)/.test(k)) for (const p of LIB[k]) MATS.add(p.m);
const signT = new Map, sign = (t, bg, fg) => {
  if (!signT.has(t)) signT.set(t, MS({map: ctex(cv2(512, 96, g => {
    g.fillStyle = bg;
    g.fillRect(0, 0, 512, 96);
    g.fillStyle = '#0003';
    for (let i = 0; i < 90; i++) g.fillRect(R() * 512, R() * 96, rnd(2, 50), rnd(1, 3));
    g.fillStyle = fg;
    let s = 74;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    do g.font = `700 ${s}px "Barlow Condensed",sans-serif`; while (g.measureText(t).width > 480 && (s -= 4));
    g.fillText(t, 256, 52);
    g.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 40; i++) {
      g.fillStyle = R() < .5 ? '#5a3a2455': '#1a1a1a44';
      g.fillRect(R() * 512, R() * 96, rnd(1, 5), rnd(4, 30))
    }
  }), 0), roughness: .6}));
  return signT.get(t)
};
/* dış kabuk: pencere sıraları, korniş, kapı, tabela. İçeri girince ya da arkasında kalınca kaybolur */
const SKM = new Map;
let skins = [];
LIB.blokB = LIB.betonBlok.map(p => ({...p, g: p.g.clone().rotateY(Math.PI / 2)}));
/* tel çit: baklava örgü, uzakta siyahlaşmaz, yarı saydam griye döner */
{
  const t = ctex(cv2(128, 128, g => {
    for (const [c, w]of[['#2c2f30', 9], ['#b9bfc0', 5]]) {
      g.strokeStyle = c;
      g.lineWidth = w;
      g.beginPath();
      for (const o of[-128, 0, 128]) {
        g.moveTo(o - 10, -10);
        g.lineTo(o + 138, 138);
        g.moveTo(o + 138, -10);
        g.lineTo(o - 10, 138)
      }
      g.stroke()
    }
  }));
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(11, 13);
  t.anisotropy = 8;
  const m = MS({map: t, transparent: true, side: 2, depthWrite: false, roughness: .5, metalness: .4}),
    d = flat3('#7d8384', {metalness: .5, roughness: .45});
  MATS.add(m);
  MATS.add(d);
  LIB.citTel = [geoM(new THREE.PlaneGeometry(1.6, 1.86).translate(0, 1.03, 0), m, {cast: 0}),
    geoM(merge([kb(1.6, .045, .045, 0, 1.96, 0), kb(1.6, .03, .03, 0, .1, 0), kb(1.6, .03, .03, 0, 1.03, 0)]), d)]
}
/* ev arazisinin tel çiti: 2 m'lik bölme, direk, köşe; dışarı (-z) eğik dikenli tel */
{
  const t = ctex(cv2(256, 256, g => {
    for (const [c, w]of[['#26241f', 17], ['#d2cdbd', 12]]) {
      g.strokeStyle = c;
      g.lineWidth = w;
      g.beginPath();
      for (const o of[-256, 0, 256]) {
        g.moveTo(o - 20, -20);
        g.lineTo(o + 276, 276);
        g.moveTo(o + 276, -20);
        g.lineTo(o - 20, 276)
      }
      g.stroke()
    }
  }));
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(13, 12);
  t.anisotropy = 8;
  const m = MS({map: t, transparent: true, side: 2, depthWrite: false, roughness: .55, metalness: .35}),
    d = flat3('#7b7a70', {metalness: .45, roughness: .5}), p = flat3('#6d4f39', {metalness: .3, roughness: .75}),
    b = flat3('#8f8a7c', {metalness: .5, roughness: .45}), k = flat3('#77736a', {roughness: .95});
  for (const q of[m, d, p, b, k]) MATS.add(q);
  /* ince borular ve dikenler az köşeli: evin çevresinde 90 bölme var */
  const c = (r, h, x, y, z, rx = 0, rz = 0) =>
    [new THREE.CylinderGeometry(r, r, h, r < .008 ? 3: r < .025 ? 5: 8, 1, r < .025),
      new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, 0, rz)).setPosition(x, y, z)],
    L = [], tel = [[2.14, -.1], [2.25, -.2], [2.36, -.3]];
  for (const [y, z]of tel) {
    L.push(kb(2, .014, .014, 0, y, z));
    for (let i = 0; i < 9; i++) L.push(c(.006, .1, -.9 + i * .225, y, z, .8, i % 2 ? .9: -.7))
  }
  LIB.citEv = [geoM(new THREE.PlaneGeometry(2, 1.92).translate(0, 1.02, 0), m, {cast: 0}),
    geoM(merge([c(.022, 2, 0, 1.98, 0, 0, Math.PI / 2), c(.012, 2, 0, .08, 0, 0, Math.PI / 2),
      c(.009, 2, 0, 1.03, .012, 0, Math.PI / 2)]),
      d),
    geoM(merge(L), b, {cast: 0})];
  LIB.citEvD = [geoM(merge([c(.04, 2.06, 0, 1.03, 0), c(.018, .46, 0, 2.2, -.16, -.74)]), p),
    geoM(merge([c(.13, .1, 0, .03, 0)]), k)];
  LIB.citEvK = [geoM(merge([c(.062, 2.4, 0, 1.2, 0), c(.03, 1.75, .62, .98, .0, 0, .78),
    c(.03, 1.75, 0, .98, .62, -.78)]),
    p),
    geoM(merge([c(.19, .12, 0, .04, 0)]), k)]
}
/* çayır çiçeği: düz çimin üstünde minik beyaz noktalar */
{
  const m = patch(MS({vertexColors: true, roughness: 1}), {wind: .012});
  MATS.add(m);
  const r = (i, q, v) => {
    const t = Math.sin(i * 12.9898 + q * 78.233 + v * 37.7) * 43758.5453;
    return t - Math.floor(t)
  }, yap2 = (ad, P0, C0, N0, I0) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P0, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(N0, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(C0, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(P0.length / 3 * 2), 2));
    g.setIndex(I0);
    LIB[ad] = [geoM(g, m, {cast: 0})];
    SMALL.add(ad)
  };
  for (let v = 0; v < 2; v++) {
    const P0 = [], C0 = [], N0 = [], I0 = [];
    for (let i = 0; i < 26; i++) {
      const a = r(i, 11, v) * 6.283, d = Math.sqrt(r(i, 12, v)) * .6, x = Math.sin(a) * d, z = Math.cos(a) * d,
        h = .05 + r(i, 13, v) * .05, s = .014 + r(i, 14, v) * .014, b = P0.length / 3;
      for (let q = 0; q < 5; q++) {
        const t = q * 1.2566 + a;
        P0.push(x + Math.sin(t) * s, h, z + Math.cos(t) * s);
        C0.push(1, 1, 1);
        N0.push(0, 1, 0)
      }
      I0.push(b, b + 1, b + 2, b, b + 2, b + 3, b, b + 3, b + 4)
    }
    yap2('grassC' + 'i' + v, P0, C0, N0, I0)
  }
  /* kuru uzun ot öbekleri (giriş yolu) */
  for (let v = 0; v < 3; v++) {
    const P0 = [], C0 = [], N0 = [], I0 = [];
    for (let i = 0; i < 34; i++) {
      const a = r(i, 41, v) * 6.283, d = Math.sqrt(r(i, 42, v)) * .34, x = Math.sin(a) * d, z = Math.cos(a) * d,
        h = .26 + r(i, 43, v) * .34, w = .013 + r(i, 44, v) * .012, y = r(i, 45, v) * 6.283,
        l = .05 + r(i, 46, v) * .2, cx = Math.cos(y) * w, cz = -Math.sin(y) * w, lx = Math.sin(y) * l,
        lz = Math.cos(y) * l, b = P0.length / 3, k = .8 + r(i, 47, v) * .4;
      P0.push(x - cx, 0, z - cz, x + cx, 0, z + cz, x - cx * .8 + lx * .35, h * .55, z - cz * .8 + lz * .35,
        x + cx * .8 + lx * .35, h * .55, z + cz * .8 + lz * .35, x + lx, h, z + lz);
      for (const q of[.3, .3, .75, .75, 1.12]) C0.push(q * k, q * k, q * k);
      for (let j = 0; j < 5; j++) N0.push(lx * .8, 1, lz * .8);
      I0.push(b, b + 1, b + 2, b + 1, b + 3, b + 2, b + 2, b + 3, b + 4)
    }
    yap2('grassS' + v, P0, C0, N0, I0)
  }
}
for (const [k, src, n]of[['cali0', 'shrub', phone ? 5: 7], ['cali1', 'bush', phone ? 4: 5]]) {
  const rn = (i, q) => (Math.sin(i * 12.9 + q * 78.2 + (k == 'cali1' ? 3: 0)) * 43758.5 % 1 + 1) % 1; /* gür çalı: aynı bitkiden çevresine yatık birkaç dal */
  const M = arr(n, i => {
    const a = i * 2.399, d = i ? .13 + rn(i, 1) * .16: 0, e = i ? .3 + rn(i, 2) * .3: 0,
      z = (k == 'cali1' ? .62: .82) + rn(i, 3) * .25;
    return new THREE.Matrix4().compose(new V3(Math.sin(a) * d, -.02, Math.cos(a) * d),
      new THREE.Quaternion().setFromAxisAngle(new V3(Math.cos(a), 0, -Math.sin(a)),
        e).multiply(new THREE.Quaternion().setFromAxisAngle(new V3(0, 1, 0),
        rn(i, 4) * 6.3)),
      new V3(z, z * .86, z))
  });
  LIB[k] = (k == 'cali1' ? LIB.bushh.slice(0, -1): LIB.shrubh).map(p => ({...p, g: merge(M.map(m => [p.g, m]))}))
}
LIB.tezgah = [geoM(merge([kb(.96, .7, .6, 0, .36, 0)]), cm(mPlank, [1.1, .95, .8])),
  geoM(merge([kb(1, .05, .66, 0, .73, 0)]), CM.kerb)];
for (const p of LIB.tezgah) MATS.add(p.m);
for (const p of LIB.apKornis) p.m.color.set(2.1, 1.95, 1.7);
for (const p of LIB.apPenKucuk) if (p.m.map) p.m.color.set(2.3, 2.1, 1.85);
