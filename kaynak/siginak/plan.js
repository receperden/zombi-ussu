/* KONU: Yeraltı sığınağının oda planı, eşyaları ve zombileri */
/* Harita ekranın altındaki girişten kuzeye uzanır: yatakhaneler ve kantin önde, laboratuvar, erzak ve cephanelik arkada.
   Oda blokları [x, y, satırlar]; duvarlar bloklar arasında ortaktır. Hangar kapısı olan yerler planda ':' geçiştir (hangar-kapisi.js) */
PLACES.siginak = {n: 'Yeraltı sığınağı', d: 'Ağır kapılar, yatakhaneler, laboratuvar ve depolar.', w: 48, h: 50,
  g: '#2b2a27', z: 22, mix: ['walker', 'walker', 'walker', 'runner']};
Object.assign(ESYA, {'ö': ['sgTez', 'eczane', .16], 'ü': ['sgNum', 'eczane', .16], 'Ö': ['sgKab', '', .14],
  'Ü': ['sgTup', '', 0], 'ğ': ['sgMua', '', .1, 0, 1], 'é': ['sgMasa', '', 0, 0, 1]});
Object.assign(GOR,
  {sgKor: [['beton', '#6d6c66'], ['blok', '#a3a59a'], ['blok', '#5f7367'], '#c79a2e'],
    sgYat: [['beton', '#686a66'], ['blok', '#a9a893'], ['blok', '#6b7560'], '#4d5647'],
    sgKan: [['dama', '#c4bfae', '#6d8278'], ['siva', '#b9b59c'], ['fayans', '#cfcdbd'], '#5b7a6c'],
    sgOrt: [['hali', '#5d5a48', '#7a6a42'], ['siva', '#a89f80'], ['tahta', '#7a5a3a'], '#4a3524'],
    sgLab: [['karo', '#c9cfcc', '#8a9492'], ['siva', '#c3ccc8'], ['fayans', '#dbe2de'], '#3f7f86'],
    sgTel: [['beton', '#5f6260'], ['blok', '#8f968c'], ['blok', '#4f5f58'], '#a8892f'],
    sgHap: [['beton', '#5b5d5a'], ['blok', '#8d9088'], ['blok', '#4d5450'], '#3a3f3d'],
    sgCep: [['beton', '#57564f'], ['blok', '#7c7d70'], ['blok', '#565a4a'], '#a8322c']});
PLAN.siginak = {lt: 'crate', bt: (x, y) => y > 18 && y < 30 ? 'mutfak': 'eczane',
  oda: {0: 'avTek', 1: 'sgKor', 2: 'sgYat', 3: 'sgKan', 4: 'sgOrt', 5: 'mHamam', 6: 'mRevir', 7: 'sgLab', 8: 'mDepo',
    9: 'sgTel', '@': 'sgCep'},
  lo: (x, y, c, t) => {
    if (c != 'D' && c != 'B') return t;
    if (y < 19 && x > 36) return y > 9 ? R() < .5 ? 'mutfak': 'crate': R() < .15 ? 'silah': 'insaat';
    return y > 18 && y < 30 && x < 8 ? 'mutfak': 'crate'
  },
  p: [[0, 0, Array(49).fill('~'.repeat(48))],
    /* laboratuvar: solda çalışma salonu, cam bölmenin sağında giriş odası */
    [0, 0,
      ['######################', '#ööÖöööÖöüüüü=ççç..LL#', '#............=.......#', '#............=.......:',
        '#..Ü..ğğ..Ü..+.....7.:', '#............=.......:', '#...öö..öö...=.......#', '#......7.....=......Ü#',
        '#UoI....öööü.=BB..I.w#', '#######+########+#####']],
    /* gözlem hücreleri ve revir */
    [0, 10,
      ['#ZZ.L=...#xxx.U..ZZN.#', '#..6.=...#....o......#', '#W...=...#I.....ğğ..I#', '#....+...#...........#',
        '######...+...........+', '#ZZ.L=...#..6........#', '#..6.=...#...ğğ......#', '#W...+...#...........#',
        '#....=.7.#ZZN.ZZN.w.ç#']],
    /* mutfak ve kantin */
    [0, 19,
      ['######################', '#TOETFF#vv....P....vv#', '#......#.............#', '#......K.éé.éé.éé.éé.#',
        '#......K.............#', '#......K.éé.éé.éé....:', '#......K.............:', '#D.....#.éé.éé.éé.éé.#',
        '#D.3...#.............#', '#B.....+.éé.éé.éé.éé.#', '#BB...D#P....w.w....P#']],
    /* büyük yatakhane */
    [0, 30,
      ['####+#######+#########', '#N....şşçşş..şşçşş..ç#', '#....................#', '#....................#',
        '#..şşşş..şşşş..şş....#', '#..şşşş..şşşş..şş....#', '#....................+', '#....................#',
        '#şş..MM...MM.....2...#', '#....................#', '#ç..................ç#', '#şşNşş..şşçşş..şşNşşQ#',
        '######################']],
    /* telsiz odası ve cephanelik */
    [26, 0,
      ['######################', '#......II.I#ggg.ggggç#', '#..........#.........#', '#..........:.........#',
        '#..........:..jj..jj.#', '+....9.....:.........#', '#..........#.........#', '#..Uo......#.@.......#',
        '#D........I#BB.DDD.BB#']],
    /* jeneratör ve erzak deposu */
    [26, 9,
      ['#####+################', '#€€€......#DDDD.RRRRD#', '#.........#..........#', '#.........#.DDDD.BB..#',
        '#.........:.RRRR.BB..#', '+.........:..........#', '#.........:..........#', '#...0.....#.RRRR.DDD.#',
        '#.........#.8........#', '#>>.BB..<.#DDD.RRRR.B#']],
    /* dinlenme odası ve su depoları */
    [26, 19,
      ['######################', '#HHHH.nn.HHHH#.......#', '#............#.......#', '#....SS..J...#.......#',
        '#.....m......#.......#', ':............+....0..#', ':............#.......#', '#..MM...MM...#.......#',
        '#............#.......#', '#..4.........#......B#', '#HHH.SS..SS.P#D.....B#']],
    /* aile odaları, duş ve tuvalet */
    [26, 30,
      ['####+############+####', '#%%N..A#%%N.A#W.W.W.W#', '#%%....#%%...#.......#', '#..2...+..2..#5.....L#',
        '###+#####+####......L#', '#............#......L#', '+............+.......#', '#P....1.....P#d.....L#',
        '###+#####+####d.....L#', '#..2...+..2.A#.......#', '#%%....#%%...#.......#', '#%%N.SS#%%N.Q#bb.bb.d#',
        '######################']],
    /* hapishane: hücreler üstte, demir parmaklığın önünde gardiyan koridoru (hapishane.js) */
    [30, 42, HPL],
    /* ana koridor */
    [22, 0, ['####', '....']], [22, 2, Array(17).fill('....')], [22, 19, ['::::']], [22, 20, Array(22).fill('....')],
    [22, 22, ['y', 'y']], [22, 28, ['y...', 'y..Ç']], [25, 32, ['w']], [22, 38, ['Ç...']], [23, 9, ['1']],
    [23, 31, ['1']],
    /* giriş */
    [22, 42, ['::::']],
    [18, 43, ['#..........#', '#Ç........ç#', '#...1......#', '#w........B#', '#..........#', '#P........P#']]]};
/* plan harfine sığmayan büyük eşyalar: [x, y, model, yön, kaç kare, dikey mi, x payı, y payı] */
const SGB = [[27, 1, 'telsizM', 0, 2, 0, 0, -.12], [29, 1, 'telsizM', 0, 2, 0, 0, -.12], [31, 1, 'tahtaK', 0, 2, 0, 0, -.2],
  [30, 4, 'haritaM', 0, 2, 0, 0, 0], [29, 12, 'jenBuyuk', 0, 3, 0, 0, 0], [29, 15, 'jenBuyuk', 0, 3, 0, 0, 0],
  [40, 21, 'suTank', 0, 2, 0, 0, 0], [42, 21, 'suTank', 0, 2, 0, 0, 0], [44, 21, 'suTank', 0, 2, 0, 0, 0],
  [35, 11, 'tupKafes', -1.5708, 1, 0, 0, 0], [46, 2, 'muhYig', -1.5708, 1, 0, 0, 0], [46, 6, 'muhYig', -1.5708, 1, 0, 0, 0],
  [22, 16, 'kumT0', 0, 1, 0, 0, 0], [23, 16, 'kumT1', 0, 1, 0, 0, 0]];
function sgKur() {
  metroModel1();
  sgModel1();
  G.sg = 1;
  G.ic = {};
  G.dk = [];
  G.sgB = {id: 'siginak', x: 0, y: 0, w: G.w, h: G.h, H: YUK, d: [], in: 'siginak', az: 1};
  icKur(G.sgB);
  /* hiçbir odaya değmeyen duvar çizilmez */
  const {g, rm} = G.ic.siginak, w = G.w, h = G.h;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (g[y * w + x] != '#') continue;
    let n = 0;
    for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++)
      if (x + a >= 0 && y + b >= 0 && x + a < w && y + b < h && (rm[(y + b) * w + x + a] >= 0 || g[(y + b) * w + x + a] == ':')) n = 1;
    if (!n) g[y * w + x] = '~'
  }
  for (const [x, y, mob, ry, n, dik, dx, dy]of SGB) {
    const a = dik ? 0: 1, m = n - 1 >> 1;
    for (let i = 0; i < n; i++) blk(x + i * a, y + i * (1 - a), 1);
    const e = at(x + m * a, y + m * (1 - a)), p = n % 2 ? 0: .5;
    Object.assign(e, {mob, im: 1, ry, n: 0, dx: p * a + dx, dy: p * (1 - a) + dy, of2: 0, top: 0});
    for (let i = 0; i < n; i++) if (i != m) at(x + i * a, y + i * (1 - a)).vo = e
  }
  hpKur();
  hgKur();
  tkKur()
}
/* odalara göre zombiler: [x0, y0, x1, y1, yürüyen, koşan, tank] */
const SGZ = [[22, 21, 25, 29, 1, 0, 0], [1, 31, 19, 40, 3, 0, 0], [9, 20, 20, 28, 2, 1, 0], [27, 35, 38, 37, 2, 0, 0],
  [40, 33, 45, 40, 1, 0, 0], [27, 21, 37, 28, 2, 0, 0], [41, 23, 46, 28, 0, 1, 0], [22, 2, 25, 14, 1, 1, 0],
  [10, 11, 20, 17, 2, 0, 0], [2, 11, 4, 12, 1, 0, 0], [2, 16, 4, 17, 1, 0, 0], [1, 2, 12, 7, 2, 1, 0],
  [27, 11, 35, 17, 1, 0, 0], [37, 11, 46, 17, 2, 0, 0], [33, 2, 36, 7, 1, 0, 0], [40, 2, 45, 7, 0, 0, 1],
  [31, 46, 46, 47, 2, 0, 0], [44, 44, 46, 44, 1, 0, 0]];
function sgZombi() {
  for (const [x0, y0, x1, y1, a, b, c]of SGZ) {
    const m = [];
    for (const t of[...Array(a).fill('walker'), ...Array(b).fill('runner'), ...Array(c).fill('tank')]) {
      const q = freeSpot(x0, y0, x1 - x0 + 1, y1 - y0 + 1);
      m.push(unit(t, q.x, q.y, 'zed', {ang: R() * 6.28}))
    }
    herd(m)
  }
}
/* zombinin bulunduğu odaya göre işi (zombi-kiyafet.js) */
function sgIs(u) {
  const x = u.x / T, y = u.y / T, q = R();
  if (x < 21 && y < 19) return q < .8 ? 'saglik': '';
  if (x < 21 && y < 30) return q < .3 ? 'garson': '';
  if (x > 26 && x < 36 && y > 9 && y < 19) return 'isci';
  return x > 26 && y < 19 && q < .5 ? 'guvenlik': ''
}
