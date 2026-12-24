/* KONU: Ayı kapanı ve telli bomba */
/* ---- tuzaklar: ayı kapanı ve telli bomba ----
   Kuran da basabilir. Evdekiler kayıtta kalır, haritadakiler gezi boyunca. st 0 kurulu, 2 kapanmış; h kuran uzaklaşınca 1 olur */
const TZS = {kapan: 4, al: 1, sok: 1.8, kur: 2, yirt: 10},
  TZH = 30, tzAd = {kapan: 'Ayı kapanı', tbomba: 'Telli bomba'};
const tzL = () => G.tz || (G.tz = G.kind == 'home' ? S.tz || (S.tz = []): []);
/* noktanın gerili tele uzaklığı */
const tzUz = (z, x, y) => {
  if (z.k == 'kapan') return Math.hypot(x - z.x, y - z.y);
  const a = z.x1 - z.x0, b = z.y1 - z.y0, t = clamp(((x - z.x0) * a + (y - z.y0) * b) / (a * a + b * b || 1), 0, 1);
  return Math.hypot(x - z.x0 - a * t, y - z.y0 - b * t)
};
function tzBasla(k, from) {
  const dur = t => {inv ? say2(t): say(t, 2.5); return false};
  if (G.met || G.tren || G.kind == 'tren') return dur('Burada tuzak kurulmaz.');
  if (P.kp || P.vl || build || G.act) return false;
  if (!from && !cnt(S.bag, k)) return dur(`Çantanda ${IT[k].n.toLocaleLowerCase('tr')} yok.`);
  const a = P.ang || 0, X = P.x + Math.sin(a) * 38, Y = P.y + Math.cos(a) * 38, L = tzL();
  if (at(X / T | 0, Y / T | 0) || blocked(X, Y, 9, 'me') || !los(P, {x: X, y: Y})) return dur('Önünde boş yer yok.');
  if (L.some(z => tzUz(z, X, Y) < 34)) return dur('Burada zaten bir tuzak var.');
  if (L.length >= 20) return dur('Bu kadar tuzak yeter. Önce birini topla.');
  const z = {tz: 1, k, x: X, y: Y, a, st: 0, h: 0, c: 0, ac: 0};
  if (k == 'tbomba') {
    const nx = Math.cos(a), ny = -Math.sin(a), uc = s => {
      let d = 0;
      while (d < 70 && !at((X + nx * s * (d + 3)) / T | 0, (Y + ny * s * (d + 3)) / T | 0)) d += 3;
      return d * s
    }, p = uc(-1), q = uc(1);
    if (q - p < 34) return dur('Tel germek için yer dar.');
    Object.assign(z, {x0: X + nx * p, y0: Y + ny * p, x1: X + nx * q, y1: Y + ny * q})
  }
  if (inv) closeInv();
  G.act = {e: z, t: 0, d: TZS.kur, is: 'kur', from: from || S.bag};
  snd('kurca');
  return true
}
/* E: yakalandıysan aç; değilse tuzağı sök ve çantana al */
function tzKul(z) {
  if (P.kp) {
    if (P.kp == z) G.act = {e: z, t: z.ac * TZS.kapan, d: TZS.kapan, is: "ac"}, snd("kurca"), hud();
    return
  }
  G.act = {e: z, t: 0, d: z.k == "tbomba" ? TZS.sok: TZS.al, is: "al"};
  snd("ara");
  hud()
}
const tzYazi = z =>
  P.kp == z ? G.act && G.act.e == z ? 'Açılıyor…': 'Kapanı aç':
    G.act && G.act.e == z ? G.act.is == 'kur' ? 'Kuruluyor…': 'Sökülüyor…':
      z.k == 'tbomba' ? 'Bombayı sök': 'Kapanı al';
function tzBit(z, q) {
  const L = tzL();
  if (q.is == 'kur') {
    if (!cnt(q.from, z.k) || at(z.x / T | 0, z.y / T | 0)) return;
    rem(q.from, z.k, 1);
    z.by = 1;
    L.push(z);
    snd('don', z, 1, .8);
    snd('kusan2', z, .8, .8);
    say(z.k == 'kapan' ? 'Kapan kuruldu. Uzaklaşınca çalışır, sana da kapanır.':
      'Tel gerildi. Uzaklaşınca çalışır, sen de takılma.',
      3.5)
  } else if (q.is == 'ac') {
    if (P.kp == z) {
      P.kp = null;
      z.ac = 0;
      z.st = 2;
      snd('demv', z, .8, .8);
      say('Kurtuldun.', 1.5)
    }
  } else if (L.includes(z) && !z.dl) {
    if (!gain(z.k, 1, z.x, z.y - 20)) return;
    L.splice(L.indexOf(z), 1);
    snd('al')
  }
  if (G.kind == 'home') save();
  hud()
}
/* kapan kapanır: hasar verir, ayağı olduğu yere bağlar */
function tzYakala(u, z) {
  z.st = 2;
  z.ac = 0;
  z.dl = 1;
  u.kp = z;
  u.kpt = 0;
  u.x = z.x;
  u.y = z.y;
  u.vx = u.vy = 0;
  if (u == P) {
    G.act = P.auto = P.chop = null;
    P.run = false;
    P.vw = 0;
    say('Kapana yakalandın! ' + (phone ? 'Kapanı aç düğmesine bas.': 'Açmak için E.'), 4)
  } else u.act = u.srg = null;
  snd('demv', z, 1.5, .7);
  snd('task', z, .8, 1.4);
  hark(z.x, z.y, 300, u, 1);
  puff(z.x, z.y - 12, '#9a958a', 4);
  if (!calm && dist(z, P) < 300) shake = Math.max(shake, u == P ? 8: 3);
  if (u == P) titre([90, 30, 90]);
  tzVur(u, TZH, z, R() * 6.28, 0);
  if (u == P) hud()
}
function tzVur(u, d, z, a, kb) {
  const h0 = u.hp;
  hurt(u, d, {a, kb, t: 'p', by: {x: z.x, y: z.y, hp: 0, side: 'zed', type: 'tuzak', nick: tzAd[z.k]}});
  if (u != P && h0 > 0 && u.hp <= 0 && z.by) {
    G.stats.k++;
    metroOldur(u);
    if (u.type == 'solo') say(u.nick + ' tuzağında öldü. Üstünü arayabilirsin.', 3.5)
  }
}
function tzPat(z) {
  const L = tzL(), i = L.indexOf(z);
  if (i < 0) return;
  L.splice(i, 1);
  const x = (z.x0 + z.x1) / 2, y = (z.y0 + z.y1) / 2, o = {x, y}, k = dist(o, P);
  for (const u of[...G.units]) {
    if (u.hp <= 0 || u == P && P.down > 0 || G.kind == 'home' && u.side == 'me' && u != P) continue;
    const d = dist(o, u);
    if (d > 3.2 * T || !los(o, u)) continue;
    tzVur(u,
      Math.round((d < T * .8 ? 45: lerp(45, 10, (d - T * .8) / (2.4 * T))) *
        (u.side == 'zed' || u.type == 'raider' ? 2: 1)),
      z, Math.atan2(u.x - x, u.y - y), d < 90 ? 22: 12)
  }
  snd('tabanca', o, 1.5, .34);
  snd('task', o, 1.4, .55);
  snd('devril', o, .8, .7);
  hark(x, y, 1000, P, 1);
  if (!calm && k < 900) shake = Math.max(shake, 22 * (1 - k / 900));
  if (k < 700) titre([Math.round(160 * (1 - k / 900)), 40, 60]);
  G.fx.push({k: 'pat', x, y, l: 1.9, v: R() * 6});
  G.flash = {x, y, t: time, u: null, r: R() * 6, g: S.efz || calm ? .8: 1.7};
  (G.tzy || (G.tzy = [])).push({x, y, a: R() * 6});
  if (G.tzy.length > 12) G.tzy.shift();
  for (let j = 0; j < (S.efz ? 10: 26); j++) {
    const q = R() * 6.28, v = rnd(60, 330);
    G.fx.push({k: 'p', x, y, h: .3, vh: rnd(2, 7), vx: Math.sin(q) * v, vy: Math.cos(q) * v,
      col: ['#3a332b', '#6b5a44', '#ff9a3c', '#2b2723'][j % 4], l: rnd(.4, 1.1), r: rnd(2, 5)})
  }
  for (let j = 0; j < 5; j++) {
    const q = R() * 6.28, v = rnd(60, 170);
    G.fx.push({k: 'shd', x, y, h: .2, vx: Math.sin(q) * v, vy: Math.cos(q) * v, vh: rnd(2.5, 5), l: rnd(1.6, 2.4),
      r: rnd(.05, .11), i: 1 + (R() * 6 | 0), a: R() * 6})
  }
  for (const w of[...tzL()]) if (w.k == 'tbomba' && w.h && tzUz(w, x, y) < 1.6 * T) tzPat(w);
  if (G.kind == 'home') save()
}
/* yakalanan bot ve silahlı adam: tehlike yoksa eğilip açar. Zombi ve hayvan açamaz, çırpına çırpına kapanı kırar */
function tzTut(u, dt) {
  const z = u.kp;
  if (!insan(u)) {
    if ((u.kpt += dt) > TZS.yirt) {
      u.kp = null;
      const L = tzL(), i = L.indexOf(z);
      if (i >= 0) L.splice(i, 1);
      snd('demv', z, 1, .6);
      puff(z.x, z.y - 10, '#77726a', 7)
    }
    return 0
  }
  const tehlike = u.type == 'solo' ? u.en && u.en.v || u.zs && u.zs[0] && u.zs[0].d < 150 && u.zs[0].v.hp > 0:
    u.awake && u.lk && time - u.lk.t < 1.2;
  u.kpt += dt;
  if (tehlike && u.kpt > .4 || u.hit > 0 || u.kpt < .7) {
    if (u.kpa) u.kpa = 0, u.srg = null;
    return 0
  }
  u.kpa = 1;
  u.srg = u.srg || {t: 0};
  u.act = null;
  u.vx = u.vy = 0;
  u.rn = 0;
  u.cd -= dt;
  if (u.type == 'solo') ygGor(u, dt);
  z.ac += dt / TZS.kapan;
  if (z.ac >= 1) {
    u.kp = null;
    u.kpa = 0;
    u.srg = null;
    z.ac = 0;
    z.st = 2;
    snd('demv', z, .7, .8)
  }
  return 1
}
function tzTik(dt) {
  const L = G.tz || (G.kind == 'home' && S.tz ? tzL(): null);
  if (!L || !L.length) return;
  for (const z of L) z.dl = 0;
  for (const u of G.units) {
    const z = u.kp;
    if (!z) continue;
    if (u.hp <= 0 || !L.includes(z)) {u.kp = null; continue}
    z.dl = 1;
    u.x = z.x;
    u.y = z.y;
    u.vx = u.vy = 0;
    if (u.kb) u.kb.x = u.kb.y = 0;
    if (u == P && G.act && G.act.is == 'ac') z.ac = G.act.t / G.act.d
  }
  for (const z of[...L]) {
    z.c = z.st ? Math.min(1, z.c + dt * 16): 0;
    if (!z.dl) z.ac = 0;
    if (!z.h) {
      if (tzUz(z, P.x, P.y) > 58 || P.hp <= 0) z.h = 1;
      continue
    }
    if (z.st || G.act && G.act.e == z) continue;
    for (const u of G.units) {
      if (u.hp <= 0 || u.kp || u.vl || u.otur || u.hk || u == P && P.down > 0 || u.side == 'me' && u != P) continue;
      if (Math.abs(u.x - z.x) > 90 || Math.abs(u.y - z.y) > 90) continue;
      if (z.k == 'kapan') {
        if (tzUz(z, u.x, u.y) < 15) {
          tzYakala(u, z);
          if (G.kind == 'home') save();
          break
        }
      } else if (tzUz(z, u.x, u.y) < 9) {
        snd('tik', z, 1.6);
        tzPat(z);
        break
      }
    }
  }
}
/* çizim: çeneler menteşeden kalkar; açılırken yakalananın eliyle yavaş yavaş yatar */
function tzCiz(gor) {
  yon('patT', P.x / T, -60, P.y / T, .01, 0, WHITE);
  yon('dumT', P.x / T, -60, P.y / T, .01, 0, WHITE);
  put('ring', P.x / T, -60, P.y / T, 0, .01);
  put('kaya1', P.x / T, -60, P.y / T, 0, .01);
  put('blood', P.x / T, -60, P.y / T, 0, .01);
  if (G.tzy)
    for (const q of G.tzy)
      if (gor(q.x / T, q.y / T, 2))
        for (let i = 0; i < 3; i++)
          put('ao', q.x / T, .02 + zemAt(q.x / T, q.y / T), q.y / T, q.a + i, 2.6 - i * .6, 1, 2.3 - i * .5);
  const A = G.act && G.act.is == 'kur' ? G.act: null;
  for (const z of[...(G.tz || (G.kind == 'home' && S.tz ? tzL(): [])), ...(A ? [A.e]: [])]) {
    const X = z.x / T, Z = z.y / T;
    if (!gor(X, Z, 2)) continue;
    const y = zemAt(X, Z), K = A && A.e == z ? A.t / A.d: 1;
    if (z.k == 'kapan') {
      const c = z.st ? z.c * (1 - z.ac * .92): 1 - clamp(K * 1.25, 0, 1), n = 1.3,
        t = z.st && z.dl && z.ac > 0 ? Math.sin(time * 38) * .025: 0, r = -(c * 1.12 + .03 + t);
      ao(X, Z, .95, .95, z.a);
      put('kapanT', X, y, Z, z.a, n);
      put('kapanC', X, y + .02, Z, z.a, n, n, n, r);
      put('kapanC', X, y + .02, Z, z.a + Math.PI, n, n, n, r)
    } else {
      const g = clamp(K * 1.4, 0, 1), x0 = z.x0 / T, z0 = z.y0 / T, x1 = lerp(x0, z.x1 / T, g),
        z1 = lerp(z0, z.y1 / T, g), l = Math.hypot(x1 - x0, z1 - z0);
      ao(x0, z0, .6, .6);
      put('tbomT', x0, y, z0, z.a, 1.15);
      if (g >= 1) put('tbomK', x1, y, z1, z.a, 1.1);
      if (l > .05) put('tbomI', (x0 + x1) / 2, y + .29, (z0 + z1) / 2, Math.atan2(x1 - x0, z1 - z0), 1, 1, l)
    }
  }
}
const qB = new THREE.Quaternion(),
  yon = (k, x, y, z, r, a, t) =>
    putM(k,
      mA.compose(v1.set(x, y, z), qB.setFromAxisAngle(v2.set(0, 0, 1), a).premultiply(eye.quaternion),
        v2.set(r, r, r)),
      t);
function patCiz(f) {
  const t = 1.9 - f.l, X = f.x / T, Z = f.y / T, y = zemAt(X, Z);
  for (let i = 0; i < 11; i++) {
    const a = f.v * 2 + i * 2.4, q = clamp((t - .05 - i * .012) / 1.75, 0, 1);
    if (q <= 0) continue;
    const d = (i % 4) * .3 + Math.sqrt(q) * (i % 3) * .42, r = (.55 + Math.sqrt(q) * 1.15) * (.8 + (i % 3) * .2),
      c = .17 * (1 - q) * (1 - q) + .02;
    yon('dumT', X + Math.sin(a) * d, y + .45 + q * (1.5 + (i % 4) * .35), Z + Math.cos(a) * d,
      r * Math.min(1, (1 - q) * 3), a + q * (i % 2 ? .8: -.8), tc.setRGB(c * 1.15, c, c * .88))
  }
  if (t < .5) for (let i = 0; i < 10; i++) {
    const q = clamp((t - i * .012) / .44, 0, 1), b = Math.pow(1 - q, 1.25), a = f.v + i * 2.4;
    if (b <= 0 || t < i * .012) continue;
    const d = (i % 4) * .26 * Math.sqrt(q) * 1.7, r = (i < 2 ? 1.15: .75) * (.4 + Math.sqrt(q) * .95);
    yon('patT', X + Math.sin(a) * d, y + .42 + q * .75 + (i % 3) * .2, Z + Math.cos(a) * d, r, a + q,
      tc.setRGB(1.9 * b, (1.05 - .72 * q) * b, (.42 - .4 * q) * b))
  }
  if (t < .22)
    put('ring', X, y + .06, Z, 0, .5 + t * 13, 1, .5 + t * 13, 0, 0,
      tc.setRGB(.8 - t * 3.6, .6 - t * 2.7, .4 - t * 1.8))
}
