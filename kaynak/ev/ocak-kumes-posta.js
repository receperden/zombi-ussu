/* KONU: Yemek pişirme, yumurta, lamba, posta kutusu */
/* ==== ocak ==== */
{
  /* yatay telefonda hepsi tek sıraya sığar */
  const st = document.createElement('style');
  st.textContent = `#tohm:has(.ock){width:min(600px,calc(100vw - 130px));max-width:none}#tohm h4 small{flex:1;margin-left:10px}
#tohm .ock{display:grid;grid-template-columns:1fr 1fr}
#tohm .ock .odc{display:flex;flex-wrap:nowrap;align-items:center;justify-content:center;gap:9px}#tohm .ock .odc small{white-space:normal;line-height:1.1}
#tohm .ock button.odk{display:flex;flex:none;align-content:normal;width:auto;min-height:36px;padding:0 10px}
#tohm .ock button:not(.odk){display:grid;grid-template-columns:minmax(0,1fr) 54px minmax(0,1fr);align-items:center;justify-items:start;gap:7px;width:auto;min-width:0;min-height:40px;padding:3px 7px;text-align:left}
#tohm .ock button:not(.odk)>span:not(.eok){display:flex;align-items:center;gap:4px;font-size:14px}
#tohm .ock :is(svg,img){width:30px;height:30px;flex:none}
#tohm .ock .cok :is(svg,img){width:23px;height:23px;margin-right:-3px}
#tohm .ock .eok{width:54px}
#tohm .ock button:not(:disabled) .eok{background:#dcc43c;color:#17170f}
#tohm .ock button:disabled{opacity:.42;filter:grayscale(1)}
@media(orientation:portrait){#tohm:has(.ock){width:calc(100vw - 16px)}#tohm .ock{grid-template-columns:1fr}}`;
  document.head.append(st)
}
const YEM = {pet: {c: {meat: 1}}, pbalik: {c: {balik: 1}}, kpat: {c: {patates: 1}}, kmis: {c: {misir: 1}},
  omlet: {c: {yumurta: 2}}, corba: {c: {havuc: 1, patates: 1, domates: 1}, su: 1}},
  YEMK = Object.keys(YEM), PISS = 20;
function ocHal(e) {return !e.oc ? '': ZMN() - e.oc.T < PISS * 1e3 ? 'pis': 'hazir'}
/* su kaynatma: 1 odunla en çok 4 kirli şişe birden */
const KAYS = 4, kirSu = () =>
  [S.bag, S.store, ...boxes()].flatMap(b => b.i.filter(o => o.k == 'ksu' && o.su > 0).map(o => [b, o])).slice(0, KAYS);
function suKay(e) {
  const L = kirSu();
  if (ocHal(e) || !L.length || !odVar(e, 1)) return;
  if (S.mal) e.od--;
  for (const [b, o]of L) b.i = b.i.filter(q => q != o);
  e.oc = {k: 'water', T: ZMN(), L: L.map(q => q[1].su)};
  snd('su', mid(e));
  say('Su ocakta kaynıyor.');
  save();
  hud()
}
const ocOlur = k => can(YEM[k].c) && (!YEM[k].su || !!suBul());
function ocAc(e) {
  toh = e;
  const ks = kirSu(), kl = ks.reduce((n, q) => n + q[1].su, 0);
  $('tohm').innerHTML = '<h4>Ocakta ne yapalım?<button data-k="" aria-label="Kapat">✕</button></h4><div class="ock">' +
    `<button data-k="su" ${ks.length?'':'disabled'}><span>${icon('ksu')}${ks.length?lt(kl)+' kirli su':'Kirli su yok'}</span>${okS(PISS)}<span>${icon('water')}Temiz su</span></button>` +
    YEMK.map(k =>
      `<button data-k="${k}" ${ocOlur(k)?'':'disabled'}>${YEM[k].su?`<span class="cok">${[...Object.keys(YEM[k].c),'water'].map(icon).join('')}</span>`:`<span>${Object.entries(YEM[k].c).map(([q,n])=>`${icon(q)}${n} ${IT[q].n}`).join('')}</span>`}${okS(PISS)}<span>${icon(k)}${IT[k].n}</span></button>`).join('') +
    `<div class="odc">${odKutu(e, 'oco', 1)}<small>Her seferinde 1 odun yakar</small></div></div>`;
  $('tohm').hidden = false
}
function ocKul(e) {
  const h = ocHal(e);
  if (!h) return ocAc(e);
  const k = e.oc.k;
  if (h == 'pis') return say(`${e.oc.L ? 'Su kaynıyor': IT[k].n + ' pişiyor'}, ${Math.max(1,Math.ceil(PISS-(ZMN()-e.oc.T)/1e3))} saniye kaldı.`);
  if (e.oc.L) {
    let n = 0;
    while (e.oc.L.length && give('water', 1, e.oc.L[0])) n += e.oc.L.shift();
    if (!n) return say('Koyacak yerin yok.');
    if (!e.oc.L.length) e.oc = null;
    snd('su');
    float(cx(e), cy(e) - 26, `+${lt(n)} temiz su`, '#8fd0ee');
    save();
    return hud()
  }
  if (!give(k, 1)) return say('Koyacak yerin yok.');
  e.oc = null;
  snd('koy');
  float(cx(e), cy(e) - 26, '+1 ' + IT[k].n.toLocaleLowerCase('tr'), '#c5ec84');
  save();
  hud()
}
function ocPis(e, k) {
  if (ocHal(e) || !ocOlur(k) || !odVar(e, 1)) return;
  if (YEM[k].su) suAl(suBul());
  pay(YEM[k].c);
  if (S.mal) e.od--;
  e.oc = {k, T: ZMN()};
  snd('koy', mid(e));
  say(`${IT[k].n} ocakta.`);
  save();
  hud()
}
/* ==== kümes: 4 dakikada bir yumurta, en çok 6 ==== */
const YMS = 24e4, YMX = 6;
function yumN(e) {
  const t = ZMN();
  if (e.yT == null || t < e.yT) e.yT = t;
  return Math.min(YMX, Math.floor((t - e.yT) / YMS))
}
function yumAl(e) {
  const N1 = yumN(e);
  if (!N1) return say(`Yumurta yok. ${Math.max(1,Math.ceil((YMS-(ZMN()-e.yT))/6e4))} dakikaya bir tane çıkar.`);
  const n = give('yumurta', N1);
  if (!n) return say('Koyacak yerin yok.');
  const t = ZMN();
  e.yT = N1 >= YMX || n < N1 ? t - (N1 - n) * YMS: t - (t - e.yT) % YMS;
  snd('koy');
  float(cx(e), cy(e) - 26, `+${n} yumurta`, '#c5ec84');
  save();
  hud()
}
function lamAc(e) {
  e.on = e.on ? 0: 1;
  snd('don', mid(e));
  save();
  hud()
}
/* evdeki tek gezgin ışık, en yakın yanan lambaya ya da ocağa gider */
const buhar = arr(5, i => {
  const s = spr({});
  s.userData.l = i / 5;
  return s
});
function evIsik(dt) {
  if (G.kind != 'home') {
    for (const s of buhar) s.visible = false;
    return
  }
  let b = null, m = 13, o = null, mo = 14;
  for (const e of G.cells) if (e && !e.of && (e.t == 'lamba' && e.on || e.t == 'ocak' && ocHal(e) == 'pis' || e.t == 'eritme' && erHal(e) == 'is')) {
    const d = Math.hypot(e.x + .5 - P.x / T, e.y + .5 - P.y / T);
    if (d < m) {m = d; b = e}
    if (e.t == 'ocak' && d < mo) {mo = d; o = e}
  }
  if (b) {
    const l = b.t == 'lamba', r = benchR(b), f = b.t == 'eritme', [p, q] = f ? D4[b.r || 0].map(v => v * .5): [0, 0], u = f ? .95: .6;
    bulb.intensity = (l ? 1.5: .9 + Math.sin(time * 13) * .12) * Math.min(1, 13 - m);
    bulb.position.set(b.x + .5 + p + yasO(b)[0] + (l ? -Math.sin(r) * .18: Math.sin(r) * u), l ? 1.35: .4,
      b.y + .5 + q + yasO(b)[1] + (l ? -Math.cos(r) * .18: Math.cos(r) * u))
  }
  for (const s of buhar) {
    s.visible = !!o;
    if (!o) continue;
    const u = s.userData;
    u.l = (u.l + dt * .45) % 1;
    const r = benchR(o), k = u.l;
    s.position.set(o.x + .5 + Math.cos(r) * .2 + Math.sin(k * 5 + u.l) * .05, .85 + k * .75,
      o.y + .5 - Math.sin(r) * .2);
    s.scale.setScalar(.12 + k * .4);
    s.material.opacity = Math.sin(k * 3.14) * .3;
    s.material.color.setRGB(.8, .8, .78)
  }
  if (o && EV('cizir', dt, .9)) snd('cizir', mid(o), .8)
}
/* ==== posta kutusu: evin önünde hazır durur. Yeni haber yazmak için POSTA listesinin başına bir satır eklenir ==== */
const POSTA = [{id: 'g5',
  tr: '23 Aralık', h: 'Güncelleme: yol yenilendi',
  t: ['Yolun iki yanına harap villalar ve terk edilmiş bir benzinlik geldi. İçlerine girilebiliyor.',
    'Kampta ilk silahını buluyorsun. İlk zombi seni arabanın arkasında karşılıyor.']},
  {id: 'g4', tr: '23 Aralık', h: 'Güncelleme: giriş yolu',
    t: ['İstasyondan ilk kez yukarı çıkınca artık yolu yürüyüp arsana kendin varıyorsun.',
      'Yeniden oynamak istersen Ayarlar içinde düğmesi var.']},
  {id: 'g3', tr: '23 Aralık', h: 'Araştırma kağıdı geldi',
    t: ['Mavi kağıtları dolap, sandık ve ofislerden topla, araştırma masasında kilit açmak için kullan.',
      'Planını bulamadığın silahın kendisini bulursan masada parçalayıp planı yerine kullanabilirsin.']},
  {id: 'g2', tr: '23 Aralık', h: 'Güncelleme: araştırma masası',
    t: ['Araştırma masasının yanına gidip Araştır düğmesine bas. Kilitler yukarıdan aşağı sırayla açılır.',
      'Kilitler Araştırma kağıdıyla açılır. İyi eşyalar için dışarıda planını da bulman gerekir.',
      'Malzeme tezgahı artık çalışıyor, kalas, vida ve ip gibi malzemeler orada üretilir.']},
  {id: 'g1', tr: '23 Aralık', h: 'Güncelleme: ev geliştirmeleri',
    t: ['Yeni yapılar geldi: çit kapısı, dikenli tel, ocak, sera, yağmur varili, tavuk kümesi, halı, lamba, perde ve tablo.',
      'Nadiren yağmur yağar. Yağmur tarlaları sular, varili doldurur.']}];
const posD = id => (S.pk = S.pk || {})[id] || 0,
  posYeni = () => POSTA.filter(m => !(posD(m.id) & 1) || m.ver && !(posD(m.id) & 2)).length;
function posKur() {
  if (G.cells.some(e => e && e.t == 'posta')) return;
  for (let d = 0; d < 9; d++) for (let x = 26 - d; x <= 26 + d; x++) for (let y = 27 - d; y <= 27 + d; y++) {
    if (Math.max(Math.abs(x - 26), Math.abs(y - 27)) != d || x < 3 || y < 3 || x > G.w - 4 || y > G.h - 4) continue;
    let ok = 1;
    for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) {
      const c = at(x + a, y + b);
      if (c && (c.t != 'cali' || !a && !b) || S.fl[(x + a) + ',' + (y + b)]) ok = 0
    }
    if (ok) {bld(x, y, 'posta', 1, 'me').r = 0; return }
  }
}
function posAc(id) {
  const m = POSTA.find(q => q.id == id);
  if (!m) return panel('<h2>Posta kutusu</h2>' + POSTA.map(q => {
    const d = posD(q.id);
    return item((d & 1 ? '': '<i class="yeni"></i>') + q.h,
      q.tr + (q.ver ? d & 2 ? ', hediyesi alındı': ', içinde hediye var': ''), 'pos:' + q.id, 'Oku', true,
      d & 1 ? '': 'hot')
  }).join('') + '<div class="item"><button data-a="close">Kapat</button></div>');
  S.pk[m.id] = posD(m.id) | 1;
  save();
  const al = S.pk[m.id] & 2;
  panel(`<h2>${m.h}</h2><p class="ptar">${m.tr}</p>${m.t.map(q=>`<p>${q}</p>`).join('')}` +
    (m.ver ?
      `<div class="phed">${Object.entries(m.ver).map(([k,n])=>`<span>${icon(k)}<b>${n}</b>${IT[k].n}</span>`).join('')}</div>`:
      '') +
    `<div class="row"><button data-a="pos">Geri</button>${m.ver?`<button data-a="posal:${m.id}" class="hot" ${al?'disabled':''}>${al?'Hediye alındı':'Hediyeyi al'}</button>`:''}</div>`)
}
/* hediye çantaya, sığmayan sandığa girer; ikisi de doluysa hiçbiri verilmez */
function posAl(id) {
  const m = POSTA.find(q => q.id == id);
  if (!m || !m.ver || posD(id) & 2) return;
  const v = [];
  for (const k in m.ver) {
    const n = give(k, m.ver[k]);
    v.push([k, n]);
    if (n < m.ver[k]) {
      for (const [q, a]of v) geriAl(q, a);
      close();
      return say('Hediye için yerin yok. Önce sandığında yer aç.', 3)
    }
  }
  S.pk[id] = posD(id) | 2;
  snd('koy');
  save();
  hud();
  posAc(id)
}
function geriAl(k, n) {
  for (const b of[S.bag, S.store]) {
    const a = Math.min(n, cnt(b, k));
    if (a > 0) {rem(b, k, a); n -= a}
  }
}
function posIsaret() {
  if (G.kind != 'home' || build || !posYeni()) return;
  const e = G.cells.find(q => q && q.t == 'posta');
  if (!e) return;
  const p = proj(cx(e), 1.5, cy(e)), y = p.y - 10 + Math.sin(time * 3) * 3;
  c.fillStyle = '#160e18';
  c.beginPath();
  c.roundRect(p.x - 15, y - 11, 30, 21, 4);
  c.fill();
  c.fillStyle = '#f0e6c8';
  c.beginPath();
  c.roundRect(p.x - 13, y - 9, 26, 17, 2);
  c.fill();
  c.strokeStyle = '#7a2f22';
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(p.x - 12, y - 8);
  c.lineTo(p.x, y + 1);
  c.lineTo(p.x + 12, y - 8);
  c.stroke()
}
