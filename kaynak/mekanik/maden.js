/* KONU: Mineraller (bakır, demir, altın), hangi haritada kaç tane çıktığı ve külçe yapan eritme fırını */
/* ad: düğmede yazan, renk: kıvılcım, son: kaya bitince çıkan. az: her vuruşta taş verir, mineral yalnız sonunda çıkar */
const MINR = {bronz: {ad: 'Bakırı kır', renk: '#d98a4a', son: 2}, demir: {ad: 'Demiri kır', renk: '#c9d0d6', son: 2},
  altin: {ad: 'Altını kır', renk: '#ffd45a', son: 2, az: 1}};
/* haritadaki sıradan kayalardan bu kadarı mineralli olur. MADEN (temel/ayarlar.js) 0 iken
   mineraller ve fırın yalnız Eşya sergisinde; 1 yapınca kayalar, inşa ve araştırma birlikte açılır */
const MINS = MADEN ? {city: {demir: 5, bronz: 4, altin: 1}}: {};
function madenKur(kind) {
  const L = G.cells.filter(e => e && e.nat && e.t == 'rock' && !e.of);
  for (const k in MINS[kind]) for (let i = 0; i < MINS[kind][k] && L.length; i++) {
    const e = L.splice(R() * L.length | 0, 1)[0];
    e.t = 'ore';
    e.mn = k
  }
}
/* ==== eritme fırını: ERO ham maden 1 külçe olur, bir seferde en çok ERN külçe, külçe başına ERS saniye.
   e.oc = {k: 'kbronz' | 'kdemir' | 'kaltin', n, T} ==== */
const ERO = 2, ERN = 5, ERS = 60, ERC = {wood: 2};
const erKal = e => Math.ceil(e.oc.n * ERS - (ZMN() - e.oc.T) / 1e3), erHal = e => !e.oc ? '': erKal(e) > 0 ? 'is': 'hazir',
  erSure = e => {const s = erKal(e); return s > 59 ? Math.ceil(s / 60) + ' dakika': s + ' saniye'},
  erYazi = e => ({'': 'Maden erit', is: 'Eriyor, ' + (e.oc ? erSure(e): ''), hazir: 'Külçeleri al'})[erHal(e)],
  erAdet = k => Math.min(ERN, total(k) / ERO | 0);
function erAc(e) {
  toh = e;
  $('tohm').innerHTML = '<h4>Ne eritelim?<button data-k="" aria-label="Kapat">✕</button></h4><div class="ock">' + Object.keys(MINR).map(k => {
    const n = erAdet(k), v = total(k);
    return `<button data-k="${k}" ${n && can(ERC) ? '': 'disabled'}>${icon('k' + k)}<b>${n || 1} ${IT['k' + k].n.toLocaleLowerCase('tr')}</b><small>${(n || 1) * ERO} ${IT[k].n.toLocaleLowerCase('tr')}, sende ${v}</small></button>`
  }).join('') + `</div><p>Her seferinde ${ERC.wood} odun yakar</p>`;
  $('tohm').hidden = false
}
function erKoy(e, k) {
  const n = MINR[k] ? erAdet(k): 0;
  if (erHal(e) || !n || !can(ERC)) return;
  pay({[k]: n * ERO, ...ERC});
  e.oc = {k: 'k' + k, n, T: ZMN()};
  snd('koy', mid(e));
  say(`${IT[k].n} eriyor, ${erSure(e)} sonra hazır.`);
  save();
  hud()
}
function erKul(e) {
  const h = erHal(e);
  if (!h) return erAc(e);
  const k = e.oc.k, ad = IT[k].n.toLocaleLowerCase('tr');
  if (h == 'is') return say(`${e.oc.n} ${ad} eriyor, ${erSure(e)} kaldı.`);
  const n = give(k, e.oc.n);
  if (!n) return say('Koyacak yerin yok.');
  e.oc.n -= n;
  /* kalan külçeler hazır bekler */
  e.oc.T = 0;
  if (e.oc.n < 1) e.oc = null;
  snd('koy');
  float(cx(e), cy(e) - 26, `+${n} ${ad}`, '#c5ec84');
  save();
  hud()
}
