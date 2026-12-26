/* KONU: Yetenekler ekranı, XP kazanınca çıkan küçük çubuk, ekrandaki Yetenekler düğmesi */
{
  const st = document.createElement('style');
  st.textContent = `#yet{position:fixed;inset:0;z-index:30;display:flex;flex-direction:column;background:radial-gradient(ellipse at 40% 0,#2b2a20,#12130f 70%)}
#yet[hidden],#ypop[hidden]{display:none}
#yet header{display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border-bottom:1px solid #ffffff1c}
#yet h2{margin:0;font-size:22px}
#yet .yl{flex:1;min-height:0;overflow:auto;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:minmax(min-content,190px);align-content:center;gap:8px;padding:10px 12px;width:100%;max-width:1100px;margin:0 auto;box-sizing:border-box}
#yet .yk{display:grid;grid-template-columns:48px minmax(0,1fr);align-content:center;gap:2px 10px;background:#20211b;border-radius:5px;padding:8px 12px}
#yet .yk>:is(svg,img){grid-row:span 2;width:48px;height:44px;object-fit:contain}
#yet .yk b{font-size:19px;line-height:22px}
#yet .yk em{font-style:normal;font-size:15px;line-height:18px;color:#e6cf5a}
#yet .yb{grid-column:1/-1;height:8px;margin-top:4px;background:#0c0d0a;border-radius:4px;overflow:hidden}
#yet .yb i,#ypop i{display:block;height:100%;background:#dcc43c;transform-origin:left}
#yet small{grid-column:1/-1;font-size:14px;line-height:17px;color:var(--dim)}
#yet small.yn{color:#a9dc7c}
#ypop{position:fixed;left:50%;top:92px;transform:translateX(-50%);z-index:4;display:grid;grid-template-columns:auto auto;align-items:center;gap:3px 12px;min-width:190px;padding:5px 10px 7px;background:#0f120fe0;border-radius:4px;font-size:15px;line-height:18px;pointer-events:none}
#ypop b{text-align:right;color:#e6cf5a}
#ypop div{grid-column:1/-1;height:5px;background:#33352a;border-radius:3px;overflow:hidden}
#ypop.at{background:#dcc43c;color:#17170f;font-size:18px;line-height:22px;font-weight:700}#ypop.at b{color:#17170f}#ypop.at div{display:none}
.inv-on #ypop,.bench-on #ypop{visibility:hidden}
@media(max-height:330px){#yet header{padding:3px 12px}#yet .yl{gap:6px;padding:6px 12px}#yet .yk{padding:4px 10px;grid-template-columns:38px minmax(0,1fr)}#yet .yk>:is(svg,img){width:38px;height:36px}#yet .yk b{font-size:17px;line-height:19px}#yet .yk em{line-height:16px}#yet small{font-size:13px;line-height:15px}#yet .yb{height:6px;margin-top:2px}#ypop{top:78px}}
@media(orientation:portrait){#yet .yl{grid-template-columns:1fr;align-content:start}}`;
  document.head.append(st);
  const p = document.createElement('div'), y = document.createElement('div'), b = $('bFen').cloneNode(false);
  p.id = 'ypop';
  p.hidden = true;
  p.setAttribute('role', 'status');
  y.id = 'yet';
  y.hidden = true;
  y.setAttribute('role', 'dialog');
  y.setAttribute('aria-label', 'Yetenekler');
  document.body.append(p, y);
  b.id = 'bYet';
  b.hidden = true;
  b.setAttribute('aria-label', 'Yetenekler');
  b.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M4 20v-5h4v5zM10 20V10h4v10zM16 20V4h4v16z" fill="currentColor"/></svg><span>Yetenekler</span>';
  $('bFen').after(b);
  b.onclick = () => {b.blur(); if (!PER && !kon && !tic && !inv && !build && !bench && !agE && !paused && P.hp > 0) yetAc()};
  y.onclick = e => {e.target.closest('button') && yetKapa()};
  addEventListener('keydown', e => {
    if (y.hidden) return;
    e.stopImmediatePropagation();
    if (e.key == 'Escape' || e.key.toLowerCase() == 'e') {e.preventDefault(); yetKapa()}
  }, true)
}
const yuz = n => '%' + Math.round(n * 100),
  /* o seviyedeki kazanç, tek cümle */
  yetSoz = (k, sv) => k == 'odun' || k == 'maden' ? `${YTK[sv - 1][0]} vuruşta ${YTK[sv - 1][1]} ${k == 'odun' ? 'odun': 'taş'}`:
    k == 'balik' ? `Yeşil alan ${yuz(yetBol(sv) - 1)} geniş, büyük balık ${yuz(yetBuyuk(sv))}`:
      k == 'topla' ? `${yuz(yetIki(sv))} olasılıkla 2 kat çıkar`: `${k == 'yakin' ? 'Yakın dövüş silahı': 'Ateşli silah'} ${yuz(.05 * (sv - 1))} az yıpranır`;
function yetAc() {
  paused = true;
  calm0();
  stick.x = stick.y = 0;
  for (const k in keys) keys[k] = 0;
  $('ypop').hidden = true;
  $('yet').innerHTML = '<header><h2>Yetenekler</h2><button>Kapat</button></header><div class="yl">' + Object.keys(YTN).map(k => {
    const sv = yetS(k), x = S.yt && S.yt[k] ? S.yt[k][1]: 0, son = sv >= YTM;
    return `<div class="yk">${icon(YTN[k][1])}<b>${YTN[k][0]}</b><em>Seviye ${sv}/${YTM} · ${son ? 'En üst seviye': `${Math.floor(x)}/${yetXp(sv)} XP`}</em>` +
      `<div class="yb"><i style="transform:scaleX(${son ? 1: x / yetXp(sv)})"></i></div><small>Şimdi: ${yetSoz(k, sv)}</small>${son ? '': `<small class="yn">Sonraki: ${yetSoz(k, sv + 1)}</small>`}</div>`
  }).join('') + '</div>';
  $('yet').hidden = false;
  snd('sayfa')
}
function yetKapa() {
  $('yet').hidden = true;
  paused = false;
  hud()
}
/* art arda gelen kazançlar aynı çubukta toplanır, 2,5 saniye sonra kaybolur */
let ypK = '', ypN = 0, ypT = 0, ypA = 0;
function yetPop(k, n, at) {
  const p = $('ypop'), t = performance.now(), sv = yetS(k);
  if (!at && ypA > t) return;
  ypN = ypK == k && !p.hidden && !at ? ypN + n: n;
  ypK = k;
  ypA = at ? t + 3200: 0;
  p.className = at ? 'at': '';
  p.innerHTML = at ? `<span>${YTN[k][0]}</span><b>Seviye ${sv}!</b>`:
    `<span>${YTN[k][0]} ${sv}</span><b>+${Math.max(1, Math.round(ypN))} XP</b><div><i style="transform:scaleX(${S.yt[k][1] / yetXp(sv)})"></i></div>`;
  p.hidden = false;
  clearTimeout(ypT);
  ypT = setTimeout(() => {p.hidden = true}, at ? 3200: 2500)
}
