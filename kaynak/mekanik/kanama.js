/* KONU: Kanama: bandaj sarana kadar can azalır */
/* KANA: [kaç saniyede 1 can gider, kanama kaç canda durur] */
const KANA = [2, 10], KANB = ['band', 'ilkyardim'];
let kanT = 0, kanD = 0;
/* yara alınca kanama başlayabilir: ağır vuruş ve mermi daha çok, zırh azaltır. y: hasarın maviyi geçip cana inen payı (0-1) */
function kana(d, o, y = 1) {
  if (S.kn || P.hp <= 0) return;
  const p = o && o.t == 'p' ? .7: d >= 20 ? .45: o && o.t == 'm' ? .3: .2;
  if (R() > p * (1 - armor()) * y) return;
  S.kn = 1;
  kanT = KANA[0];
  snd('splat', null, .8);
  say(phone ? 'Kanıyorsun! Bandaj sar.': 'Kanıyorsun! Bandaj sar (H).', 4)
}
function kanTik(dt) {
  if (!S.kn || P.hp <= 0 || P.down > 0 || G.met) return;
  if ((kanD -= dt) <= 0) {kanD = P.run ? .28: .55; leke(P.x + rnd(-6, 6), P.y + rnd(-6, 6), rnd(.1, .24))}
  if ((kanT -= dt) > 0) return;
  kanT = KANA[0];
  if (P.hp > KANA[1]) P.hp = Math.max(KANA[1], P.hp - 1)
}
/* bandaj ya da ilk yardım çantası */
function kanDur() {
  if (!S.kn) return;
  S.kn = 0;
  float(P.x, P.y - 62, 'Kanama durdu', '#c5ec84')
}
