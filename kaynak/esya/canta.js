/* KONU: Kıyafetler, çanta ve sandık kutuları, ağırlık, eşya ekleme ve çıkarma */
Object.assign(IT,
  {helmet: {n: 'Kask', w: 2, h: 2, s: 1, kg: 1.2, d: 'Hasarı %10 azaltır', eq: 'h', ar: .1},
    pants: {n: 'Dizlikli pantolon', w: 2, h: 2, s: 1, kg: 1, d: 'Hasarı %10 azaltır', eq: 'l', ar: .1},
    pack0: {n: 'Küçük çanta', w: 2, h: 2, s: 1, kg: .5, d: '4 sıra yer, 20 kg taşır', eq: 'p'},
    pack1: {n: 'Sırt çantası', w: 2, h: 3, s: 1, kg: .9, d: '5 sıra yer, 32 kg taşır', eq: 'p'},
    pack2: {n: 'Büyük çanta', w: 3, h: 3, s: 1, kg: 1.5, d: '7 sıra yer, 48 kg taşır', eq: 'p'},
    belt: {n: 'Bel çantası', w: 2, h: 1, s: 1, kg: .3, d: '1 sıra yer ve 6 kg ekler', eq: 'w'}});
/* yuvalar: silahlar m,a,b; kıyafetler h kask, c göğüslük, l pantolon, p sırt çantası, w bel çantası, e eldiven, f çizme (mekanik/deri.js) */
const SLOT = {m: ['Yakın silah', 1],
  a: ['Silah', 2], b: ['Silah', 3], h: ['Kask', 0, 'helmet'], c: ['Göğüslük', 0, 'vest'], l: ['Pantolon', 0, 'pants'],
  p: ['Sırt çantası', 0, 'pack1'], w: ['Bel çantası', 0, 'belt']},
  PACK = ['pack0', 'pack1', 'pack2', 'packd'];
const packLv = () => PACK.indexOf(S.eq.p), bagH = () => [2, 4, 5, 7, 6][packLv() + 1] + (S.eq.w ? 1: 0),
  capKg = () => [8, 20, 32, 48, 40][packLv() + 1] + (S.eq.w ? 6: 0),
  armor = () => ['h', 'c', 'l', 'e', 'f'].reduce((n, s) => n + (S.eq[s] ? IT[S.eq[s]].ar || 0: 0), 0);
/* giy ya da çıkar; çanta küçülünce içindekiler sığmıyorsa vazgeçer */
function setGear(s, k, w) {
  const old = S.eq[s];
  S.eq[s] = k;
  if ('mab'.includes(s) || ZIR(k) || ZIR(old)) {(S.ew || (S.ew = {}))[s] = k ? w && w.k == k ? w: newW(k): null; return true}
  if (s != 'p' && s != 'w') return true;
  const b = S.bag, h = bagH(), h0 = b.h, it = b.i;
  if (h >= h0) {b.h = h; return true}
  b.h = h;
  if (it.some(o => o.y + dim(o.k, o.r)[1] > h) && !tidy(b) || kgOf(b) > capKg() + 1e-6) {
    b.h = h0;
    b.i = it;
    S.eq[s] = old;
    return false
  }
  return true
}
const MAT = ['wood', 'stone', 'metal', 'cloth'], RES = ['wood', 'stone', 'metal', 'cloth', 'food'],
  mkbox = (w, h, o) => ({w, h, i: [], ...o}), dim = (k, r) => r ? [IT[k].h, IT[k].w]: [IT[k].w, IT[k].h];
/* şişe tükenmez: o.su içindeki litredir (0-1). water temiz, ksu kirli su; kirli şişe boşalınca yine water olur */
const YUD = .25, SISE = k => k == 'water' || k == 'ksu',
  suAl = o => {o.su = Math.max(0, +(o.su - YUD).toFixed(2)); if (o.su <= 0) o.k = 'water'},
  lt = n => String(+n.toFixed(2)).replace('.', ',') + ' L',
  suTop = b => b.i.reduce((n, o) => n + (o.k == 'water' ? o.su || 0: 0), 0),
  kgOf = b =>
    b.i.reduce((n, o) =>
      n + o.n * IT[o.k].kg + (+o.su || 0) +
        (o.su && o.su.ek ? Object.values(o.su.ek).reduce((m, e) => m + (e ? IT[e].kg: 0), 0): 0),
      0),
  cnt = (b, k) => b.i.reduce((n, o) => n + (o.k == k ? o.n: 0), 0),
  stackOf = (b, k) => IT[k].s > 1 ? IT[k].s * (b.m || 1): 1;
function fits(b, k, x, y, r, skip) {
  const [w, h] = dim(k, r);
  if (x < 0 || y < 0 || x + w > b.w || y + h > b.h) return false;
  for (const o of b.i) {
    if (o == skip) continue;
    const [a, c] = dim(o.k, o.r);
    if (x < o.x + a && o.x < x + w && y < o.y + c && o.y < y + h) return false
  }
  return true
}
function spot(b, k) {
  for (; ;) {
    for (const r of IT[k].w == IT[k].h ? [0]: [0, 1])
      for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) if (fits(b, k, x, y, r)) return {x, y, r};
    if (!b.g) return null;
    b.h++
  }
}
const room = (k, su = 0) => Math.max(0, Math.floor((capKg() - kgOf(S.bag)) / (IT[k].kg + (+su || 0)) + 1e-6));
/* kutuya ekle, sığan adedi döndür; çantada ağırlık sınırı da var */
function add(b, k, n, su) {
  if (b.only && !b.only.includes(k)) return 0;
  n = Math.floor(n);
  if (SISE(k) && su == null) su = (1 + (R() * 4 | 0)) * YUD;
  if (b == S.bag) n = Math.min(n, room(k, SISE(k) ? su: 0));
  let left = n;
  const s = stackOf(b, k);
  if (s > 1) for (const o of b.i) if (left > 0 && o.k == k && o.n < s && !o.q) {
    const m = Math.min(left, s - o.n);
    o.n += m;
    left -= m
  }
  while (left > 0) {
    const p = spot(b, k);
    if (!p) break;
    const m = Math.min(left, s);
    b.i.push({k, n: m, ...p, ...(SISE(k) ? {su}: OZEL(k) ? {su: su && su.k == k ? su: newW(k)}: {})});
    left -= m
  }
  return Math.max(0, n - left)
}
function rem(b, k, n) {
  let left = n;
  for (const o of b.i.filter(o => o.k == k).sort((a, c) => a.n - c.n)) {
    const m = Math.min(left, o.n);
    o.n -= m;
    left -= m;
    if (!left) break
  }
  b.i = b.i.filter(o => o.n > 0);
  return n - left
}
function tidy(b) {
  const sw = {};
  for (const o of b.i) if (OZEL(o.k))(sw[o.k] || (sw[o.k] = [])).push(o.su && o.su.k ? o.su: newW(o.k));
  const sl = {}, l = {};
  for (const q of['water', 'ksu']) sl[q] = b.i.filter(o => o.k == q).map(o => o.su || 0).sort((a, c) => c - a);
  for (const o of b.i) l[o.k] = (l[o.k] || 0) + o.n;
  const old = b.i, h0 = b.h;
  b.i = [];
  const ks = Object.keys(l).sort((a, c) => IT[c].w * IT[c].h - IT[a].w * IT[a].h || (a < c ? -1: 1)),
    s = k => stackOf(b, k);
  for (const k of ks) while (l[k] > 0) {
    const p = spot(b, k);
    if (!p) {
      b.i = old;
      b.h = h0;
      return false
    }
    const m = Math.min(l[k], s(k));
    b.i.push({k, n: m, ...p, ...(SISE(k) ? {su: sl[k].shift() || 0}: OZEL(k) ? {su: sw[k].shift() || newW(k)}: {})});
    l[k] -= m
  }
  return true
}
/* çantaya, evdeyse artanı sandığa */
function give(k, n, w) {
  const a = add(S.bag, k, n, w);
  return a + (a < n && G && G.kind == 'home' ? add(S.store, k, n - a, w): 0)
}
/* evdeki raf, dolap ve buzdolaplarının kutuları */
const boxes = () =>
  G && G.kind == 'home' ?
    G.cells.filter(e => e && !e.nat && !e.of && STO[e.t] && e.box && e.t != 'cop').map(e => e.box): [],
  total = k => cnt(S.store, k) + cnt(S.bag, k) + boxes().reduce((n, b) => n + cnt(b, k), 0);
/* kırılan ya da sökülen depodakiler sandığa taşınır */
function spill(e) {
  if (e.od) {add(S.store, 'wood', e.od); e.od = 0; if (!STO[e.t]) return 1}
  if (!STO[e.t] || !e.box || !e.box.i.length) return 0;
  for (const o of e.box.i) add(S.store, o.k, o.n, o.su);
  e.box.i = [];
  return 1
}
/* eski kayıtları yeni düzene çevirir, kısa yolları bağlar */
function bind(o) {
  S = o;
  /* eski kayıtlarda yt başka bir işaretti (1); seviyeler nesne ister */
  if (typeof o.yt != 'object') delete o.yt;
  metroKayit(o);
  const old = !o.store && o;
  let was;
  if (old) {
    was = {...o};
    for (const k of['stash', 'band', 'ammo', 'pick', 'melee', 'gun', 'smg']) delete o[k];
    o.bag = mkbox(7, [4, 5, 7][o.cap || 0]);
    o.store = mkbox(7, 5, {m: 5, g: 1});
    o.eq = {m: [null, 'axe', 'bat'][was.melee || 0], a: was.gun ? 'pistol': was.smg ? 'smg': null,
      b: was.gun && was.smg ? 'smg': null};
    o.qs = ['band', 'food']
  }
  if (!('p' in o.eq)) {
    Object.assign(o.eq, {h: null, c: null, l: null, p: PACK[o.cap || 0], w: null});
    delete o.cap
  }
  const D = (k, get, set) => Object.defineProperty(o, k, {get, set, configurable: true, enumerable: false}),
    view = f => {
    const v = {};
    for (const k of RES)
      Object.defineProperty(v, k,
        {enumerable: true, get: () => cnt(f(), k),
          set: n => {const d = n - cnt(f(), k); d > 0 ? add(f(), k, d): rem(f(), k, -d)}});
    return v
  }, st = view(() => o.store), bg = view(() => o.bag);
  D('stash', () => st);
  D('res', () => bg);
  for (const k of['ammo', 'band', 'pick'])
    D(k, () => cnt(o.bag, k), n => {const d = n - cnt(o.bag, k); d > 0 ? give(k, d): rem(o.bag, k, -d)});
  D('cap', () => PACK.indexOf(o.eq.p), v => setGear('p', PACK[v]));
  D('melee', () => Math.max(0, MEL.indexOf(o.eq.m)), v => {
    const k = MEL[v] || null, q = o.eq.m;
    if (q == k) return;
    o.eq.m = k;
    q && give(q, 1)
  });
  for (const [p, k]of[['gun', 'pistol'], ['smg', 'smg']]) D(p, () => o.eq.a == k || o.eq.b == k ? 1: 0, v => {
    if (!v || o.eq.a == k || o.eq.b == k) return;
    if (!o.eq.a) o.eq.a = k; else if (!o.eq.b) o.eq.b = k; else give(k, 1)
  });
  if (old) {
    const s0 = S;
    S = o;
    for (const k of RES) add(o.store, k, was.stash[k] || 0);
    for (const k of['ammo', 'band', 'pick']) {
      const n = was[k] || 0, a = add(o.bag, k, n);
      if (a < n) add(o.store, k, n - a)
    }
    S = s0
  }
  o.ef = o.ef || {};
  if (o.thi == null) {o.hun = o.thi = 85; add(o.store, 'water', 4, 1)}
  if (!o.qs.includes('water') && o.qs.length < 3) o.qs.push('water');
  if (!o.ts) o.ts = ['kapan', 'tbomba'];
  if (!(o.v >= 2)) {
    o.v = 2;
    for (const e of o.home) if (e.t == 'wall' && e.lv > 1) e.lv++
  } /* eski taş ve metal duvarlar bir seviye yukarı */
  if (!o.fl) {
    o.fl = {};
    for (let x = 9; x < 15; x++) for (let y = 7; y < 11; y++) o.fl[x + ',' + y] = 1
  }
  if (o.v < 3) {
    o.v = 3;
    for (const e of o.home) {e.x += 12; e.y += 12}
    const f = {};
    for (const k in o.fl) {const [x, y] = k.split(','); f[+x + 12 + ',' + (+y + 12)] = 1}
    o.fl = f
  } /* arazi 4 kat büyüdü, ev ortaya taşındı */
  if (o.v < 4) {
    o.v = 4;
    for (const k of['nat', 'gone']) if (o[k]) o[k] = o[k].filter(e => e[2] || R() < .3)
  } /* evde ağaç %70 azaldı, odun dışarıdan toplanır */
  /* silahların kendi kaydı; eski kayıttaki tüfeklere uygun mermi verilir */
  if (o.v < 5) {
    o.v = 5;
    const s0 = S;
    S = o;
    const q = new Set([o.eq.a, o.eq.b]);
    for (const b of[o.bag, o.store, ...o.home.map(e => e.box).filter(Boolean)]) for (const e of b.i) {
      q.add(e.k);
      if (SIL(e.k) && !(e.su && e.su.k)) e.su = newW(e.k)
    }
    if (q.has('shotgun')) add(o.store, 'sacma', 20);
    if (q.has('sniper') || q.has('rifle')) add(o.store, 'tufek', 30);
    S = s0
  }
  /* ilk tohumlar */
  if (!o.tohum) {
    o.tohum = 1;
    for (const k of SEBK) if (!SEB[k].ot) add(o.store, 't' + k, 3)
  }
  /* eski yığın şişeler tek tek, dolu şişeye döner */
  {
    const s0 = S;
    S = o;
    for (const b of[o.bag, o.store, ...o.home.map(e => e.box).filter(Boolean)])
      for (const q of[...b.i]) if (q.k == 'water' && q.su == null) {
      let n = q.n - 1;
      q.n = 1;
      q.su = 1;
      while (n-- > 0) add(b, 'water', 1, 1) || add(o.store, 'water', 1, 1)
    }
    S = s0
  }
  /* denemedeki eski zırh parçaları */
  for (const b of[o.bag, o.store, ...o.home.map(e => e.box).filter(Boolean)]) b.i = b.i.filter(e => IT[e.k]);
  if (o.qs) o.qs = o.qs.map(k => IT[k] ? k: 'band');
  return o
}
