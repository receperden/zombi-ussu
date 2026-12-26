/* KONU: Deneme evi: ayrı kayıtlı hazır ev, "Malzeme ver" düğmesi, deri işlerini açıp kapama */
/* ==== deri işleri: DERI 0 iken yalnız deneme evinde açılır, çıkınca geri kapanır ==== */
const DRC = [{k: 'deldiven', t: 2, c: {deri: 2, iplik: 3}, s: 'Kalın deri, ellerin artık yara içinde kalmaz.'},
    {k: 'cizme', t: 2, c: {deri: 3, iplik: 4}, s: 'Bileği saran sağlam bir çift çizme.'},
    {k: 'ceket', t: 2, c: {deri: 6, iplik: 8}, s: 'Isırığı tutar, seni yavaşlatmaz.'},
    {k: 'packd', t: 2, c: {deri: 8, iplik: 8, ip: 1}, s: 'Kalın deriden, tokalı ve ferah.'}],
  DRG = {tabak: 'ocak', deldiven: 'belt', cizme: 'deldiven', ceket: 'cizme', packd: 'ceket'}, DRE = {};
let deriA = 0;
function deriAc(v) {
  if (!!v == !!deriA) return;
  deriA = v ? 1: 0;
  document.body.classList.toggle('deri', !!v);
  const Z = CATS.find(c => c[0] == 'Tezgahlar')[1];
  if (!v) {
    for (const r of DRC) REC.splice(REC.indexOf(r), 1);
    Z.splice(Z.indexOf('tabak'), 1);
    for (const k in DRG) {
      const l = AGN[k].u.a;
      l.splice(l.indexOf(AGN[k]), 1)
    }
    for (const k in DRG) delete AGN[k];
    for (const s of['e', 'f']) {delete SLOT[s]; $('sl-' + s).remove()}
    Object.assign(EKL, DRE);
    return
  }
  for (const r of DRC) {
    REC.push(r);
    STAT[r.k] = STAT[r.k] || (() => [['+1', IT[r.k].n]])
  }
  Z.splice(Z.indexOf('pres') + 1, 0, 'tabak');
  for (const k in DRG) {
    const u = AGN[DRG[k]], n = AGN[k] = {k, a: [], s: u.s, u, d: u.d + 1, c: {akagit: u.d + 1}};
    u.a.push(n)
  }
  SLOT.e = ['Eldiven', 0, 'deldiven'];
  SLOT.f = ['Çizme', 0, 'cizme'];
  for (const s of['e', 'f']) {
    const d = document.createElement('div');
    d.className = 'slot';
    d.id = 'sl-' + s;
    $('sl-w').after(d)
  }
  DRE.pig = EKL.pig;
  DRE.dog = EKL.dog;
  EKL.pig = [['hderi', 1, 2, 1]];
  EKL.dog = [['hderi', 1, 1, .7]]
}
if (DERI) deriAc(1);

/* ==== deneme evi: S yerine ayrı bir kayıt konur (S.dev, KEY + '-deneme'). Asıl kayıt DEVA'da bekler, çıkınca aynen döner ==== */
const DEVK = KEY + '-deneme';
let DEVA = null;
/* [ne, x, y, yön]; sırtları duvara dayalı. msandik sırası DVMZ ile aynı */
const DVE = [['malz', 18, 15, 0], ['bench', 21, 15, 0], ['arma', 23, 15, 0], ['pres', 26, 15, 0], ['eritme', 28, 15, 0],
  ['tabak', 31, 15, 0], ['ocak', 18, 18, 1], ['chest', 18, 20, 1],
  ['msandik', 31, 18, 3], ['msandik', 31, 19, 3], ['msandik', 31, 20, 3], ['msandik', 31, 21, 3],
  ['kumes', 35, 23, 0], ['varil', 34, 20, 0], ...[36, 37, 38].flatMap(x => [['tarla', x, 17], ['tarla', x, 19]])];
/* sandıklara konacaklar: tarif ve yapı bedellerinden kendiliğinden çıkar, en büyük bedelin beş katı kadar */
const DVMZ = (() => {
  const M = {}, ek = (c, z = 5) => {for (const k in c) M[k] = Math.max(M[k] || 10, c[k] * z)};
  let L = null;
  return () => {
    if (L) return L;
    for (const r of[...REC, ...DRC]) ek(r.c);
    for (const k in DEF) if (k != 'turret') DEF[k].cost.forEach(c => ek(c));
    for (const m in ERM) for (const t of Object.values(ERM[m].T)) ek({[t.g]: t.o * ERN}, 2);
    /* üretilen silah, giysi ve çantalar verilmez: onları sen yaparsın */
    for (const k in M) if (IT[k].eq || SIL(k) || MEL.includes(k) || k == 'band') delete M[k];
    Object.assign(M, {wood: 240, stone: 160, metal: 200, cloth: 120, hderi: 20, akagit: 60});
    const ANAM = ['wood', 'stone', 'metal', 'cloth'], ZEN = ['bronz', 'demir', 'gumus', 'altin', 'kbronz', 'kdemir', 'kgumus', 'kaltin', 'kcam', 'cam', 'hkagit', 'akagit', 'hderi', 'deri'],
      PLN = Object.values(AGN).filter(n => n.p).map(n => ['pl_' + n.k, 1]);
    return L = [ANAM.map(k => [k, M[k]]), Object.keys(M).filter(k => !ANAM.includes(k) && !ZEN.includes(k)).map(k => [k, M[k]]),
      [...ZEN.map(k => [k, M[k]]), ...PLN],
      [...SEBK.map(k => ['t' + k, 10]), ...[...new Set(YEMK.flatMap(k => Object.keys(YEM[k].c)))].map(k => [k, 8]), ['ksu', 2], ['water', 2], ['agri', 5]]]
  }
})();
const devK = () => G.cells.filter(e => e && e.t == 'msandik' && !e.nat && !e.of && e.box).map(e => e.box);
/* eksilenleri tamamlar; sığmayan adedi döndürür */
function devMal() {
  const B = devK();
  let az = 0;
  DVMZ().forEach((l, i) => {
    for (const [k, h]of l) {
      if (k.startsWith('pl_') && agAcik(k.slice(3))) continue;
      let n = Math.ceil(h) - total(k);
      for (const b of[B[i], ...B, S.store]) if (b && n > 0) n -= add(b, k, n, SISE(k) ? 1: undefined);
      if (n > 0) az += n
    }
  });
  return az
}
/* kazmaları denemek için evin sağında bakır, demir, gümüş ve altın kayası; "Malzeme ver" kırılanları geri getirir */
const DVMD = [['bronz', 35, 27], ['demir', 38, 27], ['gumus', 41, 27], ['altin', 44, 27]];
function devMaden() {
  for (const [mn, x, y]of DVMD) {
    const e = at(x, y);
    if (e && (!e.nat || e.of)) continue;
    if (e && e.t == 'ore') {e.n = 4; continue}
    set(x, y, null);
    Object.assign(nat(x, y, 'ore', 4), {mn});
    for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) {
      const q = at(x + a, y + b);
      if (q && q != at(x, y) && q.nat && !q.of) set(x + a, y + b, null)
    }
  }
  G.field = null
}
function devVer() {
  devMaden();
  const n = devMal();
  save();
  hud();
  snd('koy');
  say(n ? 'Malzeme verildi ama sandıklar doldu, biraz yer aç.': 'Bütün malzemeler tamamlandı. Hepsi metal sandıklarda.', 3)
}
/* fırın, pres, tabaklama, ocak, tarla, varil ve kümes dk dakika ileri gider */
function devIleri(dk) {
  const d = dk * 6e4;
  for (const e of G.cells) if (e && !e.nat && !e.of) {
    if (e.oc && e.oc.T) e.oc.T -= d;
    if (e.ek && e.ek.T) e.ek.T -= d;
    if (e.sT) e.sT -= d;
    if (e.yT) e.yT -= d
  }
  if (S.yem) S.yem.t -= d;
  save();
  hud()
}
function devYeni() {
  const o = bind(fresh()), E = [], F = {}, ek = (x, y, t, q) => E.push({x, y, t, lv: 1, hp: DEF[t].hp[0], ...q});
  for (let x = 17; x < 33; x++) for (let y = 14; y < 26; y++)
    if (x == 17 || x == 32 || y == 14 || y == 25) {
      if (x == 24 && y == 25) ek(x, y, 'door'); else ek(x, y, 'wall', {lv: 2, hp: DEF.wall.hp[1], ...(y == 25 && (x == 20 || x == 29) ? {pn: 1}: {})})
    } else F[x + ',' + y] = 1;
  for (const [t, x, y, r]of DVE) ek(x, y, t, r == null ? {sr: y == 17 ? 1: 0}: {r});
  const ar = {}, ac = n => {if (n) {ar[n.k] = 1; ac(n.u)}};
  for (const [t]of DVE) if (t != 'msandik') ac(AGN[t]);
  ac(AGN.sera);
  Object.assign(o, {dev: 1, home: E, fl: F, gol: [12, 20], yb: 1, ar, ek3: 1, eg: Object.fromEntries(EGR.map(g => [g[0], 1]))});
  Object.assign(o.mt, {gir: 1, bas: 9, mak: 1, lok: 1, rev: 1, ilk: 1});
  delete o.nat;
  return o
}
/* S'yi değiştirip evi kurar; arada kayıt yazılmasın diye tek adımda olur */
function devKur(yeni) {
  let o = null;
  if (!yeni) try {o = JSON.parse(localStorage.getItem(DEVK))} catch(e) {}
  const a = DEVA;
  polCik();
  deriAc(1);
  S = o && o.dev && o.home ? bind(o): devYeni();
  for (const k of['efz', 'ttk', 'bko']) S[k] = a[k];
  scene('home');
  devMal();
  save()
}
async function devGit() {
  if (PER || S.dev) return;
  close();
  anaKapa();
  polCik();
  save();
  DEVA = S;
  await perdeyle('Deneme evi hazırlanıyor…', async() => devKur());
  hud();
  say('Deneme evi. Asıl oyunun ayrı kayıtlı, burada yaptıkların onu değiştirmez.', 6)
}
async function devSifir() {
  if (PER || !S.dev) return;
  close();
  await perdeyle('Deneme evi hazırlanıyor…', async() => devKur(1));
  hud()
}
async function devCik() {
  if (PER || !S.dev) return;
  close();
  save();
  await perdeyle('Oyununa dönülüyor…', async() => {
    if (DEVA.yer && DEVA.yer.k == 'avm') await av2Yukle();
    S = DEVA;
    DEVA = null;
    deriAc(DERI);
    yerBasla();
    save()
  });
  hud();
  if (!S.mt.gir) anaAc()
}
const devAyar = () => !S.dev ? item('Deneme evi', 'Yeni tezgahların hepsi kurulu, malzeme sınırsız. Asıl oyununa dokunmaz', 'devg', 'Git'):
  item('Beklemeleri geç', 'Fırın, pres, tabaklama ve sera 10 dakika ileri gider', 'devz', 'Geç', G.kind == 'home') +
  item('Yetenekleri yükselt', 'Altı yeteneğin hepsi bir seviye artar, yalnız deneme evinde', 'devy', '+1') +
  item('Deneme evini sıfırla', 'Ev ilk hâline döner, araştırmalar kilitlenir', 'devs', 'Sıfırla') +
  item('Deneme evinden çık', 'Asıl oyunun kaldığı yerden devam eder', 'devc', 'Çık');
/* ayar düğmeleri; iş yapıldıysa 1 */
function devTik(a) {
  if (a == 'devg') devGit(); else if (a == 'devs') devSifir(); else if (a == 'devc') devCik(); else if (a == 'devz') {
    devIleri(10);
    close();
    say('10 dakika geçti.')
  } else if (a == 'devy') {
    if (!S.dev) return 1;
    S.yt = S.yt || {};
    for (const k in YTN) S.yt[k] = [Math.min(YTM, yetS(k) + 1), 0];
    save();
    close();
    say(`Bütün yetenekler ${yetS('odun')}. seviyede.`)
  } else return 0;
  return 1
}
{
  const b = $('bFen').cloneNode(false);
  b.id = 'bMlz';
  b.hidden = true;
  b.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M3 8l9-5 9 5v9l-9 5-9-5z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 8v8M8 12h8" stroke="currentColor" stroke-width="2.2"/></svg><span>Malzeme ver</span>';
  $('bFen').after(b);
  b.onclick = () => {
    b.blur();
    if (!PER && !kon && !tic && S.dev && G.kind == 'home') devVer()
  }
}
