/* KONU: Ortak kaplamalar ve model kütüphanesi (LIB) */
function patch(m, {cut = 0, wind = 0, world = 0} = {}) {
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    if (wind)
      s.vertexShader = 'uniform float uT;\n' +
        s.vertexShader.replace('#include <begin_vertex>',
          `#include <begin_vertex>
 #ifdef USE_INSTANCING
 float ph=instanceMatrix[3].x*.9+instanceMatrix[3].z*.7;transformed.xz+=vec2(sin(uT*1.1+ph+position.y*.4),cos(uT*.9+ph))*${wind.toFixed(4)}*max(position.y,0.);
 #endif`);
    if (world) s.vertexShader = s.vertexShader.replace('#include <uv_vertex>', `#include <uv_vertex>
 #if defined(USE_INSTANCING) && defined(USE_UV)
 vUv+=(uvTransform*vec3((instanceMatrix[3].x+instanceMatrix[3].z)*.625,0.,0.)).xy;
 #endif`);
    if (cut)
      s.fragmentShader = 'uniform vec4 uP;uniform vec2 uRes;\n' +
        s.fragmentShader.replace('#include <clipping_planes_fragment>',
          `#include <clipping_planes_fragment>
 {vec2 q=gl_FragCoord.xy/uRes-uP.xy;q.x*=uRes.x/uRes.y;q/=min(1.,uRes.x/uRes.y);float k=smoothstep(${(cut*.45).toFixed(3)},${cut.toFixed(3)},length(q));float n=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));if(vViewPosition.z<uP.z-.7&&k<n*.94+.03)discard;}`)
  };
  m.customProgramCacheKey = () => 'p' + cut + '_' + wind + '_' + world;
  return m
}
patch(mWall, {cut: .15, world: 1});
patch(mConc, {cut: .15, world: 1});
patch(mPlank, {world: 1});
patch(mCorr, {world: 1});
patch(mRust, {world: 1});
patch(mBark, {cut: .3});
const cv2 = (w, h, f) => {
  const q = document.createElement('canvas');
  q.width = w;
  q.height = h;
  f(q.getContext('2d'), w, h);
  return q
}, ctex = (q, s = 1) => {
  const t = new THREE.CanvasTexture(q);
  if (s) t.encoding = THREE.sRGBEncoding;
  return t
};
const clothT = ctex(cv2(128, 128, g => {
  g.fillStyle = '#d8d8d8';
  g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 2600; i++) {
    g.fillStyle = R() < .5 ? '#0000001c': '#ffffff1c';
    g.fillRect(R() * 128, R() * 128, rnd(1, 5), 1)
  }
  for (let i = 0; i < 26; i++) {
    const x = R() * 128, y = R() * 128, r = rnd(6, 26), q = g.createRadialGradient(x, y, 0, x, y, r);
    q.addColorStop(0, '#1a140a55');
    q.addColorStop(1, '#1a140a00');
    g.fillStyle = q;
    g.fillRect(0, 0, 128, 128)
  }
}));
clothT.wrapS = clothT.wrapT = THREE.RepeatWrapping;
clothT.repeat.set(3, 3);
/* model kütüphanesi: her model, aynı malzemedeki parçaları birleştirilmiş geometri listesi */
const LIB = {}, MATS = new Set(), TXM = {T_plank: mPlank, T_wall: mWall, T_corr: mCorr, T_rust: mRust, T_conc: mConc};
const paintM = mRust.clone();
mRust.color = hx('#93857a');
paintM.map = mRust.map.clone();
paintM.map.needsUpdate = true;
paintM.map.repeat.set(.8, .8);
patch(paintM);
function index(g) {
  const n = {};
  g.scene.updateMatrixWorld(true);
  g.scene.traverse(o => {
    if (o.isGroup && o !== g.scene) o.children.forEach((q, i) => {
      if (q.isMesh) q.name = o.name + '_' + i
    });
    if (o.isMesh) {
      n[o.name] = o;
      let m = o.material;
      const nm = m.name;
      if (TXM[nm]) m = TXM[nm];
        else if (nm == 'paint') m = paintM;
          else if (/glass|bulb/.test(nm))
            m = new THREE.MeshStandardMaterial({color: 0x30373a, roughness: .2, metalness: .3});
            else {
        if (m.isMeshPhysicalMaterial) {
          const q = new THREE.MeshStandardMaterial();
          THREE.MeshStandardMaterial.prototype.copy.call(q, m);
          m = q
        }
        if (m.map) m.map.anisotropy = aniso;
        if (m.transparent) {
          m.transparent = false;
          m.alphaTest = /grass|weed|shrub/.test(nm) ? .13: .3;
          m.side = 2;
          m.depthWrite = true
        }
        m.metalness = Math.min(m.metalness, .6);
        if (/barrier/.test(nm)) m.color.setScalar(.5);
        if (/jacket/.test(nm)) {m.color.setScalar(1); m.map = clothT}
        if (/pants|roll|^pack|sack/.test(nm)) {m.map = clothT; m.color.multiplyScalar(1.5)}
      }
      o.material = m;
      o.userData.tint = /jacket|paint|stripe/.test(nm)
    }
  });
  return n
}
const KIT = index(gKit), PROP = index(gProp), GUN = index(gGun), nm3 = new THREE.Matrix3(), tv = new V3();
function merge(list) {
  let nv = 0, ni = 0;
  for (const [g]of list) {
    nv += g.attributes.position.count;
    ni += g.index ? g.index.count: g.attributes.position.count
  }
  const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), X = new Float32Array(nv * 2),
    I = nv > 65535 ? new Uint32Array(ni): new Uint16Array(ni);
  let b = 0, q = 0;
  for (const [g, m]of list) {
    const {position: p, normal: n, uv: t} = g.attributes, ix = g.index, k = p.count;
    nm3.getNormalMatrix(m);
    for (let i = 0; i < k; i++) {
      tv.fromBufferAttribute(p, i).applyMatrix4(m).toArray(P, (b + i) * 3);
      if (n) tv.fromBufferAttribute(n, i).applyMatrix3(nm3).normalize().toArray(N, (b + i) * 3);
      if (t) {X[(b + i) * 2] = t.getX(i); X[(b + i) * 2 + 1] = t.getY(i)}
    }
    const e = ix ? ix.count: k;
    for (let i = 0; i < e; i++) I[q++] = b + (ix ? ix.getX(i): i);
    b += k
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(N, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(X, 2));
  g.setIndex(new THREE.BufferAttribute(I, 1));
  return g
}
function lib(k, set, re, o = {}) {
  const by = new Map(),
    M0 = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(o.rx || 0, o.ry || 0, o.rz || 0)),
    ms = Object.keys(set).filter(n => re.test(n)).map(n => set[n]);
  if (!ms.length) console.warn('model yok', k);
  let S1 = o.s || 1, off = new V3();
  const box = new THREE.Box3(), mm = ms.map(m => M0.clone().multiply(m.matrixWorld));
  if (o.fit || o.h) {
    ms.forEach((m, i) => {
      if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
      const p = m.geometry.attributes.position;
      for (let j = 0; j < p.count; j += 3) box.expandByPoint(tv.fromBufferAttribute(p, j).applyMatrix4(mm[i]))
    });
    const z = box.getSize(new V3());
    S1 = o.fit ? o.fit / Math.max(z.x, z.z): o.h / z.y;
    const q = box.getCenter(new V3());
    off.set(-q.x * S1, -box.min.y * S1 - (o.sink || 0), -q.z * S1)
  }
  const A = new THREE.Matrix4().makeTranslation(off.x, off.y, off.z).scale(new V3(S1, S1, S1));
  ms.forEach((m, i) => {
    const key = m.material.uuid;
    if (!by.has(key)) by.set(key, {m: m.material, tint: m.userData.tint, l: []});
    by.get(key).l.push([m.geometry, A.clone().multiply(mm[i])])
  });
  LIB[k] = [...by.values()].map(q => {
    let g = merge(q.l);
    if (o.max) g = thin(g, phone ? o.max * .7: o.max);
    return {g, m: q.m, tint: q.tint, cast: o.cast}
  })
}
function thin(geo, max, wide = 2.4) {
  const ix = geo.index.array, p = geo.attributes.position, n = p.count;
  if (ix.length / 3 <= max) return geo;
  const f = new Int32Array(n);
  for (let i = 0; i < n; i++) f[i] = i;
  const root = i => {
    while (f[i] != i) i = f[i] = f[f[i]];
    return i
  };
  const seen = new Map();
  for (let i = 0; i < n; i++) {
    const k = p.getX(i).toFixed(5) + p.getY(i).toFixed(5) + p.getZ(i).toFixed(5);
    if (seen.has(k)) f[root(i)] = root(seen.get(k)); else seen.set(k, i)
  }
  for (let i = 0; i < ix.length; i += 3) {f[root(ix[i + 1])] = root(ix[i]); f[root(ix[i + 2])] = root(ix[i])}
  const isl = new Map();
  for (let i = 0; i < ix.length; i += 3) {
    const k = root(ix[i]);
    if (!isl.has(k)) isl.set(k, []);
    isl.get(k).push(ix[i], ix[i + 1], ix[i + 2])
  }
  const a = [...isl.values()];
  for (let i = a.length - 1; i > 0; i--) {const j = R() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]}
  const keep = [];
  let n2 = 0;
  for (const q of a) {
    if (n2 && n2 + q.length / 3 > max) continue;
    keep.push(q);
    n2 += q.length / 3;
    if (n2 >= max) break
  }
  const w = Math.min(wide, Math.sqrt(ix.length / 3 / n2)), P = [], N = [], X = [], I = [],
    no = geo.attributes.normal, uv = geo.attributes.uv;
  for (const q of keep) {
    const map = new Map();
    let mx = 0, mz = 0;
    const u = [...new Set(q)];
    u.forEach(v => {mx += p.getX(v) / u.length; mz += p.getZ(v) / u.length});
    for (const v of u) {
      map.set(v, P.length / 3);
      P.push(mx + (p.getX(v) - mx) * w, p.getY(v), mz + (p.getZ(v) - mz) * w);
      N.push(no.getX(v) * .4, no.getY(v) * .4 + .7, no.getZ(v) * .4);
      X.push(uv.getX(v), uv.getY(v))
    }
    q.forEach(v => I.push(map.get(v)))
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(X, 2));
  g.setIndex(I);
  return g
}
for (const n of['post1', 'arm1', 'post2', 'arm2', 'post3', 'arm3', 'postb', 'armb', 'frame1', 'leaf1', 'frame2',
  'leaf2', 'frame3', 'leaf3', 'spike1', 'spike2', 'spike3', 'base1', 'base2', 'base3', 'turg', 'chest1', 'chest2',
  'chest3', 'lid1', 'lid2', 'lid3', 'shelf'])
  lib(n, KIT, new RegExp('^' + n + '(_\\d+)?$'));
for (const n of['axe', 'bat', 'pistol', 'smg', 'bpack'])
  lib(n, GUN, new RegExp('^' + n + '(_\\d+)?$'), {ry: Math.PI});
for (const n of['sedan', 'hatch', 'van']) lib(n, KIT, new RegExp('^' + n + '(_\\d+)?$'), {s: .7});
{
  const b = (w, h, d, y, z, rx = 0) =>
    [new THREE.BoxGeometry(w, h, d), new THREE.Matrix4().makeRotationX(rx).setPosition(0, y, z)],
    w = GUN.axe_0 || Object.entries(GUN).find(([k]) => /^axe/.test(k))[1],
    wm = Object.entries(GUN).filter(([k]) => /^axe/.test(k)).map(([, m]) => m.material),
    by = n => wm.find(m => m.name == n) || w.material;
  LIB.pickaxe = [{g: merge([b(.027, .036, .66, 0, .2)]), m: by('gunwood')},
    {g: merge([b(.032, .042, .17, 0, .01)]), m: by('tape')},
    {g: merge([b(.05, .062, .075, 0, .47),
      ...[1, -1].flatMap(s =>
        [b(.04, .1, .05, s * .07, .468, s * -.1), b(.034, .1, .042, s * .155, .452, s * -.28),
          b(.026, .09, .032, s * .235, .42, s * -.45), b(.016, .06, .02, s * .3, .383, s * -.6)])]),
      m: by('gunsteel')}]
}
const PR = (k, re, o) => lib(k, PROP, re, o);
for (let i = 1; i < 7; i++) PR('rock' + i, new RegExp('^rock_moss_set_01_rock0' + i), {fit: 1.12, sink: .06});
PR('crate', /^wooden_crate_01/, {fit: .78});
PR('box', /^cardboard_box/, {fit: .42});
PR('boxT', /^cardboard_box/, {fit: .42, rx: 1.57});
PR('trash', /^trashbag/, {fit: .5});
PR('can', /^can_rusted/, {fit: .14, rx: 1.57});
PR('bottle', /^plastic_bottle/, {fit: .26, rz: 1.5});
PR('crateP', /^plastic_crate/, {fit: .44});
PR('crateW', /^wooden_crate_02/, {fit: .72, rz: 1.57});
PR('tire', /^old_tyre/, {fit: .56, rx: 1.57});
PR('barrel', /^Barrel_01/, {h: .72});
PR('barrelB', /^barrel_03/, {h: .72});
PR('barrelL', /^barrel_03/, {fit: .72, rx: 1.57});
PR('bin', /^metal_trash_can(_handle|_lid|$)/, {h: .7});
PR('binL', /^metal_trash_can_rust/, {fit: .8, rz: 1.5});
PR('chair', /^plastic_monobloc/, {fit: .72, rz: 1.6});
PR('case', /^vintage_suitcase_01/, {fit: .62, rx: -1.5});
PR('sofa', /^sofa_02/, {fit: 1.5});
PR('cabinet', /^painted_wooden_cabinet/, {fit: 1.3, rx: -1.55});
PR('gen', /^portable_generator/, {fit: .62});
PR('jerry', /^metal_jerrycan/, {h: .4});
PR('mil', /^old_military_crate_\w*a(_\d+)?$/, {fit: .85});
PR('stump', /^tree_stump/, {fit: .95, sink: .05});
PR('log', /^dead_tree_trunk/, {fit: 2.8, sink: .03});
PR('barrier', /^concrete_road_barrier/, {fit: 1.9});
PR('pole', /^street_lamp_01/, {h: 3.4});
PR('stick', /^dry_branches/, {fit: 1, max: 500});
PR('grassA', /^grass_medium_01_tall_a/, {h: .5});
PR('grassB', /^grass_medium_01_mid_a/, {fit: .62, max: 420});
PR('grassC', /^grass_medium_01_large_a/, {fit: .85, max: 520});
PR('grassD', /^grass_medium_01_tall_c/, {h: .55});
PR('fernA', /^fern_02_b/, {fit: .8, max: 500});
PR('fernB', /^fern_02_b/, {fit: 1.25, max: 700});
PR('weed', /^weed_plant_02_a/, {fit: .45, max: 400});
PR('shrub', /^shrub_03_b/, {fit: .85, max: 600});
PR('bush', /^shrub_03_a/, {fit: 1.05, max: 900});
const SEHIR = {kepKapi: 2.05, kepKapiG: 2.05, kepPenA: 1.6, kepPenB: 1.35, kepPenC: 1.35, kepPenGA: 1.6,
  kepPenGB: 1.35, kepPenGC: 1.35, klima: .8, klimaPas: .8, merdivenAlt: 2.2, merdivenUst: 3.2, merdivenDik: 5.2,
  kamera: .25, elektrikKutu: .95, apPenBuyuk: 1.85, apPenKucuk: 1.85, apPenCift: 1.6, apPenSade: 1.35,
  apPenSadeB: 1.35, apKapiBuyuk: 2.4, apKapi: 2.4, apKornis: .6, fbPen: 1.5, fbPenKemer: 1.4, fbPenYatay: .88,
  fbKapi: 2, fbKapiTek: 2, fbGaraj: 2.4, lambaDuvar: 1.35, bankSokak: .72, musluk: .68, telefon: .62, rogar: .06,
  ortuluAraba: 1.15, citTel: 2, citDirek: 2.12, direkA: 5.2, direkB: 5.2, saksi: .4, betonBlok: .9, yazarkasa: .5,
  rafCelik: 1.6, rafGenis: 1.7, rafKutu: 1.35, rafPas: 1.6, berber: 1.25, levha: .55, elArabasi: 1.15, ilkYardim: .1,
  kasaPlastik: .24, berjer: .88, tvDolap: .55, yemekMasa: .72, sandalyeDeri: .82, ocak: .74, mikrodalga: .3, tv: .42,
  sedir: .92, cekmece: 1.5, cerceve: .24, aletSandik: .55, aletAraba: .82, tup: .5, cimento: .16, merdiven: 1.85};
{
  const [a, b] = await Promise.all(sehirG), X = {...index(a), ...index(b)};
  for (const o of Object.values(X)) for (const m of[].concat(o.material)) if (m.transparent || m.alphaTest) {
    m.transparent = false;
    m.depthWrite = true;
    m.alphaTest = /wire/.test(m.name) ? .3: .4;
    m.side = 2;
    if (/wire/.test(m.name)) m.color.setScalar(4)
  } else if (/steel_frame_shelves_01/.test(m.name)) m.color.setScalar(.6);
  for (const k in SEHIR)
    lib(k, X, new RegExp('^' + k + '(_\\d+)?$'),
      {h: SEHIR[k], ry: k == 'rafKutu' ? -Math.PI / 2: k == 'cerceve' ? Math.PI / 2: 0})
}
const geoM = (g, m, o = {}) => ({g, m, ...o}), MS = o => new THREE.MeshStandardMaterial(o);
LIB.bush.push(geoM(merge(arr(13,
  i =>
    [new THREE.IcosahedronGeometry(.045, 1),
      new THREE.Matrix4().makeTranslation(Math.cos(i * 2.4) * (.12 + i * .022), .3 + (i % 4) * .09,
        Math.sin(i * 2.4) * (.12 + i * .022))])),
  MS({color: hx('#c22a1c'), roughness: .35})));
for (const [re, col, w]of[[/grass/, '#dfe0a8', .09], [/fern/, '#aab58c', .05], [/shrub/, '#a9a878', .05],
  [/weed/, '#a8ad84', .03]])
  for (const m of new Set(Object.values(PROP).map(o => o.material)))
    if (re.test(m.name)) {m.color = hx(col); patch(m, {wind: w})}
{
  const br = arr(26, i => {
    const a = R() * 6.28, q = Math.pow(R(), .7) * .8;
    return [new THREE.BoxGeometry(.18, .06, .09),
      new THREE.Matrix4().compose(new V3(Math.cos(a) * q, (1 - q) * .22 * R() + .03, Math.sin(a) * q),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd(-.6, .6), R() * 6, rnd(-.6, .6))),
        new V3(1, 1, 1).multiplyScalar(rnd(.7, 1.3)))]
  });
  const m = mWall.clone();
  patch(m);
  m.color = hx('#c9917a');
  LIB.rubble = [geoM(merge(br), m)]
}
/* çamlar */
const mFir = patch(MS({map: tFir, alphaTest: .3, side: 2, roughness: .85, color: hx('#c3cbb0')}),
  {cut: .34, wind: .014}),
  dFir = new THREE.MeshDepthMaterial({depthPacking: THREE.RGBADepthPacking, map: tFir, alphaTest: .3, side: 2});
for (let v = 0; v < 3; v++) {
  const pos = [], uv = [], nor = [], idx = [], nL = phone ? 11: 14;
  for (let l = 0; l < nL; l++) {
    const t = l / (nL - 1), yy = lerp(.285, .955, Math.pow(t, .92)),
      rad = lerp(.235, .025, Math.pow(t, .85)) * (.88 + R() * .24), q = (l + v) % 4, a0 = R() * 6.28,
      b = pos.length / 3, S0 = 10, dr = lerp(.42, .75, t), tx = (R() - .5) * .12, tz = (R() - .5) * .12;
    for (const r of[0, .36, .7, 1]) for (let s = 0; s <= S0; s++) {
      const a = s / S0 * 6.283, x = Math.cos(a), z = Math.sin(a), w = 1 + .12 * Math.sin(a * 3 + l);
      pos.push(x * r * rad, yy - r * r * rad * dr * w + r * rad * (tx * x + tz * z), z * r * rad);
      uv.push((q % 2 + .5 + Math.cos(a + a0) * r * .49) / 2, 1 - ((q >> 1) + .5 + Math.sin(a + a0) * r * .49) / 2);
      tv.set(x * r * 1.1, .85, z * r * 1.1).normalize();
      nor.push(tv.x, tv.y, tv.z)
    }
    for (let r = 0; r < 3; r++)
      for (let s = 0; s <
        S0; s++) {const i = b + r * (S0 + 1) + s, j = i + S0 + 1; idx.push(i, i + 1, j, i + 1, j + 1, j)}
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setIndex(idx);
  const tr = new THREE.CylinderGeometry(.004, .03, .98, 8, 3).translate(0, .49, 0), u = tr.attributes.uv;
  for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 1.5, u.getY(i) * 4);
  LIB['fir' + v] = [geoM(tr, mBark), geoM(g, mFir, {dm: dFir})];
  /* baltalanan ağaç: ilk vuruşta alt dallar dökülür */
  const g2 = new THREE.BufferGeometry();
  for (const k in g.attributes) g2.setAttribute(k, g.attributes[k]);
  let sk = 0;
  while (lerp(.285, .955, Math.pow(sk / (nL - 1), .92)) < .44) sk++;
  g2.setIndex(idx.slice(sk * 180));
  LIB['fic' + v] = [geoM(tr, mBark), geoM(g2, mFir, {dm: dFir})]
}
{
  const c = (r, l, o) => new THREE.CylinderGeometry(r, r * 1.06, l, 14, 1, o), u = c(.115, .58, true),
    w = u.attributes.uv;
  for (let i = 0; i < w.count; i++) w.setXY(i, w.getX(i) * 1.6, w.getY(i) * 1.1);
  u.rotateZ(Math.PI / 2).translate(0, .115, 0);
  LIB.yerOdun = [geoM(u, mBark)];
  const h = (rr, x, k) => {
    const g = c(rr, .012, false).rotateZ(Math.PI / 2).translate(x, .115, 0);
    LIB.yerOdun.push(geoM(g, new THREE.MeshStandardMaterial({color: k, roughness: .85})))
  };
  for (const s of[-1, 1]) {
    h(.114, s * .286, 0xc99a5c);
    h(.074, s * .2885, 0xb07f45);
    h(.03, s * .291, 0x8a5f33)
  }
}
