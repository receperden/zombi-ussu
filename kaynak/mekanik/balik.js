/* KONU: Balık tutma: oltayı at, şamandıra batınca çek */
/* Gölet: G.gol = [{x, y, rx, ry}] dünya pikseli; rx, ry suyun yarıçapı, h modelin yerden yüksekliği. Bir haritaya gölet koymak için golKoy yeter.
   P.olt: süren av. e: 'at' olta uçuyor, 'bek' balık bekleniyor, 'vur' balık vurdu, 'cek' balık geliyor, 'bos' boş çekildi */
const BLS = {at: .75, en: 3, fz: 5, vur: 1.15, cek: .75, bos: .45, buyuk: .2}, blUc = new V3();
const golKoy = (x, y, rx, ry, h = 0) => (G.gol = G.gol || []).push({t: 'golet', x, y, rx, ry, h});
/* sergide olta ödünç, tutulan balık çantaya girmez */
const blOltam = () => G.kind == 'sergi' || cnt(S.bag, 'olta') > 0;
function blYakin(m) {
  let b = null;
  for (const g of G.gol) {
    const d = Math.hypot(Math.max(0, Math.abs(P.x - g.x) - g.rx), Math.max(0, Math.abs(P.y - g.y) - g.ry));
    if (d < m) {m = d; b = g}
  }
  return b
}
const blYazi = g => P.olt ? P.olt.e == 'vur' ? 'Çek!': P.olt.e == 'bek' ? 'Oltayı topla': 'Bekle…':
  blOltam() ? 'Balık tut': 'Olta gerekli';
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
    b.n = R() < BLS.buyuk ? 2: 1;
    blHal(b, 'cek', BLS.cek);
    snd('su', b, 1.2, 1.1);
    puff(b.x, b.y - 14, '#bfe0ea', 9);
    titre(30)
  } else if (b.e == 'bek') {
    blHal(b, 'bos', BLS.bos);
    snd('savur', null, .6, .8)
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
  if (b.t < b.d) return;
  if (b.e == 'at') {
    blBekle(b);
    snd('su', b, .6, 1.5);
    puff(b.x, b.y - 14, '#bfe0ea', 4);
    b.hl = time
  } else if (b.e == 'bek') {
    blHal(b, 'vur', BLS.vur);
    b.hl = time;
    snd('su', b, 1, 1.35);
    puff(b.x, b.y - 14, '#bfe0ea', 6);
    titre(55)
  } else if (b.e == 'vur') {
    say('Balık kaçtı.', 1.6);
    blBekle(b)
  } else {
    P.olt = null;
    P.toolT = 0;
    if (b.e == 'cek') {
      const s = b.n > 1 ? 'Büyük balık! ': '';
      if (G.kind == 'sergi') {float(P.x, P.y - 50, s + `+${b.n} balık`, '#8fd0ee'); snd('koy')} else {
        const a = give('balik', b.n);
        if (!a) say('Çantanda yer yok, balık suya geri kaçtı.'); else {
          float(P.x, P.y - 50, s + `+${a} balık`, '#8fd0ee');
          snd('koy');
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
  } else y += b.e == 'vur' ? -.09 + Math.sin(time * 30) * .03: Math.sin(time * 2.2) * .012;
  if (b.e == 'cek') put('balikE', x, y - .1, z, time * 9, b.n > 1 ? 1.5: 1, undefined, undefined, -1.2 + Math.sin(time * 26) * .3);
    else put('samandira', x, y, z, 0, 1.9);
  blIp(blUc, blA.set(x, y + .06, z));
  /* suda yayılan halka */
  const h = b.e == 'vur' ? b.t % .4 / .4: b.hl ? (time - b.hl) / .9: 1;
  if (h < 1 && (b.e == 'bek' || b.e == 'vur')) put('dalga', X, su + .012, Z, 0, .25 + h * 1.1, 1, .25 + h * 1.1)
}
/* balık vurunca şamandıranın üstünde ünlem */
function blIsaret() {
  const b = P.olt;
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
