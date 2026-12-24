/* KONU: Kayıt (S), sahne (G), oyuncu (P) ve diğer ortak değişkenler */
const fresh = () =>
  ({stash: {wood: 44, stone: 14, metal: 0, cloth: 9, food: 4}, melee: 0, gun: 0, ammo: 0, band: 2, pick: 0, cap: 0,
    def: 0, trips: 0, step: 0, home: starter(), v: 2, mal: 1, kgt: 1, acl: 1, sif: SIF});
const SIF = 2;
function starter() {
  const o = [], put = (x, y, t) => o.push({x, y, t, lv: 1, hp: DEF[t].hp[0]});
  for (let x = 8; x <= 15; x++)
    for (let y = 6; y <= 11; y++)
      if (x == 8 || x == 15 || y == 6 || y == 11) put(x, y, x == 12 && y == 11 ? 'door': 'wall');
  put(10, 8, 'chest');
  return o
}
let S, G, P, F = [], paused = false, build = null, tool = 'wall', W = 0, H = 0, Z = 1, cam = {x: 0, y: 0}, shake = 0,
  time = 0, msgT = 0, stick = {x: 0, y: 0}, atkHeld = false, keys = {}, useGun = 0;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const cv = $('cv'), c = cv.getContext('2d'), ground = document.createElement('canvas'), gc = ground.getContext('2d');
