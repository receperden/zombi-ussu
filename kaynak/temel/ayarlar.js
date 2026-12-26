/* KONU: Can, hasar, maliyet ve denge sayıları: duvarlar, birimler, gidilebilen yerler */
/* deri işleri: 0 = yalnız sergide ve deneme evinde, 1 = oyunda (mekanik/deri.js, ev/deneme-evi.js) */
const DERI = 0;
/* eritme fırını: 0 = yalnız sergide, 1 = evde kurulur. Maden kayalarının haritadaki yeri ayrı: mekanik/maden.js MINS */
const MADEN = 1;
const TURRETS = false;
// taretler şimdilik kapalı; true yapınca geri gelir
const DEF = { // inşa edilebilir yapılar
posta: {n: 'Posta kutusu',
  hp: [100], cost: [{wood: 1}]},
  cati: {n: 'Çatı', hp: [1], cost: [{wood: 1}]}, citkapi: {n: 'Çit kapısı', hp: [60], cost: [{wood: 5, metal: 1}]},
  dtelli: {n: 'Dikenli tel', hp: [60], cost: [{wood: 2, metal: 3}]},
  varil: {n: 'Yağmur varili', hp: [90], cost: [{wood: 8, metal: 2, yaprak: 4}]},
  tabak: {n: 'Tabaklama tezgâhı', hp: [100], cost: [{wood: 24, ip: 2}]},
  pres: {n: 'Kağıt presi', hp: [140], cost: [{wood: 14, metal: 12}]},
  eritme: {n: 'Eritme fırını', hp: [160], cost: [{stone: 24, metal: 8}], w2: 1},
  ocak: {n: 'Ocak', hp: [160], cost: [{stone: 12, metal: 4}]},
  kumes: {n: 'Tavuk kümesi', hp: [90], cost: [{wood: 16, metal: 2}], w2: 1},
  sera: {n: 'Sera', hp: [1], cost: [{wood: 2, metal: 3, cam: 3}]}, hali: {n: 'Halı', hp: [1], cost: [{cloth: 3}]},
  lamba: {n: 'Lamba', hp: [30], cost: [{wood: 2, metal: 3}]}, perde: {n: 'Perde', hp: [1], cost: [{cloth: 3}]},
  tablo: {n: 'Tablo', hp: [1], cost: [{wood: 2, cloth: 1}]},
  malz: {n: 'Malzeme tezgahı', hp: [180], cost: [{wood: 14, stone: 6}], w2: 1},
  arma: {n: 'Araştırma masası', hp: [220], cost: [{wood: 20}], w2: 1},
  bench: {n: 'Çalışma masası', hp: [120], cost: [{wood: 12}]},
  wall: {n: 'Duvar', hp: [80, 180, 260, 360], cost: [{wood: 4}, {wood: 8}, {stone: 8}, {stone: 8, metal: 6}],
    ln: ['Çökük tahta duvar', 'Sağlam tahta duvar', 'Taş duvar', 'Beton duvar']},
  fence: {n: 'Çit', hp: [45], cost: [{wood: 2}]}, floor: {n: 'Parke', hp: [1], cost: [{wood: 2}]},
  rack: {n: 'Raf', hp: [90], cost: [{wood: 6, metal: 4}]}, fridge: {n: 'Buzdolabı', hp: [120], cost: [{metal: 14}]},
  ward: {n: 'Dolap', hp: [90], cost: [{wood: 12}]}, bed: {n: 'Yatak', hp: [80], cost: [{wood: 10, cloth: 6}], w2: 1},
  sofa: {n: 'Koltuk', hp: [80], cost: [{wood: 8, cloth: 8}], w2: 1}, table: {n: 'Masa', hp: [60], cost: [{wood: 8}]},
  chair: {n: 'Sandalye', hp: [30], cost: [{wood: 3}]},
  door: {n: 'Kapı', hp: [70, 150, 280], cost: [{wood: 6}, {stone: 6}, {metal: 6}]},
  turret: {n: 'Taret', hp: [80, 140, 220],
    cost: [{metal: 8, wood: 6}, {metal: 10, stone: 6}, {metal: 16, stone: 8}], range: [215, 245, 275],
    dmg: [10, 14, 20], cd: [.8, .6, .45]},
  spike: {n: 'Diken', hp: [60, 120, 200], cost: [{wood: 5}, {wood: 8}, {metal: 4, dtel: 1}], dps: [14, 24, 38]},
  msandik: {n: 'Metal sandık', hp: [340], cost: [{metal: 18}]},
  kitaplik: {n: 'Ahşap kitaplık', hp: [90], cost: [{wood: 14}]},
  mraf: {n: 'Metal raf', hp: [160], cost: [{metal: 12}]}, cop: {n: 'Çöp kutusu', hp: [70], cost: [{metal: 4}]},
  sebil: {n: 'Su sebili', hp: [80], cost: [{metal: 8, wood: 2}]},
  radyo: {n: 'Radyo', hp: [50], cost: [{wood: 4, metal: 6}]},
  pencere: {n: 'Pencere', hp: [80], cost: [{wood: 5, metal: 1}]},
  tarla: {n: 'Sebze tarlası', hp: [60], cost: [{wood: 3, yaprak: 4}]},
  chest: {n: 'Ahşap sandık', hp: [150, 250, 400], cost: [{wood: 10}, {wood: 10, stone: 6}, {metal: 12}]}};
/* zor denge: bedeller tek yerde. Arabalar sökülmediği için metal bedelleri dörtte bir iner */
const MTC = c => c.metal > 4 ? {...c, metal: Math.round(c.metal * .75)}: c;
{
  const B = {citkapi: [{wood: 8, metal: 2}], dtelli: [{wood: 3, metal: 4}], varil: [{wood: 12, metal: 6, yaprak: 4}],
    ocak: [{stone: 20, metal: 8}], kumes: [{wood: 28, metal: 6}], sera: [{wood: 4, metal: 8, cam: 3}],
    hali: [{cloth: 5}], lamba: [{wood: 2, metal: 5}], perde: [{cloth: 4}], tablo: [{wood: 3, cloth: 2}],
    wall: [{wood: 5}, {wood: 12}, {stone: 12}, {stone: 14, metal: 8}], fence: [{wood: 3}], floor: [{wood: 3}],
    pencere: [{wood: 7, metal: 2}], door: [{wood: 8}, {stone: 14}, {metal: 16}], rack: [{wood: 12, metal: 6}],
    fridge: [{metal: 26}], ward: [{wood: 20}], chest: [{wood: 16}, {wood: 16, stone: 12}, {metal: 24}],
    msandik: [{metal: 34}], kitaplik: [{wood: 24}], mraf: [{metal: 24}], cop: [{metal: 8}],
    bed: [{wood: 18, cloth: 12}], sofa: [{wood: 14, cloth: 16}], table: [{wood: 14}], chair: [{wood: 5}],
    spike: [{wood: 7}, {wood: 14}, {metal: 8, dtel: 1}], sebil: [{metal: 22, wood: 4}],
    radyo: [{wood: 6, metal: 14}]};
  for (const k in B) DEF[k].cost = B[k].map(MTC)
}
/* depolar: en, boy, yığın katı, yalnızca alınanlar */
const STO = {rack: {w: 7, h: 4, m: 3},
  fridge: {w: 5, h: 5, m: 3,
    only: ['food', 'water', 'ksu', 'meat', 'fasulye', 'ton', 'makarna', 'ekmek', 'cips', 'cikolata', 'gazoz', 'enerji',
      'meyve', 'domates', 'patates', 'havuc', 'misir', 'yumurta', 'pet', 'kpat', 'kmis', 'omlet', 'corba', 'balik', 'pbalik']},
  ward: {w: 6, h: 4, m: 3}, msandik: {w: 8, h: 6, m: 4}, kitaplik: {w: 6, h: 4, m: 3}, mraf: {w: 8, h: 5, m: 3},
  cop: {w: 5, h: 3, m: 5}},
  D4 = [[1, 0], [0, -1], [-1, 0], [0, 1]], WLV = [1, 3, 4];
/* oyuncunun en çok nefesi ve yenilenme çarpanı */
const STM = 120, STY = 1.38;
const MELEE = [{n: 'Yumruk', d: 8, g: 1}, {n: 'Balta', d: 18, g: 2}, {n: 'Çivili sopa', d: 28, g: 2},
  {n: 'Kazma', d: 16, g: 2}, {n: 'Bıçak', d: 14, g: 1, cd: .27, an: .3, st: 6, sn: 5, rg: 56, kb: 3},
  {n: 'Pala', d: 24, g: 1, cd: .4, an: .38, st: 11}, {n: 'Beyzbol sopası', d: 20, g: 1, kb: 20},
  {n: 'Levye', d: 19, g: 3}, {n: 'Balyoz', d: 46, g: 3, cd: .95, an: .78, st: 24, kb: 26, wl: 3, rg: 74, ses: 'demv'},
  {n: 'Tava', d: 13, g: 1, cd: .42, kb: 24, ses: 'demv', hk: 230}],
  CAP = [20, 32, 48, 40], STEAL = [.25, .18, .1];
const UNIT = {walker: {hp: 45, sp: 55, d: 9, r: 14, wd: .26}, runner: {hp: 28, sp: 150, d: 7, r: 12, wd: .16},
  tank: {hp: 130, sp: 32, d: 24, r: 18, wd: .52}, dog: {hp: 26, sp: 158, d: 6, r: 11},
  pig: {hp: 70, sp: 120, d: 15, r: 15}, raider: {hp: 45, sp: 85, d: 9, r: 14, rng: 230},
  guard: {hp: 55, sp: 85, d: 8, r: 14, rng: 260}, ally: {hp: 90, sp: 125, d: 12, r: 14, rng: 260},
  solo: {hp: 100, sp: 185, d: 0, r: 14, rng: 300}};
// Klan üyeleri: denemede bot. Gerçek oyunda bu liste sunucudan gelen gerçek oyuncular olacak.
const CLAN = [{name: 'Deniz', c: '#3fa7a0'}, {name: 'Ege', c: '#d9a53a'}, {name: 'Mira', c: '#a56cc9'}];
const AVIK = {};
const PLACES = {sergi: {n: 'Eşya sergisi', d: 'Bütün dekorlar yan yana.', w: 60, h: 60, g: '#4a4a47', z: 0,
  mix: ['walker']},
  depo: {n: 'Karanlık depo', d: 'Silah ve ışık denemesi.', w: 26, h: 20, g: '#4a4843', z: 4,
    mix: ['walker', 'walker', 'runner']},
  avm: {n: 'Alışveriş merkezi', d: 'Üç katlı dev bina.', w: 250, h: 390, g: '#5a5a50', z: 88,
    mix: ['walker', 'walker', 'walker', 'runner', 'tank']},
  yol: {n: 'Yukarı', d: '', w: 62, h: 150, g: '#7a6b4a', z: 0, mix: ['walker']},
  city: {n: 'Şehir merkezi',
    d: 'Büyük harita. Dükkânlar, bahçeli evler, alışveriş merkezi. Zombiler ve silahlı gruplar var.', w: 200, h: 188,
    g: '#5a5a50', z: 78, city: 1, mix: ['walker', 'walker', 'walker', 'runner', 'tank']},
  forest: {n: 'Orman', d: 'Kolay. Odun, taş, kumaş ve yemek.', w: 34, h: 32, g: '#66703f', z: 9,
    mix: ['walker', 'walker', 'tank', 'runner'], an: [['pig', 4, 1], ['dog', 1, 2]]},
  market: {n: 'Terk edilmiş market', d: 'Zor. Metal, kumaş ve yemek. Kalabalık.', w: 32, h: 30, g: '#77706c', z: 13,
    mix: ['walker', 'walker', 'runner', 'runner', 'tank'], an: [['dog', 2, 2]]}};
const BASES = [{n: 'Çiftlik evi', d: '1 bekçi, 2 sandık', lv: 1, guards: 1,
  m: ['#########', '#C..#...#', '#...D...#', '#...#.C.#', '#######.#', '..T.....#', '####D####']},
  {n: 'Hurdacının yeri', d: '2 bekçi, 3 sandık', lv: 2, guards: 2,
    m: ['###########', '#C..#..C..#', '#...D.....#', '##D####D###', '#T.......T#', '#...^^^...#', '#..CT.....#',
      '#####D#####']},
  {n: 'Sığınak 9', d: '3 bekçi, 6 sandık', lv: 3, guards: 3,
    m: ['#############', '#C.C#T#C...C#', '#...#.#.....#', '##D##.##D####', '#...........#', '#.####D####.#',
      '#.#C..T..C#.#', '#.#########.#', '#...^^^^^...#', '######D######']}];
