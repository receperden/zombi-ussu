/* KONU: Koltuk, yatak, raf, mutfak ve banyo modelleri */
/* ---- bina içleri: mobilya, boyalı duvar, oda zeminleri ---- */
const TOH = n => {let s = n * 48271 % 2147483647 || 7; return () => (s = s * 16807 % 2147483647) / 2147483647};
/* kenarı kırılmış kutu: 24 köşe, yumuşak pah */
const pahK = (w, h, d, b) => {
  const g = new THREE.BufferGeometry(), p = [], n = [], ix = [], H = [w / 2, h / 2, d / 2],
    id = (a, s) => a * 8 + (s[0] > 0 ? 1: 0) + (s[1] > 0 ? 2: 0) + (s[2] > 0 ? 4: 0), S = [];
  for (let i = 0; i < 8; i++) S.push([i & 1 ? 1: -1, i & 2 ? 1: -1, i & 4 ? 1: -1]);
  for (let a = 0; a < 3; a++) for (const s of S) {
    for (let c = 0; c < 3; c++) p.push(s[c] * (c == a ? H[c]: H[c] - b));
    for (let c = 0; c < 3; c++) n.push(c == a ? s[c]: 0)
  }
  const V = i => new V3(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]), tri = (a, b2, c) => {
    const A = V(a), B = V(b2), C = V(c), N = B.clone().sub(A).cross(C.clone().sub(A));
    N.dot(A.add(B).add(C)) > 0 ? ix.push(a, b2, c): ix.push(a, c, b2)
  }, dort = (a, b2, c, e) => {tri(a, b2, c); tri(a, c, e)};
  for (let a = 0; a < 3; a++) {
    const u = (a + 1) % 3, v = (a + 2) % 3;
    for (const s of[-1, 1]) {
      const q = (x, y) => {
        const r = [];
        r[a] = s;
        r[u] = x;
        r[v] = y;
        return id(a, r)
      };
      dort(q(-1, -1), q(1, -1), q(1, 1), q(-1, 1));
      for (const t of[-1, 1]) {
        const e = (f, k) => {
          const r = [];
          r[a] = s;
          r[u] = t;
          r[v] = k;
          return id(f, r)
        };
        dort(e(a, -1), e(a, 1), e(u, 1), e(u, -1))
      }
    }
  }
  for (const s of S) tri(id(0, s), id(1, s), id(2, s));
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
  g.setIndex(ix);
  return g
};
/* renkli parçaları tek geometriye toplar. L: [geo, matris, renk, ek] */
function birles(L) {
  const p = [], n = [], c = [], u = [], ix = [], a = new V3(), b = new V3(), N = new THREE.Matrix3();
  for (const [g, m, k]of L) {
    const P0 = g.attributes.position, N0 = g.attributes.normal, o = p.length / 3;
    N.getNormalMatrix(m);
    for (let i = 0; i < P0.count; i++) {
      a.fromBufferAttribute(P0, i).applyMatrix4(m);
      b.fromBufferAttribute(N0, i).applyMatrix3(N).normalize();
      p.push(a.x, a.y, a.z);
      n.push(b.x, b.y, b.z);
      c.push(k.r, k.g, k.b);
      const X = Math.abs(b.x), Y = Math.abs(b.y), Z = Math.abs(b.z);
      Y > X && Y > Z ? u.push(a.x, a.z): X > Z ? u.push(a.z, a.y): u.push(a.x, a.y)
    }
    if (g.index) for (let i = 0; i < g.index.count; i++) ix.push(o + g.index.getX(i));
      else for (let i = 0; i < P0.count; i++) ix.push(o + i)
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2));
  g.setIndex(ix);
  return g
}
const dokT = (n, f, rep) => {
  const t = ctex(cv2(n, n, f));
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  if (rep) t.repeat.setScalar(rep);
  return t
}, kir = (g, n, k, a = .1) => {
  for (let i = 0; i < k; i++) {
    const x = R() * n, y = R() * n, r = rnd(n * .02, n * .13), q = g.createRadialGradient(x, y, 0, x, y, r),
      d = R() < .72;
    q.addColorStop(0, d ? `rgba(48,38,26,${a*rnd(.5,1.5)})`: `rgba(255,250,235,${a*.7})`);
    q.addColorStop(1, 'rgba(48,38,26,0)');
    g.fillStyle = q;
    g.fillRect(x - r, y - r, 2 * r, 2 * r)
  }
}, cizik = (g, n, k) => {
  for (let i = 0; i < k; i++) {
    g.strokeStyle = R() < .6 ? '#2a221818': '#fff8e81c';
    g.lineWidth = rnd(.6, 2);
    g.beginPath();
    const x = R() * n, y = R() * n;
    g.moveTo(x, y);
    g.lineTo(x + rnd(-40, 40), y + rnd(-40, 40));
    g.stroke()
  }
};
const kirT = dokT(256, (g, n) => {
  g.fillStyle = '#f1eee8';
  g.fillRect(0, 0, n, n);
  kir(g, n, 26, .055);
  cizik(g, n, 60)
}), mBoya = MS({vertexColors: true, map: kirT, roughness: .66, color: new THREE.Color(.62, .61, .59)}),
  mCamI = MS({color: hx('#8fb4bb'), transparent: true, opacity: .26, roughness: .08, metalness: .2,
    depthWrite: false});
bakM(mBoya);
bakM(mCamI);
MATS.add(mBoya);
MATS.add(mCamI);
const CG = {};
function yap(ad, f, o = {}) {
  const L = [], C = [],
    mt = (x, y, z, ry = 0, rx = 0, rz = 0) =>
      new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')).setPosition(x, y, z),
    rk = c => c.isColor ? c: hx(c), B0 = (w, h, d) => {
    const m = Math.min(w, h, d), b = Math.max(w, h, d) > .32 && m > .035 ? Math.min(.018, m * .25): 0,
      k = [w, h, d].map(v => v.toFixed(3)).join();
    return CG[k] = CG[k] || (b ? pahK(w, h, d, b): new THREE.BoxGeometry(w, h, d))
  };
  f({k: (w, h, d, x, y, z, c, ry, rx, rz) => L.push([B0(w, h, d), mt(x, y, z, ry, rx, rz), rk(c)]),
    s: (a, b, h, x, y, z, c, n = 10, rx = 0, rz = 0) =>
      L.push([new THREE.CylinderGeometry(a, b, h, n), mt(x, y, z, 0, rx, rz), rk(c)]),
    t: (r, x, y, z, c, sy = 1, e = 10, b = 7) =>
      L.push([new THREE.SphereGeometry(r, e, b), mt(x, y, z).scale(new V3(1, sy, 1)), rk(c)]),
    cam: (w, h, d, x, y, z, rx, ry = 0) => C.push([new THREE.BoxGeometry(w, h, d), mt(x, y, z, ry, rx)])});
  LIB[ad] = [geoM(birles(L), mBoya, o)];
  if (C.length) LIB[ad].push(geoM(merge(C), mCamI, {cast: 0}))
}
{
  const cene = (q, s, y = 0) => {
    for (let i = 0; i < 9; i++) {
      const a = (i + .5) / 9 * Math.PI, x = Math.cos(a) * .3, z = s * Math.sin(a) * .27,
        ry = Math.atan2(-s * Math.cos(a) * .27, -Math.sin(a) * .3);
      q.k(.115, .03, .032, x, y + .03, z, i % 2 ? '#6d6a66': '#7a7671', ry);
      q.s(.001, .016, .085, x, y + .085, z, '#b9b4aa', 5)
    }
  }, taban = q => {
    q.k(.86, .022, .07, 0, .012, 0, '#4d4a47');
    q.k(.07, .02, .5, 0, .012, 0, '#4d4a47');
    for (const s of[-1, 1]) {
      q.k(.05, .05, .13, s * .31, .035, 0, '#3a3836');
      q.k(.13, .03, .09, s * .39, .03, 0, '#8a5a3a', s * .2);
      q.t(.03, s * .31, .06, 0, '#8a8680')
    }
    q.s(.095, .105, .02, 0, .038, 0, '#7d4a30', 14);
    for (let i = 0; i < 5; i++)
      q.k(.06, .016, .022, .47 + i * .055, .012, .02 + Math.sin(i * 1.3) * .03, '#5a5652', i * .7);
    q.s(.018, .02, .12, .76, .05, .03, '#3a3836', 7)
  }, kutu = q => {
    q.k(.055, .4, .05, 0, .2, 0, '#6b4c30');
    q.k(.06, .02, .055, 0, .405, 0, '#5a3f28');
    q.s(.062, .062, .17, .075, .17, 0, '#5d6b3c', 14);
    q.s(.064, .064, .016, .075, .21, 0, '#c79a2e', 14);
    q.s(.05, .062, .03, .075, .27, 0, '#4a5530', 14);
    q.s(.014, .014, .05, .075, .305, 0, '#8f9696', 8);
    q.k(.012, .11, .03, .115, .26, 0, '#9aa0a0', 0, 0, -.35);
    q.k(.15, .02, .135, .045, .13, 0, '#2c2e30');
    q.k(.15, .02, .135, .045, .23, 0, '#2c2e30')
  };
  yap('kapanT', taban);
  yap('kapanC', q => cene(q, 1));
  yap('i_kapan', q => {
    taban(q);
    cene(q, 1);
    cene(q, -1)
  });
  yap('tbomT', kutu);
  yap('tbomK', q => {q.k(.045, .32, .045, 0, .16, 0, '#6b4c30'); q.k(.05, .02, .05, 0, .26, 0, '#9aa0a0')});
  yap('tbomI', q => q.k(.013, .013, 1, 0, 0, 0, '#a9a79c'));
  yap('i_tbomba', q => {
    kutu(q);
    q.k(.045, .32, .045, .62, .16, .1, '#6b4c30');
    q.k(.56, .016, .016, .35, .27, .05, '#c9c6ba', -.17)
  });
  /* ateş ve duman: hep kameraya bakan, kenarı yumuşak topak */
  const topak = (n, t0) => ctex(cv2(128, 128, g => {
    const rn = TOH(t0);
    for (let i = 0; i < n; i++) {
      const a = rn() * 6.28, d = Math.pow(rn(), .7) * 34, x = 64 + Math.cos(a) * d, y = 64 + Math.sin(a) * d,
        r = (.35 + rn() * .65) * (58 - d) * .72, q = g.createRadialGradient(x, y, 0, x, y, r),
        w = 150 + rn() * 105 | 0;
      q.addColorStop(0, `rgba(${w},${w},${w},.34)`);
      q.addColorStop(.55, `rgba(${w},${w},${w},.15)`);
      q.addColorStop(1, `rgba(${w},${w},${w},0)`);
      g.fillStyle = q;
      g.fillRect(0, 0, 128, 128)
    }
  })), pl = new THREE.PlaneGeometry(2, 2);
  LIB.patT = [geoM(pl,
    basic({map: topak(34, 7), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false}),
    {...F0, ro: 4})];
  LIB.dumT = [geoM(pl, basic({map: topak(30, 19), transparent: true, opacity: .6, depthWrite: false}),
    {...F0, ro: 3})]
}
const CNL = ['#a83a2c', '#c9a13a', '#3f6f8f', '#5d8748', '#d8d2c0', '#b5652f', '#7a3f5c', '#2f5a55', '#c4b07a',
  '#8a2f3a'],
  SLK = ['#6d6a5c', '#7e4a42', '#4b5b6b', '#8f8570', '#54604a', '#3a3a3e', '#9a8f86', '#5c4663'],
  KTP = ['#6b2b25', '#2f4a3d', '#28394f', '#8a7440', '#5a4330', '#7d7a6c', '#4c2f45'];
/* rafa mal dizer: aynı üründen yan yana birkaç tane */
function mal(q, tip, rn, x0, x1, y, z, dp, hm, dol) {
  let x = x0;
  const pk = a => a[rn() * a.length | 0];
  while (x < x1 - .05) {
    if (tip == 'ktp') {
      const w = .028 + rn() * .03, h = Math.min(hm * .9, .2 + rn() * .09);
      if (rn() < dol) q.k(w, h, .17, x + w / 2, y + h / 2, z, pk(KTP), 0, 0, rn() < .08 ? .16: 0);
      x += w + .003;
      continue
    }
    if (tip == 'giy') {
      const w = .27;
      if (x + w > x1 + .03) break;
      const c = pk(SLK), n = 1 + (rn() * Math.min(5, hm / .05 | 0) | 0);
      if (rn() < dol)
        for (let i = 0; i < n; i++)
          q.k(w - rn() * .02, .042, dp * .8, x + w / 2, y + .022 + i * .044, z, rn() < .7 ? c: pk(SLK),
            (rn() - .5) * .12);
      x += w + .05;
      continue
    }
    if (tip == 'dep') {
      const w = Math.min(x1 - x, .3 + rn() * .3), h = Math.min(hm * .92, .2 + rn() * .22);
      if (w < .2) break;
      if (rn() < dol) {
        q.k(w - .02, h, dp * .85, x + w / 2, y + h / 2, z, pk(['#a88455', '#94724a', '#b59468', '#7f6240']),
          (rn() - .5) * .12);
        q.k(w - .015, .012, .06, x + w / 2, y + h, z, '#cbb88d')
      }
      x += w + .02;
      continue
    }
    if (tip == 'elk') {
      const w = .3 + rn() * .16;
      if (x + w > x1 + .04) break;
      if (rn() < dol) {
        if (rn() < .5) {
          const h = Math.min(hm * .85, .26);
          q.k(w - .03, h, .05, x + w / 2, y + h / 2 + .03, z + .05, '#17181a');
          q.k(w - .07, h - .05, .01, x + w / 2, y + h / 2 + .035, z + .08, '#2c3d47');
          q.k(.12, .03, .12, x + w / 2, y + .015, z, '#222')
        }
          else q.k(w - .05, Math.min(hm * .8, .24), dp * .7, x + w / 2, y + Math.min(hm * .4, .12), z,
            pk(['#3c4c5c', '#9d9a90', '#6e3730', '#22262a']))
      }
      x += w + .02;
      continue
    }
    if (tip == 'oyn') {
      const w = .16 + rn() * .14;
      if (rn() < dol) {
        const c = pk(CNL), j = rn();
        if (j < .3) q.t(Math.min(.085, w / 2), x + w / 2, y + .085, z, c);
          else if (j <
            .45) {q.t(.07, x + w / 2, y + .07, z, '#8a6238', 1.1); q.t(.05, x + w / 2, y + .18, z, '#8a6238')}
            else {
          const h = Math.min(hm * .85, .16 + rn() * .16);
          q.k(w - .01, h, dp * .6, x + w / 2, y + h / 2, z, c);
          q.k(w * .6, h * .4, .01, x + w / 2, y + h * .55, z + dp * .31, pk(['#e8dfc8', '#e0c04a', '#cfd8dc']))
        }
      }
      x += w + .015;
      continue
    }
    const ez = tip == 'ecz', sl = tip == 'slhG', tn = !ez && !sl && rn() < .42,
      w = ez ? .06 + rn() * .07: sl ? .1 + rn() * .1: tn ? .075: .08 + rn() * .09,
      h = ez ? Math.min(hm * .7, .06 + rn() * .13):
        sl ? .06 + rn() * .1: tn ? .12 + rn() * .13: Math.min(hm * .88, .14 + rn() * .18),
      n = 2 + (rn() * 4 | 0),
      c = ez ? pk(['#e6e4da', '#dfe6e6', '#d9dcd0', '#e6e4da', '#7fa9b8']):
        sl ? pk(['#59603c', '#8a6c3e', '#3b3d38', '#7a2f25']): pk(CNL),
      c2 = ez ? pk(['#3f7f9c', '#3d8a5c', '#a8392f', '#c79a3a']): pk(['#e4dcc6', '#1f2a30', '#d9b84a', '#8a2f26']);
    for (let i = 0; i < n && x + w < x1 + .02; i++, x += w + .008) {
      if (rn() > dol) continue;
      const zz = z + (rn() - .5) * .03;
      if (tn) {
        q.s(w * .47, w * .47, h, x + w / 2, y + h / 2, zz + .04, c, 7);
        if (h > .18) q.s(.015, .02, .05, x + w / 2, y + h + .02, zz + .04, c2, 5);
          else q.s(w * .48, w * .48, h * .4, x + w / 2, y + h / 2, zz + .04, c2, 7)
      } else {
        q.k(w, h, dp * .62, x + w / 2, y + h / 2, zz, c, (rn() - .5) * .07);
        q.k(w * .9, h * .3, .006, x + w / 2, y + h * .6, zz + dp * .314, c2)
      }
    }
    x += .02
  }
}
/* aranamayan raf: bütün rafta yalnızca 2-3 minik kutu. yer: [y, z, ön yüz] */
function azKutu(q, yer, tohum) {
  const rn = TOH(tohum), n = 2 + (rn() * 2 | 0), l = yer.slice();
  for (let i = 0; i < n && l.length; i++) {
    const [y, z] = l.splice(rn() * l.length | 0, 1)[0], w = .09 + rn() * .06, h = .07 + rn() * .06;
    q.k(w, h, .1, -.34 + rn() * .68, y + h / 2, z,
      ['#a88455', '#94724a', '#8d8a7c', '#7a4a3a', '#5b6a6e'][rn() * 5 | 0], (rn() - .5) * .9)
  }
}
const RAFV = [0, 1, 2, 3, 4], azV = v => v == 0 || v == 3;
const RAF = {mrk: {r: '#b9b29b', i: '#8f8974', n: 4, h: 1.62}, ecz: {r: '#d9dcd6', i: '#b2b8b2', n: 5, h: 1.62},
  elk: {r: '#3c4045', i: '#2a2d31', n: 4, h: 1.6}, oyn: {r: '#c9b489', i: '#a08a60', n: 4, h: 1.62},
  giy: {r: '#a5835c', i: '#7d6143', n: 5, h: 1.62}, ktp: {r: '#6a4429', i: '#46301f', n: 5, h: 1.7},
  dep: {r: '#4d565c', i: 0, n: 3, h: 1.75, d: .6}};
for (const [t, o]of Object.entries(RAF)) for (const al of['', 'a']) for (const v of RAFV) yap(t + al + v, q => {
  const YR = [];
  const rn = TOH(t.charCodeAt(0) * 37 + v * 911 + (al ? 5: 0)), H = al ? 1.02: o.h, d = o.d || .46,
    n = al ? Math.max(2, o.n - 2): o.n, st = (H - .1) / n;
  if (o.i) {
    q.k(1, H, .03, 0, H / 2, -d / 2 + .015, o.i);
    for (const s of[-1, 1]) q.k(.03, H, d, s * .485, H / 2, 0, o.r);
    q.k(1, .09, d - .02, 0, .045, 0, o.i);
    q.k(1, .03, d, 0, H, 0, o.r)
  } else for (const a of[-1, 1]) for (const b of[-1, 1]) q.k(.045, H, .045, a * .47, H / 2, b * (d / 2 - .03), o.r);
  for (let i = 0; i < n; i++) {
    const y = .1 + i * st;
    q.k(.95, .026, d - .02, 0, y, .005, o.r);
    if (o.i && t != 'ktp')
      q.k(.95, .045, .012, 0, y, d / 2 - .006, t == 'mrk' ? '#c9a13a': t == 'ecz' ? '#4d9471': o.i);
    if (v == 1 || v == 2) mal(q, t, rn, -.45, .45, y + .014, .02, d - .08, st - .04, .97);
      else YR.push([y + .014, .06])
  }
  if (azV(v)) azKutu(q, YR, t.charCodeAt(1) * 7 + v * 31 + (al ? 3: 0))
});
for (const [t, o]of Object.entries({mrk: RAF.mrk, oyn: RAF.oyn, ktp: RAF.ktp, slh: {r: '#5a4a36', i: '#3a3126'}}))
  for (const v of RAFV) yap(t + 'G' + v, q => {
  const YR = [];
  const rn = TOH(t.charCodeAt(1) * 53 + v * 331), H = 1.24;
  q.k(1, H, .04, 0, H / 2, 0, o.i);
  q.k(1, .1, .72, 0, .05, 0, o.i);
  q.k(1, .03, .2, 0, H, 0, o.r);
  for (const s of[-1, 1]) q.k(.03, H * .98, .1, s * .485, H / 2, 0, o.r);
  for (const f of[1, -1]) for (let i = 0; i < 3; i++) {
    const y = .12 + i * .39, d = i ? .28: .33;
    q.k(.97, .026, d, 0, y, f * (d / 2 + .015), o.r);
    q.k(.97, .045, .012, 0, y, f * (d + .012), t == 'mrk' ? '#c9a13a': o.i);
    const Q = {...q, k: (w, h, dd, x, yy, z, ...r) => q.k(w, h, dd, x * f, yy, f > 0 ? z: -z, ...r),
      s: (a, b, h, x, yy, z, ...r) => q.s(a, b, h, x * f, yy, f > 0 ? z: -z, ...r),
      t: (r0, x, yy, z, ...r) => q.t(r0, x * f, yy, f > 0 ? z: -z, ...r)};
    if (v == 1 || v == 2) mal(Q, t == 'slh' ? 'slhG': t, rn, -.46, .46, y + .014, d / 2 + .02, d - .04, .34, .97);
      else YR.push([y + .014, f * (d / 2 + .05)])
  }
  if (azV(v)) {
    azKutu(q, YR.filter(a => a[1] > 0), t.charCodeAt(1) * 9 + v * 37);
    azKutu(q, YR.filter(a => a[1] < 0), t.charCodeAt(1) * 9 + v * 37 + 5)
  }
});
const tufek = (q, x, y, z, uz, c, rz = 0) => {
  q.k(uz * .3, .075, .035, x - uz * .36, y - .018, z, c, 0, 0, rz + .1);
  q.k(uz * .24, .07, .045, x - uz * .1, y, z, '#1c1d1e');
  q.k(uz * .3, .04, .04, x + uz * .13, y, z, c);
  q.k(uz * .42, .018, .018, x + uz * .3, y + .012, z, '#26282a');
  q.k(.03, .11, .03, x - uz * .13, y - .07, z, '#1c1d1e', 0, 0, .25);
  if (uz > .7) q.k(.045, .13, .03, x - uz * .02, y - .08, z, '#222', 0, 0, -.15)
};
for (const al of['', 'a']) for (let v = 0; v < 3; v++) yap('slh' + al + v, q => {
  const H = al ? .95: 1.85;
  q.k(1, H, .05, 0, H / 2, -.2, '#7a5a38');
  for (let i = 0; i < (H / .12 | 0); i++) q.k(1, .008, .01, 0, .12 * i + .06, -.172, '#4f3922');
  q.k(1, .5, .42, 0, .25, .03, '#5b4229');
  q.k(1.02, .03, .46, 0, .515, .03, '#8a6a45');
  q.k(.44, .4, .02, -.24, .26, .245, '#6d5033');
  q.k(.44, .4, .02, .24, .26, .245, '#6d5033');
  const rn = TOH(v * 77 + 9);
  if (!al)
    for (let i = 0; i < 4; i++)
      if (v) tufek(q, (rn() - .5) * .05, .86 + i * .26, -.13, .72 + rn() * .16, i % 2 ? '#5a3820': '#2b2d2b');
  if (v) for (let i = 0; i < 4; i++) if (rn() < .95) {
    q.k(.17, .11, .2, -.36 + i * .24, .585, .02, ['#59603c', '#8a6c3e', '#7a2f25', '#3b3d38'][rn() * 4 | 0],
      rn() * .3);
  }
});
for (let v = 0; v < 3; v++) {
  yap('dolapCam' + v, q => {
    const rn = TOH(v * 5 + 3);
    q.k(1, 1.9, .06, 0, .95, -.3, '#1d2022');
    for (const s of[-1, 1]) q.k(.05, 1.9, .64, s * .475, .95, 0, '#1d2022');
    q.k(1, .2, .64, 0, .1, 0, '#1d2022');
    q.k(1, .22, .66, 0, 1.82, .01, '#22272a');
    q.k(.8, .13, .012, 0, 1.82, .345, v == 1 ? '#b7462f': '#c98f35');
    for (let i = 0; i < 4; i++) {
      const y = .24 + i * .37;
      q.k(.9, .018, .5, 0, y, 0, '#8f9696');
      let x = -.42;
      while (x < .4) {
        const c = CNL[rn() * CNL.length | 0], n = 2 + (rn() * 3 | 0);
        for (let j = 0; j < n && x < .42; j++, x += .085) if (rn() < [.06, .9, .6][v]) {
          q.s(.034, .036, .17, x, y + .095, .12, c, 7);
          q.s(.012, .022, .07, x, y + .21, .12, '#ddd8c8', 5)
        }
      }
    }
    q.k(.04, 1.5, .03, 0, .96, .31, '#2b3033');
    q.k(.018, .4, .03, -.06, 1, .34, '#9aa0a0');
    q.k(.018, .4, .03, .06, 1, .34, '#9aa0a0');
    q.cam(.92, 1.5, .01, 0, .96, .3)
  });
  yap('vitrin' + v, q => {
    const rn = TOH(v * 15 + 4);
    q.k(1, .42, .62, 0, .21, 0, '#6a4a30');
    q.k(1, .03, .62, 0, .44, 0, '#c4baa0');
    q.k(1, .03, .02, 0, .96, .3, '#8f9696');
    q.k(1, .03, .02, 0, .96, -.3, '#8f9696');
    q.k(1, .025, .3, 0, .7, -.08, '#aeb4b0');
    for (let i = 0; i < 8; i++) if (rn() < [.1, .9, .55][v]) {
      q.k(.13, .07, .13, -.42 + i % 4 * .27, (i < 4 ? .49: .75), i < 4 ? .12: -.08, CNL[rn() * 9 | 0], rn());
    }
    q.cam(1, .52, .012, 0, .7, .305);
    q.cam(1, .012, .6, 0, .97, 0)
  })
}
for (let v = 0; v < 3; v++) yap('vitrinS' + v, q => {
  const rn = TOH(v * 15 + 4);
  q.k(1, .42, .62, 0, .21, 0, '#4a3422');
  q.k(1, .03, .62, 0, .44, 0, '#3f5a44');
  q.k(1, .03, .02, 0, .96, .3, '#8f9696');
  q.k(1, .03, .02, 0, .96, -.3, '#8f9696');
  if (v) for (let i = 0; i < 4; i++) if (v == 1 || i % 2) {
    const x = -.36 + i * .24;
    q.k(.16, .035, .035, x, .49, .05, '#1b1c1d', .3);
    q.k(.04, .035, .1, x - .06, .485, .1, '#3a2a1c', .3)
  }
  q.cam(1, .52, .012, 0, .7, .305);
  q.cam(1, .012, .6, 0, .97, 0)
});
for (let v = 0; v < 3; v++) yap('reyon' + v, q => {
  const rn = TOH(v * 3 + 11),
    c = [['#b5652f', '#c98a3a'], ['#7e2e22', '#a8432f'], ['#5d7a35', '#7f9a4a'],
      ['#b59a3f', '#cdb65a']][v + (rn() * 2 | 0)];
  q.k(1, .5, .94, 0, .25, 0, '#7d5c38');
  for (const s of[-1, 1]) q.k(.04, .2, .96, s * .48, .62, 0, '#95714a');
  q.k(1, .16, .04, 0, .6, .46, '#95714a');
  q.k(1, .16, .04, 0, .6, -.46, '#95714a');
  q.k(.04, .16, .92, 0, .6, 0, '#95714a');
  q.k(.92, .03, .88, 0, .54, 0, '#3f3222');
  for (let i = 0; i < 30; i++) if (rn() < [.1, .85, .6][v]) {
    const x = (i % 6 - 2.5) * .15 + (rn() - .5) * .03;
    if (Math.abs(x) > .03) q.t(.06, x, .6 + rn() * .03, ((i / 6 | 0) - 2) * .17, c[x > 0 ? 0: 1])
  }
});
for (let v = 0; v < 2; v++) yap('koli' + v, q => {
  const rn = TOH(v * 9 + 2);
  q.k(.95, .09, .95, 0, .05, 0, '#6f5638');
  const K = ['#a88455', '#94724a', '#b59468'];
  const kt = (w, h, d, x, y, z, r) => {
    q.k(w, h, d, x, y + h / 2, z, K[rn() * 3 | 0], r);
    q.k(.06, .008, d + .004, x, y + h, z, '#cdbb90', r);
    q.k(w * .35, h * .3, .006, x + .02, y + h * .5, z + d / 2 + .002, '#d8cfb6', 0)
  };
  kt(.46, .42, .44, -.23, .1, -.2, .04);
  if (v) kt(.44, .36, .42, .24, .1, -.22, -.06);
  kt(.44, .34, .4, -.22, .1, .24, .1);
  kt(.42, .4, .42, .23, .1, .22, -.03);
  if (v) {kt(.44, .36, .42, -.16, .52, -.1, .3); kt(.36, .28, .34, .24, .5, .12, -.2)}
}, {});
/* tezgâhlar, mutfak, banyo */
const BNK = {mutfak: ['#7b2c22', '#d3cbb4', '#3a3a38'],
  eczane: ['#e0e2da', '#8db8a0', '#c9ccc4'], silah: ['#4b3421', '#5e432b', '#2b2a28'],
  giyim: ['#d8cdb8', '#93566f', '#c9bda6'], avm: ['#2d8076', '#d9d2bd', '#2a2b2a'],
  sinema: ['#7a2023', '#c79a45', '#2a2220']};
for (const [t, [a, b, c]]of Object.entries(BNK)) yap('bnk' + t, q => {
  q.k(1, .84, .6, 0, .42, 0, b);
  q.k(1, .1, .62, 0, .05, 0, '#2a2622');
  for (let i = 0; i < 5; i++) q.k(.1, .12, .012, -.4 + i * .2, .68, .303, i % 2 ? a: c);
  for (let i = 0; i < 5; i++) q.k(.1, .12, .012, -.4 + i * .2, .68, -.303, i % 2 ? a: c);
  q.k(1.004, .06, .72, 0, .87, 0, a)
});
yap('mTezgah', q => {
  q.k(1, .8, .56, 0, .42, -.02, '#a07a50');
  q.k(1, .1, .5, 0, .05, -.02, '#2a2622');
  q.k(1.004, .05, .62, 0, .85, 0, '#c9c3b2');
  for (const s of[-1, 1]) {
    q.k(.45, .62, .02, s * .245, .46, .265, '#b08a5e');
    q.k(.02, .12, .03, s * .06, .64, .29, '#8f9696')
  }
});
yap('mEvye', q => {
  q.k(1, .8, .56, 0, .42, -.02, '#a07a50');
  q.k(1, .1, .5, 0, .05, -.02, '#2a2622');
  for (const s of[-1, 1]) q.k(.45, .62, .02, s * .245, .46, .265, '#b08a5e');
  q.k(1.004, .05, .62, 0, .85, 0, '#a9aeae');
  q.k(.5, .01, .38, 0, .878, .02, '#4c5254');
  q.s(.018, .018, .2, 0, .98, -.2, '#c2c8c8', 7);
  q.s(.014, .014, .18, 0, 1.07, -.12, '#c2c8c8', 7, 1.57)
});
yap('mOcak', q => {
  q.k(.96, .84, .58, 0, .42, 0, '#d6d3c8');
  q.k(.96, .1, .52, 0, .05, 0, '#2a2622');
  q.k(.7, .36, .02, 0, .42, .295, '#1c1f21');
  q.k(.6, .02, .04, 0, .66, .31, '#9aa0a0');
  q.k(.94, .02, .56, 0, .85, 0, '#24272a');
  for (const a of[-.24, .24]) for (const b of[-.14, .14]) q.s(.095, .095, .02, a, .868, b, '#3b3e40', 12);
  q.k(.96, .16, .04, 0, .93, -.27, '#c6c3b8');
  for (let i = 0; i < 4; i++) q.s(.025, .025, .03, -.3 + i * .2, .76, .3, '#2a2622', 8, 1.57)
});
for (let v = 0; v < 2; v++) yap('buzdolabi' + v, q => {
  const c = v ? '#d9d7cc': '#c9c6b8';
  q.k(.76, 1.75, .6, 0, .89, -.03, c);
  q.k(.74, .56, .05, 0, 1.45, .3, c);
  q.k(.74, 1.06, .05, 0, .62, .3, c);
  q.k(.03, .3, .04, -.3, 1.34, .345, '#8f9696');
  q.k(.03, .42, .04, -.3, .88, .345, '#8f9696');
  q.k(.11, .14, .006, .12, 1.5, .328, '#c9a13a', 0, 0, .1);
  q.k(.09, .12, .006, .02, .9, .328, '#7fa9b8', 0, 0, -.1)
});
yap('klozet', q => {
  q.k(.42, .38, .18, 0, .62, -.24, '#d9d8d0');
  q.k(.44, .04, .2, 0, .82, -.24, '#e4e3db');
  q.s(.2, .14, .4, 0, .2, .06, '#d4d3ca', 12);
  q.s(.23, .21, .06, 0, .42, .07, '#e4e3db', 14);
  q.s(.15, .15, .01, 0, .452, .09, '#3d4a4c', 12)
});
yap('lavabo', q => {
  q.k(.62, .7, .4, 0, .38, 0, '#b6b1a2');
  q.k(.68, .1, .48, 0, .78, .02, '#dcdbd3');
  q.k(.44, .012, .28, 0, .836, .05, '#8fa0a2');
  q.s(.016, .016, .12, 0, .88, -.14, '#c2c8c8', 7);
  q.k(.018, .018, .13, 0, .94, -.09, '#c2c8c8')
});
/* su sebili: damacanadaki su azaldıkça alçalır */
for (let v = 0; v < 5; v++) yap('sebil' + v, q => {
  q.k(.42, .92, .4, 0, .47, 0, '#e2e0d6');
  q.k(.44, .05, .42, 0, .945, 0, '#c9c7bc');
  q.k(.34, .24, .03, 0, .72, .19, '#3a4144');
  q.k(.3, .025, .12, 0, .6, .235, '#8f9696');
  for (const [x, c]of[[-.08, '#2f6fb0'],
    [.08, '#b0332a']]) {q.k(.045, .05, .09, x, .79, .235, c); q.s(.012, .012, .05, x, .745, .26, '#dcdbd3', 6)}
  q.k(.3, .34, .012, 0, .3, .203, '#d2d0c5');
  q.s(.07, .12, .08, 0, .99, 0, '#7fb0c8', 14);
  const h = .42, s = h * v / 4;
  if (s) q.s(.155, .155, s, 0, 1.03 + s / 2, 0, '#4a94bd', 16);
  if (h - s > .01) q.s(.155, .155, h - s, 0, 1.03 + s + (h - s) / 2, 0, '#b7d0d6', 16);
  for (const y of[1.13, 1.27]) q.s(.162, .162, .02, 0, y, 0, '#8fbccd', 16);
  q.s(.12, .155, .05, 0, 1.475, 0, '#b7d0d6', 14);
  q.s(.04, .04, .42, .25, 1.02, .05, '#d6d3c8', 10);
  q.k(.05, .05, .1, .22, .98, .05, '#8f9696')
});
yap('kuvet', q => {
  q.k(1.75, .5, .78, 0, .27, 0, '#d4d3ca');
  q.k(1.8, .06, .84, 0, .53, 0, '#e4e3db');
  q.k(1.5, .012, .56, 0, .562, 0, '#a9b4b2');
  q.k(1.36, .01, .44, 0, .569, 0, '#8d9c9b');
  q.s(.02, .02, .14, -.78, .62, 0, '#c2c8c8', 7)
});
/* oda eşyası */
const kanepe = (ad, c, c2) => yap(ad, q => {
  q.k(1.8, .24, .74, 0, .2, 0, c);
  q.k(1.8, .52, .2, 0, .5, -.3, c);
  for (const s of[-1, 1]) {
    q.k(.2, .46, .76, s * .88, .3, 0, c);
    q.k(.74, .16, .56, s * .385, .4, .05, c2);
    q.k(.72, .34, .14, s * .385, .62, -.16, c2, 0, -.16)
  }
  q.k(.32, .3, .1, -.56, .6, .02, '#b59a55', .2, -.4);
  for (const a of[-.8, .8]) for (const b of[-.28, .28]) q.k(.06, .08, .06, a, .04, b, '#2a211a')
});
kanepe('kanepe0', '#5f6b55', '#6f7c62');
kanepe('kanepe1', '#6e3b33', '#80483d');
kanepe('kanepe2', '#4c5a6a', '#5c6b7c');
[['#7d8f9c', '#c9c4b4'], ['#8f4a44', '#d2c6ae'], ['#6f7f58', '#cfc7b0']].forEach(([c, s], i) =>
  yap('yatak' + i, q => {
  q.k(1.86, .2, 1, 0, .2, 0, '#5a3d27');
  q.k(.07, .8, 1.02, -.93, .44, 0, '#6a4a30');
  q.k(.06, .36, 1.02, .93, .26, 0, '#6a4a30');
  q.k(1.78, .18, .94, 0, .38, 0, s);
  q.k(1.2, .06, 1, .29, .47, 0, c);
  q.k(.16, .065, 1.005, -.34, .475, 0, s);
  q.k(.34, .1, .56, -.68, .5, .02, '#e0dbcd', .12, 0, .1)
}));
yap('komodin', q => {
  q.k(.5, .48, .42, 0, .27, 0, '#6e4d31');
  q.k(.54, .03, .46, 0, .52, 0, '#8a6442');
  for (const y of[.18, .38]) {q.k(.44, .17, .015, 0, y, .213, '#7d5939'); q.t(.018, 0, y, .232, '#c2a45c')}
  q.s(.07, .09, .02, .08, .545, 0, '#8a7440', 10);
  q.s(.015, .015, .2, .08, .65, 0, '#8a7440', 6);
  q.s(.07, .12, .16, .08, .8, 0, '#d9c79a', 12)
});
for (let v = 0; v < 2; v++) yap('sifonyer' + v, q => {
  const c = v ? '#8a6442': '#c9c0aa';
  q.k(.96, .86, .46, 0, .47, 0, c);
  q.k(1, .03, .5, 0, .91, 0, v ? '#a07a50': '#ddd6c3');
  for (let i = 0; i < 4; i++) {
    q.k(.88, .17, .02, 0, .17 + i * .2, .235 + (i == 2 ? .07: 0), v ? '#7d5939': '#d6cdb8');
    for (const s of[-1, 1]) q.t(.016, s * .24, .17 + i * .2, .255 + (i == 2 ? .07: 0), '#6b5a34')
  }
  q.k(.2, .16, .02, -.2, 1.01, -.08, '#6a4a30', .3, -.2);
  q.s(.04, .05, .13, .26, .99, 0, '#7fa9b8', 8)
});
yap('tvUnite', q => {
  q.k(1.6, .4, .42, 0, .24, 0, '#5a3d27');
  q.k(1.64, .03, .46, 0, .455, 0, '#74513a');
  for (const s of[-1, 1]) q.k(.5, .3, .015, s * .52, .25, .213, '#6a4a30');
  q.k(.44, .012, .36, 0, .3, .04, '#2b1f15');
  q.k(.8, .54, .36, 0, .76, -.02, '#202224');
  q.k(.66, .42, .02, -.04, .77, .165, '#34474f');
  q.k(.05, .3, .01, .35, .76, .165, '#4a4d50');
  q.k(.02, .4, .02, -.12, 1.18, -.05, '#777', 0, 0, .5);
  q.k(.02, .4, .02, .12, 1.18, -.05, '#777', 0, 0, -.5)
});
yap('sehpa', q => {
  q.k(.9, .04, .56, 0, .38, 0, '#7d5939');
  q.k(.76, .02, .44, 0, .16, 0, '#6a4a30');
  for (const a of[-.4, .4]) for (const b of[-.23, .23]) q.k(.05, .36, .05, a, .18, b, '#5a3d27');
  q.k(.2, .015, .27, -.18, .408, .02, '#a8432f', .3);
  q.s(.04, .035, .09, .22, .445, -.06, '#d6d3c8', 9)
});
