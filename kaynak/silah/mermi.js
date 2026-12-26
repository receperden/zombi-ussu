/* KONU: Mermi atma, gürültü, görüş hattı */
const KBOY = 1.75 * T, pomK = L => Math.max(11, 91 - 20 * Math.floor(L / KBOY)) / 91;
const duvVar = (x, y) => {const e = at(x / T | 0, y / T | 0); return e && e.t == 'brick' && !e.km ? e: null},
  /* iki adım arasında atlanan duvar köşesi */
  duvAra = (x0, y0, x1, y1) => {
    const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 4);
    for (let i = 1; i < n; i++) {const e = duvVar(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n); if (e) return e}
    return null
  };
/* köşeye yaslanınca namlu duvarın öbür yanına taşar: atanla namlu arasında duvar varsa mermi orada kalır */
function namDuv(s, u) {
  const X = s.x - u.x, Y = s.y + 14 - u.y, n = Math.ceil(Math.hypot(X, Y) / 2);
  if (n > 40) return;
  for (let i = 1, k = 0; i <= n; i++) {
    const x = u.x + X * i / n, y = u.y + Y * i / n, e = duvVar(x, y);
    k = e ? k + 1: 0;
    if (k > 2) {s.x = x; s.y = y - 14; s.dv = e; return}
  }
}
function shoot(a, b, d, side, col = '#ffd98a', hi = 0, u = null) {
  const L = dist(a, b) || 1, V = u == P || u && u.type == 'solo' ? 900: 620;
  G.flash = {x: a.x, y: a.y + 14, t: time, u, r: R() * 6,
    g: PARG[(u == P ? (EW(gs()) || {}).k: u && u.w && u.w.k) || 'pistol'] *
      (G.flash && time - G.flash.t < .2 ? .74: 1) ||
      1};
  if (u && u.an) u.an.snp = 1;
  kovAt(u);
  G.shots.push({x: a.x, y: a.y, pm: u && ((u == P ? EW(gs()): u.w) || {}).k == 'shotgun' ? 1: 0, x0: a.x, y0: a.y,
    vx: (b.x - a.x) / L * V, vy: (b.y - a.y) / L * V, d, side, l: 4, col, hi, u, nw: 1});
  G.shots[G.shots.length - 1].kat = u && !u.cr ? KUST: KMER;
  if (u) namDuv(G.shots[G.shots.length - 1], u)
}
const load = () => kgOf(S.bag), pieces = () => S.bag.i.reduce((n, o) => n + o.n, 0);
function gain(k, n, x, y) {
  n = give(k, n);
  if (n <= 0) {
    say(room(k) < 1 ? 'Çantan çok ağır. Bir şeyler bırak ya da çıkışa git.': 'Çantanda yer yok.');
    return 0
  }
  alUcur(k, x, y + 26);
  float(x, y, `+${n} ${(N[k]||IT[k].n).toLocaleLowerCase('tr')}`);
  return n
}
function noise(n) {
  if (G.kind != 'raid' || G.horde) return;
  G.alarm = Math.min(100, G.alarm + n);
  if (G.alarm >= 100) {
    G.horde = 1;
    say('Alarm çaldı! Sürü geliyor, çıkışa kaç!', 6);
    const m = ['walker', 'walker', 'runner', 'runner', 'walker', 'tank', 'runner', 'walker'];
    for (let i = 0; i < 4 + G.b.lv * 2; i++) {
      const l = i % 2, q = freeSpot(l ? 0: G.w - 3, 2, 3, G.h - 8);
      unit(m[i % 8], q.x, q.y, 'zed', {awake: 1})
    }
    if (G.b.lv > 1)
      for (let i = 0; i <
        2; i++) {const q = freeSpot(i ? 1: G.w - 4, 1, 3, 3); unit('guard', q.x, q.y, 'foe', {awake: 1})}
    for (const u of G.units) u.awake = 1
  }
}
/* mermiyi ne durdurur: duvar, kapı, ağaç gövdesi, kaya, araç, raf. Taret yüksekte: kendi duvarlarının üstünden atar */
function stops(x, y, side, hi, kat = KMER) {
  const e = at(x / T | 0, y / T | 0), K = kutAt(x, y);
  if (K) {
    const B = kutVar(K, x / T, y / T, kat);
    if (B) return B.e || B.w || (B.w = {x: x / T | 0, y: y / T | 0, t: 'car', nat: 1, kb: B});
    if (e && e.km) return null
  }
  if (!e) return null;
  if (e.t == 'brick' || ykV(e)) return e;
  if (e.pn) return null;
  /* pencereden ateş edilir */
  if (e.t == 'wall' || e.t == 'door') return hi && e.side == side || !inceVar(e, x, y, 8.5) ? null: e;
  if (e.t == 'tree' || e.t == 'rock' || e.t == 'ore')
    return Math.hypot(x - e.x * T - T / 2, y - e.y * T - T / 2) < (e.t == 'tree' ? 13: 20) ? e: null;
  return e.t == 'car' || e.t == 'shelf' || e.of && e.of.t == 'car' ? e: null
}
/* a noktasından d yönüne merminin gidebildiği uzaklık */
function reach(a, dx, dy, L, side, hi, kat = a.cr ? KMER: KUST) {
  for (let i = 6; i < L; i += 6) {
    const x = a.x + dx * i, y = a.y + dy * i;
    if (kutAt(x, y) && stops(x - dx * 3, y - dy * 3, side, hi, kat)) return i - 3;
    if (stops(x, y, side, hi, kat)) return i
  }
  return L
}
/* biri eğilmişse alçak eşya da araya girer; zombi alçak eşyanın ardını eskisi gibi görmez */
const see = (a, b, side, hi) => {
  const L = dist(a, b) || 1;
  return reach(a, (b.x - a.x) / L, (b.y - a.y) / L, L - 8, side, hi, a.cr || b.cr || side == 'zed' ? KMER: KUST) >= L - 8
};
/* bakış: önde geniş açı, arkada bir metre; duvarın ardı görünmez */
const BAK = 1.1,
  MET = 36, fresh1 = () => mouse.t != null && time - mouse.t < 4,
  wallB = e => !!e && (e.t == 'brick' || ykV(e) || (e.t == 'wall' || e.t == 'door') && e.side != 'me'),
  los = (a, b, g = gorE) => {
  const L = dist(a, b), n = Math.ceil(L / 10);
  for (let i = 1; i < n; i++)
    if (g(a.x + (b.x - a.x) * i / n, a.y + (b.y - a.y) * i / n)) return false;
  return true
};
function sees(u) {
  if (u == P || u.side == 'me' || build || P.hp <= 0 || P.down > 0) return true;
  const d = dist(P, u);
  if (d < MET + u.r) return true;
  return Math.abs(wrapA(Math.atan2(u.x - P.x, u.y - P.y) - (P.va || 0))) - Math.asin(Math.min(1, u.r / d)) < BAK &&
    los(P, u, gorP)
}
function mouseG() {
  rc.setFromCamera({x: mouse.x / W * 2 - 1, y: 1 - mouse.y / H * 2}, eye);
  if (!mrdFare()) return null;
  const x = aimPt.x * T - P.x, y = aimPt.z * T - P.y, L = Math.hypot(x, y);
  return L > 8 ? {a: Math.atan2(x, y), L}: null
}
function gaze(dt) {
  mouse.g = fresh1() && !build && !inv ? mouseG(): null;
  if (P.hp <= 0 || P.down > 0) return;
  if (mouse.g && !P.man && !(P.toolT > 0) && !P.chop && !P.auto && !G.act && !(P.sw > 0) && !P.run) P.ang = mouse.g.a;
  P.va = wrapA((P.va || 0) + wrapA((P.ang || 0) - (P.va || 0)) * (1 - Math.exp(-11 * dt)));
  for (const u of G.units) if (sees(u)) u.vt = time
}
const near = (u, r, vis, hi) => {
  let b = null, m = r;
  for (const v of G.units) if (v.hp > 0 && hostile(u.side, v.side) && (u != P || sees(v))) {
    const d = dist(u, v);
    if (d < m && (!vis || see(u, v, u.side, hi))) {m = d; b = v}
  }
  return b
};
