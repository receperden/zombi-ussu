/* KONU: AVM'nin çizimi */
/* ---- AVM: görünüş ---- */
function avmPaint(k, b, MU, WE) {
  k.fillStyle = 'rgb(0,255,0)';
  for (let y = 0; y < 181; y++)
    for (let x = 0; x < G.w; x++) if (!avYes(x + .5, y + .5)) k.fillRect(x, y, 1.08, 1.08);
  for (let i = 0; i < 620; i++) {
    const x = rnd(0, G.w), y = rnd(0, 178), r = rnd(1, 3.4);
    if (avYes(x, y) && avYes(x + r, y) && avYes(x - r, y)) b(x, y, r, MU, rnd(.15, .5));
      else if (i % 3 == 0) b(x, y, r * .35, MU, .25)
  }
  for (let i = 0; i < 140; i++) b(rnd(0, G.w), rnd(130, 176), rnd(.3, 1.1), WE, .5)
}
let avAtl = null;
const avAtlas = () => {
  if (avAtl) return avAtl;
  const c = cv2(2048, 2048, g => {
    g.fillStyle = '#111';
    g.fillRect(0, 0, 2048, 2048);
    for (const n in AVD) {
      const i = n - 1, x = i % 4 * 512, y = (i / 4 | 0) * 150, d = AVD[n];
      g.fillStyle = d[4];
      g.fillRect(x + 3, y + 3, 506, 144);
      g.fillStyle = '#0000003a';
      g.fillRect(x + 3, y + 108, 506, 39);
      g.fillStyle = '#f3eddc';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      let s = 74;
      do g.font = `700 ${s--}px "Barlow Condensed",sans-serif`; while (g.measureText(d[0]).width > 470);
      g.fillText(d[0].toLocaleUpperCase('tr'), x + 256, y + 60);
      g.font = '600 34px "Barlow Condensed",sans-serif';
      g.fillStyle = '#ffe9b0';
      g.fillText('No ' + n, x + 256, y + 128);
      kir(g, 1, 0);
      for (let q = 0; q < 26; q++) {
        g.fillStyle = `rgba(30,22,14,${R()*.22})`;
        g.fillRect(x + R() * 500, y + R() * 140, R() * 50, R() * 7)
      }
    }
  });
  avAtl = ctex(c);
  avAtl.anisotropy = 8;
  return avAtl
};
function avm3(add0, add) {
  const M = (l, m, o) => {
    if (l.length) {
      const x = add0(merge(l), m, 0);
      Object.assign(x, o);
      return x
    }
  }, A = [], F = [], K = [], Z = [], Y = [],
    dz = (l, x, y, w, h) => l.push(kb(w, .012, h, x + w / 2, .0115, y + h / 2)), as = (x, y, w, h) => {
    const g = new THREE.PlaneGeometry(w, h).rotateX(-Math.PI / 2), u = g.attributes.uv;
    for (let i = 0; i < 4; i++) u.setXY(i, x + u.getX(i) * w, y + u.getY(i) * h);
    A.push([g, new THREE.Matrix4().makeTranslation(x + w / 2, .009, y + h / 2)])
  }, sab = (k, x, y, z, ry = 0, s = 1) => {
    const L = LIB[k];
    if (!L) throw Error('avm modeli yok: ' + k);
    const m = new THREE.Matrix4().makeRotationY(ry).scale(new V3(s, s, s)).setPosition(x, y, z);
    G.deco.push({k, x, z, s: 1, ry: 0, t: WHITE, big: 1, mx: m})
  };
  /* zemin: AVM'nin altı ve rampalar delik */
  gmesh.visible = false;
  {
    const s = new THREE.Shape([[-60, -60], [G.w + 60, -60], [G.w + 60, 193], [-60, 193]].map(p =>
      new THREE.Vector2(...p))),
      dl = (x, y, w, h) =>
        s.holes.push(new THREE.Path([[x, y], [x, y + h], [x + w, y + h], [x + w, y]].map(p =>
          new THREE.Vector2(...p))));
    dl(AVX + .3, AVY[1] + .3, AW - .6, AH - .6);
    for (const [x, y, w, h]of AVRAMP) dl(x, y, w, h);
    const g = new THREE.ShapeGeometry(s).rotateX(Math.PI / 2), p = g.attributes.position, u = g.attributes.uv,
      n = g.attributes.normal;
    for (let i = 0; i < p.count; i++) {
      u.setXY(i, (p.getX(i) - G.w / 2) / 247 + .5, .5 - (p.getZ(i) - G.h / 2) / 247);
      n.setXYZ(i, 0, 1, 0)
    }
    const ix = g.index.array;
    for (let i = 0; i < ix.length; i += 3) {
      const t = ix[i];
      const a = ix[i], b = ix[i + 1], c = ix[i + 2],
        kr = (p.getZ(b) - p.getZ(a)) * (p.getX(c) - p.getX(a)) - (p.getX(b) - p.getX(a)) * (p.getZ(c) - p.getZ(a));
      if (kr < 0) {ix[i] = c; ix[i + 2] = t}
    }
    add0(g, gmesh.material, 0)
  }
  /* karanlık boşluk: katların altı ve çevresi */
  const kara = avKara || (avKara = new THREE.MeshBasicMaterial({color: 0x070807}));
  {
    const g = new THREE.PlaneGeometry(G.w + 160, G.h + 160).rotateX(-Math.PI / 2);
    const o = add0(g, kara, -3.6);
    o.position.set(G.w / 2, -3.6, G.h / 2);
    o.receiveShadow = false
  }
  /* yollar, kaldırım, bordür */
  const cik = (x, y, w, h) => {
    let L = [[x, y, w, h]];
    for (const [a, b, c, d]of AVRAMP) L = L.flatMap(([x, y, w, h]) => {
      if (a >= x + w || a + c <= x || b >= y + h || b + d <= y) return [[x, y, w, h]];
      const o = [];
      if (b > y) o.push([x, y, w, b - y]);
      if (b + d < y + h) o.push([x, b + d, w, y + h - b - d]);
      const y0 = Math.max(y, b), y1 = Math.min(y + h, b + d);
      if (a > x) o.push([x, y0, a - x, y1 - y0]);
      if (a + c < x + w) o.push([a + c, y0, x + w - a - c, y1 - y0]);
      return o
    });
    return L
  };
  {
    /* üst üste binen asfaltı kare kare topla */
    const w = G.w, q = new Uint8Array(w * 181);
    for (const [a, b, c, d]of AVA) for (let y = b; y < b + d; y++) for (let x = a; x < a + c; x++) q[y * w + x] = 1;
    const D = q.slice();
    for (let y = 0; y < 181; y++) for (let x = 0; x < w; x++) {
      if (!D[y * w + x]) continue;
      let e = x;
      while (e < w && D[y * w + e]) e++;
      let z = y + 1;
      for (; z < 181; z++) {
        let t = 1;
        for (let i = x; i < e; i++) if (!D[z * w + i]) {t = 0; break}
        if (!t) break
      }
      for (let j = y; j < z; j++) D.fill(0, j * w + x, j * w + e);
      as(x, y, e - x, z - y)
    }
    /* asfalt ile kaldırım ya da çimen arasına bordür */
    for (let y = 0; y < 181; y++) {
      let s = -1, t = -1;
      for (let x = 0; x <= w; x++) {
        const a = x < w && q[y * w + x] && y && !q[(y - 1) * w + x],
          b = x < w && !q[y * w + x] && y && q[(y - 1) * w + x];
        if (a && s < 0) s = x;
        if (!a && s >= 0) {K.push(kb(x - s, .13, .14, (x + s) / 2, .05, y)); s = -1}
        if (b && t < 0) t = x;
        if (!b && t >= 0) {K.push(kb(x - t, .13, .14, (x + t) / 2, .05, y)); t = -1}
      }
    }
    for (let x = 1; x < w; x++) {
      let s = -1;
      for (let y = 0; y <= 181; y++) {
        const a = y < 181 && q[y * w + x] != q[y * w + x - 1];
        if (a && s < 0) s = y;
        if (!a && s >= 0) {K.push(kb(.14, .13, y - s, x, .05, (y + s) / 2)); s = -1}
      }
    }
  }
  for (const [a, b, c, d]of[[38, 35, 174, 5.3], [38, 120.7, 174, 9.3], [38, 40.3, 6.3, 80.4],
    [205.7, 40.3, 6.3, 80.4]])
    for (const [x, y, w, h]of cik(a, b, c, d)) F.push(kb(w, .07, h, x + w / 2, .005, y + h / 2));
  for (const b of avDis) F.push(kb(b.w + 2.4, .05, b.h + 2.4, b.x + b.w / 2, .0, b.y + b.h / 2));
  /* çizgiler */
  for (const y of[31.45, 133.45]) for (let x = 40; x < 211; x += 4) dz(Z, x, y, 2, .12);
  for (const x of[34.45, 215.45]) for (let y = 38; y < 128; y += 4) dz(Z, x, y, .12, 2);
  for (let x = 0; x < 250; x += .01 + 249) for (const y of[171.3, 171.56]) dz(Y, 0, y, 250, .1);
  for (const y of[169.2, 173.7]) for (let x = 2; x < 248; x += 5) dz(Z, x, y, 2, .12);
  for (const [x0, x1]of[[46.5, 113.5], [136.5, 205.5]]) for (const y of[140.2, 148.2, 151.7, 159.7]) {
    for (let x = x0; x <= x1; x += 3) dz(Z, x, y, .1, 3.9);
    dz(Z, x0, y == 140.2 || y == 151.7 ? y: y + 3.8, x1 - x0, .1)
  }
  for (const [xs]of[[[3.2, 12.2, 15.7, 23.4]], [[222.2, 231.2, 234.7, 242.4]]])
    for (const x of xs) for (let y = 44.5; y <= 121.5; y += 3) dz(Z, x, y, 4.2, .1);
  for (const [x, y]of[[121, 128.4], [121, 136.6]]) for (let i = 0; i < 9; i++) dz(Z, x + i * .9, y, .45, 1.5);
  for (let x = 118; x < 133; x += .9) dz(Z, x, 130.6, .45, 2);
  for (let x = 118; x < 133; x += .9) dz(Z, x, 33, .45, 1.9);
  for (const [x, y, d]of[[125, 150, 1], [36, 145, 1], [216, 145, 1], [50, 155, 0],
    [100, 146, 0]]) {Z.push(kb(d ? .14: 1.8, .012, d ? 1.8: .14, x, .0115, y))}
  /* otopark katı: park çizgileri, oklar, sarı kolon dipleri */
  {
    const X = AVX, Y0 = AVY[0];
    for (const y of[4.3, 15.3, 18.5, 26.3, 29.5, 49.3, 52.5, 60.3, 63.5, 72.3])
      for (let x = 32.5; x < 130; x += 3)
        if (!((x > 37 && x < 48 && y > 66) || (x > 111 && x < 121 && y < 13)))
          Z.push(kb(.1, .012, 3.2, X + x, .101, Y0 + y + 1.6));
    for (const y of[18.5, 29.5, 52.5, 63.5]) Z.push(kb(96, .012, .1, X + 81, .101, Y0 + y));
    for (const [x, y, r]of[[60, 10.5, 0], [100, 10.5, 0], [60, 24, 1], [100, 24, 1], [60, 57.5, 0], [100, 57.5, 0],
      [56, 45, 2], [105, 45, 2]]) {
      const h = r == 2;
      Y.push(kb(h ? .18: 2.4, .012, h ? 2.4: .18, X + x, .102, Y0 + y));
      for (const s of[-1, 1])
        Y.push(kb(h ? .18: .95, .012, h ? .95: .18, X + x + (h ? s * .3: r ? -.95: .95), .102,
          Y0 + y + (h ? -.95: s * .3), h ? s * .7: (r ? -s: s) * .7))
    }
    const g = avOd[0].g;
    for (let y = 1; y < AH - 1; y++)
      for (let x = 1; x < AW - 1; x++)
        if (g[y][x] == '#' && [[1, 0], [-1, 0], [0, 1], [0, -1]].every(([a, b]) => g[y + b][x + a] != '#'))
          for (let i = 0; i < 3; i++)(i % 2 ? Z: Y).push(kb(.7, .16, .7, X + x + .5, .2 + i * .18, Y0 + y + .5))
  }
  M(A, CM.asf);
  M(F, CM.pave);
  M(K, CM.kerb, {castShadow: true});
  M(Z, CM.cz);
  M(Y, CM.czy);
  /* kabuklar */
  clearSkins();
  for (const b of avBin()) {
    if (b.kt != null && b.kt != 1) {skins.push({b, gr: new THREE.Group, o: 1, M: []})} else binaSkin(b);
    if (PLAN[b.id]) icDuvar(b, skins[skins.length - 1])
  }
  {
    /* çatı: atriyumun cam ışıklığı ve mağaza bölümü yükseltileri */
    const s = skins.find(s => s.b.id == 'A1'), m1 = CM.cam.clone(), m2 = cm(mConc, [.7, .7, .68]);
    MATS.add(m1);
    MATS.add(m2);
    const c = [], d = [];
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 5; j++)
        c.push(kb(3, .12, 3.4, AVX + 69.4 + i * 3.3, 5.75, AVY[1] + 32.2 + j * 4.2, 0, 0, 0));
    for (let i = 0; i <= 8; i++) d.push(kb(.24, .5, 21.4, AVX + 67.75 + i * 3.3, 5.55, AVY[1] + 40.6));
    for (let j = 0; j <= 5; j++) d.push(kb(26.6, .5, .24, AVX + 81, 5.55, AVY[1] + 30.1 + j * 4.2));
    for (const [x, y, w, h]of[[31, 9, 40, 2], [92, 9, 40, 2], [31, 68, 40, 2], [92, 68, 40, 2], [8, 30, 2, 26],
      [150, 28, 2, 26]])
      d.push(kb(w, .7, h, AVX + x + w / 2, 5.4, AVY[1] + y + h / 2));
    for (const [l, m]of[[c, m1], [d, m2]]) {
      const o = new THREE.Mesh(merge(l), m);
      o.castShadow = o.receiveShadow = true;
      s.gr.add(o);
      s.M.push(m)
    }
  }
  /* mağaza tabelaları: cephe üstünde, bir de girişin önünde yerde */
  {
    const p = [], n = [], u = [], a = [], ix = [], p2 = [], n2 = [], u2 = [], ix2 = [];
    const uv = (no, U) => {
      const i = no - 1, x = i % 4 / 4, y = 1 - ((i / 4 | 0) + 1) * 150 / 2048;
      return [[x + .002, y + .002], [x + .248, y + .002], [x + .248, y + .071], [x + .002, y + .071]]
    };
    for (const L of[1, 2]) for (const o of avOd[L].od) {
      if (!o.no) continue;
      const [cx, cy, g, s] = o.cep, X = AVX, Z0 = AVY[L], dik = s > 1, w = Math.min(3.8, (dik ? 9: o.w) - .6),
        h = w * .285, mx = dik ? X + cx + .5: X + cx + g / 2, mz = dik ? Z0 + cy + g / 2: Z0 + cy + .5, q = uv(o.no);
      /* dikey tabela yalnızca güneye ya da doğuya bakan cephede görünür */
      if (s == 1 || s == 2) {
        const f = s == 2 ? 1: 0, C = [mx, mz, f + 2], b = p.length / 3;
        for (const [i, j]of[[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
          p.push(mx + (f ? .36: i * w / 2), 1.98 + j * h / 2 * .62, mz + (f ? -i * w / 2: .36));
          n.push(f ? 1: 0, 0, f ? 0: 1);
          a.push(...C)
        }
        u.push(...q.flat());
        ix.push(b, b + 1, b + 2, b, b + 2, b + 3)
      }
      const w2 = 2.5, h2 = w2 * .285, ox = dik ? (s == 2 ? 1.35: -1.35): 0, oz = dik ? 0: s == 1 ? 1.05: -1.05,
        b2 = p2.length / 3;
      for (const [i, j]of[[-1, 1], [1, 1], [1, -1],
        [-1, -1]]) {p2.push(mx + ox + i * w2 / 2, .104, mz + oz + j * h2 / 2); n2.push(0, 1, 0)}
      u2.push(...q.flat());
      ix2.push(b2, b2 + 1, b2 + 2, b2, b2 + 2, b2 + 3)
    }
    const mk = (p, n, u, ix, a) => {
      const g = new THREE.BufferGeometry();
      for (const [k, v, c]of[['position', p, 3], ['normal', n, 3], ['uv', u, 2], ...(a ? [['aC', a, 3]]: [])])
        g.setAttribute(k, new THREE.Float32BufferAttribute(v, c));
      g.setIndex(ix);
      return g
    };
    if (!avTb) {
      avTb = icM({map: avAtlas(), roughness: .55, emissiveMap: avAtlas(), emissive: 0xffffff, emissiveIntensity: .22,
        color: new THREE.Color(.8, .8, .8)});
      avTy = MS({map: avAtlas(), roughness: .8, color: new THREE.Color(.5, .49, .46)});
      MATS.add(avTy)
    }
    add0(mk(p, n, u, ix, a), avTb, 0);
    add0(mk(p2, n2, u2, ix2), avTy, 0)
  }
  /* merdivenler ve boşluklar */
  const D = (k, L, x, y, z, ry, s) => sab(k, AVX + x, y, AVY[L] + z, ry, s);
  for (const [x, k]of[[26, 5], [131, 5], [26, 65],
    [131, 65]]) {D('avIn2', 1, x + 4, 0, k + 1.5); D('avIn2', 2, x + 1, 0, k + 1.5)}
  for (const x of[66, 93]) {D('avIn3', 1, x + 1.5, 0, 40.5); D('avCik3', 0, x + 1.5, .09, 40.5)}
  D('avYur0', 1, 74, .09, 38);
  D('avYur1', 1, 76, .09, 38);
  D('avYur1', 1, 86, .09, 43, Math.PI);
  D('avYur0', 1, 88, .09, 43, Math.PI);
  D('avYur0', 2, 74, -2.95, 37);
  D('avYur1', 2, 76, -2.95, 37);
  D('avYur1', 2, 86, -2.95, 43, Math.PI);
  D('avYur0', 2, 88, -2.95, 43, Math.PI);
  for (const [L, x, z, r]of[[1, 76, 44.5, 0], [1, 86, 36.5, 0], [2, 76, 30.5, 0], [2, 86, 49.5, 0]])
    D('avBariyer', L, x, .09, z, r);
  for (const L of[0, 1, 2]) D('avAsn', L, 81, .09, L ? 28.5: 41.5);
  for (const [x, y]of AVL) for (const L of[0, 1, 2]) D('avYuk', L, x, .09, y + (y < 40 ? .4: 0));
  /* korkuluklar: boşluğun yürünen kenarları; merdiven ağızları açık */
  for (const L of[1, 2]) {
    const g = avOd[L].g,
      ac = (x, y) =>
        L == 2 && (y == 30 && x > 72 && x < 77 || y == 49 && x > 84 && x < 89) ||
          AVG.some(t =>
            t.L == L && x + .5 > t.t[0] && x + .5 < t.t[2] && Math.abs(y + .5 - (t.t[1] + t.t[3]) / 2) < .9 &&
              /erdiven/.test(t.k) &&
              !/ürüyen/.test(t.k));
    for (let y = 1; y < AH - 1; y++) for (let x = 1; x < AW - 1; x++) {
      if (g[y][x] != '~') continue;
      for (const [a, b, r]of[[0, -1, 0], [0, 1, 0], [-1, 0, 1.5708], [1, 0, 1.5708]]) {
        const c = g[y + b][x + a];
        if (c == '~' || c == '#' || ac(x + a, y + b)) continue;
        D('avKork', L, x + .5 + a * .56, .09, y + .5 + b * .56, r)
      }
    }
  }
  /* 2. katın boşluğundan görünen alt kat */
  {
    const g = new THREE.PlaneGeometry(26, 25).rotateX(-Math.PI / 2);
    const u = g.attributes.uv;
    for (let i = 0; i < 4; i++) u.setXY(i, u.getX(i) * 26, u.getY(i) * 25);
    const o = add0(g, zemin('karo', '#c4beae', '#8d887b'), 0);
    o.position.set(AVX + 81, -2.95, AVY[2] + 40.5);
    const kn = [];
    for (const [x, y, w, h]of[[80.5, 30.75, 21, .5], [80.5, 49.25, 21, .5], [70.8, 40, .5, 19], [91.2, 40, .5, 19]])
      kn.push(kb(w, .55, h, AVX + x + .5, -.22, AVY[2] + y));
    M(kn, CM.kerb);
    for (const [x, z]of[[79, 34], [84, 48], [80, 47.5], [83, 33.5]]) D('bitki', 2, x, -2.95, z);
    for (const [x, z, r]of[[79.5, 36, .4], [82.6, 46, 2]]) D('bankSokak', 2, x, -2.95, z, r)
  }
  for (const [k, x, y, z, r, t, o]of odaBir(G.ek2 || [])) {
    if (!t) {sab(k, x, y, z, r, o || 1); continue}
    const b = new THREE.Box3, m = new THREE.Matrix4()[t == 'x' ? 'makeRotationX': 'makeRotationZ'](Math.PI / 2),
      c = new V3;
    for (const p of LIB[k]) {p.g.computeBoundingBox(); b.union(p.g.boundingBox)}
    b.applyMatrix4(m);
    b.getCenter(c);
    m.premultiply(new THREE.Matrix4().makeTranslation(-c.x, -b.min.y,
      -c.z)).premultiply(new THREE.Matrix4().makeRotationY(r)).premultiply(new THREE.Matrix4().makeTranslation(x,
      y, z));
    G.deco.push({k, x, z, s: 1, ry: 0, t: WHITE, big: 1, mx: m})
  }
  if (LIB.v_ofisS) for (const o of G.deco) if (o.k == 'ofisS') o.k = 'v_ofisS';
  D('avHavuz', 1, 81, .09, 41);
  D('avHavuz', 2, 81, -2.95, 41);
  /* rampalar */
  for (const [x, y, w, h, s]of AVRAMP) {
    const l = [], a = Math.atan2(2.3, h), b = Math.hypot(2.3, h);
    l.push(kb(w, .12, b, x + w / 2, -1.2, y + h / 2, 0, s > 0 ? -a: a));
    M(l, CM.asf);
    const k = [];
    for (const q of[x - .12, x + w + .12]) k.push(kb(.24, 2.9, h, q, -.75, y + h / 2));
    const by = s > 0 ? y + .2: y + h - .2;
    k.push(kb(w + .5, .34, .4, x + w / 2, 2.1, by));
    for (const q of[x - .1, x + w + .1]) k.push(kb(.3, 2.2, .4, q, 1, by));
    M(k, CM.kerb, {castShadow: true});
    M([kb(w, 4.4, .1, x + w / 2, -.2, by - s * .12)], CM.siyah);
    const u = [];
    for (let i = 0; i < 9; i++)
      u.push(kb(.4, .012, .16, x + .5 + i * .62, .02, s > 0 ? y + h + .1: y - .1, i % 2 * .5));
    M(u, CM.czy)
  }
  /* bowling: şerit, oluk, yaklaşma parkesi, lobut makinelerinin önü; sinema perdeleri */
  {
    const X = AVX, Z0 = AVY[2], D = bwDoku(), ser = [], yk = [], koyu = [], cel = [],
      pl = (l, x0, x1, z0, z1, h) =>
        l.push([new THREE.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2),
          new THREE.Matrix4().makeTranslation(X + (x0 + x1) / 2, h, Z0 + (z0 + z1) / 2)]);
    koyu.push(kb(13.02, .03, 20.95, X + 7.5, .095, Z0 + 51.5));
    for (let i = 0; i < 2; i++) pl(yk, 14, 17, 41 + i * 10.5, 51.5 + i * 10.5, .122);
    for (const c of BWC) {
      for (const s of[-1, 1]) {
        pl(ser, 2.3, 14, c + s * 1.3 - .625, c + s * 1.3 + .625, .122);
        cel.push(kb(11.7, .05, .3, X + 8.15, .125, Z0 + c + s * 2.36))
      }
      cel.push(kb(11.7, .05, .72, X + 8.15, .125, Z0 + c));
      koyu.push(kb(11.6, .012, .2, X + 8.15, .156, Z0 + c));
      for (const z of[-2.46, 0, 2.46]) cel.push(kb(1.6, .95, .12, X + 2.25, .55, Z0 + c + z))
    }
    cel.push(kb(11.7, .05, .98, X + 8.15, .125, Z0 + 61.5), kb(.07, .07, 21, X + 3.02, .98, Z0 + 51.5));
    koyu.push(kb(1.95, .07, 21, X + 2, 1.8, Z0 + 51.5), kb(.06, 1, 21, X + 1.6, .55, Z0 + 51.5),
      kb(.05, .84, 21, X + 2.94, 1.4, Z0 + 51.5));
    for (const c of BWC) for (const z of[-1.3, 1.3]) {
      cel.push(kb(1.3, .05, 1.5, X + 1.95, 1.85, Z0 + c + z));
      for (let i = 0; i < 5; i++) koyu.push(kb(.07, .02, 1.2, X + 1.55 + i * .2, 1.885, Z0 + c + z))
    }
    M(koyu, CM.siyah);
    M(ser, D.ser, {castShadow: false});
    M(yk, D.yak, {castShadow: false});
    M(cel, mCelBw(), {castShadow: true});
    M([[new THREE.PlaneGeometry(20.9, .76).rotateY(Math.PI / 2),
      new THREE.Matrix4().makeTranslation(X + 2.975, 1.4, Z0 + 51.5)]],
      D.on)
  }
  {
    const E = [];
    for (const [x, y, w]of[[106, 38, 11], [121, 38, 11], [149, 20, 18], [149, 42, 18]])
      E.push(kb(w, 1.9, .06, AVX + x, 1.35, AVY[2] + y - .55));
    M(E, CM.cz)
  }
  /* dış alan süsleri */
  for (const v of G.veh) add(v.k + v.c, v.x, v.z, 1, v.ry, {big: 1});
  for (const [k, x, y, r]of G.dk || []) add(k, x, y, 1, r, {big: 1});
  for (const [x, y, r]of G.cit) {
    add('citTel', x, y, 1, r || 0, {big: 1});
    add('citDirek', r ? x: x - .8, r ? y - .8: y, 1, 0, {big: 1})
  }
  for (let x = 48; x < 206; x += 16) {
    add('pole', x, 146.8, 1.3, 0);
    add('pole', x, 129, 1.2, Math.PI);
    add('pole', x, 36, 1.2, 0)
  }
  for (const x of[14.5, 234.5]) for (let y = 50; y < 122; y += 14) add('pole', x, y, 1.3, 1.57);
  for (let x = 8; x < 246; x += 19) {add(x % 2 ? 'direkA': 'direkB', x, 177.6, 1, 0, {big: 1})}
  for (const [x, y, r]of[[122, 166, 0], [34, 139, 0], [218, 139, 0], [30, 57, 1.57], [219, 97, -1.57]])
    add('parkTab', x, y, 1, r);
  for (const [x, y]of[[132.4, 129.4], [43, 129], [206, 129], [40.4, 40]]) add('trafik', x, y, 1, 0);
  const SM = ['paper', 'paper', 'paper', 'can', 'bottle'],
    BG = ['trash', 'trash', 'trash', 'box', 'box', 'boxT', 'crateP', 'tire'], pile = (x, y, n = 9) => {
    for (let i = 0; i < n; i++) {
      const a = R() * 6.28, d = Math.sqrt(R()) * 1.6;
      add(pick1(BG), x + Math.sin(a) * d, y + Math.cos(a) * d * .8, rnd(.9, 1.3))
    }
  };
  /* çöp alanı, yükleme önü, depolar */
  for (let i = 0; i < 13; i++) pile(152 + R() * 32, 7 + R() * 17, 8);
  for (let x = 151; x < 186; x += 2.2) if (R() < .7) add('bin', x, 4.8);
  for (const [x, y]of[[48, 37.6], [62, 37.8], [70, 20], [94, 20], [130, 20], [205, 36.6], [42, 121.5]]) pile(x, y, 7);
  for (const [x, y, r]of[[74, 16, .3], [104, 20, 1], [130, 24, .4], [146, 24, 1.2]]) add('tuglaYig', x, y, 1.1, r);
  for (const [k, n, x, y, w, h]of[['tup', 4, 112, 19, 14, 4], ['cimento', 5, 54, 19, 14, 4],
    ['elArabasi', 3, 60, 20, 30, 5], ['levha', 2, 134, 21, 8, 3]])
    for (let i = 0; i < n; i++) add(k, x + R() * w, y + R() * h, 1, R() * 6);
  for (let i = 0; i < 900; i++) {
    const x = R() * G.w, y = R() * 178;
    if (!avYes(x, y) || R() < .2) add(pick1(SM), x, y, rnd(.9, 1.3))
  }
  for (let i = 0; i < 80; i++) {
    const x = R() * G.w, y = R() * 178;
    if (!avYes(x, y)) add(pick1(['rubble', 'tire', 'trash', 'box', 'barrier']), x, y, rnd(.7, 1))
  }
  /* iç dağınıklık */
  for (const L of[0, 1, 2]) {
    const O = avOd[L];
    for (let i = 0; i < 1100; i++) {
      const x = 1 + R() * (AW - 2), y = 1 + R() * (AH - 2), X = AVX + x, Y = AVY[L] + y, c = O.g[y | 0][x | 0];
      if (c != '.' || at(X | 0, Y | 0)) continue;
      const o = O.od[O.no[(y | 0) * AW + (x | 0)]], q = R();
      if (o && q < .12 && /koridor|yemek|lobi/.test(o.k) &&
        ![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) =>
          (O.g[(y | 0) + b] || [])[(x | 0) + a] == '#')) {add(pick1(SM),
          X, Y, rnd(.8, 1.1)); continue}
      if (o && /koridor|yemek|servis|otopark|lobi/.test(o.k) && q < .12)
        add(pick1(['rubble', 'box', 'boxT', 'trash', 'crateP']), X, Y, rnd(.6, 1));
        else add(pick1(SM), X, Y, rnd(.8, 1.1))
    }
  }
  for (const f of G.fires) add('barrel', f[0], f[1], 1, 0, {f: 1})
}
let avKara = null, avTb = null, avTy = null;
