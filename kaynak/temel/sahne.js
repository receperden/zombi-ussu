/* KONU: Bir haritaya geçiş (scene) ve zemin boyama */
/* evde yaşanmış izi: odanın türüne göre yere dağılan eşyalar */
const YERE = {yatak: [['yerGiysi', .24], ['yerAyakkabi', .07], ['yerYastik', .05], ['yerValiz', .06]],
  cocuk: [['yerOyuncak', .24], ['yerGiysi', .08]],
  salon: [['yerKitap', .07], ['yerYastik', .04], ['yerKutu', .035], ['yerSise', .05], ['yerGiysi', .035]],
  mutfak: [['yerTabak', .13], ['yerSise', .07]], banyo: [['yerHavlu', .13]],
  hol: [['yerAyakkabi', .08], ['yerKutu', .03]], camasir: [['yerGiysi', .25]], ofis: [['yerKitap', .16]],
  garaj: [['yerKutu', .05], ['yerSise', .05]]};
function scene(kind, arg) {
  polCik();
  if (inv) closeInv();
  if (kind == 'sergi') PLACES.sergi.h = sergiPlan().h;
  const p = PLACES[kind], w = p ? p.w: kind == 'home' ? 48: 27, h = p ? p.h: kind == 'home' ? 42: 26;
  G = {kind, arg, w, h, cells: Array(w * h).fill(null), units: [], shots: [], fx: [], bag: S.res, alarm: 0,
    horde: 0, called: 0, armed: false, leave: 0, wave: null, act: null, spawn: 8, dirty: 0,
    g: p ? p.g: kind == 'home' ? '#75734a': '#7b6650', stats: {k: 0}};
  if (kind == 'metro' || kind == 'tren') metroKur();
  P = unit('walker', G.tren ? 17 * T: G.met ? 16.6 * T: w * T / 2, G.tren ? 21.1 * T: G.met ? 16 * T: (h - 1.6) * T,
    'me', {type: 'player', hp: 100, max: 100, r: 14, st: STM, rest: 0, slow: 0});
  const wreck = (tries, max, n, ok) => {
    let k = 0;
    for (let i = 0; i < tries && k < max; i++) {
      const x = rnd(1, w - 1) | 0, y = rnd(1, h - 5) | 0, v = R() < .5,
        c3 = [-1, 0, 1].map(d => v ? [x, y + d]: [x + d, y]);
      if (!ok(x, y) || c3.some(([a, b]) => a < 0 || a >= w || b < 0 || b >= h - 3 || at(a, b))) continue;
      const e = nat(x, y, 'car', n);
      e.dir = v ? (R() < .5 ? 0: Math.PI): (R() < .5 ? 1.57: -1.57);
      for (const [a, b]of c3) if (a != x || b != y) nat(a, b, 'car', 1).of = e;
      k++
    }
  };
  const scatter = (t, n, q) => {
    for (let i = 0; i < n; i++) {
      const x = rnd(0, w) | 0, y = rnd(0, h - 4) | 0;
      if (!(t == 'car' && x > 3 && x < 28 && y > 1 && y < 17)) nat(x, y, t, q)
    }
  };
  if (kind == 'home') {
    eskiFirin();
    for (const e of S.home)
      half(Object.assign(bld(e.x, e.y, e.t, e.lv, 'me', e.hp),
        {r: e.r, box: e.box, pn: e.pn, sb: e.sb, sT: e.sT, on: e.on, ek: e.ek, pr: e.pr, tb: e.tb, sr: e.sr,
          oc: e.oc, yT: e.yT, od: e.od}));
    for (const g of S.gone || []) if (g[2] == 2) g[2] = 1;
    if (S.nat) for (const [x, y, t, n, v]of S.nat) {
      const e = nat(x, y, NT[t] == 'ore' ? 'rock': NT[t], YRD[NT[t]] ? 1: n);
      if (e) e.v = Math.min(v, .999)
    }
    golEv();
    if (!S.dg) dagit(0);
    if (!S.cali) caliSac();
    if (!S.c30) caliAz(30);
    if (!S.dg) dagit(1);
    if (!S.ek3 && S.store && G.cells.some(e => e && e.t == 'chest' && !e.nat) && add(S.store, 'akagit', 3)) S.ek3 = 1;
    posKur();
    if (S.rf) {
      const n = Object.keys(S.rf).length;
      if (n) S.stash.wood += n;
      delete S.rf
    }
    if (S.dev) devMaden();
    toHome()
  }
  if (kind == 'city') cityPlan();
  if (kind == 'avm') avmPlan();
  avAd.hidden = true;
  if (kind == 'yol') yolKur();
  if (kind == 'depo') depoKur();
  if (kind == 'siginak') sgKur();
  if (kind == 'sergi') sergiKur();
  if (kind == 'forest') {
    wreck(40, 3, 4, (x, y) => Math.abs(x - w / 2) > 3);
    scatter('tree', 150, 4);
    scatter('rock', 57, 4);
    scatter('bush', 24, 1);
    scatter('crate', 10, 1)
  }
  madenKur(kind);
  if (kind == 'market') {
    // market binası + otopark
    for (let x = 5; x < 27; x++)
      for (let y = 3; y < 16; y++)
        if (x == 5 || x == 26 || y == 3 || y == 15)
          if (!(y == 15 && (x == 11 || x == 12 || x == 20 || x == 21))) nat(x, y, 'brick', 0);
    for (let y = 6; y < 14; y += 3) for (let x = 8; x < 24; x++) if (x % 5 != 2) nat(x, y, 'shelf', 1);
    wreck(200, 13, 9, (x, y) => y > 17 || x < 2 || x > 29);
    scatter('crate', 8, 1)
  }
  if (kind == 'raid') {
    const b = BASES[arg], ox = (w - b.m[0].length) >> 1, oy = 5;
    G.b = b;
    const K = {'#': 'wall', D: 'door', T: TURRETS && 'turret', C: 'chest', '^': 'spike'};
    b.m.forEach((r, j) => [...r].forEach((ch, i) => {
      if (K[ch]) bld(ox + i, oy + j, K[ch], ch == '#' ? WLV[b.lv - 1]: b.lv, 'foe')
    }));
    for (let i = 0; i < b.guards; i++) {
      const q = freeSpot(ox + 1, oy + 1, b.m[0].length - 2, b.m.length - 2);
      unit('guard', q.x, q.y, 'foe',
        {home: q, ang: R() * 6.28, zone: {x: ox, y: oy, w: b.m[0].length, h: b.m.length}})
    }
    G.box = {x: ox - 1, y: oy - 1, w: b.m[0].length + 2, h: b.m.length + 2};
    wreck(30, 2, 4,
      (x, y) =>
        (x < G.box.x - 2 || x > G.box.x + G.box.w + 1 || y > G.box.y + G.box.h + 1) && Math.abs(x - w / 2) > 3);
    for (let i = 0; i < 70; i++) {
      const x = rnd(0, w) | 0, y = rnd(0, h - 4) | 0;
      if (x < G.box.x || x >= G.box.x + G.box.w || y < G.box.y || y >= G.box.y + G.box.h)
        nat(x, y, R() < .75 ? 'tree': 'rock', 4)
    }
  }
  if (p && p.an) for (const [t, n, g]of p.an) for (let i = 0; i < n; i++) {
    const c = freeSpot(2, 2, w - 4, h - 14);
    const m = [];
    for (let j = 0; j < g; j++) {
      const q = freeSpot(clamp((c.x / T | 0) - 1, 1, w - 4), clamp((c.y / T | 0) - 1, 1, h - 6), 3, 3);
      m.push(unit(t, q.x, q.y, 'hay', {hx: c.x, hy: c.y, siz: rnd(.93, 1.08), ang: R() * 6}))
    }
    herd(m)
  }
  /* zombiler kümeler ve tekler halinde, birbirinden uzak, açık yerlere */
  if (G.met) metroHalk();
    else if (kind == 'yol');
      else if (p && p.city) {cityUnits(); ygKur()} else if (kind == 'avm') {avmUnits(); ygKur()} else if (G.sg) sgZombi(); else if (p) {
    const C = [];
    for (let n = p.z, i = 0; n > 0; i++) {
      const k = Math.min(n, [4, 3, 1, 2, 1, 2][i % 6]);
      let c = null, cs = -1e9;
      for (let j = 0; j < 24; j++) {
        const q = freeSpot(1, 1, w - 2, h - 11),
          e = Math.min(420, ...C.map(v => dist(v, q))) + nav('zed').o[cellOf(nav('zed'), q.x, q.y)] * 32;
        if (e > cs) {cs = e; c = q}
      }
      C.push(c);
      n -= k;
      const m = [];
      for (let j = 0; j < k; j++) {
        let q = c;
        if (j) for (let f = 0; f < 20; f++) {
          const a = R() * 6.283, z = rnd(34, 70), b = {x: c.x + Math.sin(a) * z, y: c.y + Math.cos(a) * z};
          if (!blocked(b.x, b.y, 18, 'zed') && clear(c, b, 'zed')) {q = b; break}
        }
        m.push(unit(p.mix[R() * p.mix.length | 0], q.x, q.y, 'zed', {ang: R() * 6.28}))
      }
      herd(m)
    }
  }
  if (kind == 'depo') mrdHalk();
  paint();
  kutHazir();
  yolYaz();
  cam.x = P.x;
  cam.y = P.y;
  useGun = useGun && inSlot(GK[useGun]) ? useGun: 0;
  hud()
}
function freeSpot(x, y, w, h) {
  for (let i = 0; i < 300; i++) {
    const a = x + (R() * w | 0), b = y + (R() * h | 0);
    if (!at(a, b)) return {x: a * T + T / 2, y: b * T + T / 2}
  }
  return {x: (x + w / 2) * T, y: (y + h / 2) * T}
}
let MP = 14;
const mask = document.createElement('canvas');
/* maske: kırmızı çamur, yeşil asfalt, mavi ıslak. ground: çıkış ve yol çizgileri */
function paint() {
  if (G.met) {
    mask.width = mask.height = 8;
    G.floors = [];
    return scene3()
  }
  const m = 5, K = G.kind;
  MP = G.big ? 5: 14;
  mask.width = (G.w + m * 2) * MP;
  mask.height = (G.h + m * 2) * MP;
  const k = mask.getContext('2d', {willReadFrequently: true});
  k.fillStyle = '#000';
  k.fillRect(0, 0, mask.width, mask.height);
  k.setTransform(MP, 0, 0, MP, m * MP, m * MP);
  k.globalCompositeOperation = 'lighter';
  const b = (x, y, r, c, a) => {
    const q = k.createRadialGradient(x, y, 0, x, y, r);
    q.addColorStop(0, `rgba(${c},${a})`);
    q.addColorStop(1, `rgba(${c},0)`);
    k.fillStyle = q;
    k.fillRect(x - r, y - r, r * 2, r * 2)
  }, MU = '255,0,0', AS = '0,255,0', WE = '0,0,255';
  for (let i = 0; i < G.w * G.h * (G.big ? .02: .12); i++)
    b(rnd(-5, G.w + 5), rnd(-5, G.h + 5), rnd(.8, 3), MU, rnd(.1, .45));
  const road = y => {
    for (let x = -6; x < G.w + 6; x += .4) {
      const w = Math.sin(x * .35) * .35;
      for (let i = -1.7; i <= 1.7; i += .55) b(x + rnd(-.2, .2), y + w + i, .75, AS, .55);
      b(x, y + w - 2.5 + rnd(-.3, .3), .8, MU, .4);
      b(x, y + w + 2.5 + rnd(-.3, .3), .8, MU, .4)
    }
  };
  const trail = (x, y0, y1) => {
    for (let y = y0; y < y1; y += .3) {
      const q = x + Math.sin(y * .6) * (y > G.h - 3 ? 0: .5);
      b(q + rnd(-.4, .4), y, rnd(.7, 1.4), MU, .4);
      for (const s of[-.42, .42]) b(q + s, y, .3, WE, .35)
    }
  };
  const around = (x, y, w, h) => {
    for (let i = 0; i < (w + h) * 7; i++) {
      const s = R() * 4 | 0, a = R();
      b(s < 2 ? x + a * w: s == 2 ? x: x + w, s < 2 ? (s ? y: y + h): y + a * h, rnd(.7, 1.9), MU, .4)
    }
  };
  G.floors = [];
  if (G.avm) avmPaint(k, b, MU, WE); else if (G.big) cityPaint(k, b, MU, WE);
  if (K == 'home') {
    around(20, 18, 8, 6);
    road(38.4);
    trail(24.5, 24, 37);
    for (let i = 0; i < 30; i++) b(rnd(16, 32), rnd(24, 28), rnd(.8, 2), MU, .35);
    for (const [x, y, r]of OCAK) {
      for (let i = 0; i < 46; i++) {
        const a = R() * 6.28, d = Math.sqrt(R()) * r;
        b(x + Math.sin(a) * d, y + Math.cos(a) * d, rnd(.9, 2.2), MU, .4)
      }
      const L = Math.hypot(x - HC[0], y - HC[1]);
      for (let d = 5; d < L; d += .35) {
        const k = d / L;
        b(lerp(HC[0], x, k) + rnd(-.4, .4), lerp(HC[1], y, k) + rnd(-.4, .4), rnd(.6, 1.1), MU, .34)
      }
    }
  }
  if (K == 'yol') yolBoya(k, b, MU, WE);
  if (K == 'forest') {
    trail(G.w / 2, 5, G.h + 5);
    b(G.w * .72, G.h * .42, 4, MU, .8);
    b(G.w * .72, G.h * .42, 3, MU, .5)
  }
  if (K == 'market') {
    k.fillStyle = 'rgb(0,255,0)';
    k.fillRect(-5, 1.5, G.w + 10, G.h + 5);
    k.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 34; i++)
      b(rnd(-4, G.w + 4), R() < .6 ? rnd(15.5, 18): rnd(17, G.h + 4), rnd(.4, 1.5), '200,40,0', rnd(.4, .9));
    k.globalCompositeOperation = 'lighter';
    G.floors.push([5.5, 3.5, 21, 12])
  }
  if (G.box) {
    const B = G.box;
    around(B.x + 1, B.y + 1, B.w - 2, B.h - 2);
    trail(G.w / 2, B.y + B.h - 1, G.h + 5);
    G.b.m.forEach((r, j) => {
      const a = r.search(/[#D]/), z = Math.max(r.lastIndexOf('#'), r.lastIndexOf('D'));
      if (a >= 0 && z > a && j < G.b.m.length - 1) G.floors.push([B.x + 1.5 + a, B.y + 1.5 + j, z - a, 1])
    })
  }
  for (let i = 0; i < (K == 'home' || K == 'yol' ? 0: 16); i++) {
    const x = rnd(0, G.w), y = rnd(0, G.h);
    for (let j = 0; j < 5; j++) b(x + rnd(-.5, .5), y + rnd(-.4, .4), rnd(.3, .8), WE, .6)
  }
  G.mpx = k.getImageData(0, 0, mask.width, mask.height).data;
  const Q = 26 / T;
  ground.width = G.big ? 2: G.w * 26;
  ground.height = G.big ? 2: G.h * 26;
  gc.setTransform(Q, 0, 0, Q, 0, 0);
  gc.clearRect(0, 0, G.w * T, G.h * T);
  if (K == 'market') {
    gc.fillStyle = '#cfc8b4aa';
    for (let x = 4; x < 29; x += 2) gc.fillRect(x * T, 18.6 * T, 5, 3.4 * T);
    gc.fillRect(4 * T, 22 * T, 24 * T, 5);
    gc.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 900; i++) {
      gc.globalAlpha = R();
      gc.fillRect(rnd(3, 29) * T, rnd(18, 23) * T, rnd(2, 14), rnd(1, 5))
    }
    gc.globalAlpha = 1;
    gc.globalCompositeOperation = 'source-over'
  }
  if (K == 'yol') yolCizgi(); else if (K != 'home' && K != 'depo' && K != 'sergi' && !G.big) {
    gc.fillStyle = '#4f8a2a2e';
    gc.fillRect((G.w / 2 - 2) * T, (G.h - 2) * T, 4 * T, 2 * T);
    gc.strokeStyle = '#7f9c58cc';
    gc.lineWidth = 5;
    gc.setLineDash([18, 12]);
    gc.strokeRect((G.w / 2 - 2) * T + 3, (G.h - 2) * T, 4 * T - 6, 2 * T - 4);
    gc.setLineDash([]);
    gc.fillStyle = '#aebd92cc';
    gc.font = '700 40px "Barlow Condensed",sans-serif';
    gc.textAlign = 'center';
    gc.fillText('ÇIKIŞ', G.w * T / 2, (G.h - .7) * T)
  }
  scene3()
}
