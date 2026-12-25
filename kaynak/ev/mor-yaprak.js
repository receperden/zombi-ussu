/* KONU: Mor yaprak: kurutma askısı ve düşen satış fiyatı */
/* Yalnız serada yetişir, askıda kurur, metroda Mümtaz alır. Uydurma bir bitkidir, gerçek bir otun adı ya da resmi kullanılmaz */
/* kurutma askısı: oc={k:'kmor', n: kaç yaprak, T: asıldığı an}; oyun kapalıyken de kurur */
const KASN = 8, KASS = 300;
const kasHal = e => !e.oc ? '': ZMN() - e.oc.T < KASS * 1e3 ? 'kur': 'hazir',
  kasDk = e => Math.max(1, Math.ceil((KASS - (ZMN() - e.oc.T) / 1e3) / 60));
function kasYazi(e) {
  const h = kasHal(e);
  return !h ? 'Yaprak as': h == 'kur' ? `Kuruyor, ${kasDk(e)} dk`: `Kuru yaprak al (${e.oc.n})`
}
function kasKul(e) {
  const h = kasHal(e);
  if (h == 'kur') return say(`Yapraklar kuruyor, ${kasDk(e)} dakika kaldı.`);
  if (h) {
    const a = give('kmor', e.oc.n);
    if (!a) return say('Koyacak yerin yok.');
    e.oc.n -= a;
    if (e.oc.n < 1) e.oc = null;
    snd('cali', mid(e), .8, 1.2);
    float(cx(e), cy(e) - 26, `+${a} kuru mor yaprak`, '#c9a2e0')
  } else {
    const n = Math.min(KASN, total('mor'));
    if (!n) return say('Asacak mor yaprağın yok. Serada yetişir.');
    pay({mor: n}, 1);
    e.oc = {k: 'kmor', n, T: ZMN()};
    snd('cali', mid(e), .8, 1.1);
    say(`${n} mor yaprak asıldı, ${KASS / 60} dakikada kurur.`)
  }
  save();
  hud()
}
/* satış: her satılan yaprak fiyatı %4 indirir, en az dörtte birine iner; bir günde tamamen toparlar */
const OTD = .04, OTM = 19, OTG = 864e5;
function otDol() {
  const q = S.mt.ot, t = ZMN();
  return q ? clamp(q.n - Math.max(0, t - q.T) / OTG * OTM, 0, OTM): 0
}
const otF = (k, i = 0) => Math.max(1, Math.round(IT[k].v * Math.max(.25, 1 - OTD * Math.min(OTM, otDol() + i)))),
  otTop = (k, n) => {
    let t = 0;
    for (let i = 0; i < n; i++) t += otF(k, i);
    return t
  };
function otSat(k, n) {
  const t = otTop(k, n);
  S.mt.ot = {n: Math.min(OTM, otDol() + n), T: ZMN()};
  return t
}
