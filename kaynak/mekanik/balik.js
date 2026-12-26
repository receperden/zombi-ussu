/* KONU: Balık tutma: oltayı at, şamandıra batınca çek, dengeyi tut */
/* Gölet: G.gol = [{x, y, rx, ry}] dünya pikseli; rx, ry suyun yarıçapı, h modelin yerden yüksekliği. Bir haritaya gölet koymak için golKoy yeter.
   P.olt: süren av. e: 'at' olta uçuyor, 'bek' balık bekleniyor, 'vur' balık vurdu, 'den' denge oyunu, 'cek' balık geliyor, 'bos' boş çekildi */
const BLS = {at: .75, en: 3, fz: 5, vur: 1.15, cek: .75, bos: .45, buyuk: .2}, blUc = new V3();
const golKoy = (x, y, rx, ry, h = 0) => (G.gol = G.gol || []).push({t: 'golet', x, y, rx, ry, h});
/* denge: basılı tutunca yeşil alan (p) yükselir, bırakınca iner. Balık (h) içinde kaldıkça halka dolar, dışında boşalır.
   kal, in: hızlanma; sur: sürtünme; bol: yeşil alanın yarı boyu, hz: balığın hızı ([küçük, büyük balık]); al, ver: saniyede kazanç, kayıp */
const BLD = {kal: 2, in: 1.7, sur: 1.9, bol: [.17, .14], hz: [.32, .4], al: .21, ver: .22, bas: .35, alis: .8};
/* evdeki gölet arsanın sol üst köşesinde durur. Oyuncunun yapısı varsa sıradaki köşeye geçer; yer bir kez seçilir (S.gol) */
const GOLEV = [[6.5, 6], [41.5, 27], [41, 5], [7, 21]];
function golEv() {
  const K = ([a, b]) => {
    const l = [];
    for (let x = Math.floor(a - 4); x <= a + 4; x++) for (let y = Math.floor(b - 3); y <= b + 3; y++)
      if (((x + .5 - a) / (GOLR[0] + .35)) **2 + ((y + .5 - b) / (GOLR[1] + .35)) **2 < 1) l.push([x, y]);
    return l
  }, bos = q => K(q).every(([x, y]) => !(at(x, y) && !at(x, y).nat) && !S.fl[x + ',' + y]);
  const q = [S.gol, ...GOLEV].find(q => q && bos(q));
  if (!q) return;
  S.gol = q;
  for (const [x, y]of K(q)) {
    /* suyun dibindeki ağaç ve kaya taşların içine girmesin */
    for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) {
      const e = at(x + a, y + b);
      if (e && (e.t == 'tree' || e.t == 'rock')) set(e.x, e.y, null)
    }
    set(x, y, null);
    blk(x, y, 1)
  }
  golKoy(q[0] * T, q[1] * T, GOLR[0] * T, GOLR[1] * T)
}
/* sergide olta ödünç, tutulan balık çantaya girmez */
const blOltam = () => G.kind == 'sergi' || cnt(S.bag, 'olta') > 0;
/* yem hakkı: gerçek saatle YEMS saniyede bir yeniden YEMH olur, birikmez. Süre ilk yem gidince başlar (S.yem = {n: kalan, t: başlangıç}).
   Balık vurunca bir yem gider; kaçsa da geri gelmez. Sergide sınır yok */
const YEMH = 10, YEMS = 7200;
function yemHak() {
  const y = S.yem;
  if (!y) return YEMH;
  const g = ZMN() - y.t;
  if (g < 0) y.t = ZMN(); /* telefonun saati geri alınmış */
  if (g >= YEMS * 1e3) {S.yem = null; return YEMH}
  return y.n
}
function yemYe() {
  if (G.kind == 'sergi') return;
  const n = yemHak();
  if (!S.yem) S.yem = {n, t: ZMN()};
  S.yem.n = Math.max(0, n - 1)
}
const yemVar = () => G.kind == 'sergi' || yemHak() > 0;
function yemSoz() {
  const d = Math.max(1, Math.ceil((YEMS * 1e3 - ZMN() + S.yem.t) / 6e4)), a = d / 60 | 0, k = d % 60;
  return `Yemin bitti. ${[a && a + ' saat', k && k + ' dakika'].filter(Boolean).join(' ')} sonra ${YEMH} yem gelir.`
}
function blYakin(m) {
  let b = null;
  for (const g of G.gol) {
    const d = Math.hypot(Math.max(0, Math.abs(P.x - g.x) - g.rx), Math.max(0, Math.abs(P.y - g.y) - g.ry));
    if (d < m) {m = d; b = g}
  }
  return b
}
const blYazi = g => P.olt ? P.olt.e == 'vur' ? 'Çek!': P.olt.e == 'den' ? 'Basılı tut': P.olt.e == 'bek' ? 'Oltayı topla': 'Bekle…':
  !blOltam() ? 'Olta gerekli': G.kind == 'sergi' ? 'Balık tut': yemVar() ? `Balık tut (${yemHak()})`: 'Yem yok';
/* suyun içinde, oyuncunun karşısında bir nokta */
function blNokta(g) {
  for (let k = .2; k < 1; k += .05) {
    const x = lerp(P.x, g.x, k), y = lerp(P.y, g.y, k);
    if (((x - g.x) / g.rx) **2 + ((y - g.y) / g.ry) **2 < .2) return {x: x + rnd(-10, 10), y: y + rnd(-10, 10)}
  }
  return {x: g.x, y: g.y}
}
function blKul(g) {
  if (P.olt) return blCek();
  if (!blOltam()) return say('Balık tutmak için olta gerek.');
  if (!yemVar()) return say(yemSoz(), 4);
  const n = blNokta(g);
  P.olt = {G, g, ...n, e: 'at', t: 0, d: BLS.at, x0: P.x, y0: P.y};
  P.swk = '';
  look(P, n);
  snd('savur', null, .8, .8, .3)
}
const blHal = (b, e, d) => {b.e = e; b.t = 0; b.d = d}, blBekle = b => blHal(b, 'bek', BLS.en + R() * BLS.fz);
function blCek() {
  const b = P.olt;
  if (b.e == 'vur') {
    b.n = R() < yetBuyuk(yetS('balik')) ? 2: 1;
    Object.assign(b, {p: .4, v: 0, h: .45, hh: .45, ht: 0, il: BLD.bas});
    blHal(b, 'den', 1e9);
    snd('su', b, 1.1, 1.2)
  } else if (b.e == 'bek') {
    blHal(b, 'bos', BLS.bos);
    snd('savur', null, .6, .8)
  }
}
/* basılı tutma: denge sürerken sağ yarıya dokunmak, fare ya da E / boşluk tuşu. Soldaki yön çubuğu serbest kalır */
const blBas = new Set();
let blYut = 0;
const blSaga = e => e.pointerType == 'mouse' || e.clientX > innerWidth * .42 || e.target.closest && !!e.target.closest('#use'),
  blTut = e => {e.preventDefault(); e.stopImmediatePropagation()};
addEventListener('pointerdown', e => {
  blYut = 0;
  const b = P && P.olt;
  if (!b || paused || inv || !(b.e == 'den' && blSaga(e) || b.e == 'vur' && e.target.closest && e.target.closest('#use'))) return;
  blTut(e);
  blBas.add(e.pointerId);
  blYut = 1;
  if (b.e == 'vur') blCek()
}, true);
for (const t of['pointerup', 'pointercancel']) addEventListener(t, e => {blBas.delete(e.pointerId)}, true);
/* parmağı kaldırınca gelen tıklama oltayı yeniden atmasın */
addEventListener('click', e => {if (blYut) {blYut = 0; blTut(e)}}, true);
addEventListener('keydown', e => {
  const b = P && P.olt, k = e.key.toLowerCase();
  if (!b || paused || inv || k != 'e' && k != ' ' || b.e != 'den' && b.e != 'vur') {
    if (blBas.has(k)) blTut(e);
    return
  }
  blTut(e);
  if (b.e == 'vur' && !e.repeat) blCek();
  if (!e.repeat) blBas.add(k)
}, true);
addEventListener('keyup', e => {blBas.delete(e.key.toLowerCase())}, true);
addEventListener('blur', () => blBas.clear());
function blDen(b, dt) {
  const g = b.n > 1 ? 1: 0, w = blBol(g);
  b.v = (b.v + (blBas.size ? BLD.kal: -BLD.in) * dt) * Math.exp(-BLD.sur * dt);
  b.p += b.v * dt;
  if (b.p < w || b.p > 1 - w) {b.p = clamp(b.p, w, 1 - w); b.v = 0}
  if ((b.ht -= dt) <= 0) {b.ht = rnd(.7, 1.6); b.hh = b.h > .5 ? rnd(.08, b.h - .22): rnd(b.h + .22, .92)}
  b.yn = Math.sign(b.hh - b.h);
  b.h += clamp(b.hh - b.h, -BLD.hz[g] * dt, BLD.hz[g] * dt);
  b.ic = Math.abs(b.p - b.h) < w;
  /* ilk anlarda kayıp yok, eli alışsın */
  b.il += b.ic ? BLD.al * dt: b.t > BLD.alis ? -blVer() * dt: 0;
  if (EV('olta', dt, .28)) snd('cevir', null, b.ic ? .7: .35, b.ic ? 1.3: .8);
  if (EV('oltaS', dt, .7)) {snd('su', b, .5, 1.4); puff(b.x, b.y - 14, '#bfe0ea', 3); b.hl = time}
  if (b.il >= 1) {
    blHal(b, 'cek', BLS.cek);
    snd('su', b, 1.2, 1.1);
    puff(b.x, b.y - 14, '#bfe0ea', 9);
    titre(40);
    hud()
  } else if (b.il <= 0) {
    blHal(b, 'bos', BLS.bos);
    say(yemVar() ? 'Balık kaçtı.': 'Balık kaçtı. ' + yemSoz(), yemVar() ? 1.6: 4);
    hud()
  }
}
function blTik(dt) {
  const b = P.olt;
  if (!b) return;
  if (b.G != G || P.mv || P.hit > 0 || P.down > 0 || P.hp <= 0 || P.vl || build || inv || Math.hypot(P.x - b.x0, P.y - b.y0) > 40) {
    P.olt = null;
    P.toolT = 0;
    return
  }
  P.tool = 'olta';
  P.toolT = .25;
  look(P, b);
  b.t += dt;
  if (b.e == 'den') blDen(b, dt);
  if (b.t < b.d) return;
  if (b.e == 'at') {
    blBekle(b);
    snd('su', b, .6, 1.5);
    puff(b.x, b.y - 14, '#bfe0ea', 4);
    b.hl = time
  } else if (b.e == 'bek') {
    blHal(b, 'vur', BLS.vur);
    yemYe();
    b.hl = time;
    snd('su', b, 1, 1.35);
    puff(b.x, b.y - 14, '#bfe0ea', 6);
    titre(55)
  } else if (b.e == 'vur') {
    if (yemVar()) {say('Balık kaçtı.', 1.6); blBekle(b)} else {
      blHal(b, 'bos', BLS.bos);
      say('Balık kaçtı. ' + yemSoz(), 4)
    }
  } else {
    P.olt = null;
    P.toolT = 0;
    if (b.e == 'cek') {
      const s = b.n > 1 ? 'Büyük balık! ': '';
      if (G.kind == 'sergi') {float(P.x, P.y - 50, s + `+${b.n} çiğ balık`, '#8fd0ee'); snd('koy')} else {
        const a = give('balik', b.n);
        if (!a) say('Çantanda yer yok, balık suya geri kaçtı.'); else {
          float(P.x, P.y - 50, s + `+${a} çiğ balık`, '#8fd0ee');
          snd('koy');
          xpVer('balik', b.n > 1 ? YTX.buyuk: YTX.balik);
          save()
        }
      }
    }
  }
  hud()
}
/* oltanın duruşu: atarken geri kalkar, balık vurunca titrer, çekince havaya kalkar */
const blE = new THREE.Euler(0, 0, 0, 'YXZ');
function blPoz() {
  const b = P.olt, q = b ? b.t / b.d: 0;
  let r = -.42;
  if (b) {
    if (b.e == 'at') r = q < .45 ? lerp(-.42, -1.75, q / .45): lerp(-1.75, -.12, Math.min(1, (q - .45) / .22));
      else if (b.e == 'den') r = lerp(-.25, -.95, b.p) + Math.sin(time * 30) * .015;
        else if (b.e == 'vur') r = -.2 + Math.sin(time * 42) * .05;
        else if (b.e == 'cek') r = lerp(-.3, -1.35, Math.min(1, q * 1.8));
          else if (b.e == 'bos') r = lerp(-.42, -1, q);
            else r = -.42 + Math.sin(time * 1.3) * .02
  }
  HOLD.olta.idle.q.setFromEuler(blE.set(r, 0, 0))
}
const blA = new V3(), blB = new V3(), blM = new THREE.Matrix4(), blQ = new THREE.Quaternion(), blZ = new V3(0, 0, 1);
/* misina: iki nokta arası ince çubuk */
function blIp(a, b) {
  blB.copy(b).sub(a);
  const l = blB.length();
  if (l < .02) return;
  blQ.setFromUnitVectors(blZ, blB.multiplyScalar(1 / l));
  putM('oltaIp', blM.compose(v1.copy(a).add(b).multiplyScalar(.5), blQ, v2.set(1, 1, l)))
}
function blCiz() {
  const b = P.olt;
  if (!b || blUc.lengthSq() < 1) return;
  const X = b.x / T, Z = b.y / T, q = b.t / b.d, su = BLY + b.g.h;
  let x = X, z = Z, y = su;
  if (b.e == 'at') {
    const k = clamp((q - .5) / .5, 0, 1);
    x = lerp(blUc.x, X, k);
    z = lerp(blUc.z, Z, k);
    y = lerp(blUc.y, su, k) + Math.sin(k * Math.PI) * .5
  } else if (b.e == 'cek' || b.e == 'bos') {
    const k = q * q * (3 - 2 * q);
    x = lerp(X, P.x / T, k * .85);
    z = lerp(Z, P.y / T, k * .85);
    y = lerp(su, 1.1, k) + Math.sin(k * Math.PI) * .7
  } else y += b.e == 'vur' ? -.09 + Math.sin(time * 30) * .03: b.e == 'den' ? -.05 + Math.sin(time * 14) * .03: Math.sin(time * 2.2) * .012;
  if (b.e == 'den') {x += Math.sin(time * 2.1) * .22; z += Math.cos(time * 1.7) * .16}
  if (b.e == 'cek') put('balikE', x, y - .1, z, time * 9, b.n > 1 ? 1.5: 1, undefined, undefined, -1.2 + Math.sin(time * 26) * .3);
    else put('samandira', x, y, z, 0, 1.9);
  blIp(blUc, blA.set(x, y + .06, z));
  /* suda yayılan halka */
  const h = b.e == 'vur' ? b.t % .4 / .4: b.hl ? (time - b.hl) / .9: 1;
  if (h < 1 && (b.e == 'bek' || b.e == 'vur' || b.e == 'den')) put('dalga', x, su + .012, z, 0, .25 + h * 1.1, 1, .25 + h * 1.1)
}
/* balık vurunca şamandıranın üstünde ünlem */
function blIsaret() {
  const b = P.olt;
  if (b && b.e == 'den') return blCubuk(b);
  if (!b || b.e != 'vur') return;
  const p = proj(b.x, .9, b.y), s = 1 + Math.sin(time * 18) * .08;
  c.save();
  c.translate(p.x, p.y);
  c.scale(s, s);
  c.fillStyle = '#160e18';
  c.beginPath();
  c.arc(0, 0, 18, 0, 7);
  c.fill();
  c.fillStyle = '#ffd24a';
  c.beginPath();
  c.arc(0, 0, 15, 0, 7);
  c.fill();
  c.fillStyle = '#160e18';
  c.fillRect(-2.500, -10, 5, 12);
  c.fillRect(-2.500, 5, 5, 5);
  c.restore()
}
/* denge çubuğu: suyun içinde yüzen balık, onu izleyen yeşil alan, altta dolan halka */
const blRenk = k => k < .25 ? '#e8553a': k < .6 ? '#f0b43c': '#7fd348';
/* balık simgesi: burnu +x yönünde, boyu yaklaşık 2 birim */
function blSimge(x, y, s, a, dol, ken) {
  c.save();
  c.translate(x, y);
  c.rotate(a);
  c.scale(s, s);
  c.beginPath();
  c.moveTo(1, 0);
  c.quadraticCurveTo(.35, -.62, -.45, -.1);
  c.lineTo(-1, -.5);
  c.quadraticCurveTo(-.78, 0, -1, .5);
  c.lineTo(-.45, .1);
  c.quadraticCurveTo(.35, .62, 1, 0);
  c.closePath();
  c.lineJoin = 'round';
  c.lineWidth = .34;
  c.strokeStyle = ken;
  c.stroke();
  c.fillStyle = dol;
  c.fill();
  c.fillStyle = ken;
  c.beginPath();
  c.arc(.55, -.1, .1, 0, 7);
  c.fill();
  c.lineWidth = .08;
  c.beginPath();
  c.arc(.1, 0, .34, -.8, .8);
  c.stroke();
  c.restore()
}
function blCubuk(b) {
  const bk = b.n > 1, w = blBol(bk ? 1: 0), h = Math.min(250, H * .46), G1 = 28, q = proj(P.x, 1, P.y),
    sol = proj(b.x, 0, b.y).x > q.x, /* şamandıranın öbür yanında */
    x = Math.round(clamp(sol ? q.x - 104: q.x + 78, 16, W - 60)), y = Math.round(clamp(q.y - h * .6, 52, Math.max(52, H - h - 108))),
    Y = v => y + h * (1 - v), X = x + G1 / 2, il = clamp(b.il, 0, 1), rk = blRenk(il),
    kut = (a, d, e, f, r, col, ken, kl = 1) => {
    c.beginPath();
    c.roundRect(a, d, e, f, r);
    c.fillStyle = col;
    c.fill();
    if (ken) {c.lineWidth = kl; c.strokeStyle = ken; c.stroke()}
  }, ge = (y0, y1, ...L) => {
    const g = c.createLinearGradient(0, y0, 0, y1);
    L.forEach((v, i) => g.addColorStop(i / (L.length - 1), v));
    return g
  };
  c.save();
  /* gövde */
  kut(x - 9, y - 9, G1 + 18, h + 58, 11, '#0b0d0ae0', '#00000080', 3);
  kut(x - 8, y - 8, G1 + 16, h + 56, 10, ge(y, y + h, '#23271ff0', '#12150ff0'), '#ffffff14');
  /* su */
  kut(x, y, G1, h, 5, ge(y, y + h, '#24505a', '#143540', '#0a1d26'));
  c.beginPath();
  c.roundRect(x, y, G1, h, 5);
  c.clip();
  c.fillStyle = '#ffffff12';
  for (let i = 1; i < 8; i++) c.fillRect(x, y + h * i / 8, i % 2 ? 6: 10, 1);
  for (let i = 0; i < 5; i++) {
    const k = (time * (.1 + i * .023) + i * .37) % 1;
    c.beginPath();
    c.arc(x + 5 + i * 41 % 17 + Math.sin(time * 2 + i) * 1.5, Y(k), 1 + i % 3 * .5, 0, 7);
    c.fillStyle = '#bfe6ee3a';
    c.fill()
  }
  /* yeşil alan */
  const y0 = Y(b.p + w), zh = h * w * 2;
  kut(x, y0, G1, zh, 4, b.ic ? ge(y0, y0 + zh, '#a6f05a', '#5fcb30', '#3f9f24'):
    ge(y0, y0 + zh, '#c08a45', '#946230', '#6c4522'));
  kut(x + 3, y0 + 3, 4, zh - 6, 2, b.ic ? '#ffffff48': '#ffffff1c');
  kut(x + .75, y0 + .75, G1 - 1.5, zh - 1.5, 4, '#0000', b.ic ? '#d6ffa0': '#e8b878', 1.5);
  c.restore();
  c.save();
  /* çerçeve */
  c.beginPath();
  c.roundRect(x - 1, y - 1, G1 + 2, h + 2, 6);
  c.lineWidth = 2;
  c.strokeStyle = '#d9b45a';
  c.stroke();
  /* balık */
  blSimge(X + Math.sin(time * 6) * 1.2, Y(b.h), bk ? 16: 13, -Math.PI / 2 * (b.yn || 1) + Math.sin(time * 13) * .16,
    bk ? '#ffd86a': '#f7fbf4', '#13200f');
  /* halka ve ortasında kanca */
  const cy = y + h + 27, R0 = 15;
  c.lineCap = 'round';
  c.beginPath();
  c.arc(X, cy, R0, 0, 7);
  c.fillStyle = '#0b0d0a';
  c.fill();
  c.lineWidth = 5;
  c.strokeStyle = '#343a2d';
  c.stroke();
  c.beginPath();
  c.arc(X, cy, R0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * il);
  c.strokeStyle = rk;
  c.stroke();
  c.lineWidth = 2;
  c.lineJoin = 'round';
  c.strokeStyle = rk;
  c.beginPath();
  c.arc(X + 1.5, cy - 7, 1.8, 0, 7);
  c.stroke();
  c.beginPath();
  c.moveTo(X + 1.5, cy - 5);
  c.lineTo(X + 1.5, cy + 2.5);
  c.arc(X - 2, cy + 2.5, 3.5, 0, Math.PI);
  c.lineTo(X - 5.5, cy);
  c.lineTo(X - 3.4, cy + 1.6);
  c.stroke();
  c.restore()
}
