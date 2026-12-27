/* KONU: Oyunu kaydetme ve kaldığın yerden başlama */
/* ---- kayıt ---- */
/* içindeki su kadar dolu çizilen şişe */
const icSu = (v, kir) => {
  const h = icon('water' + Math.round(clamp(v || 0, 0, 1) * 4));
  return kir ? h.replace('filter:none', 'filter:sepia(1) saturate(2) brightness(.72)'): h
};
/* son yer: harita, konum, yön ve can. Trende kapanırsa varılacak durak, ölünce ev yazılır */
function yerAl() {
  if (!G || !P || !P.type) return S.yer;
  if (G.kind == 'tren') return G.yo ? {k: G.yo.h, v: 1}: S.yer;
  if (G.kind == 'depo' || G.kind == 'sergi') return S.yer;
  if (P.hp <= 0) return G.kind == 'yol' ? {k: 'yol'}: {k: 'home', o: 1};
  if (!['home', 'yol', 'metro', 'city', 'avm', 'siginak', 'forest', 'market'].includes(G.kind)) return {k: 'home'};
  return {k: G.kind, x: Math.round(P.x), y: Math.round(P.y), a: +(P.ang || 0).toFixed(2),
    hp: P.down > 0 ? 60: Math.ceil(P.hp),
    ...(G.exits ? {e: G.exits.map((e, i) => e.on ? i: -1).filter(i => i >= 0)}: {})}
}
function yerBasla() {
  const y = S.yer;
  if (!y || !y.k || !(S.mt && S.mt.gir) || y.k != 'home' && y.k != 'metro' && !PLACES[y.k]) {
    scene('metro');
    basYer();
    return
  }
  if (!S.yb && !S.yol && (y.k == 'home' || y.k == 'city') && !y.v) S.yb = 1;
  if (y.k == 'home' && y.v && !S.yb || y.k == 'yol' && (y.x == null || (S.yol || {}).v != YSUR)) {
    delete S.yol;
    yolBasla();
    return
  }
  if (y.o) {S.bag.i = []; S.ef = {}}
  if (y.k == 'home' && y.v) {home(); return }
  scene(y.k);
  if (y.x == null) return;
  if (y.e && G.exits) G.exits.forEach((e, i) => {e.on = y.e.includes(i) ? 1: 0});
  let q = null;
  for (let d = 0; d < 30 && !q; d++) for (let i = 0; i < (d ? 16: 1); i++) {
    const a = i * Math.PI / 8, X = y.x + Math.sin(a) * d * 12, Y = y.y + Math.cos(a) * d * 12;
    if (X > 30 && Y > 30 && X < G.w * T - 30 && Y < G.h * T - 30 && !blocked(X, Y, P.r, 'me')) {q = [X, Y]; break}
  }
  if (q) {P.x = q[0]; P.y = q[1]}
  P.ang = P.va = P.ra = y.a || 0;
  P.hp = clamp(y.hp || 100, 1, 100);
  for (const u of G.units) if (u != P && u.side == 'zed' && dist(u, P) < 430) u.hp = 0;
  G.units = G.units.filter(u => u == P || u.hp > 0);
  cam.x = P.x;
  cam.y = P.y
}
let yerT = 5;
document.addEventListener('visibilitychange', () => {
  if (document.hidden && S && G && P && !PER) save()
});
function save() {
  if (S && G) S.yer = yerAl();
  if (G && G.kind == 'home')
    S.nat = G.cells.filter(e => e && e.nat && NT.includes(e.t)).map(e =>
      [e.x, e.y, NT.indexOf(e.t), e.n, Math.min(.999, +e.v.toFixed(3))]);
  if (G && G.kind == 'home')
    S.home = G.cells.filter(e => e && !e.nat && !e.of && DEF[e.t]).map(({x, y, t, lv, hp, r, box, pn, sb, sT, on,
      ek, pr, tb, sr, oc, yT, od}) =>
      ({x, y, t, lv, hp, r, box, pn, sb, sT, on, ek, pr, tb, sr, oc, yT, od}));
  try {localStorage.setItem(S.dev ? DEVK: KEY, JSON.stringify(S))} catch(e) {}
}
