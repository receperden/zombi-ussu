/* KONU: Hangi dolaptan ne çıkar, ne kadar çıkar */
/* ganimet */
const GNM = {metal: [1.25, 1], wood: [.6, 1], stone: [.6, 1], cloth: [.5, .9], civi: [.5, .8],
  vida: [.5, .8], iplik: [.6, .8], hurda: [1, 1], tel: [.7, .8], kalas: [.7, .8], carsaf: [1, .6], deri: [.7, .8],
  food: [.5, .35], water: [.5, .3], fasulye: [.6, .4], ton: [.6, .4], makarna: [1, .4], ekmek: [1, .4],
  cips: [.6, .45], cikolata: [1, .45], gazoz: [.6, .4], enerji: [1, .5], meyve: [1, .4]},
  /* bir kutudan en çok bu kadar çeşit malzeme ve yiyecek çıkar */
  GNC = b => {
  const m = b.w > 5 ? 5: 3, az = [...new Set(b.i.map(o => o.k))].filter(k => GNM[k]);
  while (az.length &&
    new Set(b.i.map(o => o.k)).size >
      m) {const k = az.splice(R() * az.length | 0, 1)[0]; b.i = b.i.filter(o => o.k != k)}
};
function loot(t, lv = 1) {
  const b = t == 'chest' ? mkbox(6, 4): t == 'shelf' ? mkbox(5, 2): mkbox(4, 3), p = (k, n, c = 1) => {
    const g = GNM[k];
    if (R() >= c * (g ? g[1]: 1) || n < 1) return;
    if (g) n = Math.max(k == 'food' || k == 'water' ? 1: 0, Math.floor(n * g[0] + R()));
    if (n >= 1) add(b, k, n)
  }, r = n => R() * n | 0;
  if (t == 'chest') {
    p('metal', 5 + lv * 3 + r(3));
    p('wood', 3 + lv * 2 + r(3));
    p('cloth', 2 + lv + r(3));
    p('stone', 2 + lv * 2 + r(3));
    p('ammo', 4 * lv + r(8));
    p('band', 1 + r(2), .45);
    p('food', 1 + r(2), .4);
    p('water', 1 + r(2), .45);
    p('pistol', 1, .14 * lv);
    p('smg', 1, .02 * (lv - 1));
    p('helmet', 1, .1 * lv);
    p('vest', 1, .06 * lv);
    p('belt', 1, .12)
  } else if (t == 'ucuz') {
    p('wood', 1 + r(3), .5);
    p('stone', 1 + r(3), .4);
    p('cloth', 1 + r(2), .4);
    p('hurda', 1, .25);
    p('iplik', 1 + r(2), .2);
    if (!b.i.length) add(b, R() < .5 ? 'wood': 'stone', 1)
  } else if (t == 'crate' && G && G.avm) {
    p('wood', 2 + r(3), .3);
    p('stone', 2 + r(3), .2);
    p('metal', 1 + r(3), .4);
    p('cloth', 1 + r(2), .4);
    p('pick', 1, .05);
    p('ammo', 5 + r(4), .07);
    p('water', 1, .12);
    p('band', 1, .07)
  } else if (t == 'crate') {
    p('wood', 2 + r(4), .6);
    p('stone', 2 + r(3), .35);
    p('metal', 3 + r(3));
    p('cloth', 2);
    p('pick', 1, .3);
    p('ammo', 6 + r(5), .25);
    p('water', 1, .3);
    p('band', 1, .15)
  } else if (t == 'shelf') {
    p(R() < .5 ? 'food': 'cloth', 2 + r(2));
    p('metal', 2, .35);
    p('water', 1 + r(2), .5);
    p('band', 1, .15)
  } else if (t == 'guard') {
    p('ammo', 5 + r(8));
    p('band', 1, .35);
    p('food', 1, .3);
    p('water', 1, .35);
    p('pistol', 1, .2);
    p('helmet', 1, .12);
    p('vest', 1, .08);
    p('kz1', 1, .1);
    p('kz3', 1, .02);
    p('kz4', 1, .005)
  } else if (t == 'raider') {
    p('ammo', 6 + r(10));
    p('metal', 2 + r(3), .5);
    p('band', 1, .25);
    p('smg', 1, .02);
    p('helmet', 1, .08);
    p('pants', 1, .08);
    p('kz1', 1, .06)
  }
    else if (cityLoot(t, p, r)) cityLoot(t, p, r)();
      else if (t == 'pig') {p('meat', 3 + r(3)); p('cloth', 1, .5)} else if (t == 'dog') p('meat', 1, .8); else {
    p(R() < .6 ? 'cloth': 'food', t == 'tank' ? 3: 1, t == 'tank' ? 1: .45);
    p('ammo', 2 + r(4), t == 'tank' ? .8: .25);
    p('metal', 1 + r(2), .15);
    p('water', 1, .1)
  }
  if (t != 'ucuz') {ekLoot(t, p, r); planAt(t, p)}
  GNC(b);
  for (const o of b.i) if (OZEL(o.k)) o.su = lootW(o.k);
  for (const o of b.i) {
    o.q = 1;
    for (let i = 0; i < 20; i++) {
      const r2 = R() < .3 && IT[o.k].w != IT[o.k].h ? 1: 0, x = r(b.w), y = r(b.h);
      if (fits(b, o.k, x, y, r2, o)) {
        o.x = x;
        o.y = y;
        o.r = r2;
        break
      }
    }
  }
  return b
}
