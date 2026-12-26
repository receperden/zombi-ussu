/* KONU: Su sebili, tarla, tohum, radyo */
/* evdeki sebil 5 dakikada 1 litre toplar, en çok 8 litre */
function sebDol(e) {
  if (e.t == 'varil') return varDol(e);
  if (e.nat) return e.sb;
  const t = ZMN(), d = Math.max(0, (t - (e.sT || t)) / 12e5), n = Math.floor(d / YUD) * YUD;
  if (e.sb >= 4) {e.sT = t; return e.sb}
  if (n > 0) {e.sb = Math.min(4, +(e.sb + n).toFixed(2)); e.sT = (e.sT || t) + n * 12e5} else if (!e.sT) e.sT = t;
  return e.sb
}
/* tarla: ek={k: sebze, p: 0-1 büyüme, w: toprağın nemi (sn), T: son bakılan an}. Yalnızca nemliyken büyür, oyun kapalıyken de sürer */
function tarGun(e) {
  const q = e.ek;
  if (!q) return null;
  const t = ZMN(), d = Math.max(0, (t - q.T) / 1e3), u = SEB[q.k].ot && !e.sr ? 0: Math.min(d, q.w);
  q.T = t;
  q.w -= u;
  q.p = Math.min(1, q.p + u / SEB[q.k].s * (e.sr ? 1.5: 1));
  if (!e.sr && q.p < 1 && q.w < 40 && !rfV(e.x, e.y) && yagiyor(t)) q.w = 40;
  return q
}
function tarHal(e) {const q = tarGun(e); return !q ? 'ek': q.p >= 1 ? 'hasat': q.w > 0 ? 'bekle': 'sula'}
/* tarla ve çorba için: önce kirli su gider, temizi içmeye kalır */
const suBul = () =>
  [S.bag, S.store, ...boxes()].flatMap(b => b.i).filter(o => SISE(o.k) && o.su >= YUD).sort((a, b) =>
    (b.k == 'ksu') - (a.k == 'ksu') || a.su - b.su)[0];
function evYazi(e) {
  if (e.nat || e.k || !EVK[e.t]) return '';
  if (e.t == 'radyo') return e.on ? 'Radyoyu kapat': 'Radyoyu aç';
  if (e.t == 'sebil') return sebDol(e) < YUD ? 'Sebil doluyor': '';
  if (e.t == 'varil')
    return sebDol(e) < YUD ? yagiyor() && !rfV(e.x, e.y) ? 'Varil doluyor': 'Varil boş':
      suAcik(e) ? 'Şişeyi doldur': 'Kirli sudan iç';
  if (e.t == 'arma') return 'Araştır';
  if (e.t == 'malz') return 'Malzeme üret';
  if (e.t == 'posta') {const n = posYeni(); return n ? `Postayı oku (${n})`: 'Posta kutusu'}
  if (e.t == 'lamba') return e.on ? 'Lambayı söndür': 'Lambayı yak';
  if (ERM[e.t]) return erYazi(e.of || e);
  if (e.t == 'ocak') {
    const h = ocHal(e);
    return !h ? 'Ocağı kullan':
      h == 'pis' ? `${e.oc.L ? 'Kaynıyor': 'Pişiyor'}, ${Math.max(1,Math.ceil(PISS-(ZMN()-e.oc.T)/1e3))} sn`: e.oc.L ? 'Temiz suyu al': 'Yemeği al'
  }
  if (e.t == 'kumes') {const n = yumN(e.of || e); return n ? `Yumurta topla (${n})`: 'Yumurta yok'}
  const h = tarHal(e);
  return h == 'ek' ? 'Tohum ek':
    h == 'sula' ? SEB[e.ek.k].n + ' sula':
      h == 'hasat' ? SEB[e.ek.k].n + ' topla': `${SEB[e.ek.k].n} %${Math.floor(e.ek.p*100)}`
}
function radAc(e) {
  e.on = e.on ? 0: 1;
  snd('don', mid(e));
  save();
  hud()
}
function tarIs(e, is, d, k) {
  e.is = {is, k};
  G.act = {e, t: 0, d};
  look(P, mid(e))
}
function tarKul(e) {
  const h = tarHal(e), q = e.ek;
  if (h != 'ek' && h != 'hasat' && SEB[q.k].ot && !e.sr) return say(`${SEB[q.k].n} yalnız serada büyür. Tarlanın üstüne sera kur.`);
  if (h == 'bekle') {
    const k = Math.ceil((1 - q.p) * SEB[q.k].s / 60 / (e.sr ? 1.5: 1));
    return say(`${SEB[q.k].n} büyüyor, %${Math.floor(q.p*100)}. Sulu kalırsa ${k} dakikaya hazır.`)
  }
  if (h == 'hasat') return tarIs(e, 'hasat', 1.1);
  if (h == 'sula') return suBul() ? tarIs(e, 'sula', .9): say('Su yok. Önce sebilden şişe doldur.');
  const v = SEBK.filter(k => total('t' + k));
  if (!v.length) return say('Tohumun yok. Evlerden ve marketlerden tohum bulabilirsin.');
  tohAc(e)
}
function tarBit(e) {
  const i = e.is;
  e.is = null;
  if (!i) return;
  const x = cx(e), y = cy(e) - 20, h = tarHal(e);
  if (i.is == 'ek' && h == 'ek' && total('t' + i.k) && (!SEB[i.k].ot || e.sr)) {
    pay({['t' + i.k]: 1}, 1);
    e.ek = {k: i.k, p: 0, w: 0, T: ZMN()};
    snd('karis', mid(e));
    puff(x, y + 16, '#6b4a33', 6);
    float(x, y, SEB[i.k].n + ' ekildi', '#c5ec84')
  } else if (i.is == 'sula' && h == 'sula') {
    const o = suBul();
    if (!o) return;
    suAl(o);
    e.ek.w = SEB[e.ek.k].s * .52;
    snd('su', mid(e));
    for (let j = 0; j < 8; j++) puff(x + rnd(-18, 18), y + rnd(4, 26), '#8fb8cc', 2);
    float(x, y, 'Sulandı', '#8fd0ee')
  } else if (i.is == 'hasat' && h == 'hasat') {
    const k = e.ek.k, n = 3 + (!SEB[k].ot && R() < .5 ? 1: 0), a = give(k, n);
    if (!a) return say('Koyacak yerin yok.');
    const t = 1 + (R() < (SEB[k].ot ? .15: .4) ? 1: 0);
    give('t' + k, t);
    e.ek = null;
    snd('cali', mid(e), 1.1, 1.1);
    float(x, y, `+${a} ${SEB[k].n.toLocaleLowerCase('tr')}, +${t} tohum`, '#c5ec84');
    for (let j = 0; j < 8; j++) puff(x + rnd(-18, 18), y + rnd(0, 22), '#5f7436', 2)
  }
  save();
  hud()
}
let toh = null;
function tohAc(e) {
  toh = e;
  $('tohm').innerHTML = '<h4>Ne ekelim?<button data-k="" aria-label="Kapat">✕</button></h4><div>' + SEBK.map(k => {
    const n = total('t' + k), ot = SEB[k].ot;
    return `<button data-k="${k}" ${n&&(!ot||e.sr)?'':'disabled'}>${icon(k)}<b>${SEB[k].n}</b><small>${n} tohum · ${ot&&!e.sr?'sera ister':Math.round(SEB[k].s/60/(e.sr?1.5:1))+' dk'}</small></button>`
  }).join('') + '</div>';
  $('tohm').hidden = false
}
function tohKapa() {toh = null; $('tohm').hidden = true}
$('tohm').onclick = ev => {
  const b = ev.target.closest('button'), e = toh;
  if (!b || !e) return;
  if (b.id == 'oco') {odKoy(e); return ocAc(e)}
  if (e.t == 'ocak' && b.dataset.k && !odVar(e, 1)) return say('Ocakta odun yok. Önce odun koy.', 2.5);
  tohKapa();
  const k = b.dataset.k;
  if (e.t == 'ocak') return void(k && !build && P.hp > 0 && (k == 'su' ? suKay(e): ocPis(e, k)));
  if (k && !G.act && !build && P.hp > 0 && tarHal(e) == 'ek') tarIs(e, 'ek', 1, k)
};
/* radyo: cızırtı, uzak bir ıslık ve mors; müzik yok. Uzaklaştıkça kısılır */
let RAD = null;
function radSes() {
  const c = AU.c;
  let v = 0, pan = 0;
  if (c && c.state == 'running' && G && P && G.kind == 'home')
    for (const e of G.cells) if (e && e.t == 'radyo' && e.on && !e.nat) {
    const m = mid(e), X = m.x - P.x, Y = m.y - P.y, L = Math.hypot(X, Y),
      g = L > 480 ? 0: .5 / (1 + (L / 110) **2) * Math.min(1, (480 - L) / 120);
    if (g > v) {v = g; pan = clamp((X * Math.cos(YAW) - Y * Math.sin(YAW)) / 300, -.8, .8)}
  }
  if (!RAD) {
    if (v <= 0) return;
    const F = c.sampleRate, n = F * 14, b = c.createBuffer(1, n, F), x = b.getChannelData(0),
      mors = '.-- .- .-. -. / ... --- ...  ';
    let lp = 0, ph = 0, ms = [];
    {
      let t = 8.2;
      for (const h of mors) {
        if (h == '.') {ms.push([t, t + .07]); t += .14}
          else if (h == '-') {ms.push([t, t + .21]); t += .28} else t += .18
      }
    }
    for (let i = 0; i < n; i++) {
      const t = i / F, w = Math.random() * 2 - 1;
      lp += (w - lp) * .35;
      const u = Math.min(1, t / .4, (14 - t) / .4), sw = .5 + .3 * Math.sin(t * .9) + .2 * Math.sin(t * 2.3);
      let a = lp * (.16 + .1 * sw);
      if (Math.random() < .00025) a += (Math.random() - .5) * 1.2;
      const isl = t > 2 && t < 5 ? Math.sin((t - 2) / 3 * Math.PI): 0;
      ph += (620 + 240 * Math.sin(t * 1.7) + 90 * Math.sin(t * 5)) / F * 6.283;
      a += Math.sin(ph) * .035 * isl;
      for (const [p, q]of ms)
        if (t >= p && t <= q) a += Math.sin(t * 6.283 * 690) * .14 * Math.min(1, (t - p) / .006, (q - t) / .006);
      x[i] = a * u
    }
    const k = c.createBufferSource(), f = c.createBiquadFilter(), f2 = c.createBiquadFilter(), g = c.createGain();
    k.buffer = b;
    k.loop = true;
    f.type = 'highpass';
    f.frequency.value = 350;
    f2.type = 'lowpass';
    f2.frequency.value = 3200;
    g.gain.value = 0;
    k.connect(f);
    f.connect(f2);
    f2.connect(g);
    let o = g;
    const p = c.createStereoPanner && c.createStereoPanner();
    if (p) {g.connect(p); o = p}
    o.connect(AU.g);
    k.start();
    RAD = {g, p, v: 0, k, o}
  }
  if (Math.abs(RAD.v - v) > .004 || v == 0 && RAD.v) {RAD.v = v; RAD.g.gain.setTargetAtTime(v, c.currentTime, .12)}
  if (RAD.p) RAD.p.pan.value = pan
}
