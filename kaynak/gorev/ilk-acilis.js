/* KONU: İlk açılış ve başlangıç yeri */
/* ---- ilk açılış ---- */
{
  const st = document.createElement('style');
  st.textContent = `#ilk{position:fixed;inset:0;z-index:8;display:grid;place-content:center;justify-items:center;gap:22px;text-align:center;padding:24px;background:radial-gradient(ellipse at 50% 40%,#1b1610,#050403 75%)}#ilk h1{margin:0;font-size:clamp(56px,12vw,132px);line-height:.95;color:#e9dfc0}#ilk p{margin:0;font-size:21px;color:#b5af96;max-width:38ch}#ilk button{font-size:26px;min-height:62px;padding:8px 46px}`;
  document.head.append(st);
}

/* ---- başlangıç görevi ---- S.mt.bas: 0 komutanla konuş, 1 silahçıdan tabanca iste, 2 poligona git, 3 on hedef vur, 4 ödül, 5 lokantadan yemek ve su al, 6 revirden bandaj al, 7 hazırlık bitti, makinistle ilk konuşma bekleniyor (görev değil, bilgi), 9 bitti */
const BY = [11.9, 13.8],
  ATIS = 10, bas = () => S.mt.bas, basta = () => bas() < 9,
  basKim = () => ['rauf', 'nalan', 'ekrem', , , 'zehra', 'selin', 'makinist'][bas()],
  basAd = () =>
    ['Komutan Rauf ile konuş. Karargâhta, hemen karşında.', 'Silahçıya git, tabanca iste. Karargâhın yanında.',
      'Atış poligonunda tabancayı test et. Silahçının yanında.', `Atış hedefi vur ${S.mt.atis||0}/${ATIS}`,
      'Başçavuş Ekrem ile konuş.', 'Lokantaya git, yemek ve su al. Poligonun yanında.',
      'Revirden bandaj al. Güney peronunun başında.'][bas()];
const MAKY = 'Haritaya çıkmak için makinistle konuş. Trenin önündeki kabinde.';
function basYer() {
  if (bas()) return;
  P.x = BY[0] * T;
  P.y = BY[1] * T;
  P.vx = P.vy = 0;
  P.ang = P.va = P.ra = Math.PI;
  cam.x = P.x;
  cam.y = P.y
}
