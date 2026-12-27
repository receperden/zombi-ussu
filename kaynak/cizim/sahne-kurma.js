/* KONU: Bir haritanın 3B sahnesini kurma (scene3) */
function scene3() {
  for (const o of extra) {sc.remove(o); o.geometry.dispose()}
  extra = [];
  if (maskU.value) maskU.value.dispose();
  if (marks) {
    marks.map.dispose();
    marks.dispose();
    marks = null
  }
  const K0 = G.kind, m = 5, mt = new THREE.CanvasTexture(mask);
  mt.flipY = false;
  maskU.value = mt;
  {
    const h = K0 == 'home' || K0 == 'yol';
    zU.tB.value = h ? evTop: tMud.map;
    zU.nB.value = h ? evTopN: tMud.normalMap;
    zU.uEv.value.set(G.w, K0 == 'yol' ? YCIT + .5: G.h, h ? 1: 0)
  }
  maskO.value.set(-m, -m, G.w + m * 2, G.h + m * 2);
  gmesh.position.set(G.w / 2, 0, G.h / 2);
  gmesh.scale.setScalar(G.big ? 1.9: K0 == 'yol' ? 1.3: 1);
  for (const t of[tLeaf.map,
    tLeaf.normalMap]) {t.r0 = t.r0 || t.repeat.x; t.repeat.setScalar(t.r0 * (G.big ? 1.9: K0 == 'yol' ? 1.3: 1))}
  clearSkins();
  gmesh.visible = true;
  if (G.met) {
    metroSahne();
    grid = new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position',
      new THREE.Float32BufferAttribute([0, -9, 0, 0, -9, 1], 3)),
      new THREE.LineBasicMaterial());
    sc.add(grid);
    extra.push(grid);
    G.night = 0;
    ra = 1;
    return
  }
  metroKaldir();
  const add0 = (g, mm, y) => {
    const o = new THREE.Mesh(g, mm);
    o.position.y = y;
    o.receiveShadow = true;
    sc.add(o);
    extra.push(o);
    return o
  };
  if (G.floors.length) add0(merge(G.floors.map(([x, y, w, h]) => {
    const g = new THREE.PlaneGeometry(w, h).rotateX(-Math.PI / 2).translate(x + w / 2, 0, y + h / 2),
      p = g.attributes.position, u = g.attributes.uv;
    for (let i = 0; i < 4; i++) u.setXY(i, p.getX(i), p.getZ(i));
    return [g, new THREE.Matrix4()]
  })), floorMats[G.kind == 'market' ? 'tile': 'wood'], .012);
  if (G.kind != 'home' && !G.big) {
    const t = new THREE.CanvasTexture(ground);
    t.encoding = THREE.sRGBEncoding;
    t.anisotropy = aniso;
    marks = MS({map: t, transparent: true, roughness: .8, depthWrite: false, polygonOffset: true,
      polygonOffsetFactor: -3});
    marks.envMapIntensity = .2;
    const o = add0(new THREE.PlaneGeometry(G.w, G.h).rotateX(-Math.PI / 2).translate(G.w / 2, 0, G.h / 2), marks,
      .02);
    o.renderOrder = 1
  }
  const p = [];
  for (let x = 2; x <= G.w - 2; x++) p.push(x, .04, 2, x, .04, G.h - 2);
  for (let y = 2; y <= G.h - 2; y++) p.push(2, .04, y, G.w - 2, .04, y);
  grid = new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position',
    new THREE.Float32BufferAttribute(p, 3)),
    new THREE.LineBasicMaterial({color: 0xffffff, transparent: true, opacity: .2}));
  sc.add(grid);
  extra.push(grid);
  /* süsler */
  const D = G.deco = [], K = G.kind,
    add = (k, x, z, s = 1, ry = R() * 6.3, o) => D.push({k: hbit(k), x, z, s, ry, t: tints[R() * 12 | 0], ...o}),
    mk2 = K == 'market',
    exit = (x, z) => K != 'home' && K != 'yol' && !G.big && z > G.h - 2.3 && Math.abs(x - G.w / 2) < 2.4;
  const inside = (x, z) =>
    G.avm ? !avYes(x, z):
      G.big ? !green(x, z) || onRoad(x, z, 1.4):
        K == 'home' ? x > 20 && x < 28 && z > 18 && z < 24:
          mk2 ? x > 5 && x < 27 && z > 3 && z < 16:
            !!G.box && x > G.box.x + 1 && x < G.box.x + G.box.w - 1 && z > G.box.y + 1 && z < G.box.y + G.box.h - 1;
  const mv = (x, z) => {
    const a = ((z + m) * MP | 0) * mask.width + ((x + m) * MP | 0);
    const i = a * 4;
    return [G.mpx[i] / 255 || 0, G.mpx[i + 1] / 255 || 0]
  }, clump = (x, z) => Math.sin(x * 1.1 + 1.3) * Math.cos(z * .9) + Math.sin(x * .5 - z * .7) > -.35;
  for (let i = 0; i <
    (K == 'yol' || K == 'depo' || K == 'sergi' || G.sg ? 0: (G.w + 10) * (G.h + 10) * (phone ? 1.5: 2.4)); i++) {
    const x = rnd(-5, G.w + 5), z = rnd(-5, G.h + 5), [mu, as] = mv(x, z);
    if (inside(x, z) || exit(x, z) || as > .35 && R() < .95 || mu > .5 && R() < .8 || !clump(x, z)) continue;
    const r = R();
    add(r < .72 ? pick1(['grassB', 'grassC', 'grassB', 'grassC', 'grassA']):
      r < .82 ? 'fernA': r < .88 ? 'fernB': r < .95 ? 'weed': 'shrub',
      x, z, rnd(.8, 1.35))
  }
  const lit = (n, ks, f) => {
    for (let i = 0; i < n; i++) {
      const [x, z] = f();
      if (!exit(x, z) && x > -3 && x < G.w + 3) add(pick1(ks), x, z, rnd(.85, 1.15))
    }
  }, SM = ['paper', 'paper', 'paper', 'can', 'can', 'bottle'],
    BG = ['box', 'box', 'boxT', 'trash', 'crateP', 'tire'], any = () => [rnd(0, G.w), rnd(0, G.h - 2)];
  if (K == 'home') {
    for (const [x, z, r]of OCAK) {
      for (let i = 0; i < 9; i++) {
        const a = R() * 6.3, d = rnd(1, r + 1);
        add('rock' + (1 + R() * 6 | 0), x + Math.sin(a) * d, z + Math.cos(a) * d, rnd(.1, .2))
      }
    }
    for (const [k, x, z, r, s]of[['barrier', -1.4, 38.6, 1.4], ['log', -1.6, 17, 1.2]]) add(k, x, z, s || 1, r);
    add('sedan', -3.2, 39.1, 1, 1.35, {p: 0});
    add('van', 50.8, 38.4, 1, 1.75, {p: 1});
    add('hatch', 50.6, 16.5, 1, .5, {p: 4});
    G.fireAt = [29.9, 24.9];
    for (const g of G.gol || []) add('golet', g.x / T, g.y / T, 1, 0, {t: WHITE, big: 1, nao: 1})
  }
  if (K == 'yol') yolSus(add, lit, mv, add0);
  if (K == 'forest') {
    lit(60, SM, any);
    lit(16, BG, any);
    const x = G.w * .72, z = G.h * .42;
    lit(30, [...SM, 'box', 'boxT', 'crateP', 'case'], () => [x + rnd(-3, 3), z + rnd(-2.5, 2.5)]);
    for (const [k, a, b, r]of[['chair', 1.6, .6, 1], ['case', -1.3, .7, 2], ['mil', .4, -1.8, .3],
      ['sofa', -1.9, -1, .8]])
      add(k, x + a, z + b, 1, r);
    G.fireAt = [x, z];
    for (let i = 0; i < 14; i++) add(pick1(['log', 'stump', 'stick', 'stick']), ...any());
    add('van', -3, G.h - 2.6, 1, 1.4, {p: 1})
  }
  if (mk2) {
    lit(130, SM, () => [rnd(5.6, 26.4), rnd(3.6, 15.4)]);
    lit(26, [...BG, 'crateP', 'chair'], () => [rnd(6, 26), rnd(4, 15)]);
    lit(110, [...SM, 'box', 'trash'], () => [rnd(2, 30), rnd(16, 27)]);
    lit(20, [...BG, 'binL', 'crateW'], () => [rnd(1, 31), rnd(16, 27)]);
    lit(10, ['rubble'], () => [pick1([5.6, 26.6, 11, 21]), rnd(3, 17)]);
    for (const x of[6, 16, 26]) add('pole', x, 18.4, 1, x * 2);
    add('barrier', 1.5, 24.5, 1, 1.2);
    add('barrier', 30, 23, 1, 2);
    add('barrelB', 4.2, 16.4);
    add('barrelL', 28.4, 15);
    add('bin', 10.2, 16.6);
    G.fireAt = [13.6, 17.3]
  }
  if (K == 'raid') {
    const b = G.box, q = () => {
      const s = R() * 4 | 0, a = R();
      return s < 2 ? [b.x + a * b.w, s ? b.y - .3 - R(): b.y + b.h - .3 + R() * 2.4]:
        [s == 2 ? b.x - .2 - R() * 1.8: b.x + b.w - .4 + R() * 1.8, b.y + a * b.h]
    };
    lit(70, SM, q);
    lit(18, [...BG, 'binL', 'crateW'], q);
    lit(16, SM, () => [rnd(b.x + 1, b.x + b.w - 1), rnd(b.y + 1, b.y + b.h - 1)]);
    add('rubble', b.x + .7, b.y + b.h - .6, 1);
    add('barrelB', b.x + b.w - .4, b.y + b.h - .2);
    add('gen', b.x + .3, b.y + 2, 1, 1.57);
    add('hatch', b.x - 2.6, G.h - 6.2, 1, .6, {p: 2});
    add('sedan', G.w + 2.2, G.h - 7, 1, 2.6, {p: 0});
    G.fireAt = [b.x + b.w - .2, b.y + b.h + 1];
    G.lampAt = [b.x + b.w / 2, b.y + b.h / 2]
  }
  if (K == 'home') {
    for (let i = D.length; i--;) {
      const o = D[i];
      if (o.x > -.3 && o.z > -.3 && o.x < G.w + .3 && o.z < G.h + .3 &&
        /^(grass|fern|weed|shrub)/.test(o.k)) {D.splice(i, 1); continue}
      const e = Math.min(Math.abs(o.x), Math.abs(o.x - G.w), Math.abs(o.z), Math.abs(o.z - G.h));
      if (e < .45 && !/^(grass|fern|weed|paper|can|bottle)/.test(o.k)) D.splice(i, 1)
    }
    /* çayır: zemindeki yeşilin üstünde; çiçekler öbek öbek */
    const CC = ['#f4f1e2', '#eee7c8'].map(c => hx(c));
    for (let i = 0; i < (phone ? 1900: 2600); i++) {
      const x = rnd(.2, G.w - .2), z = rnd(.2, G.h - .2),
        n1 = Math.sin(x * .31 + 1.7) * Math.cos(z * .27 + .4) + Math.sin(x * .13 - z * .19 + 2) * .8,
        [mu, as] = mv(x, z);
      if (as > .2 || mu > .4 || inside(x, z) || n1 < -.8) continue;
      const f = Math.sin(x * .83 + .6) * Math.cos(z * .71 + 1.1) + Math.sin(x * .37 - z * .53) * .6;
      if (f > .55 ? R() < .42: R() < .012)
        add('grassCi' + (R() * 2 | 0), x, z, rnd(.85, 1.3), R() * 6.3, {t: CC[R() * 2 | 0]})
    }
    const PI = Math.PI, W0 = G.w, H0 = G.h, c = (k, x, z, r) => add(k, x, z, 1, r, {big: 1, t: WHITE});
    for (let x = 0; x < W0; x += 2) {
      c('citEv', x + 1, 0, 0);
      c('citEv', x + 1, H0, PI);
      if (x) {c('citEvD', x, 0, 0); c('citEvD', x, H0, PI)}
    }
    for (let z = 0; z < H0; z += 2) {
      c('citEv', 0, z + 1, PI / 2);
      c('citEv', W0, z + 1, -PI / 2);
      if (z) {c('citEvD', 0, z, PI / 2); c('citEvD', W0, z, -PI / 2)}
    }
    c('citEvK', 0, 0, 0);
    c('citEvK', W0, 0, -PI / 2);
    c('citEvK', W0, H0, PI);
    c('citEvK', 0, H0, PI / 2)
  }
  if (K == 'home') G.lampAt = [24.5, 20.4];
  if (mk2) G.lampAt = [16, 9];
  if (G.fireAt) add('barrel', ...G.fireAt, 1, 0, {f: 1});
  for (let i = 0; i < (G.w + G.h) * (phone ? 3: 4) * (K == 'depo' || K == 'sergi' || G.sg ? 0: K == 'home' ? .5: 1); i++) {
    const s = R() * 4 | 0, a = R(), near = K == 'home' ? 1.8: s == 1 || s == 3 ? 1.7: .7, d = near + R() * R() * 8,
      x = s == 0 ? -d: s == 1 ? G.w + d: a * (G.w + 14) - 7,
      z = s == 2 ? -d: s == 3 ? G.h + d: s < 2 ? a * (G.h + 14) - 7: 0;
    if (G.avm && z > 177 || K == 'yol' && Math.abs(x - YX) < 8 && z > 0 || s == 3 && Math.abs(x - G.w / 2) < 3.2 ||
      mv(clamp(x, -4.9, G.w + 4.9), clamp(z, -4.9, G.h + 4.9))[1] > .3 ||
      !G.big && D.some(o => CARS.includes(o.k) && Math.hypot(o.x - x, o.z - z) < 2.2))
      continue;
    if (R() < .1) add('rock' + (1 + R() * 6 | 0), x, z, rnd(.9, 1.5));
      else add('fir' + (R() * 3 | 0), x, z, 1, R() * 6.3, {h: rnd(4, 6.2)})
  }
  if (K == 'depo') depoIsik(add0, add);
  if (G.sg) sgSahne(add0, add);
  if (K == 'sergi') sergiSahne(add0);
  if (G.avm) {
    avm3(add0, add);
    avLamba(add0);
    avPis(avKt(P.y / T))
  } else if (G.big) city3(add0, add);
  G.night = K == 'raid' ? 1: 0;
  ra = 1
}
const pick1 = a => a[R() * a.length | 0];
let ra = 1, nightK = 0, slow = 0, qual = 0, scr = new V3(), ground0 = new THREE.Plane(new V3(0, 1, 0), 0),
  rc = new THREE.Raycaster();
const proj = (x, h, y) => {
  scr.set(x / T, h, y / T).project(eye);
  return {x: (scr.x + 1) / 2 * W, y: (1 - scr.y) / 2 * H, ok: scr.z < 1}
};
function pick(px, py) {
  rc.setFromCamera({x: px / W * 2 - 1, y: 1 - py / H * 2}, eye);
  return rc.ray.intersectPlane(ground0, scr) ? {x: Math.floor(scr.x), y: Math.floor(scr.z)}: null
}
