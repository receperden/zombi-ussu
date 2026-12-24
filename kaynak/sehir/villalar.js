/* KONU: Villaların planları ve bahçeleri */
/* lot: arsa [x,y,g,d]; w,h ev; kapı [yön,konum]; cephe rengi c, alt şerit al, kepenk ke, çatı ca; ru: çatı biçimi; ci: çit */
const VILLA = [{n: 1,
  lot: [6, 8, 26, 19], x: 8, y: 11, w: 15, h: 11, d: ['s', 6], c: '#c9c2ae', al: '#6b4a34', ke: '#34506b',
  ca: '#5a4a44', kp: '#7a2f26', ru: 'uzun', ci: 'beyaz', ver: 4, gar: 1, o: evo(),
  p: ['%%.N#WLb#TEOF', '%%..#..b#....', '..2.#.4.#.3..', 'A..Q##+##:::#', '##+##.......P', 'nn..l..MM...&',
    '............&', '.m...........', 'SSJ.1..?.H&HP']},
  {n: 5, lot: [34, 8, 26, 19], x: 38, y: 12, w: 18, h: 10, d: ['s', 10], c: '#8f9d86', al: '#7c7468', ke: '#e2dccb',
    ca: '#4a4d50', kp: '#c9b27a', ru: 'kirma', ci: 'cali', ver: 5,
    o: evo({1: 'salon3', 2: 'yatak3', 3: 'mutfak3', 4: 'banyo2'}),
    p: ['TEOF.#%%.N#WL..b', '.....#%%..#....b', '.3...#.2.A#.4...', '::::####+##+####', '....nnPH.&..#ZZA',
      '............+..Q', '.MM..m....l.#r5.', '&...SSJ.1..?#..H']},
  {n: 11, lot: [62, 8, 26, 19], x: 64, y: 11, w: 14, h: 11, d: ['s', 6], c: '#7d5b3f', al: '#7f7a70', ke: '#3b2b20',
    ca: '#39443a', kp: '#2f4a3d', ru: 'uzun', ci: 'tahta', ver: 4, gar: 1,
    o: evo({1: 'salon4', 2: 'yatak4', 3: 'mutfak2', 4: 'banyo3'}),
    p: ['A%%N.#TEOF..', '.%%..#..MM..', '..2.Q#..3..&', '###+###::###', '....zz......', 'HP.....#####',
      '...m...#WL.b', 'J...J..+...b', '..SS.1.#.4..']},
  {n: 3, lot: [34, 36, 26, 19], x: 38, y: 39, w: 17, h: 11, d: ['s', 8], c: '#a7b3ba', al: '#5d6468', ke: '#6e2f2a',
    ca: '#594038', kp: '#e0dccf', ru: 'uzun', ci: 'beyaz', ver: 4, o: evo({1: 'salon2', 2: 'yatak2', 5: 'cocuk2'}),
    p: ['%%N#ZZ.H#bW#TEO', '%%.#....#b.#..F', 'A2.#5.r.#L4#.3.', 'Q..#..Q.#..#MM.', '#+###+###+####+',
      '..nn..PH&.Q.?..', '...............', '..m....MM.....&', '.SSJ.1..HH?..JP']},
  {n: 7, lot: [6, 36, 26, 19], x: 8, y: 38, w: 15, h: 12, d: ['s', 7], c: '#d3c7a0', al: '#8a5f45', ke: '#5b6b48',
    ca: '#6d3b2e', kp: '#4a3324', ru: 'kirma', ci: 'tas', ver: 3, gar: 1,
    o: evo({1: 'salon3', 3: 'mutfak2', 4: 'banyo2', 5: 'cocuk2'}),
    p: ['TEOF#nn.H#%%N', '....#....#%%.', '.3..:....#.2.', '.MM.:.m..+...', '....#SSJ1#Q.A', '########:####',
      'WLb#?HQ...#ZZ', '..b#..6..#...', '...+.....+.5.', '.4.#P...l#r.Q']},
  {n: 8, lot: [62, 36, 26, 19], x: 65, y: 38, w: 17, h: 12, d: ['s', 9], c: '#b9b1a4', al: '#4f3a2e', ke: '#26343c',
    ca: '#35393d', kp: '#8a6a35', ru: 'dik', ci: 'demir', ver: 4, o: evo({1: 'salon4', 2: 'yatak3', 3: 'mutfak3'}),
    p: ['H.zz.H#WL.b#A%%', '......#...b#.%%', 'J.m...#.4..#2.N', '......##+###..Q', 'SSl.1.:.6..+...',
      '####::#....####', 'TEOF..#H..Q#ZZA', '......#....+...', '.3.MM.:....#.5.', '......#?..P#r.Q']},
  {n: 2, lot: [6, 68, 26, 19], x: 9, y: 70, w: 14, h: 12, d: ['s', 6], c: '#e0ddd0', al: '#5c4331', ke: '#3f5a78',
    ca: '#5b5148', kp: '#d9cfae', ru: 'uzun', ci: 'tahta', ver: 4, o: evo({2: 'yatak4', 3: 'mutfak3', 4: 'banyo3'}),
    p: ['nnPHH&#TTEOF', '......:.....', '.m....:.MM..', 'SSJ.1.:...3.', '####+###+###', '%%N#.HQ..#WL',
      '%%.#.6...+..', '.2.+.....#.4', 'A..#.....#bb', 'Q..#P..?l###']},
  {n: 6, lot: [34, 68, 26, 19], x: 42, y: 69, w: 14, h: 13, d: ['s', 10], c: '#95757a', al: '#d6cfbf',
    ke: '#e2dccb', ca: '#403a42', kp: '#30343a', ru: 'dik', ci: 'cali', ver: 3,
    o: evo({1: 'salon2', 2: 'yatak2', 4: 'banyo2'}),
    p: ['%%.A#UIH#WLb', '%%..#o..#..b', 'N.2.#..8#4..', '##+###+##+##', 'P..6.......?', '#:::###:::##',
      'F..T#nn....&', 'E...#......H', 'O.3.:.m..J..', '.MM.:......P', '....#SSJ1..l']},
  {n: 12, lot: [62, 68, 26, 19], x: 66, y: 70, w: 18, h: 12, d: ['s', 6], c: '#cfc6b6', al: '#8f8a80',
    ke: '#2e4b43', ca: '#7a4331', kp: '#5a2a24', ru: 'kirma', ci: 'demir', ver: 6,
    o: evo({1: 'salon4', 2: 'yatak3', 3: 'mutfak2', 4: 'banyo2', 5: 'cocuk2'}),
    p: ['%%.N#WL#ZZ.H#ZZA', '%%.A#.b#....#...', '.2..+4b#r.5Q#r5.', '##+######+####+#', '.....6.........?',
      '#:::::#######::#', 'H.....nn#TEOF..&', 'H.......:.......', '&.m..J..:..MM...', 'SSJ..1.l#..3...P']},
  {n: 4, lot: [6, 96, 26, 21], x: 15, y: 98, w: 13, h: 14, d: ['e', 6], c: '#a9875f', al: '#6d6a62', ke: '#efe9d8',
    ca: '#4b3b33', kp: '#3f5a78', ru: 'dik', ci: 'tas', gar: -1,
    o: evo({1: 'salon2', 2: 'yatak4', 3: 'mutfak3', 4: 'banyo3', 5: 'cocuk2'}),
    p: ['TEOF#WLb#dB', '....#..b#..', '.3..#.4.#.7', '::::###+#+#', '....nn....?', '.MM........', '......m...H',
      '&...SSJ.1.P', '##+#####+##', '%%..N#ZZ..A', '%%...#....Q', 'A.2Q.#r.5.H']},
  {n: 10, lot: [34, 96, 26, 21], x: 35, y: 101, w: 16, h: 11, d: ['s', 8], c: '#8aa0a8', al: '#e0dccf',
    ke: '#e8e4d6', ca: '#3d4650', kp: '#a8432f', ru: 'uzun', ci: 'beyaz', ver: 5, gar: 1,
    o: evo({1: 'salon3', 2: 'yatak2', 3: 'mutfak2'}),
    p: ['TEOF.#WL.b#%%A', '..MM.#...b#%%.', '.3...#.4..#.2.', '::::###+###+##', 'PH&.nn......QH', '.........##+##',
      '.....m...#U.IH', 'l........#o8..', '?..SSJ.1.#P..J']},
  {n: 9, lot: [62, 96, 26, 21], x: 73, y: 97, w: 12, h: 15, d: ['s', 4], c: '#b98f86', al: '#5a4a44', ke: '#4a3a34',
    ca: '#54382e', kp: '#cfc8b4', ru: 'dik', ci: 'tahta', ver: 4, o: evo({1: 'salon3', 2: 'yatak3', 4: 'banyo3'}),
    p: ['%%.N#ZZ..A', '%%..#.....', '.2.A#r.5.Q', '##+####+##', 'P....6...?', '#:::###+##', '.....#L.Wb',
      'n.m.S#...b', 'n...S#.4..', 'H.1..#####', '.....:TEOF', '.MM..:.3..', '&....:....']}];
const GARP = [['D>>.D', '.....', '.....', '<....', 'B...(', '.....'],
  ['>.D.B', 'B....', '.....', '....(', '/....', '.....']];
VILLA.forEach((v, i) => {
  const id = 'v' + v.n, [lx, ly, lw, lh] = v.lot;
  v.id = id;
  CITY.push({id, n: 'Villa ' + v.n, x: v.x, y: v.y, w: v.w, h: v.h, H: 2.75, hc: 5, st: 'vil', vil: v, d: [v.d],
    dw: 1, c: v.c, in: 'ev'});
  PLAN[id] = {lt: 'ev', oda: v.o, p: [[1, 1, v.p]]};
  for (const r of v.p) if (r.length != v.w - 2) throw Error('villa planı ' + id + ' ' + r);
  if (v.p.length != v.h - 2) throw Error('villa boyu ' + id);
  const alt = ly + lh - 1, D = v.d;
  v.yol = D[0] == 's' ? [[v.x + D[1], v.y + v.h, 1, alt - v.y - v.h + 1]]:
    [[v.x + v.w, v.y + D[1], lx + lw - 3 - v.x - v.w, 1], [lx + lw - 4, v.y + D[1], 1, alt - v.y - D[1] + 1]];
  const gx = D[0] == 's' ? v.x + D[1]: lx + lw - 4;
  v.kap = [[gx, 2]];
  if (v.ver) v.vr = [clamp(v.x + D[1] - (v.ver >> 1), v.x, v.x + v.w - v.ver), v.y + v.h, v.ver + 1, 2];
  if (v.gar) {
    const x = v.gar > 0 ? lx + lw - 8: lx + 1, y = v.y + v.h - 8, g = 'g' + v.n;
    v.gr = [x, y];
    CITY.push({id: g, n: '', x, y, w: 7, h: 8, H: 2.6, hc: 4.2, st: 'vil', vil: v, gar: 1, d: [['s', 2]], dw: 3,
      c: v.c, in: 'garaj'});
    PLAN[g] = {lt: 'insaat', oda: {0: 'garaj'}, p: [[1, 1, GARP[i % 2]]], car: i % 2};
    v.kap.push([x + 2, 3]);
    v.oto = [x + 2, y + 8, 3, alt - y - 7]
  }
});
/* ev, veranda, yol ve garaj önünde ot bitmez */
const VDOLU = new Uint8Array(200 * 188);
for (const b of CITY)
  if (b.vil)
    for (const [a, c, w, h]of[[b.x, b.y, b.w, b.h], ...b.vil.yol, ...(b.vil.vr ? [b.vil.vr]: []),
      ...(b.vil.oto ? [b.vil.oto]: [])])
      for (let y = c; y < c + h; y++) for (let x = a; x < a + w; x++) VDOLU[y * 200 + x] = 1;
/* bahçedeki eşyalar: [model, x, y, dönüş, kapladığı en, boy] (arsaya göre) */
const BAHCE = {1: [['cocukHavuz', 19, 1, 0, 3, 2], ['camasirIp', 18, 4, 0, 4, 1], ['kulube', 23, 2, 0, 1, 1]],
  5: [['piknik', 1, 14, .2, 2, 2], ['mangal', 1, 11, .5, 1, 1], ['cardak', 22, 3, 0, 2, 2], ['fici', 3, 9, 0, 1, 1]],
  11: [['odunluk', 18, 2, 0, 3, 1], ['fici', 18, 5, 0, 1, 1], ['salincak', 19, 3, 0, 4, 2]],
  3: [['salincak', 22, 4, 1.57, 2, 4], ['cocukHavuz', 22, 11, 0, 3, 2], ['piknik', 1, 15, 0, 2, 2]],
  7: [['camasirIp', 19, 2, 0, 4, 1], ['cicekTarh', 1, 16, 0, 2, 1], ['kulube', 23, 4, 0, 1, 1]],
  8: [['cardak', 22, 2, 0, 2, 2], ['piknik', 22, 8, 1.57, 2, 2], ['mangal', 22, 12, -1.2, 1, 1],
    ['cicekTarh', 2, 16, 0, 2, 1]],
  2: [['cocukHavuz', 19, 2, 0, 3, 2], ['piknik', 19, 7, .1, 2, 2], ['mangal', 23, 6, -.6, 1, 1],
    ['salincak', 19, 12, 0, 4, 2]],
  6: [['kulube', 2, 2, 0, 1, 1], ['camasirIp', 1, 5, 0, 4, 1], ['cicekTarh', 2, 9, 0, 2, 1],
    ['cardak', 2, 13, 0, 2, 2]],
  12: [['cicekTarh', 2, 16, 0, 2, 1], ['mangal', 23, 8, -1.4, 1, 1], ['cicekTarh', 14, 16, 0, 2, 1]],
  4: [['odunluk', 2, 3, 0, 3, 1], ['fici', 1, 6, 0, 1, 1], ['cicekTarh', 10, 18, 0, 2, 1]],
  10: [['camasirIp', 19, 3, 0, 4, 1], ['kulube', 19, 6, 0, 1, 1], ['mangal', 23, 6, -1, 1, 1]],
  9: [['salincak', 2, 3, 0, 4, 2], ['cocukHavuz', 2, 8, 0, 3, 2], ['piknik', 3, 14, .3, 2, 2],
    ['mangal', 7, 13, .4, 1, 1]]};
function villaKur(car) {
  for (const v of VILLA) {
    const [lx, ly, lw, lh] = v.lot, x1 = lx + lw - 1, y1 = ly + lh - 1,
      ac = x => v.kap.some(([a, w]) => x >= a && x < a + w), bos = new Set;
    v.seg = [];
    const cb = {tahta: 1.3, demir: 1.2, beyaz: .9, cali: .97, tas: .7}[v.ci], cit = (x, y, d) => {
      blk(x, y, 1);
      const e = at(x, y);
      if (e && e.t == 'low' && !e.mob) {
        e.vh = cb;
        e.ince = 1;
        e.yon = d
      }
    };
    for (let x = lx; x <= x1; x++) {
      for (const y of[ly, y1]) {
        if (y == y1 && ac(x)) continue;
        cit(x, y, 0);
        v.seg.push([x + .5, y + .5, 0])
      }
    }
    for (let y = ly + 1; y < y1; y++) for (const x of[lx, x1]) {cit(x, y, 1); v.seg.push([x + .5, y + .5, 1])}
    const koru = ([a, b, w, h], m = 0) => {
      for (let x = a - m; x < a + w + m; x++) for (let y = b; y < b + h; y++) bos.add(x + ',' + y)
    };
    v.yol.forEach(q => koru(q, 1));
    if (v.vr) koru(v.vr);
    if (v.oto) koru(v.oto);
    for (const [k, x, y, r, w, h]of BAHCE[v.n] || []) {
      const X = lx + x, Y = ly + y;
      let ok = 1;
      for (let i = 0; i < w; i++)
        for (let j = 0; j < h; j++) if (at(X + i, Y + j) || bos.has((X + i) + ',' + (Y + j))) ok = 0;
      if (!ok) {
        if (window.BAHHATA) BAHHATA.push(v.n + k);
        continue
      }
      for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) {
        blk(X + i, Y + j, 1);
        at(X + i, Y + j).vh = {cocukHavuz: .58, cicekTarh: .59, piknik: .85, fici: .8, kulube: 1}[k] || 0
      }
      G.dk.push([k, X + w / 2, Y + h / 2, r])
    }
    if (v.oto && R() < .65) car(v.oto[0] + 1, v.oto[1] + 1, 1, 3, Math.PI);
    /* ağaç ve çalılar: yürüyüş yolu ile duvar dibi boş kalır */
    for (let i = 0, k = 0; i < 60 && k < 7; i++) {
      const x = lx + 1 + (R() * (lw - 2) | 0), y = ly + 1 + (R() * (lh - 2) | 0), ag = R() < .3;
      if (at(x, y) || bos.has(x + ',' + y) || y < v.y + v.h && x >= v.x - 1 && x <= v.x + v.w ||
        v.gr && x >= v.gr[0] - 1 && x <= v.gr[0] + 7 && y < v.gr[1] + 8)
        continue;
      const e = nat(x, y, ag ? 'tree': 'bush', ag ? 4: 1);
      if (e) k++
    }
    const kx = v.kap[0][0] + (v.kap[0][0] + 2 >= x1 ? -1: 2);
    v.pk = [kx + .5, y1 + 1.35];
  }
  for (const v of VILLA) if (v.gar) {
    const g = PLAN['g' + v.n];
    if (g.car) car(v.gr[0] + 3, v.gr[1] + 4, 1, 3, 0)
  }
}
