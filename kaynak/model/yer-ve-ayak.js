/* KONU: Yer karoları, ayak ve tezgâh parçaları */
/* parke; duvarın altında zemin yarım kare içeri uzanır */
function floors3() {
  for (const k in S.fl) {const [x, y] = k.split(','); put('tile', +x + .5, 0, +y + .5, 0, 1)}
  for (const e of G.cells)
    if (e && !e.nat && (e.t == 'wall' || e.t == 'door') && !flat0(e.x, e.y))
      for (const a of[-1, 1])
        for (const b of[-1, 1])
          if (flat0(e.x + a, e.y) || flat0(e.x, e.y + b) || flat0(e.x + a, e.y + b))
            put('tileq', e.x + .5 + a * .25, 0, e.y + .5 + b * .25, 0, 1)
}
const armK = (l, x, y, i) => l == 1 ? 'arm1' + 'adbaced'[Math.abs((x | 0) * 5 + (y | 0) * 3 + i * 2) % 7]: 'arm' + l,
  flink = (x, y) => {
  const n = at(x, y);
  return n && !n.nat && (n.t == 'fence' || n.t == 'citkapi' || n.t == 'wall' || n.t == 'door')
};
const benchR = e => {
  if (e.r != null) return e.r * Math.PI / 2;
  const w = (a, b) => {const q = at(e.x + a, e.y + b); return q && (q.t == 'wall' || q.t == 'door')};
  return w(0, -1) ? 0: w(-1, 0) ? Math.PI / 2: w(1, 0) ? -Math.PI / 2: w(0, 1) ? Math.PI: 0
}, GOK = new THREE.Color(.42, 1.45, .36), GNO = new THREE.Color(2.3, .32, .22), FOK = hx('#8fe05a'),
  FNO = hx('#ff5a3c'), FID = hx('#d8d4c0');
/* kırılabilen kaya: süs taşlarından ayrılsın diye açık renkli */
{
  const pr = MS({color: hx('#d8a548'), roughness: .34, metalness: .55, emissive: hx('#2a1c08')}),
    ag = MS({color: hx('#1d1812'), roughness: .9}),
    kr = MS({color: hx('#a8241c'), roughness: .55, emissive: hx('#1a0403')}),
    sl = (r0, r1, l, z) =>
      [new THREE.CylinderGeometry(r1, r0, l, 10),
        new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(0, 0, z)],
    o = {recv: 1}, G2 = (l, m, q) => geoM(merge(l), m, q);
  LIB.kovan0 = [G2([sl(.0135, .013, .066, 0), sl(.0155, .0155, .007, -.034)], pr, o),
    G2([sl(.0105, .0105, .002, .0335)], ag, o)];
  LIB.kovan1 = [G2([sl(.0145, .0135, .082, -.012), sl(.0135, .0085, .014, .036), sl(.0085, .0085, .018, .052),
    sl(.0165, .0165, .008, -.054)],
    pr, o),
    G2([sl(.0062, .0062, .002, .0615)], ag, o)];
  LIB.kovan2 = [G2([sl(.0205, .0205, .032, -.038), sl(.023, .023, .006, -.055)], pr, o),
    G2([sl(.0195, .0195, .076, .014)], kr, o), G2([sl(.0165, .0165, .002, .0525)], ag, o)]
}
{ /* raftan dökülenler: yerde yattıkları gibi durur, rengi tek tek verilir */
  const g = (l, m, c) => geoM(merge(l), m, {recv: 1, cast: 0, tint: c}),
    be = MS({color: 0xffffff, roughness: .62}), pa = MS({color: 0xffffff, roughness: .3, metalness: .1}),
    mt = MS({color: hx('#a9adae'), roughness: .38, metalness: .5}), ky = MS({color: hx('#e0d8c4'), roughness: .9}),
    bk = (w, h, d, x = 0, y = 0, z = 0, ry = 0, rx = 0) =>
      [new THREE.BoxGeometry(w, h, d),
        new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, 0)).setPosition(x, y, z)],
    si = (a, b, l, z, n = 10) =>
      [new THREE.CylinderGeometry(b, a, l, n), new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(0, 0, z)];
  LIB.dgs0 = [g([si(.038, .038, .082, 0, 12)], be),
    g([si(.041, .041, .009, .045, 12), si(.041, .041, .009, -.045, 12)], mt)];
  LIB.dgs1 = [g([bk(.115, .062, .17)], be),
    g([bk(.07, .002, .05, 0, .032, .03), bk(.09, .002, .012, 0, .032, -.03)], ky)];
  LIB.dgs2 = [g([si(.036, .036, .125, -.03), si(.036, .014, .035, .05), si(.014, .014, .04, .087, 8)], pa),
    g([si(.017, .017, .016, .112, 8)], mt), g([si(.0368, .0368, .055, -.035)], ky)];
  LIB.dgs3 = [g([bk(.135, .006, .195, 0, .019), bk(.135, .006, .195, 0, -.019), bk(.007, .044, .195, -.067)], be),
    g([bk(.124, .032, .184, .001)], ky)];
  LIB.dgs4 = [geoM(new THREE.PlaneGeometry(.15, .21).rotateX(-Math.PI / 2),
    MS({color: 0xffffff, roughness: .95, side: 2}), {cast: 0})];
  LIB.dgs5 = [g([bk(.25, .03, .19), bk(.15, .032, .2, .05, .017, .02, .5), bk(.1, .03, .13, -.09, .014, -.05, -.7)],
    MS({color: 0xffffff, roughness: .97}))];
  {
    const v = [];
    for (const [x, z, r, a]of[[0, 0, .034, .3], [.05, .02, .02, 1.4], [-.03, .045, .017, 2.6]])
      for (let i = 0; i <
        3; i++) {const q = a + i * 2.1 + (i == 1 ? .4: 0); v.push(x + Math.sin(q) * r, 0, z + Math.cos(q) * r)}
    const b = new THREE.BufferGeometry();
    b.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
    b.setAttribute('uv', new THREE.Float32BufferAttribute(arr(18, () => 0), 2));
    b.computeVertexNormals();
    LIB.dgs6 = [geoM(b, MS({color: 0xffffff, roughness: .12, metalness: .2, side: 2}), {cast: 0})]
  }
  LIB.dgs7 = [g([bk(.15, .007, .1, 0, 0, 0, .2), bk(.07, .007, .06, .09, .004, .04, .9)], be)];
  LIB.dgs8 = [g([bk(.12, .05, .085)], be),
    g([bk(.075, .004, .045, -.012, .027, 0), bk(.016, .008, .016, .042, .027, .02)], mt)]
}
{ /* boş şarjörler (yan yatar), mermi izleri, kanlı ayak izi */
  const ka = MS({color: hx('#33383d'), roughness: .42, metalness: .45}),
    ku = MS({color: hx('#8d9296'), roughness: .4, metalness: .55}),
    bx = (w, h, d, x, y, z, ry = 0) =>
      [new THREE.BoxGeometry(w, h, d), new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z)],
    GG = (l, m) => geoM(merge(l), m, {recv: 1});
  LIB.kovan3 = [GG([bx(.036, .026, .125, 0, 0, 0), bx(.046, .03, .01, 0, 0, -.066)], ka),
    GG([bx(.03, .02, .012, 0, 0, .064)], ku)];
  LIB.kovan4 = [GG([bx(.042, .03, .07, 0, 0, -.075, .0), bx(.042, .03, .075, .004, 0, -.008, .12),
    bx(.042, .03, .07, .016, 0, .056, .24), bx(.05, .034, .01, 0, 0, -.113)],
    ka),
    GG([bx(.034, .024, .014, .026, 0, .094, .24)], ku)];
  LIB.kovan5 = [GG([bx(.06, .032, .075, 0, 0, -.075, 0), bx(.06, .032, .08, .006, 0, -.005, .17),
    bx(.06, .032, .075, .026, 0, .062, .34), bx(.068, .036, .011, 0, 0, -.116)],
    ka),
    GG([bx(.05, .026, .014, .04, 0, .1, .34)], ku)];
  const DLT = [0, 1, 2].map(j => ctex(cv2(64, 64, g => {
    const r = TOH(11 + j * 7), rk = (R0, c, o, n = 14, z = .35) => {
      g.globalAlpha = o;
      g.fillStyle = c;
      g.beginPath();
      for (let i = 0; i < n; i++) {
        const a = i / n * 6.283, q = R0 * (1 - z / 2 + r() * z);
        g.lineTo(32 + Math.cos(a) * q, 32 + Math.sin(a) * q)
      }
      g.fill();
      g.globalAlpha = 1
    };
    if (j == 0) {
      rk(29, '#3a362f', .22);
      rk(23, '#cfc8ba', .95, 17, .5);
      rk(16, '#8f887b', 1, 13, .4);
      rk(9.5, '#17140f', 1, 11, .25);
      g.strokeStyle = '#2a261fb0';
      g.lineWidth = 1.3;
      for (let i = 0; i < 5; i++) {
        const a = r() * 6.28;
        g.beginPath();
        g.moveTo(32 + Math.cos(a) * 14, 32 + Math.sin(a) * 14);
        g.lineTo(32 + Math.cos(a + .2) * (22 + r() * 8), 32 + Math.sin(a + .2) * (22 + r() * 8));
        g.stroke()
      }
    } else if (j == 1) {
      rk(24, '#1d1b18', .35);
      rk(17, '#c9c9c4', 1, 16, .25);
      rk(13, '#77756f', 1, 14, .2);
      rk(10, '#0b0a09', 1, 12, .15)
    } else {
      rk(26, '#2a1c10', .3);
      g.fillStyle = '#c79c62';
      for (let i = 0; i < 13; i++) {
        const a = (i % 2 ? 0: 3.14) + (r() - .5) * 1.3, q = 14 + r() * 14;
        g.beginPath();
        g.moveTo(32 + Math.cos(a + 1.4) * 7, 32 + Math.sin(a + 1.4) * 7);
        g.lineTo(32 + Math.cos(a) * q, 32 + Math.sin(a) * q);
        g.lineTo(32 + Math.cos(a - 1.4) * 7, 32 + Math.sin(a - 1.4) * 7);
        g.fill()
      }
      rk(9.5, '#120b06', 1, 11, .3)
    }
  })));
  DLT.forEach((t, j) => {
    LIB['delik' + j] = [geoM(new THREE.PlaneGeometry(1, 1),
      MS({map: t, transparent: true, roughness: .9, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3}),
      {cast: 0, ro: 2})]
  });
  const AYT = ctex(cv2(32, 64, g => {
    const r = TOH(5);
    g.fillStyle = '#8c0a06';
    g.beginPath();
    g.ellipse(16, 20, 11, 17, .06, 0, 7);
    g.fill();
    g.beginPath();
    g.ellipse(15, 51, 8.5, 10.5, 0, 0, 7);
    g.fill();
    g.fillRect(9, 30, 12, 14);
    g.globalCompositeOperation = 'destination-out';
    for (let y = 5; y < 62; y += 6) {g.globalAlpha = .75; g.fillRect(3, y, 26, 1.8)}
    for (let i = 0; i < 34; i++) {
      g.globalAlpha = .3 + r() * .6;
      g.beginPath();
      g.arc(r() * 32, r() * 64, .6 + r() * 1.9, 0, 7);
      g.fill()
    }
  }));
  [.85, .52, .25].forEach((o, i) => {
    LIB['kiz' + i] = [geoM(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
      MS({map: AYT, transparent: true, opacity: o, roughness: .7, side: 2, depthWrite: false, polygonOffset: true,
        polygonOffsetFactor: -4}),
      {cast: 0, ro: 2})]
  })
}
for (let i = 1; i < 7; i++) LIB['kaya' + i] = LIB['rock' + i].map(p => {
  const m = p.m.clone();
  m.onBeforeCompile = s => {
    s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>',
      '#include <map_fragment>\n{float l=dot(diffuseColor.rgb,vec3(.3,.55,.15));diffuseColor.rgb=mix(vec3(1.,.985,.95),diffuseColor.rgb/max(l,.02),.22)*clamp(pow(l,.85)*1.5,.03,.6);}')
  };
  m.customProgramCacheKey = () => 'kaya';
  return {...p, m}
});
/* mineraller: kayanın yüzeyine gömülü parçalar. Her mineral iki kaya biçimi ve tek ek örgü, telefona yük olmasın */
{
  const RNK = {bronz: ['#b0643a', .42, .55], demir: ['#41566b', .45, .45], gumus: ['#dfe6ee', .3, .5], altin: ['#e8b42e', .28, .6]};
  let no = 0;
  for (const k in RNK) {
    const [c, ro, me] = RNK[k], m = MS({color: hx(c), roughness: ro, metalness: me, flatShading: true});
    for (let i = 1; i < 3; i++) {
      let sd = (i + no * 2 + 1) * 7919;
      const rn = () => (sd = sd * 16807 % 2147483647) / 2147483647, g = LIB['rock' + i][0].g.toNonIndexed(),
        p = g.attributes.position, n = p.count / 3, A = [], a = new V3(), b = new V3(), d = new V3(), N = new V3(),
        q = new THREE.Quaternion(), sp = [];
      for (let t = 0; t < 900 && A.length < (k == 'altin' ? 11: 16); t++) {
        const f = (rn() * n | 0) * 3;
        a.fromBufferAttribute(p, f);
        b.fromBufferAttribute(p, f + 1);
        d.fromBufferAttribute(p, f + 2);
        N.copy(b).sub(a).cross(d.clone().sub(a)).normalize();
        const o = a.clone().add(b).add(d).divideScalar(3);
        if (o.y < .1 || N.y < -.05 || sp.some(s => s.distanceTo(o) < .13)) continue;
        sp.push(o);
        const s = .055 + rn() * .05;
        q.setFromUnitVectors(new V3(0, 1, 0), N).multiply(new THREE.Quaternion().setFromAxisAngle(new V3(0, 1, 0),
          rn() * 6));
        A.push([new THREE.DodecahedronGeometry(1, 0),
          new THREE.Matrix4().compose(o, q, new V3(s * (1 + rn() * 1.1), s * .5, s * (.7 + rn() * .6)))])
      }
      LIB['ore_' + k + i] = [...LIB['kaya' + i], geoM(merge(A), m)]
    }
    no++;
    /* çanta resmi: üç parça ham mineral */
    LIB['i_' + k] = [geoM(merge([[-.34, .26, .1, .36], [.34, .22, .16, .31], [.02, .62, -.05, .34]].map(([x, y, z, r], i) =>
      [new THREE.DodecahedronGeometry(1, 0), new THREE.Matrix4().compose(new V3(x, y, z),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(i, i * 2 + no, i * .7)), new V3(r * 1.2, r * .85, r))])), m)]
  }
}
LIB.notch = [geoM(new THREE.SphereGeometry(.5, 12, 8), MS({color: hx('#d8a765'), roughness: .9}), {cast: 0})];
LIB.foot = [geoM(flatG, basic({map: ctex(cv2(128, 128, g => {
  g.fillStyle = '#ffffff50';
  g.fillRect(4, 4, 120, 120);
  g.strokeStyle = '#fff';
  g.lineWidth = 7;
  g.strokeRect(6, 6, 116, 116)
})), transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -3}),
  {...F0, ro: 3})];
