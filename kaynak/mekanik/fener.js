/* KONU: El feneri, karanlık, ışığın duvarda kesilmesi */
/* fener ve atış: ikisi de gölge düşüren tek ışığı kullanır. Işık hep sahnede durur, kapalıyken bedeli yoktur (açınca takılma olmaz) */
let karK = 0, karD = 0, karG = null;
/* karK: karanlık odadayım, karD: AVM'nin büyük deposundayım (0-1, yumuşak geçer) */
function karTik(dt) {
  if (G.avm && G.avL && !G.gc) avPis(avKt(P.y / T));
  const o = G.avm ? avOda(P.x / T, P.y / T): null, h = G.sg || G.kind == 'depo' || karMi(o) ? 1: 0, d = buyukDepo(o) ? 1: 0;
  karK = karG != G ? h: damp(karK, h, 5, dt);
  karD = karG != G ? d: damp(karD, d, 5, dt);
  karG = G;
  if (!G.avm) return;
  if (karK > .01) {
    const k = karK * (1 - karD);
    cur.mist *= 1 - k;
    cur.fog.multiplyScalar(1 - .8 * k);
    cur.lamp *= 1 - .55 * k
  }
  /* büyük depoda bütün ışık değerleri deneme deposununkine döner */
  const h0 = cur.hi;
  if (karD > .003) for (const k in KARAN) {
    if (KARAN[k].isColor) cur[k].lerp(KARAN[k], karD);
    else if (typeof KARAN[k] == 'number') cur[k] = lerp(cur[k], KARAN[k], karD);
    else cur[k] = cur[k].map((v, i) => lerp(v, KARAN[k][i], karD))
  }
  /* bina dışındaki boşluk da depodayken kapkara olur */
  if (avKara) avKara.color.setHex(0x070807).multiplyScalar(1 - .95 * karD);
  /* karanlık odalara düşen genel ışığın payı */
  MI.O.value.w = Math.min(1, lerp(.05 * h0, KARAN.hi, karD) / cur.hi)
}
let fnX = 1e9, fnY = 0, fnV = null, fnS = 0;
/* 1 duvar, 2 ince ev duvarı, 3 tek başına kolon: ışığı gölgesiyle zaten keser, yalnız huzme durdurulur */
const fnTek = (x, y) => {
  for (const [a, b]of DIR) {
    const e = at(x + a, y + b);
    if (e && (e.t == 'brick' || e.t == 'wall' || e.t == 'door')) return 0
  }
  return 1
};
const fnDuv = e =>
  !e ? 0: ykV(e) ? 1: e.t == 'brick' ? fnTek(e.x, e.y) ? 3: 1: (e.t == 'wall' || e.t == 'door') && !e.pn ? 2: 0;
function fenTara(x, y) {
  if (Math.abs(x - fnX) < .004 && Math.abs(y - fnY) < .004 && fnV == G && fnS == G.cv && time - fnTm < .25 &&
    time >= fnTm)
    return;
  fnX = x;
  fnY = y;
  fnV = G;
  fnS = G.cv;
  fnTm = time;
  const X0 = Math.floor(x), Y0 = Math.floor(y);
  for (let i = 0; i < FN; i++) {
    const a = (i + .5) / FN * 6.2831853 - Math.PI, sx = Math.sin(a), sy = Math.cos(a), px = sx > 0 ? 1: -1,
      py = sy > 0 ? 1: -1, dx = Math.abs(1 / sx), dy = Math.abs(1 / sy);
    let kol = 0, dv = 0, X = X0, Y = Y0, tx = (sx > 0 ? X + 1 - x: x - X) * dx, ty = (sy > 0 ? Y + 1 - y: y - Y) * dy,
      t = 0, hit = -1, son = FNM;
    while (t < FNM) {
      const e = X < 0 || Y < 0 || X >= G.w || Y >= G.h ? null: at(X, Y), K = G.kt && X >= 0 && Y >= 0 && X < G.w ? G.kt[Y * G.w + X]: null, k = K && !(e && !e.km && fnDuv(e)) ? 2: fnDuv(e), t1 = Math.min(tx, ty);
      /* duvarın arkasına dayalı eşya da karanlıkta kalır */
      if (dv && !(e && e.dvr)) {son = t; break}
      dv = k == 1 && t > 0 && e.dvr;
      if (k == 2) {
        let b = 0;
        for (let q = t; q < t1; q += .05) {
          const v = K ? kutVar(K, x + sx * q, y + sy * q, KFEN): inceVar(e, (x + sx * q) * T, (y + sy * q) * T, 5);
          if (v) {
            if (hit < 0) hit = q
          } else if (hit >= 0) {
            son = q;
            b = 1;
            break
          }
        }
        if (b) break
      } else if (k == 3 && hit < 0) {
        if (!kol) {
          const ux = e.x + .5 - x, uy = e.y + .5 - y, q = ux * sx + uy * sy;
          if (q > 0 && Math.abs(ux * sy - uy * sx) < .27) kol = Math.max(.05, q - .22)
        }
      } else if (k == 1) {
        if (t > 0 && hit < 0) hit = t
      } else if (hit >= 0) {son = t; break}
      t = t1;
      if (tx < ty) {tx += dx; X += px} else {ty += dy; Y += py}
    }
    fnG[i] = kol || (hit < 0 ? FNM: hit);
    fnB[i * 4 + 1] = Math.min(255, (kol || (hit < 0 ? FNM: hit + .1)) / FNM * 255);
    fnB[i * 4] = Math.min(255, son / FNM * 255)
  }
  fnT.needsUpdate = true
}
let fnTm = -9;
/* fenerin öne uzanabileceği yer: önündeki duvara en az 35 cm kalsın */
function fenOn(a) {
  let m = 9;
  for (let k = -3; k < 4; k++) {
    const w = k * .13, i = Math.floor(((a + w + Math.PI) / 6.2831853 % 1 + 1) % 1 * FN) % FN;
    m = Math.min(m, fnG[i] * Math.cos(w))
  }
  return clamp(m - .36, -.12, .4)
}
function fenCiz() {
  FNU.F.value.w = G.flash && G.flash.u == P ? 1: 0;
  const kr = karK > .5, f = G.flash, az = S.efz || calm, L = .085, q = f && f.u ? time - f.t: 9,
    on = P.hp > 0 && !(P.down > 0), fen = S.fen && on && !G.tren;
  if (G.dlm) {
    const w = Math.sin(time * 2.1) + Math.sin(time * 5.3) + Math.sin(time * 17) > 1.35 ||
      Math.sin(time * .7) > .93 && Math.sin(time * 41) > 0 ?
      .12: 1;
    MI.K.value.w = w;
    for (const d of G.dlm) if (d.f) {d.k.visible = w > .5 && d.b.visible; d.bm.color.copy(d.c).multiplyScalar(w)}
  }
  torch.visible = true;
  torch.color.setHex(0xfff0d0);
  torch.angle = .52;
  torch.distance = 15;
  torch.penumbra = .55;
  fenGor.on = torch.intensity > .01 || fen ? 1: 0;
  fenGor.k = clamp(Math.max(karK, nightK, G.met ? .6: 0, G.sg || G.kind == 'depo' ? 1: 0), 0, 1);
  if (fen) {
    torch.angle = .5;
    torch.penumbra = .6;
    torch.distance = 16;
    torch.intensity = Math.max(torch.intensity, 5.2);
    cone.visible = true;
    cone.material.uniforms.a.value = Math.max(cur.cone, lerp(.05, .13, G.met ? .7: karK))
  }
  if (kr && q >= 0 && q < L && !az && f.u == P) {
    const g = f.g || 1, k = Math.pow(1 - q / L, .6);
    torch.color.setHex(0xff9440);
    torch.angle = 1.12;
    torch.penumbra = .9;
    torch.distance = 17;
    torch.intensity = 9 * g * k + (fen ? 2: 0);
    torch.position.y = 1.25;
    torch.target.position.y = .5
  }
  const yan = torch.intensity > .01;
  if (!yan) torch.angle = .01;
  torch.shadow.autoUpdate = yan
}
const fenAc = () => {
  if (!G || G.tren || paused || build) return;
  S.fen = S.fen ? 0: 1;
  snd('tik');
  if (S.fen && fenGor.k > .5 &&
    !(S.fnu > 1)) {S.fnu = (S.fnu || 0) + 1; say('Fener karanlıkta seni uzaktan belli eder.', 4)}
  hud()
};
async function depoGit() {
  if (PER) return;
  S.den = S.den || 0;
  if (!S.eq.a && !S.eq.b) denSil('smg');
  denMal();
  close();
  const g = useGun || GK.indexOf(S.eq.a || S.eq.b);
  save();
  await perdeyle('Depo hazırlanıyor…', async() => {scene('depo')});
  useGun = inSlot(GK[g]) ? g: 0;
  hud();
  say(phone ? 'Fener düğmesi ışığı açar. Üst katın merdiveni sol üst köşede.':
    'F: fener. Üst katın merdiveni sol üst köşede.',
    6)
}
