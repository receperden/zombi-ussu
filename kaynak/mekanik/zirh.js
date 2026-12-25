/* KONU: Kurşun geçirmez zırh: dört seviye (25, 50, 75, 100 mavi); hasar önce maviden gider, bitince masada tamir edilir */
/* IT[k].zr: verdiği mavi, IT[k].sv: seviyesi. Göğüslük yuvasına giyilir. Kalan mavi zırhın kendi kaydındadır:
   S.ew.c ya da çantada o.su = {k, du: 0-100}. Kask ve pantolon ayrıdır, hasarı yüzdeyle azaltır (armor) */
const ZRB = 25, KZS = ['kz1', 'vest', 'kz3', 'kz4'], ZIR = k => !!(IT[k] && IT[k].zr), OZEL = k => SIL(k) || ZIR(k);
KZS.forEach((k, i) => {
  const [w, h, kg] = [[2, 2, 2], [2, 3, 3.5], [2, 3, 5], [2, 3, 6.5]][i], z = ZRB * (i + 1);
  IT[k] = {n: 'Kurşun geçirmez zırh ' + (i + 1), w, h, s: 1, kg, d: `${i + 1}. seviye. ${z} mavi zırh verir, bitince masada tamir edilir`, eq: 'c', zr: z, sv: i + 1}
});
/* giyilen zırhın kaydı, tavanı ve kalan mavisi */
const zirW = () => S.eq.c && ZIR(S.eq.c) ? EW('c'): null, zirUst = () => {const w = zirW(); return w ? IT[w.k].zr: 0},
  zirKal = w => IT[w.k].zr * w.du / 100, zirCan = () => {const w = zirW(); return w ? zirKal(w): 0};
/* d hasarın maviden karşılanan kısmını düşer ve döndürür */
function zirYe(d) {
  const w = zirW(), v = w ? zirKal(w): 0, a = Math.min(d, v);
  if (a <= 0) return 0;
  w.du = v - a < .5 ? 0: (v - a) / IT[w.k].zr * 100;
  if (!w.du) {
    float(P.x, P.y - 58, 'Zırhın bitti', '#7cc0ff');
    snd('kusan2', null, 1, .7)
  }
  return a
}
/* oyuncu botları: u.zr kalan mavi */
const zirBotUst = u => u.eq && u.eq.c && IT[u.eq.c].zr || 0;
function zirBot(u, d) {
  if (u.zr == null) u.zr = zirBotUst(u);
  const a = Math.min(d, u.zr);
  u.zr -= a;
  return a
}
/* tamir bedeli eksik maviye göre */
function zirTamir(w) {
  const e = IT[w.k].zr - zirKal(w);
  return e < .5 ? null: {metal: Math.ceil(e / 12), cloth: Math.ceil(e / 25)}
}
const zirYaz = w => `${Math.ceil(zirKal(w) - 1e-6)}/${IT[w.k].zr}`;
/* can çubuğunun sağına eklenen mavi parça: her bölme 25, seviye arttıkça uzar */
{
  const st = document.createElement('style');
  st.textContent = `
/* alçak ekranda üretim kartının başlığı Kapat düğmesinin altında kalmasın */
@media (max-height:330px){#bench.low #bi h3{padding-right:64px;font-size:14px;letter-spacing:0;white-space:nowrap}}
#cub{margin-right:var(--zw,0px)}
#zrb{position:absolute;left:100%;top:-1px;bottom:-1px;width:var(--zw,0px);overflow:hidden;padding:3px 3px 3px 0;background:#0a0b09d9;border:1px solid #000;border-left:0;border-radius:0 3px 3px 0;box-shadow:1px 0 0 0 #ffffff1c}
#zrb div{position:relative;height:100%;overflow:hidden;background:#141c24;box-shadow:inset 0 1px 3px #000}
#zrb i,#zrb u{position:absolute;inset:0;transform-origin:left}
#zrb i{background:linear-gradient(#6fb4ec,#3a7fc4 45%,#1f5590)}
#zrb u{background:#d5ecff;transition:transform .55s .35s ease-out}
#zrb div::after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(90deg,#0000 0 calc(var(--zb,25%) - 2px),#07090b calc(var(--zb,25%) - 2px) var(--zb,25%)),linear-gradient(#ffffff3d,#fff0 40%)}
#zrb b{position:absolute;inset:0;display:none;place-items:center;font-size:14px;color:#fff;text-shadow:0 0 3px #000,0 1px 2px #000;z-index:1}
.inv-on #zrb b{display:grid}
@media(max-height:480px) and (orientation:landscape){#zrb{padding:2px 2px 2px 0}}`;
  document.head.append(st);
  const d = document.createElement('div');
  d.id = 'zrb';
  d.hidden = true;
  d.setAttribute('role', 'img');
  d.setAttribute('aria-label', 'Zırh');
  d.innerHTML = '<div><u></u><i></i><b></b></div>';
  $('cub').append(d)
}
let zirK = '';
function zirHud() {
  const m = zirUst(), z = Math.min(m, Math.ceil(zirCan() - 1e-6)), kis = innerHeight <= 480, k = [m, z, kis, !!inv].join();
  if (k == zirK) return;
  zirK = k;
  const e = $('zrb'), q = e.firstChild.children, g = Math.round(m / ZRB * (kis ? inv ? 22.5: 15.5: inv ? 25: 38));
  e.hidden = !m;
  $('cub').style.setProperty('--zw', m ? Math.max(g, inv ? 46: 0) + 'px': '0px');
  $('cub').style.setProperty('--zb', (m ? ZRB / m * 100: 25) + '%');
  q[0].style.transform = q[1].style.transform = `scaleX(${m ? z / m: 0})`;
  q[2].textContent = z + '/' + m
}
