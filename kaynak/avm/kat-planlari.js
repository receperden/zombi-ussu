/* KONU: Üç katın planı: koridorlar, dükkânlar, odalar */
/* bir katın ızgarasını, odalarını ve kapılarını kurar */
/* siperlere ayrılan yerler: [kat, x, y, en, boy] */
const AVSIP = [[1, 48, 19, 10, 7],
  [1, 32, 19, 11, 7], [1, 105, 19, 10, 7], [1, 43, 55, 11, 7], [1, 101, 55, 11, 7], [2, 43, 19, 10, 7],
  [2, 104, 19, 13, 7], [2, 52, 55, 11, 7], [2, 90, 55, 15, 7], [2, 111, 55, 6, 7], [1, 72, 19, 18, 7],
  [1, 72, 55, 18, 7]];
/* kalan otomatlar [x, y]: otopark, 1. kat, 2. kat */
const AVOTO = [[[73, 47], [18, 73]],
  [[147, 19], [157, 19], [129, 28], [32, 42], [64, 35], [24, 69], [66, 71], [127, 9], [114, 71]],
  [[79, 9], [83, 71], [99, 29], [127, 29], [24, 19], [19, 41], [129, 28], [32, 42], [39, 71]]];
/* arkası boş (kapalı) alanların barikatlı kapıları [x, y, a, b]; a, b: barikatın durduğu yön */
const AVKPB = [[], [[151, 56, -1, 0]], [[121, 54, 0, 1], [136, 28, -1, 0], [136, 53, -1, 0]]];
function avKat(L) {
  const g = Array.from({length: AH},
    (_, y) => Array.from({length: AW}, (_, x) => !x || !y || x == AW - 1 || y == AH - 1 ? '#': '.')),
    od = [], rn = TOH(977 + L * 131), R = (x, y, w, h, c) => {
    for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) g[j][i] = c
  }, C = (x, y, c) => {g[y][x] = c}, Y = (x, y, rows) => rows.forEach((r, j) => [...r].forEach((c, i) => {
    if (c != ' ') g[y + j][x + i] = c
  })), O = (x, y, w, h, k, ad, lt, o) => od.push({x, y, w, h, k, ad, lt, ...o}),
    kutu = (x, y, w, h) => {R(x - 1, y - 1, w + 2, h + 2, '#'); R(x, y, w, h, '.')};
  /* dükkân: x,w iç en; yön s: cephe güneye; ar: arka oda derinliği, sa: satış derinliği */
  const dukkan = (no, x, w, y0, s, ar, sa, servis = 1) => {
    const [ad, tip, lt, deg, renk] = AVD[no], bd = 1 + (rn() * 2 | 0), gen = w > 12 ? 5: w > 9 ? 4: 3,
      f0 = (w - gen) >> 1, f1 = f0 + gen - 1, st = avSatis(tip, w, sa, bd, f0, f1, rn, no),
      ark = avArka(tip, w, ar, bd, rn), H = ar + sa + 3, yy = j => s ? y0 + j: y0 + H - 1 - j;
    for (let j = 0; j < H; j++) for (let i = -1; i <= w; i++) C(x + i, yy(j), '#');
    ark.forEach((r, j) => r.forEach((c, i) => C(x + i, yy(1 + j), c)));
    C(x + bd, yy(ar + 1), '+');
    st.forEach((r, j) => r.forEach((c, i) => C(x + i, yy(ar + 2 + j), c)));
    if (servis) C(x + w - 2, yy(0), '+');
    const fy = yy(H - 1);
    for (let i = 0; i < w; i++) C(x + i, fy, i >= f0 && i <= f1 ? ':': '=');
    const sy = s ? yy(ar + 2): yy(H - 2);
    O(x, sy, w, sa, 'dk' + no, ad, lt, {no, tip, deg, renk, cep: [x + f0, fy, gen, s]});
    O(x, s ? yy(1): yy(ar), w, ar, /lokanta|kafe/.test(tip) ? 'mutfak': 'depo', ad + ' deposu',
      /lokanta|kafe/.test(tip) ? 'mutfak': 'crate', {ar: no})
  };
  const dizi = (x, W, y0, s, ar, sa, sv) => {
    for (const [no, w]of W) {dukkan(no, x, w, y0, s, ar, sa, sv); x += w + 1}
  };
  /* yangın merdivenleri: beş kare en, iki uçtan kapılı */
  const mer = (x0, y0, ust) => {
    const x = x0, k = ust ? y0: y0 + 2;
    kutu(x0, y0, 5, 13);
    C(x0 + 2, y0 - 1, '+');
    C(x0 + 2, y0 + 13, '+');
    O(x0, y0, 5, 13, 'merdiven', 'Yangın merdiveni', '');
    if (L == 1 || L == 0) {
      const X = L == 1 ? x: x + 3;
      C(X, k, '^');
      for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) C(X + i, k + j, '^')
    }
    if (L) R(L == 1 ? x + 3: x, k, 2, 3, '~')
  };
  const lift = () => {
    for (const [x, y, d]of[[21, 6, 5], [137, 71, 75]]) {
      kutu(x, y, 4, 4);
      C(x + 1, d, '+');
      O(x, y, 4, 4, 'asansor', 'Yük asansörü', '')
    }
  };
  if (L) { /* ---- 1. ve 2. kat ortak iskelet ---- */
    for (const y of[4, 76]) R(25, y, 112, 1, '#');
    R(25, 1, 1, 79, '#');
    R(136, 1, 1, 79, '#');
    R(26, 19, 110, 7, '.');
    R(26, 55, 110, 7, '.');
    for (const [x0]of[[33], [98]]) {R(x0, 26, 31, 29, '#')}
    R(26, 4, 110, 15, '#');
    R(26, 62, 110, 15, '#');
    mer(26, 5, 1);
    mer(131, 5, 1);
    mer(26, 63, 0);
    mer(131, 63, 0);
    R(26, 19, 7, 43, '.');
    R(129, 19, 7, 43, '.');
    R(64, 26, 34, 29, '.');
    R(1, 1, 24, 79, '.');
    R(137, 1, 24, 79, '.');
    R(1, 18, 24, 1, '#');
    R(1, 62, 24, 1, '#');
    R(137, 18, 24, 1, '#');
    R(137, 62, 24, 1, '#');
    O(26, 1, 110, 3, 'servis', 'Servis koridoru', 'crate');
    O(26, 77, 110, 3, 'servis', 'Servis koridoru', 'crate');
    C(25, 2, '+');
    C(136, 2, '+');
    C(25, 78, '+');
    C(136, 78, '+');
    const ada = x => {
      R(x, 39, 29, 3, '.');
      C(x - 1, 40, '+');
      C(x + 29, 40, '+');
      O(x, 39, 29, 3, 'servis', 'Personel geçidi', 'crate')
    };
    O(26, 19, 110, 43, 'koridor', 'Ana koridor', 'crate');
    lift();
    if (L == 1) {
      dizi(32, [[2, 11], [3, 8], [4, 8], [5, 9]], 4, 1, 3, 9);
      dizi(91, [[6, 8], [7, 11], [8, 11], [9, 6]], 4, 1, 3, 9);
      dizi(32, [[22, 9], [23, 8], [24, 11], [25, 8]], 62, 0, 3, 9);
      dizi(91, [[26, 8], [27, 10], [28, 10], [29, 8]], 62, 0, 3, 9);
      dizi(34, [[10, 10], [11, 8], [12, 9]], 26, 0, 2, 8);
      dizi(34, [[13, 8], [14, 9], [15, 10]], 42, 1, 2, 8);
      dizi(99, [[16, 11], [17, 8], [18, 8]], 26, 0, 2, 8);
      dizi(99, [[19, 8], [20, 10], [21, 9]], 42, 1, 2, 8);
      ada(34);
      ada(99);
      /* ana girişler */
      for (const y of[1, 62]) {
        R(72, y, 18, 18, '.');
        R(71, y, 1, 18, '#');
        R(90, y, 1, 18, '#')
      }
      C(71, 2, '+');
      C(90, 2, '+');
      C(71, 78, '+');
      C(90, 78, '+');
      R(72, 79, 18, 1, '.');
      R(72, 18, 18, 1, '.');
      R(72, 62, 18, 1, '.');
      for (const y of[9, 71]) for (const x of[72, 89]) {
        C(x, y, 'P');
        C(x, y + 1, 'y');
        C(x, y + 2, 'y');
        C(x, y + 3, 'P')
      }
      for (const y of[6, 74]) for (const x of[76, 85]) C(x, y, '#');
      O(72, 1, 18, 18, 'koridor', 'Kuzey ana giriş', '');
      O(72, 62, 18, 18, 'koridor', 'Güney ana giriş', '');
      /* hipermarket */
      for (const y of[29, 30, 31, 32, 43, 44, 45, 46]) C(25, y, ':');
      R(25, 33, 1, 10, '=');
      for (let y = 19; y < 50; y++) {
        if (y < 40 || y > 43) C(1, y, 'C')
      }
      for (let x = 2; x < 22; x++) C(x, 19, x % 5 == 0 ? '.': 'R');
      for (let y = 22; y < 48; y += 3)
        for (let x = 4; x < 18; x++) if (x != 10 && x != 11 && (x > 9 || y > 25)) C(x, y, 'G');
      /* manav: üçerli iki küme */
      for (const x of[3, 4, 5, 8, 9, 10]) C(x, 24, 'Y');
      for (let y = 22; y < 49; y += 3) {
        if (y == 28 || y == 31 || y == 43 || y == 46) continue;
        C(21, y, 'K');
        C(22, y, '$')
      }
      R(1, 50, 24, 1, '#');
      C(5, 50, '+');
      C(18, 50, '+');
      for (const y of[52, 55, 58])
        for (let x = 2; x < 24; x++) if (x % 6 && x % 6 != 5) C(x, y, x % 6 == 3 ? 'B': 'D');
      for (let x = 2; x < 24; x++) if (x != 6 && x % 4) C(x, 61, 'D');
      O(1, 19, 24, 31, 'dk1', AVD[1][0], 'mutfak',
        {no: 1, tip: 'market', deg: 2, renk: AVD[1][4], cep: [25, 29, 4, 2]});
      O(1, 51, 24, 11, 'depo', 'Hipermarket deposu', 'mutfak', {ar: 1});
      C(6, 62, '+');
      /* mal kabul */
      Y(1, 1,
        ['........................', '........................', '........................',
          'DD.BB..DD.BB..DD.B......', '........................', '........................', 'D...BB...BB...B....',
          'D...BB...BB...B....', '...................', '...................', 'D...BB...BB...B.........',
          'D...BB...BB...B.........', '........................', '........................',
          'DDD.BBB.DDD.BBB.DDD.BBB.']);
      kutu(21, 6, 4, 4);
      C(22, 5, '+');
      O(1, 1, 24, 17, 'depo', 'Mal kabul ve yükleme', 'crate', {risk: 2});
      C(12, 18, '+');
      /* yemek katı */
      for (const y of[29, 30, 31, 32]) C(136, y, ':');
      R(136, 20, 1, 9, '=');
      for (let x = 139; x < 159; x++) {
        if (x == 143 || x == 148 || x == 153) C(x, 19, '#');
          else {C(x, 19, 'TOvEC'[x % 5]); C(x, 21, x % 5 == 1 ? '$': 'K')}
      }
      for (let y = 24; y < 34; y += 3) for (let x = 139; x < 158; x += 3) C(x, y, 'c');
      O(137, 19, 24, 16, 'yemek', 'Yemek katı', 'lokanta', {deg: 1});
      R(137, 35, 24, 1, '#');
      R(148, 36, 1, 6, '#');
      Y(137, 36, ['...........', '...........', '...........', '...........', '...........']);
      Y(149, 36, ['............', '............', '............', '............', '............']);
      C(144, 35, '+');
      C(152, 35, '+');
      O(137, 36, 11, 5, 'wc', 'Tuvalet', '');
      O(149, 36, 12, 5, 'wc', 'Tuvalet', '');
      R(137, 41, 24, 1, '#');
      for (const y of[46, 47, 48, 49]) C(136, y, ':');
      R(136, 50, 1, 8, '=');
      /* yapı market: doğusu kapalı duvar, alet tezgâhı tek sıra (ağır model) */
      R(151, 42, 1, 20, '#');
      R(152, 42, 9, 20, '~');
      for (let y = 44; y < 60; y += 3) for (let x = 143; x < 149; x++) C(x, y, y == 56 ? '>': 'İ');
      for (let y = 42; y < 62; y++) if (y < 55 || y > 58) C(150, y, y % 3 ? 'İ': 'D');
      for (let x = 139; x < 149; x++) if (x % 5) C(x, 61, x % 2 ? 'D': '<');
      C(139, 51, 'K');
      C(139, 52, '$');
      C(139, 53, 'K');
      C(139, 56, '/');
      C(141, 59, '/');
      O(137, 42, 14, 20, 'dk30', AVD[30][0], 'insaat',
        {no: 30, tip: 'yapi', deg: 2, renk: AVD[30][4], cep: [136, 46, 4, 3]});
      C(149, 62, '+');
      /* yönetim ve güvenlik */
      R(149, 1, 1, 17, '#');
      C(149, 5, '+');
      Y(137, 1,
        ['....III.II..', '............', '..U..U..U...', '..o..o..o...', '............', '............',
          '..U..U..U...', '..o..o..o...', '............', '.....#######', '.....#..MM..', 'I....#......',
          'I....+..MM..', 'I....#......', 'SS...#.P..P.', '............', '..J...P.....']);
      R(142, 16, 1, 2, '#');
      O(137, 1, 12, 17, 'ofis', 'AVM yönetimi', 'ofis', {deg: 2});
      O(143, 11, 6, 4, 'ofis', 'Toplantı odası', 'ofis', {});
      Y(150, 1,
        ['eeeeeeeeee.', '...........', 'UUUU.UUUU..', 'oooo.oooo..', '...........', '...........', '...........',
          'I..........', 'I...VV.....', 'I..........', '...........', '########+##', 'ggg......g.', 'g..........',
          'g..jj...g..', '...........', '..DD...DD..']);
      O(150, 1, 11, 11, 'ofis', 'Güvenlik kontrol odası', 'guv', {risk: 3, deg: 3});
      O(150, 13, 11, 5, 'depo', 'Silah deposu', 'silah', {risk: 3, deg: 3});
      C(140, 18, '+');
      /* güneybatı: depo ve personel; güneydoğu: depo */
      R(13, 63, 1, 17, '#');
      C(13, 78, '+');
      C(13, 69, '+');
      for (const y of[64, 67, 70, 73, 76])
        for (let x = 1; x < 12; x++) if (x != 6 && !(y == 64 && x > 4 && x < 8)) C(x, y, x % 3 ? 'D': 'B');
      O(1, 63, 12, 17, 'depo', 'Güneybatı deposu', 'crate', {deg: 2});
      Y(14, 63,
        ['AAAA.AAAAA.', '...........', '...........', '..MM...MM..', '...........', '...........', '..........v',
          'SS.........', 'm.........v', '...........', '##########+', 'TEF.d......', '...........', '...........',
          '...........', '...........', '...........']);
      O(14, 63, 11, 10, 'personel', 'Personel odası', 'giysi', {deg: 1});
      O(14, 74, 11, 6, 'personel', 'Personel mutfağı', 'mutfak', {});
      C(24, 73, '.');
      R(14, 73, 11, 1, '#');
      C(23, 73, '+');
      for (const y of[65, 68])
        for (let x = 138; x < 160; x++) if (x % 6 && x != 150 && x != 151) C(x, y, x % 3 ? 'D': 'B');
      for (const y of[72, 75]) for (let x = 144; x < 160; x++) if (x % 5) C(x, y, 'D');
      O(137, 63, 24, 17, 'depo', 'Güneydoğu deposu', 'crate', {deg: 2, risk: 2});
      lift();
      /* atriyum: danışma, banklar, çiçeklikler */
      Y(79, 50, ['KK$K']);
      O(64, 26, 34, 29, 'koridor', 'Merkez atriyum', '');
      R(66, 38, 3, 5, '~');
      R(93, 38, 3, 5, '~')
    } else {
      dizi(32, [[31, 12], [32, 12], [33, 13]], 4, 1, 3, 9);
      dizi(72, [[34, 18]], 4, 1, 3, 9);
      dizi(91, [[35, 12], [36, 11], [37, 14]], 4, 1, 3, 9);
      dizi(32, [[42, 13], [43, 12], [44, 12]], 62, 0, 3, 9);
      dizi(72, [[45, 18]], 62, 0, 3, 9);
      dizi(91, [[46, 14], [47, 11], [48, 12]], 62, 0, 3, 9);
      dizi(34, [[38, 14], [39, 14]], 26, 0, 2, 8);
      dizi(34, [[40, 15], [41, 13]], 42, 1, 2, 8);
      ada(34);
      /* atriyum boşluğu ve balkonlar */
      R(71, 31, 20, 18, '~');
      O(64, 26, 34, 29, 'koridor', 'Atriyum balkonu', '');
      /* oyun salonu ve bowling */
      R(1, 40, 24, 1, '#');
      for (const y of[27, 28, 29, 30]) C(25, y, ':');
      R(25, 20, 1, 7, '=');
      for (const y of[21, 22, 29, 30, 37, 38]) C(1, y, 't');
      for (const x of[5, 6, 9, 10]) C(x, 19, 't');
      for (const x of[20, 21]) C(x, 37, 'K');
      C(22, 37, '$');
      C(24, 19, 'v');
      C(23, 19, 'v');
      O(1, 19, 24, 21, 'dk49', AVD[49][0], 'oyuncak',
        {no: 49, tip: 'oyun', deg: 1, renk: AVD[49][4], cep: [25, 27, 4, 2]});
      for (const y of[48, 49, 50, 51]) C(25, y, ':');
      R(25, 52, 1, 8, '=');
      for (const x of[20, 21, 23, 24]) C(x, 44, 'K');
      C(22, 44, '$');
      C(19, 41, 'v');
      C(23, 54, 'c');
      C(23, 57, 'c');
      O(1, 41, 24, 21, 'dk50', AVD[50][0], 'lokanta',
        {no: 50, tip: 'bowling', deg: 1, renk: AVD[50][4], cep: [25, 48, 4, 2]});
      /* sinema: fuaye, tek salon; geri kalan yer duvarla kapalı boşluk (kalın dolgu çizgili çizilir) */
      R(99, 27, 29, 9, '.');
      for (let x = 99; x < 128; x++) C(x, 26, x > 108 && x < 118 ? ':': '=');
      R(99, 36, 29, 1, '#');
      for (let x = 111; x < 117; x++) C(x, 34, x == 113 ? '$': x == 115 ? 'p': 'K');
      for (const x of[99, 127]) for (const y of[28, 29, 30]) C(x, y, 'v');
      for (const x of[102, 123]) {
        C(x, 27, 'y');
        C(x + 1, 27, 'y');
        C(x + (x < 110 ? -1: 2), 27, 'P')
      }
      O(99, 27, 29, 9, 'fuaye', 'Perde Sineması fuayesi', 'mutfak', {sin: 1});
      R(99, 37, 29, 18, '#');
      R(114, 37, 14, 17, '~');
      R(99, 37, 14, 17, '.');
      for (let y = 41; y < 52; y += 2) for (let i = 1; i < 13; i++) if (i != 6 && i != 7) C(99 + i, y, 's');
      C(101, 36, '+');
      C(106, 54, '+');
      O(99, 37, 14, 17, 'salonS', 'Sinema salonu', 'mutfak', {sin: 1, risk: 2});
      R(137, 19, 24, 43, '~');
      /* köşeler */
      for (const y of[2, 5, 12, 15])
        for (let x = 2; x < 19; x++) if (x % 5 && !(y == 5 && x > 16)) C(x, y, x % 2 ? 'D': 'B');
      O(1, 1, 24, 17, 'depo', 'Kuzey deposu', 'crate', {deg: 2});
      C(13, 18, '+');
      Y(137, 1,
        ['III.II#..II.......IIII..', '......#.................', '.U..U.+..U...U...U...U..',
          '.o..o.#..o...o...o...o..', '......#.................', '##+####.................',
          'A.....#..U...U...U...U..', 'A.....#..o...o...o...o..', 'A.....#.................',
          '..SS..############+#####', '......+.................', '.m....#...MMMM..........',
          '......#...MMMM....#.....', '######..............####', '........................',
          'TEF.v...SS..J....P..LLL.', '........................']);
      O(137, 1, 6, 5, 'ofis', 'Müdür odası', 'ofis', {deg: 3});
      O(144, 1, 17, 9, 'ofis', 'Kiralık ofisler', 'ofis', {deg: 2});
      O(137, 7, 6, 7, 'personel', 'Personel dinlenme', 'giysi', {});
      O(144, 11, 17, 7, 'personel', 'Ofis mutfağı', 'mutfak', {});
      R(12, 63, 1, 17, '#');
      C(12, 78, '+');
      C(12, 67, '+');
      Y(1, 63,
        ['...........', '...........', '...........', '...........', '...........', '...........', '...........',
          '...........', '##+########', '>>>.<.D.DD.', '...........', '.../...>>..', '...........', '...........',
          'D.B.D.B.DD.', '...........', '...........']);
      O(1, 63, 11, 8, 'wc', 'Tuvalet', '');
      O(1, 72, 11, 8, 'depo', 'Bakım odası', 'insaat', {deg: 2});
      C(6, 62, '+');
      for (let y = 64; y < 78; y += 3) for (let x = 14; x < 23; x++) if (x != 18 && x % 4) C(x, y, 'D');
      O(13, 63, 12, 17, 'depo', 'Güney deposu', 'crate', {deg: 1});
      Y(144, 63,
        ['.eee.eee.eee.ee..', '.................', '..UU...UU...UU...', '..oo...oo...oo...', '.................',
          'I................', 'I....VV...VV.....', 'I................', '........#########', '........#gg...DD.',
          '........+........', '........#DD...DD.', '.................']);
      O(137, 63, 24, 17, 'ofis', 'Teknik ofis ve makine dairesi', 'elk', {deg: 3, risk: 2});
      lift();
      C(146, 62, '#')
    }
  } else { /* ---- otopark ---- */
    for (const x of[26, 131]) {mer(x, 5, 1); mer(x, 63, 0)}
    R(1, 18, 24, 1, '#');
    R(25, 1, 1, 18, '#');
    R(15, 1, 1, 17, '#');
    for (let x = 2; x < 14; x += 2) C(x, 1, '€');
    for (const y of[6, 10]) for (let x = 3; x < 13; x++) if (x % 5) C(x, y, '€');
    O(1, 1, 14, 17, 'teknik', 'Elektrik odası', 'elk', {risk: 2, deg: 2});
    C(8, 18, '+');
    Y(16, 11, ['..¥¥.¥¥..', '.........', '.........', 'D.......D', '>.......<']);
    O(16, 1, 9, 17, 'teknik', 'Jeneratör odası', 'insaat', {});
    C(18, 18, '+');
    C(15, 14, '+');
    R(136, 18, 25, 1, '#');
    R(136, 1, 1, 18, '#');
    for (const [x, y]of[[140, 4], [146, 4], [152, 4], [140, 11], [146, 11], [152, 11]])
      for (let i = 0; i < 2; i++) C(x + i, y + 1, '¥');
    for (let y = 2; y < 17; y++) if (y % 4) C(160, y, y % 3 ? '>': 'D');
    O(137, 1, 24, 17, 'teknik', 'Kazan dairesi', 'insaat', {risk: 3, deg: 3});
    C(148, 18, '+');
    C(136, 9, '+');
    R(1, 62, 24, 1, '#');
    R(25, 62, 1, 18, '#');
    R(13, 63, 1, 17, '#');
    Y(1, 63,
      ['eeee.eeee...', '............', 'UUU..UUU....', 'ooo..ooo....', '............', 'I...........',
        'I...VV......', 'I...........', '............', '########+###', 'gg.....g.DD.', '............',
        'g..jj...jj..', '............', 'g...........', 'g..DD..DD...', '............']);
    O(1, 63, 12, 9, 'ofis', 'Güvenlik ofisi', 'guv', {risk: 3, deg: 3});
    O(1, 73, 12, 7, 'depo', 'Emanet dolabı', 'silah', {risk: 3, deg: 3});
    Y(14, 63,
      ['AAAAAA.AAA.', '...........', '...........', '.MM...MM...', '...........', '...........', '..Z..Z.....',
        '..Z..Z.....', '...........', '...........', 'TEF.v......', '...........', '...........', '...........',
        '...........', '...........', '...........']);
    O(14, 63, 11, 17, 'personel', 'Nöbetçi odası', 'giysi', {});
    C(13, 66, '+');
    C(20, 62, '+');
    C(5, 62, '+');
    C(25, 77, '+');
    R(136, 62, 25, 1, '#');
    R(136, 62, 1, 18, '#');
    for (const y of[65, 68]) for (let x = 138; x < 160; x++) if (x % 6 && x % 6 != 5) C(x, y, x % 3 ? 'D': 'B');
    for (const y of[72, 75]) for (let x = 144; x < 160; x++) if (x % 5) C(x, y, 'B');
    O(137, 63, 24, 17, 'depo', 'Depo A', 'crate', {deg: 2});
    C(136, 78, '+');
    C(150, 62, '+');
    lift();
    /* batı: personel koridoru ve dört depo */
    R(4, 19, 1, 43, '#');
    R(14, 19, 1, 43, '#');
    for (const y of[29, 40, 51]) R(4, y, 11, 1, '#');
    C(2, 18, '+');
    C(2, 62, '+');
    O(1, 19, 3, 43, 'servis', 'Personel koridoru', 'crate');
    [[19, 10], [30, 10], [41, 10], [52, 10]].forEach(([y, h], i) => {
      C(4, y + 4, '+');
      C(14, y + 5, '+');
      for (let j = 0; j < h; j += 3) for (let x = 6; x < 13; x++) if (x != 9) C(x, y + j, (x + j) % 3 ? 'D': 'B');
      O(5, y, 9, h, 'depo', 'Depo ' + 'BCDE'[i], 'crate', {deg: 1 + (i == 2)})
    });
    /* doğu: bakım alanı */
    R(146, 18, 1, 45, '#');
    for (const y of[33, 48]) R(146, y, 15, 1, '#');
    for (const [y, h]of[[19, 14], [34, 14], [49, 13]]) {
      C(146, y + 6, '+');
      for (let j = 2; j < h - 2; j += 4)
        for (let x = 149; x < 159; x++) if (y == 34 ? /15[0167]/.test(x): x % 5) C(x, y + j, y == 34 ? '¥': x % 2 ? '>': 'D')
    }
    C(153, 33, '+');
    C(153, 48, '+');
    O(147, 19, 14, 14, 'teknik', 'Bakım atölyesi', 'insaat', {risk: 2, deg: 2});
    O(147, 34, 14, 14, 'teknik', 'Pompa dairesi', 'insaat', {risk: 2, deg: 2});
    O(147, 49, 14, 13, 'teknik', 'Havalandırma', 'elk', {risk: 3, deg: 3});
    /* merkez lobi */
    for (let x = 62; x < 100; x++) for (const y of[34, 48]) C(x, y, x > 77 && x < 84 ? ':': '=');
    for (let y = 34; y < 49; y++)
      for (const x of[62, 99]) C(x, y, y > 39 && y < 43 ? ':': y == 34 || y == 48 ? '#': '=');
    R(66, 38, 3, 5, '~');
    R(93, 38, 3, 5, '~');
    for (const x of[72, 88]) {
      C(x - 1, 35, 'P');
      C(x, 35, 'y');
      C(x + 1, 35, 'y');
      C(x, 47, 'P');
      C(x + 1, 47, 'v')
    }
    O(63, 35, 36, 13, 'lobi', 'Otopark lobisi', '');
    /* giriş kontrol noktaları */
    for (const [x, y]of[[48, 71], [120, 3]]) {
      kutu(x, y, 5, 5);
      C(x - 1, y + 2, '+');
      Y(x, y, ['UU..I', 'oo...', '.....', '.....', 'D...B']);
      O(x, y, 5, 5, 'ofis', 'Kontrol noktası', 'guv', {risk: 2, deg: 2})
    }
    /* taşıyıcı kolonlar */
    for (const y of[12, 24, 56, 68]) for (let x = 36; x < 129; x += 8) if (g[y][x] == '.') C(x, y, '#');
    for (const y of[31, 41, 51])
      for (const x of[20, 28, 36, 44, 52, 107, 115, 123, 131, 139]) if (g[y][x] == '.') C(x, y, '#');
    for (const y of[1, 19, 62])
      od.unshift({x: 26, y, w: 110, h: y == 19 ? 43: 18, k: 'otopark', ad: 'Kapalı otopark', lt: 'crate'});
    od.unshift({x: 15, y: 19, w: 131, h: 43, k: 'otopark', ad: 'Kapalı otopark', lt: 'crate'})
  }
  /* koridorların duvar dibi: bank, saksı, otomat, çöp kovası. Kapı ve dükkân girişi önüne konmaz */
  if (L) {
    const dv = c => c == '#' || c == '=', diz = (x, y, dx, dy, wx, wy, s) => {
      for (let i = 0; i < s.length; i++)
        if (g[y + dy * i][x + dx * i] != '.' || !dv(g[y + dy * i + wy][x + dx * i + wx])) return 0;
      for (const i of[-1, s.length]) if (!dv((g[y + dy * i + wy] || [])[x + dx * i + wx])) return 0;
      [...s].forEach((c, i) => C(x + dx * i, y + dy * i, c));
      return 1
    };
    /* dikey duvarlar: boydan boya sağır, otomatlar burada */
    const V = [[32, 1, 28, 'PyyP'], [32, 1, 42, 'vvÇ'],
      [32, 1, 49, 'PyyP'], [129, -1, 28, 'vvÇ'], [129, -1, 49, 'PyyÇ'], [64, -1, 29, 'PyyP'], [64, -1, 35, 'vÇ'],
      [64, -1, 46, 'ÇyyP'], [97, 1, 29, 'PyyÇ'], [97, 1, 43, 'Çv'], [97, 1, 47, 'PyyP'],
      ...(L == 1 ? [[26, -1, 48, 'PyyP'], [26, -1, 56, 'vÇ'], [135, 1, 36, 'PyyP']]:
        [[26, -1, 32, 'PyyP'], [26, -1, 41, 'PyyÇ'], [135, 1, 31, 'PyyP'], [135, 1, 43, 'vÇ']])];
    for (const [x, w, y, q]of V) diz(x, y, 0, 1, w, 0, q);
    /* dükkân araları: iki vitrinin ortasındaki ayağa yaslı */
    const Q = ['PyyP', 'yyÇ', 'PyyP', 'PyyÇ'];
    let n = L;
    for (const [y, w, o]of[[19, -1, 0], [25, 1, 7], [55, -1, 3], [61, 1, 9]]) {
      let son = -99;
      for (let x = 27 + o; x < 134; x++) {
        if (g[y + w][x] != '#' || x - son < 14 ||
          AVSIP.some(q => q[0] == L && x > q[1] - 3 && x < q[1] + q[3] && y >= q[2] && y < q[2] + q[4]))
          continue;
        if (diz(x - 1, y, 1, 0, 0, w, Q[n % 4])) {n++; son = x}
      }
    }
  }
  /* kapalı kalan tek tük boşluğu koliyle doldur */
  {
    const Z = new Uint8Array(AW * AH), q = [L == 0 ? [80, 42]: [67, 40 + (L == 1 ? 6: 0)]],
      yr = c => '.+:'.includes(c);
    Z[q[0][1] * AW + q[0][0]] = 1;
    while (q.length) {
      const [x, y] = q.pop();
      for (const [a, b]of[[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const X = x + a, Y = y + b;
        if (X > 0 && Y > 0 && X < AW - 1 && Y < AH - 1 && !Z[Y * AW + X] &&
          yr(g[Y][X])) {Z[Y * AW + X] = 1; q.push([X, Y])}
      }
    }
    for (let y = 1; y < AH - 1; y++)
      for (let x = 1; x < AW - 1; x++) if (g[y][x] == '.' && !Z[y * AW + x]) g[y][x] = 'B'
  }
  /* önüne eşya gelen kapı: o eşya kalkar, kapı barikatla tutulur (avKapBar kurar) */
  const kpb = [];
  for (const [x, y]of AVKPB[L]) g[y][x] = '+';
  for (let y = 1; y < AH - 1; y++) for (let x = 1; x < AW - 1; x++) {
    if (g[y][x] != '+') continue;
    const z = AVKPB[L].find(q => q[0] == x && q[1] == y),
      d = z ? z.slice(2): [[1, 0], [-1, 0], [0, 1], [0, -1]].find(([a, b]) => !'.+:#=~'.includes(g[y + b][x + a]));
    if (!d) continue;
    const [a, b] = d, yer = [-1, 0, 1].filter(u => {
      const X = x + a + (b ? u: 0), Y = y + b + (a ? u: 0);
      if ('#=~+:$'.includes(g[Y][X])) return 0;
      g[Y][X] = '.';
      return 1
    });
    kpb.push({x, y, a, b, yer, od: od.find(o => x + a >= o.x && x + a < o.x + o.w && y + b >= o.y && y + b < o.y + o.h)})
  }
  /* iki karelik eşyanın tek kalan yarısını kaldır */
  {
    const bt = new Set;
    for (let y = 0; y < AH; y++) for (let x = 0; x < AW; x++) {
      const c = g[y][x];
      if (!'SZMynbz'.includes(c) || bt.has(y * AW + x)) continue;
      if (g[y][x + 1] == c && !bt.has(y * AW + x + 1)) bt.add(y * AW + x + 1);
        else if (g[y + 1][x] == c) bt.add((y + 1) * AW + x); else g[y][x] = '.'
    }
  }
  /* otomat ağır model: bütün AVM'de 20 tane kalır, ötekilerin yerine mekâna uyan hafif eşya gelir */
  for (let y = 0; y < AH; y++) for (let x = 0; x < AW; x++) {
    if (g[y][x] != 'v' || AVOTO[L].some(q => q[0] == x && q[1] == y)) continue;
    const o = od.filter(o => x >= o.x && x < o.x + o.w && y >= o.y && y < o.y + o.h)
      .sort((a, b) => a.w * a.h - b.w * b.h)[0] || {};
    g[y][x] = /kafe|lokanta/.test(o.tip) ? (x % 8 < 4 ? 'F': 'C'): o.k == 'yemek' || o.no == 49 ? 'C': o.k == 'personel' ? 'w': 'P'
  }
  return {g, od, kpb}
}
