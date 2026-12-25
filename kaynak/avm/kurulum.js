/* KONU: AVM dünyasının kurulması, dış alan, merdiven geçişleri */
const avLoot = (t, p, r) =>
  ({elk: () => p('metal', 1 + r(2), .2), pc: () => p('metal', 1 + r(2), .16), telefon: () => {}, kuyum: () => {},
    saat: () => {}, spor: () => {
  p('cloth', 1 + r(3), .45);
  p('belt', 1, .05);
  p('pants', 1, .05);
  p('helmet', 1, .035)
}, kamp: () => {
  p('cloth', 1 + r(3), .4);
  p('water', 1, .3);
  p('pack1', 1, .05);
  p('wood', 1 + r(3), .2)
}, lokanta: () => {p('food', 1 + r(2), .2); p('water', 1 + r(2), .35)}, oyuncak: () => p('cloth', 1 + r(2), .25),
  kozmetik: () => {p('cloth', 1 + r(2), .25); p('water', 1, .12)}, canta: () => {
  p('cloth', 1 + r(3), .5);
  p('pack1', 1, .09);
  p('belt', 1, .12);
  p('pack2', 1, .008)
}, pet: () => {
  p('food', 1, .3);
  p('water', 1, .2);
  p('cloth', 1, .2)
}, guv: () => {
  p('ammo', 5 + r(8), .32);
  p('band', 1, .2);
  p('pistol', 1, .04);
  p('vest', 1, .02);
  p('helmet', 1, .03);
  p('pick', 1, .08)
}})[t];

/* ---- AVM: dünya kurulumu ---- */
const avOd = [], avP = {}, avB = {};
/* katları bir kez kurar; duvarlar her gelişte aynı, eşyaların içi değişir */
function avHaz() {
  if (avP.A1) return;
  for (const L of[0, 1, 2]) {
    const {g, od, kpb} = avKat(L), id = 'A' + L, th = {}, no = new Int16Array(AW * AH).fill(-1);
    od.forEach((o, i) => {
      for (let y = o.y; y < o.y + o.h; y++) for (let x = o.x; x < o.x + o.w; x++) no[y * AW + x] = i
    });
    avOd[L] = {od, no, g, kpb, akp: avKapSec(L, g, od, kpb)};
    const GK2 = {koridor: 'avKor', servis: 'depo', merdiven: 'depo', asansor: 'depo', teknik: 'avTek',
      personel: 'camasir', otopark: 'avOto', lobi: 'avLobi', yemek: 'avYemek', ofis: 'ofis', depo: 'depo',
      mutfak: 'mutfak', wc: 'wc', fuaye: 'fuaye', salonS: 'salonS'},
      DKG = {eczane: 'eczane', elektronik: 'elektronik', telefon: 'elektronik', pc: 'elektronik', giyim: 'giyim',
        kuyum: 'fuaye', spor: 'moda', kafe: 'kafe', lokanta: 'mutfak3', oyuncak: 'oyuncak', kitap: 'kitap',
        kozmetik: 'eczane', ev: 'moda', pet: 'market', silah: 'silah', oyun: 'oyun', bowling: 'oyun',
        market: 'market', yapi: 'avTek'};
    od.forEach(o => {
      if (!o.no) return;
      const b = GOR[DKG[o.tip]], k = o.gk = DKG[o.tip].replace(/\d/, '') + '_a' + o.no;
      const r = o.renk;
      GOR[k] = [b[0], [/tahta/.test(b[1][0]) ? 'tahta': 'siva', r], b[2], o.deg > 2 ? '#c9a13a': '#e6e0d0']
    });
    for (let i = 0; i < AW * AH; i++)
      if (no[i] >= 0) {const o = od[no[i]]; th[i] = o.gk || GK2[o.k] || 'depo'} else th[i] = L ? 'avKor': 'avOto';
    avP[id] = PLAN[id] = {lt: 'avm', oda: {0: L ? 'avKor': 'avOto'},
      p: [[1, 1, g.slice(1, -1).map(r => r.slice(1, -1))]], th, bt: (x, y) => {
      const o = od[no[y * AW + x]];
      return o && o.no && !/kafe|bowling/.test(o.tip) ? 'd' + o.no: 'avm'
    }, lo: (x, y, c, lt) => {
      const o = od[no[y * AW + x]];
      if (!o) return lt == '*' ? 'avm': lt;
      if (o.ar || o.k == 'depo' || o.k == 'servis') {
        if ('gj'.includes(c)) return 'silah';
        return c == 'B' || c == 'D' ? (R() < .4 && o.lt ? o.lt: 'crate'): lt == '*' ? o.lt: lt
      }
      if (o.no) return 'v' == c || 'CFGY'.includes(c) ? 'mutfak': 'DB'.includes(c) ? 'crate': o.lt || lt;
      if (c == 'V' || c == 'B' || c == 'D') return o.lt || 'crate';
      if (c == 'e' && o.lt) return o.lt == 'mutfak' ? 'elk': o.lt;
      return lt == '*' ? 'avm': lt
    }};
    avB[id] = {id, kt: L, kpb: new Set(kpb.map(k => k.x + ',' + k.y)),
      akp: new Set(avOd[L].akp.map(k => k.x + ',' + k.y)), n: L == 1 ? 'Alışveriş merkezi': '', x: AVX, y: AVY[L], w: AW, h: AH, H: 5, hc: 5,
      st: 'avm', c: [.8, .8, .78], in: 'avm', az: 1.9, tab: L == 1 ? 'ALIŞVERİŞ MERKEZİ': '',
      d: L == 1 ?
        [['s', 77], ['s', 79], ['s', 81], ['s', 83], ['n', 77], ['n', 79], ['n', 81], ['n', 83], ['n', 5],
          ['n', 12], ['n', 19], ['e', 29], ['e', 31], ['e', 77], ['w', 40], ['w', 42]]:
        L ? []: [['s', 40], ['s', 42], ['s', 44], ['n', 114], ['n', 116], ['n', 118]]}
  }
  Object.assign(PLAN,
    {AD1: {lt: 'insaat', oda: {1: 'depo'},
      p: [[1, 1,
        ['DD.BB.DD.BB.DDD.', '................', 'DD.BB.DD.BB.D...', '................', 'DD.BB.DD.BB.D...',
          '..............1.', 'B..............D', 'B..............B', '>...........<..D', '................']]]},
      AD2: {lt: 'crate', oda: {1: 'depo'},
        p: [[1, 1,
          ['DBD.DBD.DBD.DB', '..............', 'BB.BB.BB.BB...', 'BB.BB.BB.BB...', '..............',
            'DD.DD.DD.DD..D', '.............D', '.............B', 'B............B', '1.............']]]},
      ABK: {lt: 'insaat', oda: {1: 'avTek', 2: 'ofis', 3: 'depo'},
        p: [[1, 1,
          ['>>>.İİİ.>>#DD.BB..', '..........#.......', './..¥¥..<.+...3...', '....¥¥....#DD.BB..',
            '..........########', '<.........#III.H..', 'İ....¥¥...+.......', 'İ....¥¥...#..UU..2',
            '..........#..oo...', '.....1....#......P']]]},
      AGK: {lt: 'guv', oda: {1: 'ofis'}, p: [[1, 1, ['UUI.g', 'oo...', '....1', 'D...B', '.....']]]}});
  avDis.push({id: 'AD1', n: 'Depo 1', x: 52, y: 6, w: 18, h: 12, H: 4.2, st: 'fab', c: [1, .72, .5], d: [['s', 8]],
    in: 'insaat', tab: 'DEPO 1'},
    {id: 'AD2', n: 'Depo 2', x: 76, y: 6, w: 16, h: 12, H: 4.2, st: 'fab', c: [.7, .85, .95], d: [['s', 7]],
      in: 'insaat', tab: 'DEPO 2'},
    {id: 'ABK', n: 'Bakım binası', x: 108, y: 6, w: 20, h: 12, H: 4, st: 'fab', c: [1.05, 1, .85], d: [['s', 5]],
      in: 'insaat', tab: 'BAKIM'},
    {id: 'AGK', n: 'Güvenlik kulübesi', x: 112, y: 157, w: 7, h: 7, H: 3.4, st: 'duk', c: [1.1, 1.05, .9],
      d: [['s', 2]], in: 'ofis', tab: ''},
    {id: 'ATR', n: 'Trafo', x: 138, y: 8, w: 8, h: 6, H: 3.2, st: 'fab', c: [.7, .72, .7], d: [['s', 3]], tab: ''})
}
const avDis = [], avBin = () => [avB.A0, avB.A1, avB.A2, ...avDis],
  avKt = y => y < AVY[2] - 9 ? 1: y < AVY[0] - 9 ? 2: 0, avYer = (L, x, y) => [AVX + x, AVY[L] + y];
/* dış alan: yollar, otoparklar, sert zeminler [x,y,g,d] */
const AVA = [[31, 28, 188, 7], [31, 130, 188, 7],
  [31, 28, 7, 109], [212, 28, 7, 109], [0, 167, 250, 9], [196, 0, 7, 28], [33, 136, 6, 32], [213, 136, 6, 32],
  [121, 136, 8, 32], [46, 140, 68, 24], [136, 140, 70, 24], [3, 44, 25, 78], [27, 58, 5, 6], [27, 98, 5, 6],
  [222, 44, 25, 78], [218, 58, 5, 6], [218, 98, 5, 6], [44, 4, 146, 24], [0, 80, 4, 6], [246, 80, 4, 6],
  [114, 146, 8, 6], [128, 146, 9, 6]],
  AVK2 = [[38, 35, 174, 95]],
  avYes = (x, z) =>
    z < 181 && !AVA.some(([a, b, w, h]) => x > a && x < a + w && z > b && z < b + h) &&
      !AVK2.some(([a, b, w, h]) => x > a && x < a + w && z > b && z < b + h),
  AVRAMP = [[84, 121, 6, 4, 1], [158, 36, 6, 4, -1]],
  AVEX = [['Güneybatı durağı', 3.5, 171.5], ['Güneydoğu durağı', 246.5, 171.5], ['Kuzey durağı', 199.5, 3.5],
    ['Batı durağı', 3.5, 83], ['Doğu durağı', 246.5, 83]];
/* katlar arası geçişler: kat, tetik [x0,y0,x1,y1], varış katı ve yeri, tür */
const AVG = (() => {
  const o = [], iki = (L, t, v, L2, t2, v2, k) => o.push({L, t, L2, v, k}, {L: L2, t: t2, L2: L, v: v2, k});
  for (const [x, k]of[[26, 5], [131, 5], [26, 65], [131, 65]]) {
    iki(1, [x, k + 2.9, x + 1.85, k + 3.5], [x + 1, k + 4.6], 2, [x, k + 2.9, x + 1.85, k + 3.5], [x + 1, k + 4.6],
      'Yangın merdiveni');
    iki(1, [x + 3.15, k + 2.9, x + 5, k + 3.5], [x + 4, k + 4.6], 0, [x + 3.15, k + 2.9, x + 5, k + 3.5],
      [x + 4, k + 4.6], 'Yangın merdiveni')
  }
  for (const x of[66, 93])
    iki(1, [x, 42.9, x + 3, 43.5], [x + 1.5, 44.7], 0, [x, 42.9, x + 3, 43.5], [x + 1.5, 44.7], 'Beton merdiven');
  iki(1, [73, 43.9, 75, 44.5], [74, 29.4], 2, [73, 30.5, 75, 31.1], [74, 45.7], 'Yürüyen merdiven');
  iki(1, [87, 36.5, 89, 37.1], [88, 50.7], 2, [87, 48.9, 89, 49.5], [88, 35.3], 'Yürüyen merdiven');
  for (const [x, y, w, h, s]of AVRAMP) {
    const X = x - AVX, Y = y - AVY[1];
    iki(1, s > 0 ? [X, Y + h - .1, X + w, Y + h + .5]: [X, Y - .5, X + w, Y + .1], [X + w / 2, s > 0 ? 78: 2.6], 0,
      s > 0 ? [X, 79.2, X + w, 81]: [X, 0, X + w, 1.8], [X + w / 2, s > 0 ? Y + h + 1.9: Y - 1.9], 'Otopark rampası')
  }
  return o
})(), AVL = [[23, 7.6], [139, 73]];
/* yerleşim: [model, kat, sol üst kare x,y, en, boy, dönüş]; kare doluysa ya da kapı önüyse konmaz. en 0: yalnız görüntü, x,y orta nokta */
const AVBOY = {forklift: 2,
  paletA: 1.4, paletB: 1, paletY: .95, depoArb: 1.35, varil: .93, kahve: 1.7, konteyner: 1.8, durak: 2.4, jener: .75,
  tabure: .75, tahta: 1.5, tekSan: 1, plKutu: .5, kasa: .5, kasaBant: .95, kaza0: 1.4, kaza1: 1.5, cadir: 1.5,
  copKova: .88};
