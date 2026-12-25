/* KONU: Mavi zırh canı: giyilen parçalar canın üstüne mavi can ekler, hasar önce ondan gider, zırh plakası doldurur */
/* IT[k].zr: parçanın verdiği mavi can. Her parça kendi doluluğunu taşır: S.ew[yuva] ya da çantada o.su = {k, du: 0-100} */
const ZYUV = ['h', 'c', 'l', 'e', 'f'], ZIR = k => !!(IT[k] && IT[k].zr), OZEL = k => SIL(k) || ZIR(k);
IT.plaka = {n: 'Zırh plakası', w: 1, h: 1, s: 3, kg: .7, d: 'Giydiğin zırhın mavi canını 30 doldurur', use: {zr: 30}};
const zirUst = () => ZYUV.reduce((n, s) => n + (S.eq[s] ? IT[S.eq[s]].zr: 0), 0),
  zirCan = () => ZYUV.reduce((n, s) => {const w = S.eq[s] && EW(s); return n + (w ? IT[w.k].zr * w.du / 100: 0)}, 0);
/* d kadar mavi can düşer; karşılanan miktarı döndürür */
function zirYe(d) {
  let k = d;
  for (const s of['c', 'h', 'l', 'f', 'e']) {
    const w = k > 0 && S.eq[s] && EW(s);
    if (!w || w.du <= 0) continue;
    const z = IT[w.k].zr, a = Math.min(k, z * w.du / 100);
    w.du = a >= z * w.du / 100 - 1e-6 ? 0: w.du - a / z * 100;
    k -= a
  }
  return d - k
}
/* oyuncu botları: u.zr kalan mavi can, plaka kullanmazlar */
const zirBotUst = u => ZYUV.reduce((n, s) => n + (u.eq[s] ? IT[u.eq[s]].zr: 0), 0);
function zirBot(u, d) {
  if (u.zr == null) u.zr = zirBotUst(u);
  const a = Math.min(d, u.zr);
  u.zr -= a;
  return a
}
/* plaka: önce en çok eksiği olan parçaya */
function zirDol(n) {
  const L = ZYUV.filter(s => S.eq[s]).map(s => {const w = EW(s), z = IT[w.k].zr; return [w, z, z * (1 - w.du / 100)]}).sort((a, b) => b[2] - a[2]);
  let k = n;
  for (const [w, z, e]of L) {
    const a = Math.min(k, e);
    w.du = a >= e - 1e-6 ? 100: w.du + a / z * 100;
    k -= a
  }
  return Math.round(n - k)
}
/* can çubuğunun sağına eklenen mavi parça; boyu giyilen zırha göre uzar */
{
  const st = document.createElement('style');
  st.textContent = `#cub{margin-right:var(--zw,0px)}
#zrb{position:absolute;left:100%;top:-1px;bottom:-1px;width:var(--zw,0px);overflow:hidden;padding:3px 3px 3px 0;background:#0a0b09d9;border:1px solid #000;border-left:0;border-radius:0 3px 3px 0;box-shadow:1px 0 0 0 #ffffff1c}
#zrb div{position:relative;height:100%;overflow:hidden;background:#141c24;box-shadow:inset 0 1px 3px #000}
#zrb i,#zrb u{position:absolute;inset:0;transform-origin:left}
#zrb i{background:linear-gradient(#6fb4ec,#3a7fc4 45%,#1f5590)}
#zrb u{background:#d5ecff;transition:transform .55s .35s ease-out}
#zrb div::after{content:'';position:absolute;inset:0;background:linear-gradient(#ffffff3d,#fff0 40%)}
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
  const m = zirUst(), z = Math.min(m, Math.ceil(zirCan() - 1e-6)), g = innerHeight <= 480 ? inv ? 1: .8: inv ? 1: 1.5, k = [m, z, g].join();
  if (k == zirK) return;
  zirK = k;
  const e = $('zrb'), q = e.firstChild.children, t = `scaleX(${m?z/m:0})`;
  e.hidden = !m;
  $('cub').style.setProperty('--zw', m ? Math.max(inv ? 46: 14, Math.round(m * g)) + 'px': '0px');
  q[0].style.transform = q[1].style.transform = t;
  q[2].textContent = z + '/' + m
}
