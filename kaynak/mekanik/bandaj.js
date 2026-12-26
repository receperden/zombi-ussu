/* KONU: Bandaj sarma: süre, iptal ve sarma hareketi. Can ancak sarma bitince gelir */
/* SARS: eşya: kaç saniye sürer. Bot oyuncular da bandajı aynı sürede sarar.
   Sararken yavaş yürünür, koşulmaz. Vurmak ya da yara almak yarıda keser; bandaj ancak bitince harcanır */
const SARS = {band: 2.5, ilkyardim: 4};
let sarOk = 0;
function sarBas(k, b) {
  if (P.sar || P.vl || build) return false;
  if (inv) closeInv();
  G.act = P.auto = P.rl = P.olt = null;
  P.sar = {k, b, t: 0, d: SARS[k], g: G};
  snd('sargi');
  return false
}
function sarKes(y) {
  if (!P.sar) return;
  P.sar = null;
  if (y) say(y, 2)
}
function sarTik(dt) {
  const q = P.sar;
  if (!q) return;
  if (q.g != G || P.hp <= 0 || P.down > 0 || P.vl || P.chop || P.auto || G.act || inv || build) return sarKes();
  if (EV('sar', dt, .8)) snd('sargi', null, .6);
  if ((q.t += dt) < q.d) return;
  P.sar = null;
  sarOk = 1;
  useItem(q.k, q.b);
  sarOk = 0;
  save();
  hud()
}
/* sol kol önde durur, sağ el kolun çevresinde döner. u.siz bot oyuncularda */
LIB.sargiK = [geoM(new THREE.CylinderGeometry(.047, .043, 1, 10), MS({color: hx('#c9c1ae'), roughness: .95}))];
LIB.sargi = [geoM(new THREE.CylinderGeometry(.036, .036, .07, 10), MS({color: hx('#d2cab8'), roughness: .95}))];
const sarDur = u => u == P ? P.sar: u.srg && !u.kp ? {t: u.srg.t, d: SARS.band}: null,
  srM = new THREE.Matrix4(), srY = new V3(0, 1, 0), srA = new V3(), srB = new V3(), srQ = new THREE.Quaternion(), srS = new V3();
function sarPoz(q) {
  const k = ss(clamp(q.t / .3, 0, 1)) * ss(clamp((q.d - q.t) / .25, 0, 1)), a = q.t * 8.5;
  spin(SP2, AX, .1 * k);
  spin(NECK, AX, .22 * k);
  spin(HEAD, AX, .2 * k);
  wP.copy(GP[NECK]);
  wP.x -= .05;
  wP.y -= .27;
  wP.z += .33;
  wP.lerp(GP[9], 1 - k);
  ik(7, wP, poleL);
  srA.copy(GP[8]).lerp(GP[9], .42 + .3 * q.t / q.d);
  wP.set(srA.x - .03, srA.y + Math.sin(a) * .085, srA.z + .02 + Math.cos(a) * .085).lerp(GP[13], 1 - k);
  ik(11, wP, poleR)
}
function sarCiz(q) {
  const f = clamp(q.t / q.d, 0, 1);
  srA.copy(GP[9]).sub(GP[8]);
  const L = srA.length();
  srQ.setFromUnitVectors(srY, srA.normalize());
  const h = Math.max(.02, L * .5 * f);
  srB.copy(GP[8]).addScaledVector(srA, L * .36 + h / 2);
  putM('sargiK', mD.multiplyMatrices(mU, srM.compose(srB, srQ, srS.set(1, h, 1))));
  srB.copy(GP[13]).addScaledVector(srA, .03);
  srB.y -= .05;
  putM('sargi', mD.multiplyMatrices(mU, srM.compose(srB, srQ, srS.set(1, 1, 1))))
}
