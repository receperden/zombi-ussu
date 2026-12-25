/* KONU: İskelet, yürüme ve silah tutma hareketleri */
/* ---- karakterler: iskelet, hareket harmanı, el ve ayak yerleştirme ---- */
const LOOK = {player: ['player', '#ffffff', 1],
  ally: ['player', '#ffffff', 1], solo: ['player', '#ffffff', 1], raider: ['raider', '#ffffff', 1],
  guard: ['guard', '#e8ecf4', 1.01], walker: ['normal', '#ffffff', 1], runner: ['kosan', '#ffffff', 1.02],
  tank: ['yavas', '#ffffff', 1.14], dog: ['dog', '#ffffff', 1], pig: ['pig', '#ffffff', 1]};
const PAR = [-1, 0, 1, 2, 3, 4, 4, 6, 7, 8, 4, 10, 11, 12, 1, 14, 15, 16, 1, 18, 19, 20], nB = 22,
  SUB = PAR.map((_, b) => PAR.map((_, i) => i).filter(i => {
  for (let j = i; j >= 0; j = PAR[j]) if (j == b) return true;
  return false
}));
const SP1 = 2, SP2 = 3, NECK = 4, HEAD = 5, Vn = () => new V3(), Qn = () => new THREE.Quaternion(),
  AX = new V3(1, 0, 0), AY = new V3(0, 1, 0), AZ = new V3(0, 0, 1);
const binHead = b => {
  const n = new DataView(b).getUint32(0, true);
  return [JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), 4 + n]
};
const CH = {}, CL = {};
{
  const [h, o] = binHead(binAnim);
  for (const k in h) {
    const c = h[k];
    CL[k] = {...c, a: new Int16Array(binAnim.slice(o + c.off, o + c.off + c.n * (nB * 4 + 3) * 2)),
      spd: c.dist / c.dur}
  }
}
const chKur = ([k, b, tc0, tn]) => {
  const [h, o0] = binHead(b), n = h.nv, g = new THREE.BufferGeometry();
  let o = o0;
  const cut = (T0, len) => {
    const s = T0.BYTES_PER_ELEMENT * len, r = new T0(b.slice(o, o + s));
    o += s;
    return r
  };
  g.setAttribute('position', new THREE.BufferAttribute(cut(Float32Array, n * 3), 3));
  g.setAttribute('uv', new THREE.BufferAttribute(cut(Float32Array, n * 2), 2));
  g.setAttribute('normal', new THREE.BufferAttribute(cut(Int8Array, n * 4), 4, true));
  g.setAttribute('skinIndex', new THREE.BufferAttribute(cut(Uint8Array, n * 4), 4));
  g.setAttribute('skinWeight', new THREE.BufferAttribute(cut(Uint8Array, n * 4), 4, true));
  g.setIndex(new THREE.BufferAttribute(cut(Uint16Array, h.ni), 1));
  tc0.flipY = tn.flipY = false;
  const rest = h.rest.map(r =>
    ({q: new THREE.Quaternion(r[0], r[1], r[2], r[3]).normalize(), p: new V3(r[4], r[5], r[6])})),
    off = rest.map((r, i) =>
      i ? r.p.clone().sub(rest[PAR[i]].p).applyQuaternion(rest[PAR[i]].q.clone().invert()): r.p.clone()),
    inv = rest.map(r => new THREE.Matrix4().compose(r.p, r.q, new V3(1, 1, 1)).invert());
  /* elin kendi eksenleri: parmak yönü f, başparmak t */
  const hand = [9, 13].map(i => {
    const iq = rest[i].q.clone().invert(), f = rest[i].p.clone().sub(rest[i - 1].p).normalize(),
      t = AZ.clone().addScaledVector(f, -AZ.dot(f)).normalize();
    return basisQ(f.applyQuaternion(iq), t.applyQuaternion(iq), Qn()).invert()
  });
  CH[k] = {g, rest, off, inv, hand,
    mat: new THREE.MeshStandardMaterial({map: tc0, normalMap: tn, normalScale: new THREE.Vector2(.9, .9),
      roughness: .86, skinning: true, alphaTest: .3, side: k == 'player' || k == 'raider' ? 2: 0})}
};
for (const q of binChars) chKur(q);
function basisQ(f, t, out) {
  const x = f.clone(), y = t.clone().addScaledVector(f, -t.dot(f)).normalize(), z = x.clone().cross(y);
  return out.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z))
}
/* poz çalışma alanı */
const LQ = arr(nB, Qn), L2 = arr(nB, Qn), GQ = arr(nB, Qn), GP = arr(nB, Vn), hipA = Vn(),
  hipB = Vn(), q1 = Qn(), q2 = Qn(), q3 = Qn(), a1 = Vn(), a2 = Vn(), a3 = Vn(), a4 = Vn(), a5 = Vn(), a6 = Vn(),
  F1 = Vn(), F2 = Vn(), qF1 = Qn(), qF2 = Qn(), qT1 = Qn(), qT2 = Qn();
function sample(c, ph, Q, hip) {
  const st = nB * 4 + 3, x = (ph - Math.floor(ph)) * (c.loop ? c.n: c.n - 1), i = Math.min(x | 0, c.n - 1),
    j = c.loop ? (i + 1) % c.n: Math.min(i + 1, c.n - 1), k = x - i, A = c.a, o = i * st, p = j * st;
  for (let b = 0; b < nB; b++) {
    const m = o + b * 4, n = p + b * 4;
    let bx = A[n], by = A[n + 1], bz = A[n + 2], bw = A[n + 3];
    if (A[m] * bx + A[m + 1] * by + A[m + 2] * bz + A[m + 3] * bw < 0) {
      bx = -bx;
      by = -by;
      bz = -bz;
      bw = -bw
    }
    Q[b].set(A[m] + (bx - A[m]) * k, A[m + 1] + (by - A[m + 1]) * k, A[m + 2] + (bz - A[m + 2]) * k,
      A[m + 3] + (bw - A[m + 3]) * k).normalize()
  }
  const h = o + nB * 4, g = p + nB * 4;
  hip.set(lerp(A[h], A[g], k) / 8191, lerp(A[h + 1], A[g + 1], k) / 8191, lerp(A[h + 2], A[g + 2], k) / 8191)
}
function mixIn(c, ph, w) {
  if (w <= .001) return;
  sample(c, ph, L2, hipB);
  for (let b = 0; b < nB; b++) LQ[b].slerp(L2[b], w);
  hipA.lerp(hipB, w)
}
function fk(ch) {
  GP[0].copy(hipA);
  GQ[0].copy(LQ[0]);
  for (let i = 1; i < nB; i++) {
    const p = PAR[i];
    GP[i].copy(ch.off[i]).applyQuaternion(GQ[p]).add(GP[p]);
    GQ[i].multiplyQuaternions(GQ[p], LQ[i])
  }
}
function rotSub(b, q) {
  const c = a6.copy(GP[b]);
  for (const i of SUB[b]) {GP[i].sub(c).applyQuaternion(q).add(c); GQ[i].premultiply(q)}
}
const spin = (b, ax, a) => {
  if (Math.abs(a) > .0005) rotSub(b, q1.setFromAxisAngle(ax, a))
};
function ik(a, T0, pole) {
  const b = a + 1, c = a + 2, A = GP[a], l1 = a1.copy(GP[b]).sub(A).length(), l2 = a2.copy(GP[c]).sub(GP[b]).length();
  const n = a3.copy(T0).sub(A), d = clamp(n.length(), Math.abs(l1 - l2) + .02, l1 + l2 - .004);
  n.normalize();
  const co = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1), si = Math.sqrt(1 - co * co),
    p = a4.copy(pole).addScaledVector(n, -pole.dot(n)).normalize();
  a5.copy(n).multiplyScalar(l1 * co).addScaledVector(p, l1 * si);
  rotSub(a, q1.setFromUnitVectors(a1.normalize(), a2.copy(a5).normalize()));
  a1.copy(GP[c]).sub(GP[b]).normalize();
  a2.copy(A).addScaledVector(n, d).sub(GP[b]).normalize();
  rotSub(b, q1.setFromUnitVectors(a1, a2))
}
/* kavrama noktaları silahın kendi ekseninde: namlu +z, yukarı +y. p bilek, f parmak yönü, t başparmak yönü */
const gr = (p, f, t) => ({p: new V3(...p), q: basisQ(new V3(...f).normalize(), new V3(...t), Qn())});
const WP = {bat: {R: gr([0, .085, 0], [0, -1, 0], [0, 0, 1]), L: gr([.02, .085, -.1], [-.1, -1, 0], [0, 0, 1])},
  axe: {R: gr([0, .085, 0], [0, -1, 0], [0, 0, 1]), L: gr([.02, .085, -.09], [-.1, -1, 0], [0, 0, 1])},
  pistol: {R: gr([-.012, -.005, -.085], [0, .05, 1], [0, 1, 0]),
    L: gr([.055, -.03, -.055], [-.55, .05, .85], [0, 1, 0])},
  smg: {R: gr([-.012, .0, -.085], [0, .1, 1], [0, 1, 0]), L: gr([.055, -.005, .27], [-.75, .55, .35], [.2, .1, 1])}};
/* duruşlar: o göğüsten uzaklık, r yatış, l sol el, w sağ el ağırlığı, tw gövde dönüşü */
const PZ = (o, r, l, w = 1, tw = 0) =>
  ({o: new V3(...o), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(r[0], r[1], r[2] || 0, 'YXZ')), l, w,
    tw});
/* namlu ucu: silah modelinin en öndeki noktalarının ortası */
const MUZ = {}, muzOf = k => {
  if (MUZ[k]) return MUZ[k];
  let z = -9;
  const o = new V3(), v = new V3();
  let n = 0;
  for (const f of[0, 1]) for (const p of LIB[k]) {
    const a = p.g.attributes.position;
    for (let i = 0; i < a.count; i++) {
      v.fromBufferAttribute(a, i);
      if (!f) z = Math.max(z, v.z); else if (v.z > z - .012) {o.add(v); n++}
    }
  }
  return MUZ[k] = o.multiplyScalar(1 / n)
};
const HOLD = {bat: {idle: PZ([-.23, -.27, .2], [-2.3, -.12, 0], 0), walk: PZ([-.23, -.25, .21], [-2.3, -.12, 0], 0),
  run: PZ([-.25, -.4, .15], [-1.1, -.2, 0], 0, 0), crouch: PZ([-.13, -.3, .27], [-1.25, .35, .2], 1, 1, -.3),
  aim: PZ([-.2, -.2, .24], [-1.5, -.35, 0], 1, 1, -.35)},
  pistol: {idle: PZ([-.05, -.45, .24], [.95, .15, 0], 1), walk: PZ([-.06, -.4, .27], [.8, .2, 0], 1),
    run: PZ([-.2, -.27, .25], [-1.05, .25, 0], 0), crouch: PZ([-.04, -.2, .4], [.3, .05, 0], 1),
    aim: PZ([-.03, -.015, .5], [0, 0, 0], 1, 1, -.12)},
  smg: {idle: PZ([-.13, -.36, .17], [.5, .62, .1], 1, 1, -.12),
    walk: PZ([-.13, -.33, .18], [.38, .68, .1], 1, 1, -.12), run: PZ([-.15, -.32, .2], [-.62, .95, .1], 1, 1, -.1),
    crouch: PZ([-.13, -.17, .21], [.16, .18, 0], 1, 1, -.3), aim: PZ([-.12, -.055, .22], [0, 0, 0], 1, 1, -.42)}};
HOLD.axe = HOLD.pickaxe = HOLD.bat;
WP.pickaxe = WP.axe;
/* olta: iki elle önde tutulur, açısını blPoz verir */
WP.olta = {R: gr([0, .015, -.06], [-.3, .1, 1], [0, 1, 0]), L: gr([.03, .015, .16], [-.6, .2, .8], [0, 1, 0])};
HOLD.olta = {idle: PZ([-.1, -.36, .26], [-.42, 0, 0], 1)};
for (const k of['walk', 'run', 'crouch', 'aim']) HOLD.olta[k] = HOLD.olta.idle;
/* yeni silahların modelleri: tutma yeri 0 noktası, namlu ya da uç +z, yukarı +y */
{
  const X = new THREE.Euler(),
    mt = (x, y, z, rx = 0, ry = 0, rz = 0) =>
      new THREE.Matrix4().makeRotationFromEuler(X.set(rx, ry, rz)).setPosition(x, y, z),
    b = (w, h, d, x, y, z, rx, ry, rz) => [new THREE.BoxGeometry(w, h, d), mt(x, y, z, rx, ry, rz)],
    c = (r0, r1, l, x, y, z, n = 12, rx = 0) =>
      [new THREE.CylinderGeometry(r1, r0, l, n), mt(x, y, z, Math.PI / 2 + rx)],
    sh = (pts, t, x = 0, bv = .0015) => {
    const s = new THREE.Shape();
    pts.forEach(([z, y], i) => i ? s.lineTo(z, y): s.moveTo(z, y));
    return [new THREE.ExtrudeGeometry(s,
      {depth: t - 2 * bv, bevelEnabled: true, bevelThickness: bv, bevelSize: bv, bevelSegments: 1}),
      new THREE.Matrix4().makeRotationY(-Math.PI / 2).setPosition(x + t / 2 - bv, 0, 0)]
  }, ms = Object.values(GUN).map(m => m.material), by = n => ms.find(m => m.name == n) || ms[0], od = by('gunwood'),
    ce = by('gunsteel'), ba = by('tape'), gu = by('gun'),
    kr = MS({color: hx('#5a5648'), roughness: .55, metalness: .6}),
    ag = MS({color: hx('#a9b1b3'), roughness: .32, metalness: .8}),
    ka = MS({color: hx('#1c1e1f'), roughness: .62, metalness: .25}), ye = MS({color: hx('#4b4a34'), roughness: .8}),
    cm = MS({color: hx('#5f9ac0'), roughness: .08, metalness: .4}), ah = MS({color: hx('#b07c46'), roughness: .55}),
    dk = MS({color: hx('#33383a'), roughness: .7, metalness: .45}), sr = MS({color: hx('#c99a14'), roughness: .55});
  for (const m of[sr, kr, ag, ka, ye, cm, ah, dk]) MATS.add(m);
  const L = (k, ...a) => LIB[k] = a.map(([l, m]) => ({g: merge(l), m}));
  /* dipçik ve kabza yandan çizilir: [z, y] */
  const kab = [[-.035, .03], [.028, .03], [.012, -.03], [-.012, -.085], [-.06, -.078], [-.05, -.02]],
    tetik = [b(.006, .004, .07, 0, -.018, .055), b(.006, .04, .004, 0, .0, .09),
      b(.005, .028, .006, 0, .004, .05, .3)];
  L('shotgun',
    [[sh([[-.34, .055], [-.34, -.075], [-.3, -.08], [-.09, -.02], [-.03, -.03], [.02, .02], [.02, .075],
      [-.06, .075]],
      .036),
      c(.024, .024, .19, 0, .052, .4, 14),
      ...[0, 1, 2, 3, 4, 5].map(i => c(.0262, .0262, .009, 0, .052, .325 + i * .03, 14))],
      od],
    [[b(.036, .075, .23, 0, .062, .13), c(.0135, .0135, .6, 0, .088, .53, 14),
      c(.0125, .0125, .5, 0, .052, .48, 12), b(.03, .044, .012, 0, .07, .72), b(.004, .012, .006, 0, .106, .81)],
      gu],
    [[...tetik, b(.038, .022, .075, .001, .078, .14), c(.0095, .0095, .003, 0, .088, .832)], ka],
    [[b(.038, .14, .014, 0, -.01, -.345)], ka]);
  L('sniper',
    [[sh([[-.38, .06], [-.38, -.075], [-.33, -.08], [-.1, -.03], [-.055, -.075], [-.02, -.075], [.02, .0],
      [.3, .012], [.42, .03], [.42, .066], [.02, .07], [-.08, .062], [-.12, .075], [-.3, .078]],
      .042)],
      od],
    [[b(.032, .034, .26, 0, .082, .12), c(.0145, .0105, .62, 0, .088, .55, 14),
      c(.017, .017, .075, 0, .088, .88, 12), b(.006, .014, .006, 0, .105, .8)],
      gu],
    [[c(.0165, .0165, .2, 0, .13, .13, 16), c(.0165, .026, .05, 0, .13, .255, 16),
      c(.026, .026, .04, 0, .13, .3, 16), c(.021, .0165, .05, 0, .13, .005, 16),
      c(.021, .021, .03, 0, .13, -.035, 16), b(.018, .035, .022, 0, .108, .07), b(.018, .035, .022, 0, .108, .19),
      c(.009, .009, .03, 0, .153, .13, 10, 1.57), b(.03, .05, .07, 0, -.012, .13), ...tetik,
      b(.044, .13, .014, 0, -.007, -.385), b(.04, .007, .007, .033, .078, .05, 0, 0, -.5)],
      ka],
    [[c(.023, .023, .002, 0, .13, .3205, 16), c(.018, .018, .002, 0, .13, -.051, 16)], cm],
    [[b(.007, .007, .2, -.02, .045, .38, .05), b(.007, .007, .2, .02, .045, .38, .05)], ag]);
  L('rifle',
    [[sh([[-.3, .085], [-.3, -.055], [-.27, -.06], [-.21, .02], [-.1, .045], [-.1, .085]], .034), sh(kab, .032),
      b(.046, .05, .24, 0, .085, .4), b(.014, .02, .1, 0, .05, .41)],
      ye],
    [[b(.036, .062, .33, 0, .075, .1), b(.03, .03, .17, 0, .032, .075), c(.0165, .0165, .2, 0, .07, -.15, 12),
      c(.0105, .0095, .27, 0, .088, .62, 12)],
      gu],
    [[c(.015, .015, .07, 0, .088, .77, 10), b(.02, .012, .4, 0, .115, .24),
      sh([[.1, .02], [.165, .02], [.185, -.06], [.215, -.15], [.15, -.165], [.12, -.07]], .024),
      b(.006, .04, .01, 0, .13, .55), ...tetik,
      ...[0, 1, 2, 3, 4].map(i => b(.049, .008, .02, 0, .092, .31 + i * .044)), b(.032, .034, .075, 0, .142, .13),
      b(.036, .145, .012, 0, .013, -.304)],
      ka],
    [[b(.024, .024, .002, 0, .143, .169)], cm]);
  L('knife', [[b(.02, .03, .115, 0, 0, .01)], od],
    [[b(.024, .05, .01, 0, 0, .072), b(.021, .034, .014, 0, 0, -.05)], ka],
    [[sh([[.075, .015], [.21, .017], [.262, .006], [.245, -.008], [.2, -.019], [.075, -.017]], .004)], ag]);
  L('machete', [[b(.022, .034, .14, 0, 0, .005), b(.024, .046, .02, 0, -.004, -.07)], ka],
    [[sh([[.075, .017], [.42, .026], [.5, .018], [.485, -.02], [.43, -.046], [.33, -.04], [.075, -.02]], .0045)], ag],
    [[b(.0055, .012, .3, 0, .012, .26)], ce]);
  {
    const g = new THREE.LatheGeometry([[0, -.13], [.024, -.128], [.025, -.112], [.0145, -.1], [.0145, .08],
      [.018, .2], [.03, .4], [.034, .52], [.0335, .62], [.027, .655], [0, .665]].map(p =>
      new THREE.Vector2(...p)),
      18);
    LIB.bbat = [{g: merge([[g, mt(0, 0, 0, Math.PI / 2)]]), m: ah},
      {g: merge([c(.0165, .0165, .17, 0, 0, -.01, 14)]), m: ba}]
  }
  {
    const p = new THREE.CatmullRomCurve3([[0, .05, -.13], [0, .015, -.115], [0, 0, -.06], [0, 0, .2], [0, 0, .42],
      [0, -.012, .475], [0, -.045, .5], [0, -.085, .485]].map(q =>
      new V3(...q)));
    L('crowbar', [[[new THREE.TubeGeometry(p, 40, .0115, 7), mt(0, 0, 0)]], kr],
      [[b(.026, .03, .007, 0, -.098, .478, .25), b(.024, .007, .04, 0, .056, -.138, -1.1)], ag])
  }
  L('sledge', [[c(.0165, .0185, .66, 0, 0, .2, 12)], sr], [[c(.0195, .0195, .2, 0, 0, -.03, 12)], ba],
    [[b(.075, .2, .08, 0, 0, .53), b(.05, .06, .1, 0, 0, .53)], dk],
    [[b(.082, .03, .087, 0, .1, .53), b(.082, .03, .087, 0, -.1, .53)], ag]);
  {
    const g = new THREE.LatheGeometry([[0, -.004], [.125, -.004], [.15, .034], [.144, .036], [.12, .004],
      [0, .004]].map(p =>
      new THREE.Vector2(...p)),
      30);
    L('pan', [[[g, mt(0, -.012, .35)], b(.026, .012, .09, 0, .008, .17)], dk],
      [[b(.026, .02, .2, 0, .004, .03), c(.013, .013, .026, 0, .004, -.07, 12, 1.57)], ka])
  }
}
{
  const W = WP.smg, q = (R, L) => ({R, L});
  WP.shotgun = q(W.R, gr([.052, .015, .34], [-.75, .55, .35], [.2, .1, 1]));
  WP.sniper = q(W.R, gr([.052, -.012, .29], [-.75, .55, .35], [.2, .1, 1]));
  WP.rifle = q(W.R, gr([.055, .02, .33], [-.75, .55, .35], [.2, .1, 1]));
  for (const k of['shotgun', 'sniper', 'rifle']) HOLD[k] = HOLD.smg;
  const B = HOLD.bat, H1 = {};
  for (const k in B) H1[k] = {...B[k], l: 0};
  HOLD.bbat = HOLD.sledge = B;
  HOLD.crowbar = HOLD.knife = HOLD.machete = HOLD.pan = H1;
  for (const k of['bbat', 'sledge']) WP[k] = WP.bat;
  for (const k of['crowbar', 'knife', 'machete', 'pan']) WP[k] = WP.bat
}
/* eklenti modelleri: arkası 0 noktasında, namlu yönü +z */
{
  const X = new THREE.Euler(),
    mt = (x, y, z, rx = 0) => new THREE.Matrix4().makeRotationFromEuler(X.set(rx, 0, 0)).setPosition(x, y, z),
    b = (w, h, d, x, y, z, rx) => [new THREE.BoxGeometry(w, h, d), mt(x, y, z, rx)],
    c = (r0, r1, l, x, y, z, n = 16, rx = 0) =>
      [new THREE.CylinderGeometry(r1, r0, l, n), mt(x, y, z, Math.PI / 2 + rx)],
    L = (k, ...a) => LIB[k] = a.map(([l, m]) => ({g: merge(l), m})), sh = (pts, t) => {
    const s = new THREE.Shape();
    pts.forEach(([z, y], i) => i ? s.lineTo(z, y): s.moveTo(z, y));
    return [new THREE.ExtrudeGeometry(s,
      {depth: t - .003, bevelEnabled: true, bevelThickness: .0015, bevelSize: .0015, bevelSegments: 1}),
      new THREE.Matrix4().makeRotationY(-Math.PI / 2).setPosition(t / 2 - .0015, 0, 0)]
  }, ka = MS({color: hx('#1f2122'), roughness: .55, metalness: .35}),
    ko = MS({color: hx('#34383a'), roughness: .5, metalness: .55}),
    cm = MS({color: hx('#5f9ac0'), roughness: .08, metalness: .4}),
    kz = MS({color: hx('#d8281c'), roughness: .3, emissive: hx('#a01008')});
  for (const m of[ka, ko, cm, kz]) MATS.add(m);
  {
    const g = new THREE.IcosahedronGeometry(.5, 1), m = MS({color: hx('#ffffff'), roughness: .28});
    MATS.add(m);
    LIB.kanp = [{g, m, cast: 0, recv: 0}]
  }
  L('susturucu', [[c(.0205, .0205, .165, 0, 0, .09), c(.014, .014, .02, 0, 0, .005)], ko],
    [[c(.0215, .0215, .012, 0, 0, .02), c(.0215, .0215, .006, 0, 0, .155), c(.0215, .0215, .006, 0, 0, .14),
      c(.008, .008, .002, 0, 0, .1735)],
      ka]);
  L('agizlik',
    [[c(.0165, .0165, .012, 0, 0, .006), c(.0165, .0165, .008, 0, 0, .026), c(.0165, .0165, .008, 0, 0, .042),
      c(.0165, .0165, .01, 0, 0, .059), c(.011, .011, .06, 0, 0, .032)],
      ko]);
  L('uzsarjor',
    [[sh([[-.03, 0], [.032, 0], [.036, -.09], [.058, -.2], [.076, -.255], [.014, -.275], [-.006, -.21], [-.026, -.1]],
      .026),
      b(.031, .012, .068, 0, -.266, .044, .28)],
      ko],
    [[0, 1, 2, 3, 4].map(i => b(.0285, .006, .05, 0, -.05 - i * .038, .004 + i * i * .0022, .1 + i * .05)), ka]);
  L('uzkucuk', [[b(.024, .045, .036, 0, -.022, 0), b(.028, .01, .042, 0, -.046, 0)], ko]);
  L('uztup', [[c(.0125, .0125, .13, 0, 0, .065), c(.0145, .0145, .014, 0, 0, .128)], ko]);
  L('nokta',
    [[b(.03, .01, .075, 0, .005, 0), b(.004, .042, .016, -.0165, .031, .02), b(.004, .042, .016, .0165, .031, .02),
      b(.037, .005, .016, 0, .052, .02), b(.026, .016, .03, 0, .017, -.02)],
      ka],
    [[b(.029, .038, .003, 0, .031, .02)], cm], [[b(.005, .005, .002, 0, .031, .0175)], kz]);
  L('durbun',
    [[c(.0165, .0165, .19, 0, .038, 0), c(.0165, .025, .045, 0, .038, .105), c(.025, .025, .035, 0, .038, .143),
      c(.021, .0165, .04, 0, .038, -.105), c(.021, .021, .03, 0, .038, -.138), b(.02, .03, .02, 0, .012, -.05),
      b(.02, .03, .02, 0, .012, .055), c(.0095, .0095, .03, 0, .06, 0, 10, 1.57), b(.034, .012, .014, .012, .038, 0)],
      ka],
    [[c(.0225, .0225, .002, 0, .038, .1612), c(.0185, .0185, .002, 0, .038, -.154)], cm]);
  L('tutamak',
    [[b(.036, .014, .075, 0, -.006, 0), b(.026, .085, .032, 0, -.052, -.004, .12),
      b(.031, .012, .037, 0, -.095, -.009, .12)],
      ka]);
  L('lazer', [[b(.026, .026, .075, 0, -.014, 0), b(.032, .008, .05, 0, -.003, 0)], ka],
    [[c(.0065, .0065, .004, 0, -.014, .0385)], kz])
}
/* silah üstündeki yerler: [model, x, y, z, ölçek]; namlu ucu modelden bulunur */
const MNT = {pistol: {s: ['uzkucuk', 0, -.062, -.024, 1], o: ['', 0, .088, .0, .62], t: ['', 0, .052, .09, .62]},
  smg: {s: ['uzsarjor', 0, .035, .125, 1], o: ['', 0, .112, .11, 1], t: ['', 0, .055, .33, 1]},
  shotgun: {s: ['uztup', 0, .052, .725, 1], o: ['', 0, .099, .12, 1], t: ['', 0, .03, .4, 1]},
  rifle: {s: ['uzsarjor', 0, .03, .13, 1], o: ['', 0, .12, .25, 1], t: ['', 0, .058, .42, 1]},
  sniper: {s: ['uzsarjor', 0, -.02, .125, .62], t: ['', 0, .02, .3, 1]}},
  mEk = new THREE.Matrix4(), mEl = new THREE.Matrix4();
function ekYer(k, y, e) {
  const M = MNT[k][y], m = y == 'n' ? muzOf(k): null;
  return y == 'n' ? [e, m.x, m.y, m.z - .004, k == 'pistol' ? .72: 1]: [M[0] || e, M[1], M[2], M[3], M[4]]
}
function ekCiz(k, w, B) {
  for (const y in w.ek) if (w.ek[y]) {
    const [n, x, q, z, s] = ekYer(k, y, w.ek[y]);
    putM(n, mEl.multiplyMatrices(B, mEk.makeScale(s, s, s).setPosition(x, q, z)))
  }
}
const SWING = [[0, PZ([-.28, -.05, .05], [-1.0, -2.0, 0], 1, 1, -.65)],
  [.32, PZ([-.02, -.16, .42], [-.05, -.35, -.5], 1, 1, .1)], [.6, PZ([.2, -.26, .3], [.15, 1.35, -.7], 1, 1, .7)],
  [1, PZ([-.05, -.28, .25], [-.9, .6, 0], 1, 1, .1)]],
  PUNCH = PZ([-.04, -.1, .6], [0, 0, 0], 0, 1, .4);
/* balta gövdeye yandan girer, kazma tepeden iner; d süre, ln öne eğilme */
const SWK = {chop: {d: .78, ln: .16,
  k: [[0, PZ([-.16, -.24, .24], [-1.1, -.4, .5], 1, 1, -.1)],
    [.36, PZ([-.27, -.08, .07], [-.75, -1.85, 1.25], 1, 1, -.75)],
    [.5, PZ([-.03, -.27, .4], [.1, .12, 1.35], 1, 1, .2)], [.66, PZ([-.03, -.28, .38], [.12, .1, 1.35], 1, 1, .18)],
    [1, PZ([-.16, -.24, .24], [-1.1, -.4, .5], 1, 1, -.1)]]},
  mine: {d: .86, ln: .42,
    k: [[0, PZ([-.12, -.22, .26], [-1.2, -.1, 0], 1, 1, -.1)],
      [.38, PZ([-.09, .17, .08], [-2.2, -.12, 0], 1, 1, -.15)], [.5, PZ([-.05, -.3, .4], [.62, 0, 0], 1, 1, .05)],
      [.6, PZ([-.05, -.24, .38], [.3, 0, 0], 1, 1, .05)], [1, PZ([-.12, -.22, .26], [-1.2, -.1, 0], 1, 1, -.1)]]}};
const poleR = new V3(-.75, -1, -.15), poleL = new V3(.8, -1, -.1), poleK = new V3(0, .1, 1),
  PE = gr([0, 0, 0], [0, 0, 1], [.7, .7, 0]);
