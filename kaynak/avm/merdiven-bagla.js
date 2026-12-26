/* KONU: AVM merdivenlerinin siyah ekransız kat değiştirmesi: yerleri, modelleri (asıl düzen depo/merdiven.js içinde) */
/* merdiven odalarının sol üst köşesi (5 × 13). Batı duvarı boyunca iki merdiven art arda durur: güneydeki otopark ile 1. kat,
   kuzeydeki 1. kat ile 2. kat arasındadır; doğu yanı yürüme yoludur */
const AVMO = [[26, 5], [131, 5], [26, 63], [131, 63]];
/* [tür, alt kat, x0, x1, z0, z1, tırmandığı yön, üst katta z kayması]; yerel kare */
const AVMR = [...AVMO.flatMap(([x, y]) => [['Yangın merdiveni', 0, x, x + 2, y + 7, y + 12, 1, 0],
  ['Yangın merdiveni', 1, x, x + 2, y + 1, y + 6, 1, 0]]),
  ['Beton merdiven', 0, 66, 69, 38, 43, 1, 0], ['Beton merdiven', 0, 93, 96, 38, 43, 1, 0],
  ['Yürüyen merdiven', 1, 73, 75, 32, 44, 1, -1], ['Yürüyen merdiven', 1, 87, 89, 37, 49, -1, 0]];
/* yerler dolduktan sonra: basamakların kareleri açılır */
function avMrdKur() {
  mrdEkle(AVMR.map(([k, A, x0, x1, z0, z1, y, kay]) => {
    const o = AVY[A], yr = k[1] == 'ü';
    return {x0: AVX + x0, x1: AVX + x1, z0: o + z0, z1: o + z1, dz: AVY[A + 1] - o + kay, y, A, B: A + 1,
      yr, ...(yr ? {H: 3, f: 1.5, e: .18, in: .1}: {})}
  }))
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
