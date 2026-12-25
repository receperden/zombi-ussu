/* KONU: Neyin nereye kurulabileceği */
/* ---- inşa ekranı ---- */
/* baştan açık yapılar; ötekiler katalogda kilitli görünür */
const ACIK = new Set(['wall', 'door', 'floor', 'chest', 'arma', 'table', 'chair']),
  kilit = k => k == 'cati' || !ACIK.has(k) && !(S && (S.dk || S.ar && S.ar[k])), kilSoz = k => `${DEF[k].n} kilitli`;
const CATS = [['Yapı', ['wall', 'pencere', 'door', 'fence', 'citkapi', 'floor', 'spike']],
  ['Depo', ['chest', 'msandik', 'rack', 'kitaplik', 'mraf', 'ward', 'fridge', 'cop']],
  ['Tezgahlar', ['bench', 'malz', 'arma', 'pres', ...(DERI ? ['tabak']: []), ...(MADEN ? ['eritme']: [])]], ['Mobilya', ['bed', 'sofa', 'table', 'chair', 'sebil', 'ocak', 'radyo']],
  ['Tarım', ['tarla', 'sera', 'varil', 'kumes']], ['Güvenlik', ['dtelli']],
  ['Dekorasyon', ['hali', 'lamba', 'perde', 'tablo']]],
  PAINTS = new Set(['wall', 'fence', 'floor', 'spike', 'tarla', 'cati', 'hali', 'sera', 'dtelli']);
const BINF = {pres: 'Kullanılmış kağıttan araştırma kağıdı basar', eritme: 'Ham madeni külçe, kırık camı cam yapar', tabak: `Ham deriyi ${TBS / 60} dakikada işler, bir seferde ${TBN} tane`, cati: 'Kapalı odayı tek dokunuşla kaplar', citkapi: 'Sana açılır, zombi üstünden atlayabilir',
  dtelli: 'Düşmanı yavaşlatır, en fazla ' + 10 + ' tane', varil: 'Yağmur yağınca dolar, suyu ocakta kaynatılır',
  ocak: 'Et ve sebze pişirirsin, daha çok doyurur', kumes: 'İki kare kaplar, zamanla yumurta verir',
  sera: 'Tarlanın üstüne kurulur, yarı kat hızlı büyütür. Camı eritme fırınından çıkar', hali: 'Yan yana serince büyük halı olur',
  lamba: 'Yakıp söndürürsün', perde: 'Pencereye takılır', tablo: 'Düz duvara asılır', malz: 'İki kare kaplar',
  arma: 'İki kare kaplar', pencere: 'Pencereli duvar; içeriden dışarı ateş edersin',
  msandik: 'En büyük ve en sağlam depo', kitaplik: 'Kitaplarla dolu ahşap depo', mraf: 'Geniş ve sağlam depo',
  cop: 'İstemediğin eşyaları atar, boşaltırsın', sebil: 'Yavaş yavaş su biriktirir, şişeni doldurursun',
  radyo: 'Açınca cızırtı ve mors sesi gelir', tarla: 'Tohum ek, sula, sebze topla. Toprağa kurulur',
  fence: 'Alçak çit; zombiyi yavaşlatır, üstünden ateş edersin', floor: 'Zemine döşenir, üstüne eşya konur',
  rack: 'Her eşyayı alan depo', fridge: 'Yalnızca yemek ve su alır', ward: 'Her eşyayı alan depo',
  bed: 'İki kare kaplar', sofa: 'İki kare kaplar', table: 'Süs eşyası', chair: 'Süs eşyası',
  bench: 'Yanına gidince üretim yaparsın', wall: 'Tahtadan başlar; taş ve betona kadar yükselir',
  door: 'Sana açılır, düşmana kapalı kalır', spike: 'Üstüne basan düşmanı yaralar', chest: 'Eşyalarını saklar',
  turret: 'Düşmana ateş eder', up: 'Yapının bir üst seviyesini gösterir', mv: 'Yeni yerini göster',
  sec: 'Eşya seç ya da kurulu bir yapıya dokun', del: 'Yapıyı kaldırır, malzemenin yarısı geri gelir'},
  TURN = ['posta', 'varil', 'ocak', 'tabak', 'eritme', 'pres', 'kumes', 'lamba', 'malz', 'arma', 'msandik', 'kitaplik', 'mraf', 'cop', 'sebil',
    'radyo', 'bench', 'chest', 'rack', 'fridge', 'ward', 'bed', 'sofa', 'table', 'chair'];
/* çevrilmediyse sırtını duvara verir */
const TK = () => tool == 'mv' && build && build.mv ? build.mv.t: tool;
const autoR = (x, y) => build.r ?? Math.round(benchR({x, y}) / Math.PI * 2 + 4) % 4;
/* ==== katmanlar: çatı S.rf, halı S.hl; asılan parçalar e.pr perde, e.tb tablo, e.sr sera ==== */
const EKK = new Set(['cati', 'hali', 'perde', 'tablo', 'sera']),
  EKT = new Set(['posta', 'citkapi', 'dtelli', 'varil', 'ocak', 'tabak', 'eritme', 'pres', 'kumes', 'lamba']), DTL = 10,
  rfV = (x, y) => !!(S.rf && S.rf[x + ',' + y]), dtSay = () => G.cells.filter(e => e && e.t == 'dtelli').length;
const duvarK = (x, y) => {const e = at(x, y); return !!e && !e.nat && (e.t == 'wall' || e.t == 'door')};
/* duvarın uzandığı eksen: 0 = doğu-batı, 1 = kuzey-güney, null = köşe */
function duvEks(e) {
  const b = DIR.map(([a, c]) => !!turn(e, e.x + a, e.y + c)), yx = b[1] || b[3], yz = b[0] || b[2];
  if (!yx && !yz) return 0;
  if (e.pn) return yx && !(b[0] && b[2] && !(b[1] && b[3])) ? 0: 1;
  return yx && yz ? null: yx ? 0: 1
}
function asYon(e) {
  const k = duvEks(e);
  if (k == null) return null;
  const s = k ? [1, 3]: [0, 2],
    ic = s.filter(i => flat0(e.x + DIR[i][0], e.y + DIR[i][1]) || rfV(e.x + DIR[i][0], e.y + DIR[i][1]));
  if (ic.length == 1) return ic[0];
  return k ? (P.x > cx(e) ? 1: 3): (P.y > cy(e) ? 0: 2)
}
/* kapalı oda: kareden başlayıp duvarlara kadar yayılır; dışarı kaçarsa kapalı değildir */
function oda(x, y) {
  if (duvarK(x, y)) return null;
  const V = new Set([x + ',' + y]), q = [[x, y]], D = new Set();
  while (q.length) {
    const [a, b] = q.pop();
    for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) {
      if (!i && !j) continue;
      const X = a + i, Y = b + j, k = X + ',' + Y;
      if (duvarK(X, Y)) {D.add(k); continue}
      if (i && j || V.has(k)) continue;
      if (X < 2 || Y < 2 || X >= G.w - 2 || Y >= G.h - 2 || V.size > 160) return null;
      V.add(k);
      q.push([X, Y])
    }
  }
  return D.size < 4 ? null: [...V, ...D].map(k => k.split(',').map(Number))
}
function ekPlan(x, y, own, fl, no, out, d) {
  const k0 = x + ',' + y;
  if (out) return no('Buraya inşa edemezsin');
  if (build.done == k0) return null;
  const pr = (o, c = d.cost[0]) =>
    can(c) ? {x, y, ok: 1, ekk: 1, k: c, e: {}, ...o}: no(`Yetmiyor, gereken: ${cost(c)}`, {e: {}, ...o});
  if (tool == 'hali') {
    const e = at(x, y);
    if (S.hl && S.hl[k0]) return no('Burada halı var');
    if (e && (e.nat || e.t == 'tarla' || duvarK(x, y))) return no('Halı buraya serilmez');
    return pr({})
  }
  if (tool == 'cati') {
    if (rfV(x, y)) return {x, y, idle: 1, msg: 'Dokun: çatıyı sök'};
    const o = oda(x, y), L = o ? o.filter(([a, b]) => !rfV(a, b)): [[x, y]];
    if (!o) {
      let v = 0;
      for (let a = -3; a < 4 && !v; a++) for (let b = -3; b < 4; b++) if (duvarK(x + a, y + b)) {v = 1; break}
      if (!v) return no('Çatı duvarlara oturur')
    }
    const p = pr({hc: L}, {wood: L.length});
    if (p.ok && L.length > 1) p.msg = `Bütün odayı kapla: ${L.length} odun`;
    return p
  }
  if (tool == 'sera') {
    if (!own || own.t != 'tarla') return no('Sera, sebze tarlasının üstüne kurulur');
    if (own.sr) return no('Burada sera var');
    return pr({hide: own, e: {...own, sr: 1, hit: 0}})
  }
  if (!own || own.t != 'wall') return no(tool == 'perde' ? 'Perde pencereye takılır': 'Tablo duvara asılır');
  if (tool == 'perde') {
    if (!own.pn) return no('Perde pencereye takılır');
    if (own.pr) return no('Burada perde var');
    return pr({hide: own, e: {...own, pr: {s: asYon(own)}, hit: 0}})
  }
  if (own.pn) return no('Tablo düz duvara asılır');
  if (own.tb) return no('Burada tablo var');
  const s = asYon(own);
  if (s == null) return no('Tablo köşeye asılmaz');
  return pr({hide: own, e: {...own, tb: {s, v: (own.x * 3 + own.y * 5) % 4}, hit: 0}})
}
function ekKur(p) {
  const {x, y} = p, k = x + ',' + y;
  pay(p.k);
  if (tool == 'cati') {
    S.rf = S.rf || {};
    for (const [a, b]of p.hc) S.rf[a + ',' + b] = 1;
    CT.v++;
    snd('kurodun');
    for (const [a, b]of p.hc.slice(0, 24)) puff(a * T + 24, b * T + 10, '#a5825a', 2)
  } else if (tool == 'hali') {(S.hl = S.hl || {})[k] = 1; snd('giy')} else {
    const e = p.hide;
    if (tool == 'sera') e.sr = 1; else if (tool == 'perde') e.pr = p.e.pr; else e.tb = p.e.tb;
    snd(tool == 'sera' ? 'kurdemir': 'kuresya');
    puff(x * T + 24, y * T + 24, '#c9a46e', 5)
  }
  build.done = k;
  if (build.touch && tool == 'hali') for (const [a, b]of[[1, 0], [0, 1], [-1, 0], [0, -1]]) {
    build.g = {x: x + a, y: y + b};
    build.done = '';
    const q = plan();
    if (q && q.ok) break;
    build.g = {x, y};
    build.done = k
  }
  save();
  tools();
  hud()
}
/* bitişik çatı karelerinin hepsi */
function catiGr(x, y) {
  const V = new Set([x + ',' + y]), q = [[x, y]];
  while (q.length) {
    const [a, b] = q.pop();
    for (const [i, j]of DIR) {
      const k = a + i + ',' + (b + j);
      if (S.rf[k] && !V.has(k)) {V.add(k); q.push([a + i, b + j])}
    }
  }
  return [...V]
}
function ekSok(k, m) {
  const e = m.e, ver = (q, n) => {
    if (S.mal && n > 0) S.stash[q] += n
  };
  snd('sok');
  if (k == 'rfT' || k == 'rf1') {
    const L = k == 'rf1' ? [m.x + ',' + m.y]: catiGr(m.x, m.y);
    for (const q of L) delete S.rf[q];
    ver('wood', L.length >> 1);
    CT.v++
  } else if (k == 'hl') {delete S.hl[m.x + ',' + m.y]; ver('cloth', 1)} else if (e.sr) {
    delete e.sr;
    ver('metal', 1);
    ver('wood', 1)
  } else if (e.pr) {delete e.pr; ver('cloth', 1)} else if (e.tb) {delete e.tb; ver('wood', 1)}
  puff(m.x * T + 24, m.y * T + 24, '#c9a46e', 6);
  if (e && k == 'sus') menCiz(); else menKapa();
  save();
  tools();
  hud()
}
