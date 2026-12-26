/* KONU: Aynı modelin toplu çizimi, zemin yüksekliği */
function bucket(k, cap) {
  const o = M[k], mx = new THREE.InstancedBufferAttribute(new Float32Array(cap * 16), 16),
    ct = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3),
    cr = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3);
  for (const a of[mx, ct, cr]) a.setUsage(THREE.DynamicDrawUsage);
  if (o) {
    mx.array.set(o.mx.array);
    ct.array.set(o.ct.array);
    cr.array.set(o.cr.array);
    o.parts.forEach(m => {sc.remove(m); m.dispose()})
  }
  if (!LIB[k]) throw Error('model: ' + k);
  const parts = LIB[k].map(q => {
    const m = new THREE.InstancedMesh(q.g, q.m, 1);
    m.instanceMatrix = mx;
    m.instanceColor = q.tint ? ct: cr;
    m.frustumCulled = false;
    m.matrixAutoUpdate = false;
    m.castShadow = q.cast !== 0 && !SMALL.has(k) && !(phone && /^fern/.test(k));
    m.receiveShadow = q.recv !== 0;
    m.renderOrder = q.ro || 0;
    if (q.dm) m.customDepthMaterial = q.dm;
    if (q.m.isMeshStandardMaterial) MATS.add(q.m);
    sc.add(m);
    return m
  });
  envK = -1;
  return M[k] = {parts, mx, ct, cr, cap, n: o ? o.n: 0}
}
let envK = -1;
/* gho doluyken çizilen her şey saydam ön izleme olur */
let gho = null;
const mGho = new Map();
let capt = null;
function putM(k, mat, t = WHITE, r = t) {
  if (capt) {
    if (k != 'ao') capt.push([k, mat.clone()]);
    return
  }
  if (gho) {
    if (k == 'ao') return;
    const q = '~' + k;
    if (!LIB[q]) LIB[q] = LIB[k].map(p => {
      let m = mGho.get(p.m);
      if (!m) {
        m = new THREE.MeshStandardMaterial({map: p.m.map, normalMap: p.m.normalMap, color: p.m.color, roughness: 1,
          transparent: true, opacity: .84, side: p.m.side, emissive: 0x0a0a08});
        mGho.set(p.m, m)
      }
      return {g: p.g, m, cast: 0, recv: 0, ro: 4}
    });
    k = q;
    t = r = gho
  }
  let m = M[k] || bucket(k, 24);
  if (m.n >= m.cap) m = bucket(k, m.cap * 2);
  mat.toArray(m.mx.array, m.n * 16);
  t.toArray(m.ct.array, m.n * 3);
  r.toArray(m.cr.array, m.n * 3);
  m.n++
}
const eu = new THREE.Euler(), qt = new THREE.Quaternion(), mA = new THREE.Matrix4(), mB = new THREE.Matrix4(),
  mC = new THREE.Matrix4(), mD = new THREE.Matrix4(), mE = new THREE.Matrix4(), mT = new THREE.Matrix4(),
  v1 = new V3(), v2 = new V3(), tc = new THREE.Color(), td = new THREE.Color();
const mat = (o, x, y, z, ry = 0, sx = 1, sy = sx, sz = sx, rx = 0, rz = 0) =>
  o.compose(v1.set(x, y, z), qt.setFromEuler(eu.set(rx, ry, rz, 'YXZ')), v2.set(sx, sy, sz));
const put = (k, x, y, z, ry, sx, sy, sz, rx, rz, t, r) =>
  putM(k, mat(mA, x, y, z, ry, sx, sy, sz, rx, rz), t || WHITE, r || t || WHITE);
/* dünya yönüne (a) doğru eğilen model: sallanan ve devrilen ağaç */
const qA = new THREE.Quaternion(),
  vA = new V3(),
  putLean = (k, x, y, z, ry, s, a, ang, t) =>
    putM(k,
      mA.compose(v1.set(x, y, z),
        qt.setFromAxisAngle(vA.set(Math.cos(a), 0, -Math.sin(a)), ang).multiply(qA.setFromAxisAngle(eY, ry)),
        v2.set(s, s, s)),
      t || WHITE),
  eY = new V3(0, 1, 0);
/* zemin yüksekliği: kaldırım 6-9 cm, iç zeminler 9 cm. Sahnede ilk kez görülen parça bir kez işlenir, kare başına 6x6 nokta */
const ZEMY = {g: null, a: null, s: null, t: 0, R: 6};
function zemKur() {
  const g = G, R = ZEMY.R, W = g.w * R, H = g.h * R;
  if (ZEMY.g != g) {ZEMY.a = new Uint8Array(W * H); ZEMY.s = new WeakSet()}
  const a = ZEMY.a, gr = ZEMY.s, v = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()],
    B = new THREE.Box3();
  ZEMY.g = g;
  sc.traverse(m => {
    if (!m.isMesh || gr.has(m)) return;
    gr.add(m);
    if (m.isInstancedMesh || m.isSkinnedMesh || m == gmesh || !m.geometry || !m.geometry.attributes.position) return;
    const M = Array.isArray(m.material) ? m.material[0]: m.material;
    if (!M || M.transparent) return;
    const q = m.geometry;
    if (!q.boundingBox) q.computeBoundingBox();
    B.copy(q.boundingBox).applyMatrix4((m.updateWorldMatrix(true, false), m.matrixWorld));
    if (B.min.y > .16 || B.max.y < .02 || (B.max.x - B.min.x) * (B.max.z - B.min.z) < .5) return;
    const p = q.attributes.position, ix = q.index, c = ix ? ix.count: p.count;
    for (let i = 0; i < c; i += 3) {
      for (let k = 0; k < 3; k++) v[k].fromBufferAttribute(p, ix ? ix.getX(i + k): i + k);
      if (m.matrixWorld) for (const w of v) w.applyMatrix4(m.matrixWorld);
      const y = Math.max(v[0].y, v[1].y, v[2].y);
      if (y > .16 || y < .02 || y - Math.min(v[0].y, v[1].y, v[2].y) > .03) continue;
      const x0 = v[0].x * R, z0 = v[0].z * R, x1 = v[1].x * R, z1 = v[1].z * R, x2 = v[2].x * R, z2 = v[2].z * R,
        D = (z1 - z2) * (x0 - x2) + (x2 - x1) * (z0 - z2);
      if (D > -1e-6 && D < 1e-6 || Math.abs(D) < R * R * .06) continue;
      const h = Math.round(y * 1000), X = Math.min(W - 1, Math.floor(Math.max(x0, x1, x2))),
        Z = Math.min(H - 1, Math.floor(Math.max(z0, z1, z2)));
      for (let z = Math.max(0, Math.floor(Math.min(z0, z1, z2))); z <= Z; z++)
        for (let x = Math.max(0, Math.floor(Math.min(x0, x1, x2))); x <= X; x++) {
        const px = x + .5 - x2, pz = z + .5 - z2, l = ((z1 - z2) * px + (x2 - x1) * pz) / D,
          o = ((z2 - z0) * px + (x0 - x2) * pz) / D;
        if (l >= -.001 && o >= -.001 && l + o <= 1.001 && a[z * W + x] < h) a[z * W + x] = h
      }
    }
  });
  ZEMY.t = time + 1.5
}
function zemAt(x, z) {
  if (!G || G.tren || !G.cells) return 0;
  if (ZEMY.g != G) zemKur(); else if (ZEMY.t < time || ZEMY.t > time + 2) zemKur();
  const X = x * ZEMY.R | 0, Z = z * ZEMY.R | 0;
  if (X < 0 || Z < 0 || X >= G.w * ZEMY.R || Z >= G.h * ZEMY.R) return 0;
  if (G.mrd) {const y = mrdY(x, z); if (y) return y + .086}
  const h = ZEMY.a[Z * G.w * ZEMY.R + X] / 1000;
  return h || (G.kind == 'home' && S.fl[(x | 0) + ',' + (z | 0)] ? .017: 0)
}
/* kaldırıma çıkıp inerken yumuşak geçer */
const zemU = u => {
  const h = zemAt(u.x / T, u.y / T);
  if (u.zy == null || u.zg != G || time < u.zt) u.zy = h;
    else u.zy += (h - u.zy) * (1 - Math.exp(-18 * (time - u.zt)));
  u.zt = time;
  u.zg = G;
  return u.zy
};
const ao = (x, z, w, d = w, ry = 0) => put('ao', x, .022 + zemAt(x, z), z, ry, w, 1, d);
