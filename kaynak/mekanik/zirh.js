/* KONU: Mavi zırh: her kurşun geçirmez zırh takışı 25 mavi ekler, en çok 4 bölme (100); hasar önce maviden gider */
/* S.zr: kalan mavi. Kendiliğinden dolmaz, ölünce sıfırlanır. Kask, yelek ve pantolon bundan ayrıdır: hasarı yüzdeyle azaltır (armor) */
const ZRB = 25, ZRM = 100;
IT.kzirh = {n: 'Kurşun geçirmez zırh', w: 1, h: 1, s: 4, kg: .8, d: 'Takınca 25 mavi zırh ekler, en çok 4 tane takılır', use: {zr: ZRB}};
/* d hasarın maviden karşılanan kısmını düşer ve döndürür */
function zirYe(d) {
  const a = Math.min(d, S.zr || 0);
  if (a <= 0) return 0;
  S.zr -= a;
  if (S.zr < .5) {
    S.zr = 0;
    float(P.x, P.y - 58, 'Zırhın bitti', '#7cc0ff');
    snd('kusan2', null, 1, .7)
  }
  return a
}
const zirTak = n => {S.zr = Math.min(ZRM, (S.zr || 0) + n)};
/* can çubuğunun sağına eklenen mavi parça: 25'lik dört bölme */
{
  const st = document.createElement('style');
  st.textContent = `#cub{margin-right:var(--zw,0px)}
#zrb{position:absolute;left:100%;top:-1px;bottom:-1px;width:var(--zw,0px);overflow:hidden;padding:3px 3px 3px 0;background:#0a0b09d9;border:1px solid #000;border-left:0;border-radius:0 3px 3px 0;box-shadow:1px 0 0 0 #ffffff1c}
#zrb div{position:relative;height:100%;overflow:hidden;background:#141c24;box-shadow:inset 0 1px 3px #000}
#zrb i,#zrb u{position:absolute;inset:0;transform-origin:left}
#zrb i{background:linear-gradient(#6fb4ec,#3a7fc4 45%,#1f5590)}
#zrb u{background:#d5ecff;transition:transform .55s .35s ease-out}
#zrb div::after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(90deg,#0000 0 calc(25% - 2px),#07090b calc(25% - 2px) 25%),linear-gradient(#ffffff3d,#fff0 40%)}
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
  const z = Math.min(ZRM, Math.ceil(S.zr || 0)), g = innerHeight <= 480 ? inv ? 90: 62: inv ? 100: 150, k = z + ',' + g;
  if (k == zirK) return;
  zirK = k;
  const q = $('zrb').firstChild.children;
  $('zrb').hidden = !z;
  $('cub').style.setProperty('--zw', z ? g + 'px': '0px');
  q[0].style.transform = q[1].style.transform = `scaleX(${z / ZRM})`;
  q[2].textContent = z
}
