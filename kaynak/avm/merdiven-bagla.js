/* KONU: AVM merdivenlerinin siyah ekransız kat değiştirmesi: yerleri, modelleri (asıl düzen depo/merdiven.js içinde) */
/* merdiven odalarının sol üst köşesi (5 × 13). Batı duvarı boyunca iki merdiven art arda durur: güneydeki otopark ile 1. kat,
   kuzeydeki 1. kat ile 2. kat arasındadır; doğu yanı yürüme yoludur */
const AVMO = [[26, 5], [131, 5], [26, 63], [131, 63]];
/* [tür, alt kat, x0, x1, z0, z1, tırmandığı yön, üst katta z kayması]; yerel kare */
const AVMR = [...AVMO.flatMap(([x, y]) => [['Yangın merdiveni', 0, x, x + 2, y + 7, y + 12, 1, 0],
  ['Yangın merdiveni', 1, x, x + 2, y + 1, y + 6, 1, 0]]),
  ['Beton merdiven', 0, 66, 69, 38, 43, 1, 0], ['Beton merdiven', 0, 93, 96, 38, 43, 1, 0],
  ['Yürüyen merdiven', 1, 73, 75, 31, 43, 1, 0], ['Yürüyen merdiven', 1, 87, 89, 37, 49, -1, 0]];
/* yerler dolduktan sonra: basamakların kareleri açılır */
function avMrdKur() {
  mrdEkle(AVMR.map(([k, A, x0, x1, z0, z1, y, kay]) => {
    const o = AVY[A], yr = k[1] == 'ü';
    return {x0: AVX + x0, x1: AVX + x1, z0: o + z0, z1: o + z1, dz: AVY[A + 1] - o + kay, y, A, B: A + 1,
      yr, ...(yr ? {H: 3, f: 1.5, e: .18, in: .1}: {})}
  }));
  avBosKur()
}
/* 2. katın orta boşluğu: tabanında 1. katın atriyumu görünür. Oyuncu 2. kattayken oradaki zombiler ve silahlılar bu boşluğa
   alınır (3 metre aşağıda yürürler); görülür, vurulur, yürüyen merdivenden yukarı çıkabilirler. Oyuncu inince geri konur */
const BOS = 255, BOSR = {x0: AVX + 71, x1: AVX + 91, z0: AVY[2] + 31, z1: AVY[2] + 49}, BOSD = AVY[2] - AVY[1],
  bosIc = (x, z) => x >= BOSR.x0 && x < BOSR.x1 && z >= BOSR.z0 && z < BOSR.z1;
function avBosKur() {
  const B = BOSR, w = G.w;
  for (let z = B.z0 - 1; z <= B.z1; z++) for (let x = B.x0 - 1; x <= B.x1; x++) {
    const j = z * w + x;
    if (!bosIc(x, z) || x == B.x0 || x == B.x1 - 1 || z == B.z0 || z == B.z1 - 1) (G.mrn[j] = G.mrn[j] || []).push(BOS);
    if (!bosIc(x, z) || G.mrc[j]) continue;
    G.mrc[j] = BOS;
    if (!G.cells[j - BOSD * w]) set(x, z, null)
  }
  /* tabandaki süsler */
  for (const [x, z, a]of[[79, 34, 1], [84, 48, 1], [80, 47, 1], [83, 33, 1], [79, 35, 1], [82, 45, 1]])
    if (!at(AVX + x, AVY[2] + z)) blk(AVX + x, AVY[2] + z, 1)
}
/* boşluğun kenarı; yürüyen merdivenlerin ağzı açık */
const bosKenar = (x, z, q) => {
  const B = BOSR, X = x - AVX, a = x > B.x0 - q && x < B.x1 + q, b = z > B.z0 - q && z < B.z1 + q;
  return b && (Math.abs(x - B.x0) < q || Math.abs(x - B.x1) < q) ||
    a && (Math.abs(z - B.z0) < q && !(X > 73 && X < 75) || Math.abs(z - B.z1) < q && !(X > 87 && X < 89))
};
/* kat 2: alttakileri boşluğa al, 1: geri koy */
function avBosGec(kat) {
  const d = kat == 2 ? 1: -1, k = kat == 2 ? BOSD: 0, Z = d * BOSD * T, H = new Map,
    ic = o => bosIc(o.x / T, o.y / T + k) && (d > 0 || mrdC(o.x / T, o.y / T) == BOS);
  G.bosT = kat == 2;
  for (const u of G.units) {
    /* bot oyuncunun aklı 1. katta kalır, yalnız yeri taşınır (avBotDus) */
    if (u.type == 'solo') {
      if (d > 0 ? !u.bos && u.hp > 0 && !u.vl && ic(u) && !mrdC(u.x / T, u.y / T): u.bos && u.hp > 0) avBotTasi(u, d);
      continue
    }
    if (u == P || u.hp <= 0 || u.side != 'zed' && u.side != 'foe' || !ic(u)) continue;
    /* merdivendekini mrdTik taşır */
    if (d > 0 && mrdC(u.x / T, u.y / T)) continue;
    u.y += Z;
    if (u.zy != null) u.zy -= d * 3;
    if (u.lk) u.lk = {...u.lk, y: u.lk.y + Z};
    if (u.zone) u.zone = {...u.zone, y: u.zone.y + d * BOSD};
    u.pt = u.path = u.gl = u.fq = u.cb = u.eye = u.tac = u.cvr = u.pd = null;
    if (u.h && !u.awake) {const a = H.get(u.h) || []; a.push(u); H.set(u.h, a)} else u.h = null
  }
  for (const a of H.values()) herd(a);
  for (const f of G.fx) {
    if (f.k == 'c' && ic(f.u)) {f.u.y += Z; if (f.u.zy != null) f.u.zy -= d * 3; if (f.y != null) f.y += Z}
      else if (f.k != 'c' && f.x != null && ic(f)) f.y += Z
  }
  for (const q of G.kan || []) if (ic(q)) q.y += Z
}
function avBotTasi(u, d) {
  u.y += d * BOSD * T;
  if (u.zy != null) u.zy -= d * 3;
  u.bos = d > 0 ? 1: 0
}
/* boşlukta görünen bot, kendi sırası gelince 1. katta düşünür: çevresindekiler ve balkondaki oyuncu da o an için
   1. katın karelerine indirilir, sonra hepsi yerine konur */
let bosW = 0;
function avBotDus(u, dt) {
  const Z = BOSD * T, A = G.units.filter(v => v == P || mrdC(v.x / T, v.y / T) == BOS || v == u), K = A.map(v => v.lk),
    n = G.shots.length, F = new Set(G.fx), k = G.kan ? G.kan.length: 0;
  for (const v of A) v.y -= Z;
  bosW = 1;
  try {think(u, dt)} finally {
    bosW = 0;
    A.forEach((v, i) => {
      v.y += Z;
      if (v.lk && v.lk != K[i] && !v.bos) {v.lk = {...v.lk, y: v.lk.y + Z}; v.cb = v.gl = v.pt = null}
    })
  }
  for (const s of G.shots.slice(n)) {s.y += Z; s.y0 += Z}
  for (const f of G.fx) if (!F.has(f) && f.k != 'c' && f.y != null) f.y += Z;
  for (const q of (G.kan || []).slice(k)) q.y += Z;
  if (G.flash && G.flash.u == u && G.flash.t == time) G.flash.y += Z;
  /* atriyumdan çıktı ya da bir engelden atlıyor: 1. kata döner */
  if (u.vl || !bosIc(u.x / T, u.y / T)) avBotTasi(u, -1)
}
/* saniyede beş kez */
function avBosTik() {
  const k = avKt(P.y / T);
  if (k == 2 && Math.hypot(P.x / T - AVX - 81, P.y / T - AVY[2] - 40) < 28) avBosGec(2);
    else if (k != 2 && G.bosT) avBosGec(1)
}
/* basamaklar iki katta da çizilir; oyuncu hangi kattaysa o görünür */
function avMrdSahne(sab) {
  for (const s of G.mrd) {
    const x = (s.x0 + s.x1) / 2, z = (s.z0 + s.z1) / 2;
    if (s.yr) {
      const r = s.y > 0 ? 0: Math.PI;
      sab('avYur0', x, .09, z, r);
      sab('avYur0', x, .09 - s.H, z + s.dz, r);
      continue
    }
    const ad = mrdModel(s.x1 - s.x0, 1, s.x1 - s.x0 > 2 ? 1: 0);
    sab('mrdA' + ad, x, .09, z);
    sab('mrdU' + ad, x, .09, z + s.dz)
  }
}
