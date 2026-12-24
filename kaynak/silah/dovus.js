/* KONU: Vuruşun etkisi: zombinin sendelemesi, bacaktan vurma, itme */
/* sendelemek için biriken hasar eşiği ve sendeleme süresi (sn) */
const SENE = {walker: [38, .62], runner: [26, .52], tank: [140, .7]},
  /* merminin bacağa gelme olasılığı: ayakta, eğilerek; bacağından vurulanın hız çarpanı */
  BCO = [.16, .28], BCK = {walker: .5, runner: .38, tank: .7}, BCKU = {};
for (const k in BCK) BCKU[k] = {...UNIT[k], sp: UNIT[k].sp * BCK[k]};
/* geriye savrulur, vuruşu yarım kalır; hemen ardından ikinci kez zor sendeler */
function sendele(u, sn, a, hiz) {
  if (u.vl) return;
  u.sen = {t: time, d: sn, a, y: R() < .5 ? -1: 1};
  u.sk = Math.max(u.sk || 0, sn);
  u.skT = time;
  u.pd = null;
  u.scr = 0;
  u.cd = Math.max(u.cd || 0, sn * .5);
  u.kb = {x: Math.sin(a) * hiz, y: Math.cos(a) * hiz};
  u.seb = time + sn + 1;
  u.ses = 0
}
/* hurt her isabette çağırır: d hasar, o vuruş bilgisi, kf kafadan mı */
function dovusEt(u, d, o, kf) {
  const q = SENE[u.type];
  if (!q || u.side != 'zed' || !o || u.hp <= 0) return;
  u.ses = Math.max(0, (u.ses || 0) - (time - (u.set0 ?? time)) * 20);
  u.set0 = time;
  u.ses += d * (kf ? 1.5: 1) * (o.t == 's' ? 1.3: 1) * (time < (u.seb || 0) ? .3: 1);
  if (u.ses >= q[0]) sendele(u, q[1], o.a,
    u.type == 'tank' ? 170: o.kb != null && o.kb < 15 ? 130: 300 + Math.min(260, d * 3.4));
  if (!u.bck && !kf && o.t == 'm' && R() < BCO[o.by && o.by.cr ? 1: 0]) {
    u.bck = 1;
    if (!o.by || o.by == P) float(u.x, u.y - 44, 'Bacağından', '#ffb27a')
  }
}
/* itme: önündeki en çok üç kişiyi geri iter, can almaz */
const ITS = 1.1, itOl = () => !(P.itT != null && time - P.itT < ITS && time >= P.itT) && !P.tired;
function itme() {
  if (G.met || P.hp <= 0 || P.down > 0 || build || inv || P.vl || P.kp) return;
  if (P.tired) return say('Nefesin yok, itemezsin.', 1.5);
  if (!itOl()) return;
  P.itT = time;
  P.auto = null;
  G.act = null;
  P.rl = null;
  P.cd = Math.max(P.cd, .38);
  P.slow = Math.max(P.slow, .3);
  tire(20);
  facing();
  snd('savur', null, 1.2, .7);
  hark(P.x, P.y, 90, P);
  const L = G.units.filter(v => v != P && v.hp > 0 && !v.vl && !v.kp && hostile('me', v.side)).map(v =>
    [dist(P, v), v]).filter(([d, v]) =>
    d < P.r + v.r + 46 && (d < 22 || Math.abs(wrapA(angTo(P, v) - P.ang)) < .95) && los(P, v)).sort((a, b) => a[0] - b[0]).slice(0, 3);
  if (!L.length) return;
  snd('et', null, 1, .6);
  if (!calm) shake = Math.max(shake, 3);
  for (const [, v]of L) {
    const a = angTo(P, v);
    if (v.type == 'tank') {v.sk = Math.max(v.sk || 0, .16); v.kb = {x: Math.sin(a) * 120, y: Math.cos(a) * 120}}
      else if (SENE[v.type]) {sendele(v, .7, a, 560); v.cd = Math.max(v.cd, .7)}
        else {
      v.sk = Math.max(v.sk || 0, .35);
      v.kb = {x: Math.sin(a) * 420, y: Math.cos(a) * 420};
      v.cd = Math.max(v.cd || 0, .6)
    }
    v.sar = {t: time, a, g: .9, y: R() < .5 ? -1: 1};
    if (v.side == 'zed') alarm(v, P); else if (v.side == 'hay') angry(v);
      else if (v.type == 'solo') ygVur(v, 1, P); else if (UNIT[v.type].rng) wake(v, P, !v.awake)
  }
}
/* çizim: itme hareketinin gücü (0-1) */
const itK = u => {const q = u.itT != null ? time - u.itT: 9; return q < 0 || q > .42 ? 0: Math.sin(Math.min(1, q / .42) **.7 * Math.PI)};
/* çizim: sendelemenin gücü (0-1) */
const senK = u => {
  const s = u.sen, q = s ? time - s.t: 9;
  return q < 0 || !s || q > s.d ? 0: Math.min(1, q / .07) * (1 - (q / s.d) **2)
};
