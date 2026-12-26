/* KONU: Duvar arkasındaki efektleri gizleme: ateş, kovan, mermi, kan, ceset, duman */
/* Karakterler gibi efektler de duvarın ardından görünmez. Bakış yönü aranmaz, yalnız arada duvar olup olmadığına bakılır.
   Sonuç 12 piksellik gözde 0,1 saniye saklanır; aynı yerdeki yüz damla için tek hesap yapılır */
const GZM = new Map();
let gzT = -1;
function gozG(x, y) {
  if (build || P.hp <= 0 || P.down > 0 || G.met || G.kind == 'sergi' || G.kind == 'tren') return true;
  if (gzT > time || time - gzT > .1) {GZM.clear(); gzT = time}
  const k = (x / 12 | 0) * 65536 + (y / 12 | 0);
  let r = GZM.get(k);
  if (r === undefined) {
    /* son 26 piksele bakılmaz: duvarın bize dönük yüzündeki iz ve toz görünür kalsın */
    const dx = x - P.x, dy = y - P.y, L = Math.hypot(dx, dy), n = L - 26;
    r = true;
    for (let i = 10; i < n && r; i += 10) if (gorP(P.x + dx * i / L, P.y + dy * i / L)) r = false;
    GZM.set(k, r)
  }
  return r
}
/* yerde kalanlar (kovan, kan, ceset): bir kez görülünce hep görünür; görülmemişe 12 karede bir bakılır */
function gozK(o, x, y) {
  if (o.gr) return true;
  if (o.gn > 0) {o.gn--; return false}
  if (gozG(x, y)) return o.gr = true;
  o.gn = 8 + R() * 8 | 0;
  return false
}
/* namlu ateşi: atan duvarın ardındaysa ne alevi ne ışığı görünür */
const gozF = f => f.u == P || (f.gv ??= f.u ? gozG(f.u.x, f.u.y): gozG(f.x, f.y));
