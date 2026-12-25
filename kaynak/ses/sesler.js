/* KONU: Bütün oyun sesleri */
/* ---- masa sonu ---- */

/* ---- SES ---- */
/* bütün sesler tek dosyada: assets/ses.mp3, parçaların yeri assets/ses.json içinde */
const AU = {c: null, b: {}, v: {s: .8, a: .5, m: .7}, n: 0, last: {}, pick: {}, log: null, vo: 0, fs: 0, tk: {}},
  /* düzey, en kısa tekrar aralığı, duyulma uzaklığı */
  VOL = {cizir: [.12, .3, .7], gidak: [.2, .6, .8],
    adim: [.26, .12], adimw: [.3, .12], adimb: [.26, .12], kosu: [.42, .12], agir: [.6, .15, 1.5], pati: [.2, .05],
    zses: [.5, .2, 1.1], zgor: [.75, .15, 1.5], zvur: [.65, .1], zaci: [.55, .12], zol: [.75, .1, 1.2],
    tses: [.75, .4, 1.6], tvur: [.8, .3, 1.4], tol: [.85, .2, 1.5], kses: [.5, .25, 1.3], kgor: [.85, .4, 2.4],
    kvur: [.6, .15], kol: [.7, .2, 1.3], hav: [.75, .12, 2.2], hirla: [.6, .3, 1.2], isir: [.7, .15],
    kaci: [.6, .2, 1.2], kopol: [.6, .2, 1.2], domuz: [.5, .3, 1.1], domkiz: [.7, .3, 1.3], ciyak: [.6, .3, 1.6],
    domol: [.65, .2, 1.3], tos: [.9, .2], aci: [.6, .45], ol: [.8, 1], nefes: [.3, .8], iaci: [.55, .2],
    iol: [.7, .2, 1.2], igor: [.7, .3, 1.6], savur: [.36, .09], vur: [.6, .05], odunv: [.6, .05], tasv: [.6, .05],
    demv: [.5, .05], odunk: [.8, .1, 1.4], task: [.85, .1, 1.4], balta: [.75, .1, 1.6], catir: [.75, .3, 1.8],
    devril: [1, .3, 2.4], kazma: [.65, .1, 1.6], maden: [.65, .1, 1.6], kus: [.3, 2, 9], tabanca: [1, .05, 3.5],
    makineli: [.68, .04, 3.5], bos: [.6, .2], kusan0: [.4, .2], kusan1: [.45, .2], kusan2: [.45, .2],
    sekme: [.3, .04, 1.4], alarm: [.5, .5], gong: [.6, 1], kalp: [.75, .6], kurodun: [.6, .45], kurtas: [.6, .2],
    kuresya: [.6, .15], kurdemir: [.5, .4], sok: [.6, .12], don: [.4, .08], tik: [.22, .05], al: [.35, .08],
    koy: [.4, .08], cevir: [.3, .08], olmaz: [.4, .2], bitti: [.6, .3], cekic: [.65, .1], orsd: [.6, .1],
    makas: [.6, .1], suru: [.45, .2], kafa: [1, .05, 1.4], et: [.7, .035, 1.2], splat: [.6, .06, 1.1],
    sustur: [.62, .04, 1.2]},
  VOI = {walker: {b: 'zses', g: 'zgor', v: 'zvur', h: 'zaci', d: 'zol'},
    tank: {b: 'tses', g: 'tses', v: 'tvur', h: 'zaci', d: 'tol', r: .72},
    runner: {b: 'kses', g: 'kgor', v: 'kvur', h: 'zaci', d: 'kol', r: 1.3}, dog: {b: 'hirla', h: 'kaci', d: 'kopol'},
    pig: {b: 'domuz', h: 'ciyak', d: 'domol'}, guard: {h: 'iaci', d: 'iol'}, raider: {h: 'iaci', d: 'iol'},
    ally: {h: 'iaci', d: 'iol'}, solo: {h: 'iaci', d: 'iol'}},
  OPEN = {msandik: ['sandik', 'sandikk'], kitaplik: ['raf', 'raf'], mraf: ['raf', 'raf'], cop: ['dolap', 'dolapk'],
    chest: ['sandik', 'sandikk'], store: ['sandik', 'sandikk'], crate: ['karton'], shelf: ['raf'],
    rack: ['raf', 'raf'], fridge: ['dolap', 'dolapk'], ward: ['gard', 'gardk'], ground: ['canta', 'cantak']};
/* at: sesin yeri (yoksa oyuncunun kendisi ya da ekran), v: düzey, r: hız, d: gecikme */
function snd(k, at, v = 1, r = 1, d = 0) {
  const q = VOL[k] || [.5, .05], c = AU.c;
  let g = q[0] * v, pan = 0, lp = 0;
  if (at && at != P && P) {
    const X = at.x - P.x, Y = at.y - P.y, L = Math.hypot(X, Y), f = q[2] || 1;
    if (L > 560 * f) return;
    g *= 1 / (1 + (L / (150 * f)) **2) * Math.min(1, (560 * f - L) / 90);
    pan = clamp((X * Math.cos(YAW) - Y * Math.sin(YAW)) / 300, -.85, .85);
    if (L > 230) lp = clamp(9000 - (L - 230) * 16 / f, 1100, 9000);
    if (L > 40 && G.kind == 'raid' && !los(at, P)) {g *= .6; lp = 850}
  }
  const nt = AU.clk ? time: performance.now() / 1e3;
  if (g < .012 || nt - (AU.last[k] ?? -9) < q[1]) return;
  AU.last[k] = nt;
  if (AU.log) AU.log.push(k);
  const B = AU.b[k];
  if (!c || c.state != 'running' || !B || !B.length || AU.v.s <= 0 || AU.n > 28) return;
  let i = Math.random() * B.length | 0;
  if (B.length > 1 && i == AU.pick[k]) i = (i + 1) % B.length;
  AU.pick[k] = i;
  const s = c.createBufferSource(), G1 = c.createGain();
  s.buffer = B[i].b;
  s.playbackRate.value = r * (.95 + Math.random() * .1);
  G1.gain.value = g;
  let o = s;
  if (lp) {
    const f = c.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = lp;
    o.connect(f);
    o = f
  }
  o.connect(G1);
  o = G1;
  if (pan && c.createStereoPanner) {
    const p = c.createStereoPanner();
    p.pan.value = pan;
    o.connect(p);
    o = p
  }
  o.connect(k == 'kus' ? AU.ag: k == 'tabanca' ? AU.hg: AU.g);
  AU.n++;
  s.onended = () => {AU.n--; o.disconnect()};
  s.start(c.currentTime + d, B[i].o)
}
function auVol() {
  if (AU.g) {
    AU.g.gain.value = AU.v.s * AU.v.s * 1.5;
    AU.hg.gain.value = AU.v.s * AU.v.s * 1.5;
    AU.ag.gain.value = AU.v.a * AU.v.a * 1.6
  }
}
function auInit() {
  const C = window.AudioContext || window.webkitAudioContext;
  try {Object.assign(AU.v, JSON.parse(localStorage.getItem(KEY + '-ses')) || {})} catch(e) {}
  if (!C) return;
  let c;
  try {c = AU.c = new C({latencyHint: 'interactive'})} catch(e) {return }
  const k = c.createDynamicsCompressor();
  k.threshold.value = -14;
  k.ratio.value = 5;
  k.attack.value = .004;
  k.release.value = .16;
  AU.g = c.createGain();
  AU.ag = c.createGain();
  AU.hg = c.createGain();
  AU.hg.connect(c.destination);
  AU.g.connect(k);
  k.connect(c.destination);
  AU.ag.connect(c.destination);
  auVol();
  sesYap(c);
  /* tarayıcı ilk dokunuşa kadar sese izin vermez */
  const on = () => {
    if (c.state != 'running' && !document.hidden) c.resume().catch(() => {})
  };
  for (const e of['pointerdown', 'pointerup', 'touchend', 'keydown']) addEventListener(e, on, true);
  document.addEventListener('visibilitychange', () => {document.hidden ? c.suspend().catch(() => {}): on()});
  Promise.all([bin('ses.mp3'), get('ses.json').then(r => r.json())]).then(async([a, h]) => {
    for (const k in h) {
      AU.b[k] = [];
      for (const [o, l]of h[k]) try {
        const b = await new Promise((y, z) => {const p = c.decodeAudioData(a.slice(o, o + l), y, z); p && p.catch &&
          p.catch(() => {})});
        {
          const x = b.getChannelData(0);
          let i = 0;
          while (i < x.length && Math.abs(x[i]) < .012) i++;
          AU.b[k].push({b, o: Math.max(0, i / b.sampleRate - .002)})
        }
      } catch(e) {AU.bad = (AU.bad || 0) + 1}
    }
    AU.ok = 1
  }).catch(e => console.warn('ses', e))
}
const say3 = (u, q, v = 1, d = 0) => {
  const o = VOI[u.type];
  if (o && o[q]) snd(o[q], u, v, o.r && q == 'h' ? o.r: 1, d)
},
  matOf = e =>
    e.t == 'wall' ? (e.lv > 2 ? 'tas': 'odun'):
      e.t == 'brick' || e.t == 'rock' || e.t == 'ore' ? 'tas':
        e.t == 'fridge' || e.t == 'rack' || e.t == 'msandik' || e.t == 'mraf' || e.t == 'cop' || e.t == 'car' ||
          e.t == 'shelf' ||
          e.t == 'turret' ?
          'dem': 'odun';
const under = u => {
  const x = u.x / T, y = u.y / T;
  return G.kind == 'depo' ? 'adimb':
    G.big ? green(x, y) && !onRoad(x, y, 1) ? 'adim': 'adimb':
      G.kind == 'yol' && y > 30 && Math.abs(x - YX) < 3.9 ? 'adimb':
        G.kind == 'home' ? S.fl[(x | 0) + ',' + (y | 0)] ? 'adimw': 'adim':
          G.floors && G.floors.some(([a, b, w, h]) => x > a && x < a + w && y > b && y < b + h) ?
            G.kind == 'market' ? 'adimb': 'adimw': 'adim'
};
/* ayak yere değdiğinde (animasyondan) */
function foot() {
  if (P.hp <= 0 || P.down > 0) return;
  const v = Math.hypot(P.vx, P.vy);
  if (v < 18) return;
  const f = under(P);
  if (P.run) snd(f == 'adim' ? 'kosu': f, null, f == 'adim' ? 1: 1.5, 1.06); else snd(f, null, P.cr ? .3: .8)
}
const EV = (k, dt, n) => {
  AU.tk[k] = (AU.tk[k] || 0) - dt;
  if (AU.tk[k] > 0) return false;
  AU.tk[k] = n;
  return true
};
/* sürekli dinlenen şeyler: başkalarının adımları, hırıltılar, kalp, nefes, alarm, arama */
function hear(dt) {
  if (!G || !P) return;
  if (EV('radyo', dt, .15)) {radSes(); yagSes()}
  /* gündüz ara ara, her seferinde başka yönden bir kuş öter; silah sesinden sonra susarlar */
  if (!G.met && G.kind != 'raid' && G.kind != 'market' && !G.wave && !(G.kind == 'home' && YG.k > .3) &&
    EV('kus', dt, rnd(5, 14)) &&
    !(G.flash && time - G.flash.t < 9)) {
    const a = R() * 6.28, d = rnd(150, 420);
    snd('kus', {x: P.x + Math.sin(a) * d, y: P.y + Math.cos(a) * d}, rnd(.6, 1))
  }
  if (AU.gun != useGun) {
    if (AU.gun != null) snd('kusan' + Math.min(2, useGun));
    AU.gun = useGun
  }
  const dg = !!(drag && drag.gh);
  if (dg != AU.dg) {
    AU.dg = dg;
    if (dg) {snd('al'); AU.dr = drag.r}
  }
  if (dg && drag.r != AU.dr) {AU.dr = drag.r; snd('cevir')}
  if (paused || build) return;
  AU.vo -= dt;
  for (const u of G.units) {
    if (u == P || u.hp <= 0) continue;
    const L = dist(u, P);
    if (u.hx1 != null && L < 520) {
      u.hs = (u.hs || 0) + Math.min(20, Math.hypot(u.x - u.hx1, u.y - u.hy1));
      const fast = Math.hypot(u.vx || 0, u.vy || 0) > 110,
        st = u.type == 'tank' ? 27: u.type == 'dog' ? 34: u.type == 'pig' ? 30: fast ? 60: 33;
      if (u.hs > st) {
        u.hs = 0;
        u.type == 'tank' ? snd('agir', u):
          BEAST[u.type] ? snd('pati', u, fast ? 1.3: .8):
            snd(under(u), u, fast ? 1.7: u.type == 'solo' && u.cr ? .3: 1)
      }
    }
    u.hx1 = u.x;
    u.hy1 = u.y;
    const o = VOI[u.type];
    if (!o || !o.b) continue;
    u.vo1 = (u.vo1 ?? rnd(.5, 5)) - dt;
    if (u.vo1 < 0) {
      const d = u.type == 'dog', p = u.type == 'pig';
      u.vo1 = u.awake ? rnd(d ? 1.6: 2.2, d ? 3.4: 5): rnd(4, d ? 14: 10);
      if (AU.vo <= 0 && L < 620 &&
        !(d && !u.awake)) {AU.vo = .22; p && u.awake ? snd('domkiz', u, .8): snd(o.b, u, u.awake ? 1: .65)}
    }
  }
  if (P.hp > 0 && !(P.down > 0)) {
    if (P.hp <= 30 && time - (P.yrl ?? -99) < 7 && EV('kalp', dt, P.hp <= 15 ? .85: 1.05))
      snd('kalp', null, .42 * (1 - (time - P.yrl) / 9), .8);
    if (P.tired && EV('nefes', dt, 1.15)) snd('nefes')
  }
  if (G.horde) {
    G.al = (G.al || 0) + dt;
    if (G.al < 14 && EV('alarm', dt, .85)) snd('alarm', null, G.al > 9 ? .4: 1)
  }
  if (G.act && EV('act', dt, G.act.e.t == 'door' ? .42: .5))
    snd(G.act.e.t == 'door' ? 'kurca': G.act.e.k ? 'ara': 'karis', null, .9)
}
const okSnd = (f, s) => function(...a) {
  const r = f(...a);
  if (r) s(...a);
  return r
};
send = okSnd(send, () => snd('koy'));
drop = okSnd(drop, () => snd('koy'));
equip = okSnd(equip, r => snd(IT[r.it.k].eq == 'g' || IT[r.it.k].eq == 'm' ? 'kusan0': 'giy'));
useItem = okSnd(useItem, k => {
  const v = IT[k].use;
  snd(k == 'meat' ? 'et': v.zr ? 'kusan2': v.ac ? 'karis': v.thi >= (v.hun || 1) ? 'su': v.hun ? 'yemek': 'sargi')
});
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('button');
  if (b && !b.disabled && !['atk', 'use', 'crouch', 'jump', 'bgo', 'bPut', 'bTurn'].includes(b.id) &&
    !b.closest('#bl'))
    snd('tik')
}, true);
$('card').addEventListener('input', e => {
  const k = e.target.dataset && e.target.dataset.v;
  if (!k) return;
  AU.v[k] = +e.target.value;
  auVol();
  muzAyar();
  if (k == 's') {AU.last.balta = -9; snd('balta')}
  try {localStorage.setItem(KEY + '-ses', JSON.stringify(AU.v))} catch(q) {}
});
auInit();
