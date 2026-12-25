/* KONU: Ev ve AVM için hafif ot, eğrelti ve çalı modelleri (yaprak sayısı aynı, kıvrımları sade) */
/* bitkiSade: yaprakların biçimini en az bozan noktaları tek tek siler; kalan noktaların dokusu değişmez */
function bitkiSade(geo, hedef) {
  const p = geo.attributes.position, no = geo.attributes.normal, uv = geo.attributes.uv, ix = geo.index.array,
    seen = new Map(), P = [], ilk = [], yeni = [];
  for (let i = 0; i < p.count; i++) {
    const k = [p.getX(i), p.getY(i), p.getZ(i), uv.getX(i), uv.getY(i)].map(v => Math.round(v * 5000)).join();
    if (!seen.has(k)) {
      seen.set(k, P.length);
      P.push(new V3(p.getX(i), p.getY(i), p.getZ(i)));
      ilk.push(i)
    }
    yeni.push(seen.get(k))
  }
  const F = [], V = P.map(() => new Set);
  for (let i = 0; i < ix.length; i += 3) {
    const t = [yeni[ix[i]], yeni[ix[i + 1]], yeni[ix[i + 2]]];
    if (t[0] == t[1] || t[1] == t[2] || t[0] == t[2]) continue;
    F.push(t);
    t.forEach(v => V[v].add(t))
  }
  const a = new V3, b = new V3, c = new V3, yon = (t, u, v, o) => {
    const [x, y, z] = t.map(i => P[i == u ? v: i]);
    return o.copy(y).sub(x).cross(a.copy(z).sub(x))
  }, bedel = u => {
    /* komşular; bir üçgene ait kenar yaprağın kıyısıdır */
    const K = new Map;
    for (const t of V[u]) for (const v of t) if (v != u) K.set(v, (K.get(v) || 0) + 1);
    const kiyi = [...K].filter(q => q[1] == 1).map(q => q[0]);
    let en = null;
    if (kiyi.length && kiyi.length != 2) return en;
    for (const v of kiyi.length ? kiyi: K.keys()) {
      let m = 0;
      if (kiyi.length) {
        const w = kiyi[0] == v ? kiyi[1]: kiyi[0], L = b.copy(P[w]).sub(P[v]).lengthSq();
        if (L < 1e-10) continue;
        const s = clamp(c.copy(P[u]).sub(P[v]).dot(b) / L, 0, 1);
        m = c.copy(P[v]).addScaledVector(b, s).distanceTo(P[u]) +
          Math.hypot(uv.getX(ilk[u]) - lerp(uv.getX(ilk[v]), uv.getX(ilk[w]), s),
            uv.getY(ilk[u]) - lerp(uv.getY(ilk[v]), uv.getY(ilk[w]), s)) * Math.sqrt(L) * .6
      }
      let ok = 1;
      for (const t of V[u]) {
        yon(t, -1, -1, b);
        const A = b.length();
        if (A > 1e-12) m = Math.max(m, Math.abs(c.copy(P[v]).sub(P[u]).dot(b)) / A);
        if (t.includes(v)) continue;
        yon(t, u, v, c);
        const B = c.length();
        if (B < 1e-9 || A > 1e-12 && b.dot(c) < .3 * A * B) {ok = 0; break}
      }
      if (ok && (!en || m < en[0])) en = [m, v]
    }
    return en
  };
  let n = F.length;
  const E = P.map((q, i) => bedel(i));
  while (n > hedef) {
    let u = -1;
    for (let i = 0; i < E.length; i++) if (E[i] && (u < 0 || E[i][0] < E[u][0])) u = i;
    if (u < 0) break;
    const v = E[u][1], et = new Set([v]);
    for (const t of [...V[u]]) {
      t.forEach(q => et.add(q));
      if (t.includes(v)) {t.forEach(q => V[q].delete(t)); t.sil = 1; n--} else {t[t.indexOf(u)] = v; V[v].add(t)}
    }
    V[u].clear();
    E[u] = null;
    et.delete(u);
    for (const q of [...et]) for (const t of V[q]) t.forEach(z => et.add(z));
    for (const q of et) E[q] = V[q].size ? bedel(q): null
  }
  const g = new THREE.BufferGeometry, O = new Map, A = [[], [], []], I = [];
  for (const t of F) if (!t.sil) for (const v of t) {
    if (!O.has(v)) {
      const i = ilk[v];
      O.set(v, O.size);
      A[0].push(P[v].x, P[v].y, P[v].z);
      A[1].push(no.getX(i), no.getY(i), no.getZ(i));
      A[2].push(uv.getX(i), uv.getY(i))
    }
    I.push(O.get(v))
  }
  g.setAttribute('position', new THREE.Float32BufferAttribute(A[0], 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(A[1], 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(A[2], 2));
  g.setIndex(I);
  return g
}
const HBIT = {grassA: .42, grassB: .4, grassC: .4, fernA: .45, fernB: .45, weed: .45, shrub: .42, bush: .4};
for (const k in HBIT)
  LIB[k + 'h'] = LIB[k].map(q => ({...q, g: bitkiSade(q.g, q.g.index.count / 3 * (q.m.name ? HBIT[k]: .25) | 0)}));
/* bitkinin bu haritadaki adı: evde ve AVM'de hafifi */
const hbit = k => HBIT[k] && (G.avm || G.kind == 'home') ? k + 'h': k;
