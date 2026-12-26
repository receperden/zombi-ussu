/* KONU: AVM ölçüleri, dükkân adları, türleri, satılanlar */
/* ==== ALIŞVERİŞ MERKEZİ ====
   162×81 karelik üç kat aynı ızgarada durur: çekirdek (merdiven, asansör, atriyum) her katta aynı karelerdedir.
   Dünyada katlar alt alta dizilir; merdivenler (merdiven-bagla.js) oyuncuyu aynı noktanın üst ya da alt katına taşır. */
const AVW = 250, AVH = 390, AW = 162, AH = 81, AVX = 44, AVY = [305, 40, 205], AVK = ['Otopark', '1. kat', '2. kat'];
/* no, ad, tür, ganimet, değer (1 sıradan, 3 yüksek), renk */
const AVD = {1: ['Bereket Hipermarket', 'market', 'mutfak', 2, '#2f7a45'],
  2: ['Şifa Eczanesi', 'eczane', 'eczane', 2, '#2f8a56'], 3: ['Volt Elektronik', 'elektronik', 'elk', 3, '#2f5f9a'],
  4: ['Mavera Giyim', 'giyim', 'giyim', 1, '#8a3f5a'], 5: ['Cep Durağı', 'telefon', 'telefon', 2, '#c07a2a'],
  6: ['Simge Kuyumculuk', 'kuyum', 'kuyum', 3, '#b08a2f'], 7: ['Çekirdek Bilgisayar', 'pc', 'pc', 3, '#3a6f8a'],
  8: ['Zirve Spor', 'spor', 'spor', 2, '#a8432f'], 9: ['Fırın Kafe', 'kafe', 'lokanta', 1, '#8a5a3c'],
  10: ['Minik Dünya Oyuncak', 'oyuncak', 'oyuncak', 1, '#c9a13a'],
  11: ['Adım Ayakkabı', 'giyim', 'giyim', 1, '#5a6f8a'], 12: ['Sayfa Kitabevi', 'kitap', 'ev', 1, '#4f6f4a'],
  13: ['Ada Kozmetik', 'kozmetik', 'kozmetik', 1, '#a5527a'], 14: ['Lir Müzik', 'elektronik', 'elk', 2, '#5a3f7a'],
  15: ['Nokta Optik', 'kozmetik', 'kozmetik', 1, '#3f8a8a'],
  16: ['Anadolu Sofrası', 'lokanta', 'lokanta', 1, '#a8432f'],
  17: ['Ekran Dünyası', 'elektronik', 'elk', 2, '#26282a'], 18: ['Yuva Ev Tekstili', 'ev', 'giyim', 1, '#7a6a4a'],
  19: ['Pati Petshop', 'pet', 'pet', 1, '#5d8748'], 20: ['Denim Atölyesi', 'giyim', 'giyim', 1, '#34506b'],
  21: ['Çanta Sokağı', 'giyim', 'canta', 2, '#7a4a34'], 22: ['Derman Eczanesi', 'eczane', 'eczane', 2, '#3f8f9a'],
  23: ['Tuğra Mücevher', 'kuyum', 'kuyum', 3, '#6a2b3a'], 24: ['Kamp ve Doğa', 'spor', 'kamp', 2, '#4a6a3f'],
  25: ['Köşe Kafe', 'kafe', 'lokanta', 1, '#6a4a30'], 26: ['Hat İletişim', 'telefon', 'telefon', 2, '#b0332a'],
  27: ['Piksel Bilgisayar', 'pc', 'pc', 3, '#4a3f8a'], 28: ['Közde Izgara', 'lokanta', 'lokanta', 1, '#7a2f26'],
  29: ['Moda Vadisi', 'giyim', 'giyim', 1, '#2f3a4a'], 30: ['Usta Yapı Market', 'yapi', 'insaat', 2, '#c7702a'],
  31: ['Asil Erkek Giyim', 'giyim', 'giyim', 1, '#2c3a4a'], 32: ['Vizon Butik', 'giyim', 'canta', 2, '#5a2f4a'],
  33: ['Prestij Elektronik', 'elektronik', 'elk', 3, '#1f2a3a'], 34: ['Teras Kafe', 'kafe', 'lokanta', 1, '#4a7a5a'],
  35: ['Elmas Saray', 'kuyum', 'kuyum', 3, '#2a4a6a'], 36: ['Zaman Saatçilik', 'kuyum', 'saat', 3, '#4a3a2a'],
  37: ['Gelinlik Evi', 'giyim', 'giyim', 1, '#b9a58c'], 38: ['Dron ve Kamera', 'elektronik', 'elk', 3, '#5a5f64'],
  39: ['Akıllı Ev', 'pc', 'pc', 2, '#3a8a8a'], 40: ['Deri Atölyesi', 'giyim', 'canta', 2, '#6a4429'],
  41: ['Parfüm Evi', 'kozmetik', 'kozmetik', 1, '#8a5a8a'], 42: ['Liman Balık', 'lokanta', 'lokanta', 1, '#2f6a8a'],
  43: ['Napoli Pizza', 'lokanta', 'lokanta', 1, '#8a2f26'], 44: ['Usta Ocakbaşı', 'lokanta', 'lokanta', 1, '#6a2f1f'],
  45: ['Balkon Kahve', 'kafe', 'lokanta', 1, '#5a4a3a'], 46: ['Kale Av Malzemeleri', 'silah', 'silah', 3, '#3a3f2a'],
  47: ['Vitamin Dükkânı', 'eczane', 'eczane', 2, '#7a9a3a'], 48: ['Sanal Gerçeklik', 'oyun', 'oyuncak', 1, '#3a2f6a'],
  49: ['Jeton Oyun Salonu', 'oyun', 'oyuncak', 1, '#7a2f7a'],
  50: ['Lobut Bowling', 'bowling', 'lokanta', 1, '#2f4a7a']};
/* satış alanı şablonları. w en, d derinlik; 0. sıra arka, d-1. sıra vitrin. bd: arka kapı sütunu, f0..f1 giriş */
function avSatis(tip, w, d, bd, f0, f1, rn, no) {
  const g = Array.from({length: d}, () => Array(w).fill('.')), s = (x, y, c) => {
    if (x >= 0 && y >= 0 && x < w && y < d && g[y][x] == '.') g[y][x] = c
  }, arka = c => {
    for (let x = 0; x < w; x++) if (Math.abs(x - bd) > 1) s(x, 0, c[x % c.length])
  }, yan = (c, a = 1, b = d - 2) => {
    for (let y = a; y <= b; y++) {s(0, y, c); s(w - 1, y, c)}
  }, orta = (L, y0, y1, ad = 2, k = 0) => {
    for (let y = y0; y <= y1; y += ad) for (let x = 2; x < w - 2; x++) {
      const c = L[(x - 2 + (y / ad | 0) * k) % L.length];
      if (c != '.') s(x, y, c)
    }
  }, kasa = (x, y, n = 3) => {
    for (let i = 0; i < n; i++) s(x + i, y, i == n - 2 ? '$': 'K')
  }, son = d - 1, kx = f0 > w - f1 - 1 ? 0: Math.min(w - 3, f1 + 1);
  const m = w >> 1;
  if (ODP[no]) ODP[no](s, {w, d, bd, kx, kasa}); else if (tip == 'giyim') {
    yan('k', 1, d - 3);
    arka('kkqk');
    orta('aaa.ff.', 2, d - 5, 2, 1);
    kasa(kx, son - 1, 3);
    s(1, son, 'X');
    s(w - 2, son, 'X')
  } else if (tip == 'eczane') {
    yan('x', 1, d - 3);
    arka('x');
    orta('xx.', 4, d - 3, 2);
    for (let x = 1; x < w - 1; x++) if (x != bd && x != bd + 1) s(x, 2, x == m ? '$': 'K')
  } else if (tip == 'elektronik') {
    yan('e', 1, d - 3);
    arka('nn.e');
    for (let y = 2; y <= d - 4; y += 2) for (let x = 2; x < w - 2; x += 2) s(x, y, y % 4 ? 'V': 'e');
    kasa(kx, son - 1, 3)
  } else if (tip == 'telefon') {
    yan('V', 1, d - 3);
    arka('e');
    for (let y = 3; y <= d - 4; y += 3) for (let x = 2; x < w - 2; x++) if (x != m) s(x, y, 'V');
    kasa(kx, son - 1, 3)
  } else if (tip == 'kuyum') {
    yan('V', 1, d - 3);
    arka('V');
    for (let x = 2; x < w - 2; x++) if (x != bd && x != m) s(x, 3, x == m + 1 ? '$': 'V');
    for (let y = 5; y <= d - 3; y++) if (w > 8) s(m, y, 'V');
    s(1, son, 'P');
    s(w - 2, son, 'P')
  } else if (tip == 'pc') {
    yan('e', 1, d - 3);
    arka('Ie');
    for (let x = 2; x < w - 2; x += 2) for (let y = 2; y <= d - 4; y += 3) {s(x, y, 'U'); s(x, y + 1, 'o')}
    kasa(kx, son - 1, 3)
  } else if (tip == 'spor') {
    yan('Ş', 1, d - 3);
    arka('Şk');
    orta('ŞŞ.aa.', 2, d - 4, 3);
    kasa(kx, son - 1, 3);
    s(1, son, 'X')
  } else if (tip == 'kafe') {
    for (let x = 0; x < w; x++) if (x != bd) s(x, 0, x % 4 == 1 ? 'C': x % 4 == 3 ? 'v': 'T');
    for (let x = 0; x < w - 2; x++) if (Math.abs(x - bd) > 0) s(x, 2, x == 2 ? '$': 'K');
    for (let y = 4; y < d - 1; y += 3) for (let x = 1; x < w - 1; x += 3) s(x, y, 'c');
    s(0, son, 'P');
    s(w - 1, son, 'P')
  } else if (tip == 'lokanta') {
    for (let x = 0; x < w; x++) if (Math.abs(x - bd) > 1) s(x, 0, 'TCTv'[x % 4]);
    for (let x = 1; x < w - 1; x++) if (x != bd && x != bd + 1) s(x, 2, x == m ? '$': 'K');
    for (let y = 5; y < d - 1; y += 3) for (let x = 1; x + 1 < w - 1; x += 4) {s(x, y, 'M'); s(x + 1, y, 'M')}
    s(w - 1, son - 1, 'P')
  } else if (tip == 'oyuncak') {
    yan('u', 1, d - 3);
    arka('u');
    orta('uuu.', 2, d - 4, 2);
    kasa(kx, son - 1, 3)
  } else if (tip == 'kitap') {
    yan('H', 1, d - 3);
    arka('H');
    orta('HHH.', 2, d - 4, 2);
    kasa(kx, son - 1, 3);
    s(w - 1, son, 'J')
  } else if (tip == 'kozmetik') {
    yan('x', 1, d - 3);
    arka('x');
    for (let y = 3; y <= d - 4; y += 3) for (let x = 2; x < w - 2; x++) if (x != m) s(x, y, 'V');
    kasa(kx, son - 1, 3)
  } else if (tip == 'ev') {
    yan('k', 1, d - 3);
    arka('kQN');
    for (let x = 2; x + 1 < w - 2; x += 4) {
      s(x, 3, 'Z');
      s(x, 4, 'Z');
      s(x + 1, 3, 'N')
    }
    for (let x = 2; x < w - 2; x++) if (x % 3) s(x, 6, 'f');
    kasa(kx, son - 1, 3)
  } else if (tip == 'pet') {
    yan('G', 2, d - 4);
    arka('DBG');
    orta('BB.G.', 3, d - 4, 2);
    kasa(kx, son - 1, 3)
  } else if (tip == 'silah') {
    yan('g', 1, d - 3);
    arka('g');
    for (let x = 1; x < w - 1; x++) if (Math.abs(x - bd) > 0 && x != w - 2) s(x, 3, x == m ? '$': 'V');
    orta('jj.', 5, d - 3, 2)
  } else if (tip == 'oyun') {
    yan('t', 1, d - 3);
    arka('t');
    orta('t.', 3, d - 4, 3);
    kasa(kx, son - 1, 3);
    s(0, son, 'v')
  }
  for (let x = f0; x <= f1; x++) {g[son][x] = '.'; g[son - 1][x] = /[K$]/.test(g[son - 1][x]) ? g[son - 1][x]: '.'}
  return g
}
const avArka = (tip, w, d, bd, rn) => {
  const g = Array.from({length: d}, () => Array(w).fill('.')), mt = /lokanta|kafe|bowling/.test(tip);
  for (let x = 0; x < w; x++) if (Math.abs(x - bd) > 1 && x != w - 2) g[0][x] = mt ? 'TEOFTDB'[x % 7]: 'DDBD'[x % 4];
  for (const x of[0, w - 1]) if (Math.abs(x - bd) > 1 && d > 2) g[1][x] = mt ? 'F': 'B';
  return g
};
