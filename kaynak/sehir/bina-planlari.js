/* KONU: Şehir binalarının oda planları ve iç kurulumu */
/* ==== BİNA İÇLERİ ====
   Kat planı harf harf çizilir. # duvar, + kapı, : geniş geçiş, = camekân, rakam: odanın türü (oda listesinden).
   Mobilya sırtını yanındaki duvara döner; ortadakiler sıranın yönüne göre dizilir. */
const yan = (...q) => q[0].map((_, i) => q.map(k => k[i]).join('')), kol = t => [...t];
const PLAN = {g: {lt: 'mutfak', oda: {1: 'market', 2: 'depo', 3: 'wc'},
  p: [[1, 1,
    ['CCRRR#DD.B', '.....#...2', 'R....+...B', 'R.GG.##+##', 'R....#.3WL', 'R.GG.#####', '.......RRR', '.YY..K....',
      '1....$o..I', 'R....V....']]]},
  e: {lt: 'eczane', oda: {1: 'eczane', 2: 'depo', 3: 'wc'},
    p: [[1, 1,
      ['xxxxx#D.B', '.....#...', 'x.xx.+.2.', 'KV$K.#B.D', '.....####', 'x.xx.#WL.', 'x....+.3.', 'x....####',
        'x1......x']]]},
  s: {lt: 'silah', oda: {1: 'silah', 2: 'depo', 3: 'wc'},
    p: [[1, 1,
      ['gggggg#DDD', '......+...', 'VV$VV.#.2B', '......#B.B', 'g.....####', 'g.jj..#WL.', 'g.....+.3.',
        'g.....####', '1........w']]]},
  k: {lt: 'giyim', oda: {1: 'giyim', 2: 'depo'},
    p: [[1, 1,
      ['kkkk.#DDB', '.....+...', 'k.aa.#.2B', 'k....####', 'k.ff.....', 'k........', 'K$K..####', '.....q.qX',
        '1........']]]},
  z: {lt: 'mutfak', oda: {1: 'salonS', 2: 'depo', 3: 'wc', 4: 'oyun', 5: 'ofis', 6: 'fuaye'},
    p: [[1, 1,
      ['............................', '.............1..............', '............................',
        ...Array.from({length: 12}, (_, i) => i % 2 ? '............................': '..ssssssssss....ssssssssss..'),
        '####::##################::##', 'P...........................', '......6.....................',
        '............................', '.......KKpKVVK$KKpK.........', '............................',
        '..c...c..............c...c..', '............................', '###+######+##....##+########',
        'W.W.W.W#DD.B#....#t.tt..tttt', '3......#..2.#....#.4........', '.......#D..B#....#t........t',
        'L......#D...#....#t..c..c..t', 'L......#..BB#....#..........', '#############....#t........t',
        'IUI..H.DDDB.#....#..........', '.o..........+....#t........t', 'U..5......B.#....#..........',
        'o.....SS.BB.#....#CC.vv...P.', '............#....#..........', 'P..QQ.......#....#P..yy..yy.']]]},
  m: {lt: 'avm',
    oda: {1: 'market', 2: 'depo', 3: 'wc', 5: 'moda', 6: 'elektronik', 7: 'kitap', 8: 'kafe', 9: 'oyuncak',
      0: 'avm', '@': 'mutfak'},
    p: [[1, 1,
      yan(['DD.B#CCCCRRRRRRR', '....#...........', 'D.2.+..GGGGGG..R', 'BB..#..........R', '#####..GGGGGG..R',
        'WL..#..........R', '.3..+..YYY.YYY..', '#####..........R', 'R1....K$K.K$K..v', 'R..............P'],
        kol('##########'),
        ['DB#kkkkkkk', '..+.......', '2B#.aa.aa.', '###......k', 'k...ff.f.k', 'k.........', 'k..aa.aa.k',
          'k.........', '5....K$K.P', 'X........X'],
        kol('##########'),
        ['DD.#eeeeeeee', '...+........', 'B2.#..nn..nn', '####........', 'e...VV.VV..e', 'e..........e',
          'e...VV.VV..e', 'e..........e', '6......K$K..', 'tt.........P'])],
      [1, 11, ['=====::::=======#===::::===#====::::====']], [14, 12, ['0']], [16, 13, ['P.yy..vv.P']],
      [1, 16, ['==:::===#...#===::::===::==#...#===:::==']],
      [1, 17,
        yan(['H......P', 'H.HHH..H', 'H......H', 'H.HHH..H', 'H.......', 'Jm......', '7...K$K.', '........',
          '####+###', 'WL#....B', '.3+..2.D', '..#DD.BB'],
          kol('############'), kol('............'), kol('............'), kol('............'), kol('############'),
          ['..............', '.c..c..c..c...', '..............', '.c..c..c..c..P', '8.............',
            '.iii..ii......', '.KVK$KKKKp..vv', '..............', '####+####+####', 'OET..TF#..WL.W',
            '.@.....#.3....', 'TT.DD.B#....W.'],
          kol('############'), kol('............'), kol('............'), kol('............'), kol('############'),
          ['u......P', 'u.uuu..u', 'u......u', 'u.uuu..u', '.......u', 'u.uuu...', '9.......', '....K$KP',
            '#+######', '..DD.BBB', '.2......', 'BB.DD..D'])]]}};
/* harf -> [model, sandık türü ('' ise yağmalanmaz), duvara yaslanma payı, ek] */
const ESYA = {Ç: ['copKova', '', .16],
  R: ['mrk', 'mutfak', .3], G: ['mrkG', 'mutfak', 0], x: ['ecz', 'eczane', .3], e: ['elk', 'avm', .3],
  u: ['oyn', 'avm', .3], k: ['giy', 'giyim', .3], H: ['ktp', 'ev', .32], g: ['slh', 'silah', .36],
  j: ['slhG', 'silah', 0], D: ['dep', 'crate', .22], B: ['koli', 'crate', .12], Y: ['reyon', 'mutfak', 0],
  C: ['dolapCam', 'mutfak', .22], F: ['buzdolabi', 'mutfak', .2], T: ['mTezgah', 'mutfak', .2], E: ['mEvye', '', .2],
  O: ['mOcak', '', .2], K: ['bnk', '', 0], V: ['vitrin', '*', 0], $: ['bnk', '', 0, 'yazarkasa'],
  p: ['bnk', '', 0, 'patMis'], w: ['sebil', '', .2], W: ['klozet', '', .2], L: ['lavabo', '', .26],
  N: ['komodin', '', .26], J: ['berjer', '', .12], A: ['ward', 'giysi', .36], Q: ['sifonyer', 'giysi', .26],
  P: ['bitki', '', .1], U: ['ofisMasa', 'ofis', .12], I: ['dosya', 'ofis', .26], X: ['manken', '', 0],
  a: ['aski', 'giyim', 0], f: ['katMasa', 'giyim', 0], q: ['kabin', '', .1], v: ['otomat', 'mutfak', .14],
  t: ['atari', '', .18], s: ['koltukS', '', 0], c: ['kafeMasa', '', 0], m: ['sehpa', '', 0],
  S: ['kanepe', '', .14, 0, 1], Z: ['yatak', '', .1, 0, 1], M: ['yemekMasa', '', 0, 0, 1],
  n: ['tvUnite', '', .3, 0, 1], b: ['kuvet', '', .1, 0, 1], z: ['somine', '', .3, 0, 1], '%': ['ciftY', '', 0],
  d: ['camasirM', 'giysi', .2], l: ['lambader', '', .1], r: ['oyKutu', 'ev', .2], '&': ['bufe', 'ev', .26],
  '?': ['portmanto', 'giysi', .28], '>': ['tezgahAlet', 'insaat', .2], '<': ['aletSandik', 'insaat', .1],
  '/': ['aletAraba', 'insaat', .1], '(': ['lastikY', '', .1], y: ['bankSokak', '', 0, 0, 1]};
/* planı kareye döker; duvar ve oda bilgisi G.ic içinde 3B kabuğa kalır */
function icKur(b) {
  const pl = PLAN[b.id], W = b.w, H = b.h, g = new Array(W * H).fill('.'), I = (x, y) => y * W + x,
    ch = (x, y) => x < 0 || y < 0 || x >= W || y >= H ? '~': g[I(x, y)];
  for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) if (!x || !y || x == W - 1 || y == H - 1) g[I(x, y)] = '#';
  for (const [X, Y, r]of pl.p) r.forEach((s, j) => {
    for (let i = 0; i < s.length; i++) if (X + i < W - 1 && Y + j < H - 1) g[I(X + i, Y + j)] = s[i]
  });
  for (const [x, y]of doorCells(b)) g[I(x - b.x, y - b.y)] = '!';
  /* odalar */
  const rm = new Int16Array(W * H).fill(-1), od = [], sinir = c => '#+:=!~'.includes(c);
  for (let i = 0; i < W * H; i++) {
    if (rm[i] >= 0 || sinir(g[i])) continue;
    const n = od.length, q = [i];
    let k = null;
    rm[i] = n;
    while (q.length) {
      const j = q.pop(), x = j % W, y = j / W | 0, c = g[j];
      if ((c >= '0' && c <= '9' || c == '@') && k == null) {k = pl.oda[c]; g[j] = '.'}
      for (const [a, d]of[[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const c2 = ch(x + a, y + d);
        if (!sinir(c2) && rm[I(x + a, y + d)] < 0) {rm[I(x + a, y + d)] = n; q.push(I(x + a, y + d))}
      }
    }
    od.push(pl.th && pl.th[i] || k || pl.oda[0] || 'depo')
  }
  /* AVM: alet tezgâhı ağır model, bir odada en çok 2; fazlası hafif alet rafı olur */
  if (G.avm) {
    const say = {};
    g.forEach((c, i) => {if (c == '>' && (say[rm[i]] = (say[rm[i]] || 0) + 1) > 2) g[i] = 'İ'})
  }
  G.ic[b.id] = {g, rm, od, W, H};
  const dk = (k, x, y, r) => G.dk.push([k, b.x + x + .5, b.y + y + .5, r]), duv = c => c == '#' || c == '=',
    PI = Math.PI, bitti = new Set();
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const c = g[I(x, y)], X = b.x + x, Y = b.y + y;
    if (c == '#') {
      blk(X, Y);
      /* gerçek duvar: dayalı eşya yüzünden eşya sayılmasın (kutle.js) */
      const e = at(X, Y);
      if (e && e.t == 'brick') e.dvr = 1;
      continue
    }
    if (c == '=' || c == '~') {blk(X, Y, 1); continue}
    if (bitti.has(I(x, y)) || c == '.' || sinir(c)) continue;
    const n = duv(ch(x, y - 1)), s = duv(ch(x, y + 1)), w = duv(ch(x - 1, y)), e = duv(ch(x + 1, y));
    if (c == 'h' || c == 'o' || c == 'i') {
      const D = [[0, -1, PI], [1, 0, PI / 2], [-1, 0, -PI / 2], [0, 1, 0]],
        k = D.find(([a, d]) => 'KVUM$c'.includes(ch(x + a, y + d))),
        r = k ? k[2]: n ? 0: s ? PI: w ? PI / 2: e ? -PI / 2: 0;
      dk(c == 'h' ? 'plastikS': c == 'o' ? 'ofisS': 'barS', x, y + (c == 'i' ? .12: 0),
        r + (R() - .5) * (c == 'i' ? 6: .7));
      continue
    }
    if (c == '^') {
      for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) {bitti.add(I(x + i, y + j)); blk(X + i, Y + j, 1)}
      const q = at(X, Y);
      q.mob = 'merdivenIc';
      q.im = 1;
      q.ry = 0;
      q.dx = .5;
      q.dy = 1;
      q.of2 = 0;
      continue
    }
    if (c == '%') {
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {bitti.add(I(x + i, y + j)); blk(X + i, Y + j, 1)}
      const q = at(X, Y);
      q.mob = 'ciftY';
      q.im = 1;
      q.ry = 0;
      q.dx = q.dy = .5;
      q.of2 = .1;
      for (const [i, j]of[[1, 0], [0, 1], [1, 1]]) at(X + i, Y + j).vo = q;
      continue
    }
    const E = ESYA[c];
    if (!E) throw Error('plan harfi: ' + b.id + ' ' + c);
    let[mo, lt, of2, top, iki] = E, r, dx = 0, dy = 0;
    if (c == 'y' && G.avm) of2 = .17;
    if (iki) {
      const yat = ch(x + 1, y) == c && !bitti.has(I(x + 1, y));
      if (!yat && ch(x, y + 1) != c) throw Error('çift eşya: ' + b.id + ' ' + c + x + ',' + y);
      if (yat) {
        r = n ? 0: s ? PI: 0;
        if (c == 'S' && !n && !s) r = PI;
        dx = .5
      } else {r = w ? PI / 2: e ? -PI / 2: PI / 2; dy = .5}
      if (!(yat ? n || s: w || e)) of2 = 0;
      bitti.add(I(x + dx * 2, y + dy * 2));
      blk(X + dx * 2, Y + dy * 2, 1);
      if (c == 'M')
        for (const [a, d, q]of[[-.45, -.72, 0], [.45, -.72, 0], [-.4, .72, PI], [.5, .74, PI]])
          if (R() < .8)
            dk('sandalyeDeri', x + (yat ? a + .5: d), y + (yat ? d: a + .5), q + (yat ? 0: PI / 2) + (R() - .5) * .6)
    } else {
      const kendi = a => ch(x + a, y) == c, dik = (ch(x, y - 1) == c || ch(x, y + 1) == c) && !kendi(1) && !kendi(-1);
      r = n ? 0: w ? PI / 2: e ? -PI / 2: s ? PI: dik ? PI / 2: 0;
      if (n && (w || e) && (ch(x, y + 1) == c) && !kendi(1) && !kendi(-1)) r = w ? PI / 2: -PI / 2;
      if (!(n || s || w || e)) {
        of2 = 0;
        if ('uH'.includes(c)) mo += 'G'
      }
      /* dikey tezgâh: müşteri batıda, kasiyer doğuda */
      if ('KV$p'.includes(c)) {
        const t = (a, d) => 'KV$p'.includes(ch(x + a, y + d));
        r = (t(0, -1) || t(0, 1)) && !t(1, 0) && !t(-1, 0) ? PI / 2: 0
      }
      if (c == 's') r = PI;
      if (c == 'U') {
        if (ch(x, y + 1) == 'o') r = PI, of2 = 0; else if (ch(x + 1, y) == 'o') r = -PI / 2, of2 = 0
      }
      if (c == 'c') for (let i = 0, k = 2 + (R() * 3 | 0), q = R() * 6; i < k; i++) {
        const a = q + i * 6.283 / k;
        dk('kafeS', x + Math.sin(a) * .72, y + Math.cos(a) * .72, a + PI + (R() - .5) * .5)
      }
    }
    if (c == 'V') lt = b.in == 'silah' ? 'silah': b.in == 'avm' ? 'avm': 'mutfak';
    if (c == 'D' || c == 'B')
      lt = R() < .4 && pl.lt != 'silah' ? pl.lt: R() < .12 && pl.lt == 'silah' ? 'silah': 'crate';
    if (c == 'G' || c == 'R') lt = 'mutfak';
    if (pl.lo && E[1]) lt = pl.lo(x, y, c, E[1]);
    let q;
    if (lt) {
      /* bir kısmı çoktan yağmalanmış */
      q = nat(X, Y, c == 'B' ? 'crate': 'shelf',
        R() * (b.az || b.vil && b.vil.hr ? 2.4: 1) <
          ('AQ?&d><'.includes(c) ? .44: 'GRxeukjgaHY'.includes(c) ? .56: .74) ?
          1: 0);
      if (q) {q.lt = lt; q.wr = 1}
    } else {blk(X, Y, 1); q = at(X, Y)}
    if (q) {
      if (iki) {
        const o = at(X + dx * 2, Y + dy * 2);
        if (o) o.vo = q
      }
      q.mob = mo;
      q.im = 1;
      q.ry = r;
      q.dx = dx;
      q.dy = dy;
      q.of2 = of2;
      q.top = top || 0;
      if (c == 'w') q.sb = 1 + (R() * 5 | 0) / 4;
      q.bt = b.in == 'sinema' ? 'sinema': pl.bt ? pl.bt(x, y): pl.lt
    }
  }
  if (b.vil) for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
    const i = I(x, y);
    if (rm[i] < 0 || g[i] != '.' || at(b.x + x, b.y + y)) continue;
    let r = R();
    for (const [k, p]of YERE[od[rm[i]].replace(/\d/, '')] || []) if ((r -= p) < 0) {
      const m = {yerGiysi: 4, yerOyuncak: 3, yerKitap: 2}[k];
      dk(m ? k + (R() * m | 0): k, x + (R() - .5) * .4, y + (R() - .5) * .4, R() * 6.28);
      break
    }
  }
  /* köşede sıkışan, yanına varılamayan sandıklar boş sayılır */
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
    const e = at(b.x + x, b.y + y);
    if (e && e.im && e.n && ![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, d]) => !at(e.x + a, e.y + d))) e.n = 0;
    if (b.in != 'avm') rafSeyrek(e)
  }
}
/* ==== VİLLA MAHALLESİ ====
   12 bahçeli ev; her birinin kat planı, cephesi, çatısı, çiti ve bahçesi ayrı. Tek dış kapı vardır. */
const EVO = {1: 'salon', 2: 'yatak', 3: 'mutfak', 4: 'banyo', 5: 'cocuk', 6: 'hol', 7: 'camasir', 8: 'ofis'},
  evo = o => ({...EVO, ...o}), LN = [[28, 34], [88, 94]];
