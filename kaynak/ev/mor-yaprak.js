/* KONU: Mor yaprağın düşen satış fiyatı */
/* Yalnız serada yetişir, metroda Mümtaz alır. Uydurma bir bitkidir, gerçek bir otun adı ya da resmi kullanılmaz */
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
