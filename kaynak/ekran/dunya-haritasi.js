/* KONU: Makinistle açılan dünya haritası */
/* ==== TREN: hat haritası ve yolculuk ==== */
/* gidilecek yerler: [sahne (0 = kapalı), ad, açıklama]; sıra HRT.d ve HRT.b ile aynı. Yeni loot alanı buraya eklenir */
const HAT = [['home', 'Ev', 'Üssün. Sandığın, masan ve duvarların.'],
  ['metro', 'Son Durak', 'Güvenli bölge. Alışveriş, lokanta, poligon.'],
  ['city', 'Şehir merkezi', 'Tehlikeli. Dükkânlar, evler, zombiler ve silahlı gruplar.'],
  ['avm', 'Alışveriş merkezi', 'Çok tehlikeli. Üç katlı dev bina, 50 dükkân, otopark, sinema.'],
  ['siginak', 'Yeraltı sığınağı', 'Çok tehlikeli. Ağır kapılar, yatakhaneler, laboratuvar ve depolar.']],
  /* treni sefer sayılan, ölünce çanta giden yerler */
  uzakYer = k => k == 'city' || k == 'avm' || k == 'siginak';
{
  const st = document.createElement('style');
  st.textContent = `#hat{position:fixed;inset:0;z-index:7;background:#080a0a;overflow:hidden;touch-action:none;user-select:none;cursor:grab}#hat.tu{cursor:grabbing}#hat[hidden]{display:none}
#hrt{position:absolute;left:0;top:0;transform-origin:0 0}#hrt img{display:block;width:100%;height:100%;pointer-events:none}#hrt>svg{position:absolute;inset:0;width:100%;height:100%}
#hrt .bg{fill:#0000;stroke:none;cursor:pointer}#hrt .bg.kp{cursor:default}
.ry{fill:none;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke;pointer-events:none}.ry.a{stroke:#1a160ab8;stroke-width:9}.ry.b{stroke:#d9a93c;stroke-width:3.2}.ry.k{stroke:#8b8672;stroke-width:2.4;stroke-dasharray:3 9}.ry.g{stroke:#fff3c4;stroke-width:4.4;stroke-dasharray:4 13;animation:rygit .9s linear infinite}@keyframes rygit{to{stroke-dashoffset:-17}}
.ign{position:absolute;width:0;height:0;overflow:visible;padding:0;min-height:0;background:none;border-radius:0}.ign:active{transform:none}.ign>span{position:absolute;left:-36px;top:-36px;width:72px;height:72px;display:grid;place-items:center}.ign i{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:var(--r);border:3px solid #fffdf2;box-shadow:0 2px 7px #000b;transition:transform .15s}.ign i svg{width:34px;height:34px;display:block}.ign.se i{transform:scale(1.22);box-shadow:0 0 0 5px #ffd95ac0,0 3px 9px #000c}.ign b{position:absolute;left:0;top:30px;transform:translateX(-50%);white-space:nowrap;font-size:20px;line-height:1.05;color:#fff;text-align:center;text-shadow:0 0 3px #000,0 0 3px #000,0 1px 4px #000,0 0 9px #000c}.ign b small{display:block;font-size:15px;font-weight:600;color:#ffe08a;margin-top:2px}.ign:disabled{opacity:1}.ign.kp i{border-color:#c9cbc4;box-shadow:0 2px 6px #0007}.ign.kp b{color:#eceee6}.ign.kp b small{color:#d5d8cd}.ign.se b{top:36px}.ign:focus-visible{outline:none}.ign:focus-visible i{outline:3px solid #fff;outline-offset:3px}
#hat:after{content:"";position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 110px #000a}#hat h2,#hyk,#hkt{z-index:1}
#hat h2{position:absolute;left:20px;top:16px;margin:0;font-size:30px;line-height:1.05;color:#fff;text-shadow:0 2px 8px #000;pointer-events:none}#hat h2 small{display:block;font-size:17px;font-weight:600;color:#f3eed6;margin-top:3px}
#hyk{position:absolute;right:16px;top:16px;display:grid;gap:8px}#hyk button{width:48px;height:48px;font-size:28px;padding:0;background:#171a18e6}
#hkt{position:absolute;left:50%;bottom:18px;transform:translateX(-50%);width:min(620px,calc(100vw - 24px));background:#121412f0;border-radius:5px;padding:14px 16px;display:grid;grid-template-columns:1fr auto;gap:4px 18px;align-items:center;cursor:default}#hkt h3{margin:0;font-size:25px;line-height:1.1;color:#fff}#hkt p{margin:0;font-size:18px;line-height:1.3;font-weight:500;color:#d8d3bd;min-height:0}#hkt .ks{grid-row:1/3;grid-column:2;flex-wrap:nowrap}#hkt .ks button{min-width:112px;flex:none}
#yol .yh{position:relative;width:100%;height:124px;overflow:hidden;border-radius:3px;background:#080a0a;grid-column:1/-1}#yol .yh>div{all:unset;position:absolute;left:0;top:0;width:1150px;height:647px}#yol .yh img,#yol .yh svg{position:absolute;inset:0;width:100%;height:100%}#yol .yh u{position:absolute;width:16px;height:16px;margin:-8px;border-radius:50%;background:#fff3c4;box-shadow:0 0 0 4px #17140acc,0 0 18px 6px #ffd66a88}
#yol{width:min(460px,calc(100vw - 24px));position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:4;display:grid;grid-template-columns:auto 1fr auto;gap:8px 14px;align-items:center;background:#0f1112e6;border-radius:4px;padding:9px 18px;font-size:20px;white-space:nowrap}#yol .yb{min-width:60px;height:8px;border-radius:4px;background:#3a382f;overflow:hidden}#yol i{display:block;height:100%;background:#c9a13a;transform-origin:left}
.tren-on #act,.tren-on #stick,.tren-on #belt,.tren-on #top{visibility:hidden}#gec{position:fixed;right:18px;bottom:18px;z-index:4}
@media (max-width:760px){#hat h2{font-size:25px;left:14px;top:12px}#hkt{grid-template-columns:1fr;bottom:12px;padding:12px}#hkt .ks{grid-row:auto;grid-column:1}#hkt .ks button{flex:1}.ign i{width:42px;height:42px}.ign i svg{width:31px;height:31px}.ign b{font-size:18px}.ign b small{font-size:14px}#hyk button{width:44px;height:44px}#yol{font-size:16px;gap:7px 9px;padding:8px}}@media (max-height:480px){#yol{top:6px;padding:6px 10px;gap:5px 12px}#yol{width:340px}#yol .yh{height:84px}#hkt{bottom:8px;padding:9px 12px}#hkt p{font-size:16px}#hkt{left:auto;right:12px;transform:none;width:330px;grid-template-columns:1fr}#hkt .ks{grid-row:auto;grid-column:1}#hkt .ks button{flex:1;min-width:0}}`;
  document.head.append(st);
  for (const id of['hat', 'yol']) {
    const e = document.createElement('div');
    e.id = id;
    e.hidden = true;
    document.body.append(e)
  }
  const b = document.createElement('button');
  b.id = 'gec';
  b.textContent = 'Yolculuğu geç';
  b.hidden = true;
  document.body.append(b)
}
let hat = null, TREN = null;
function hatAc(n) {
  if (PER || hat) return;
  if (G.kind == 'metro' && basta()) return say('Önce hazırlığını bitir.', 2.5);
  if (kon) konKapa();
  yolAd();
  snd('harita');
  for (const k in keys) keys[k] = 0;
  stick.x = stick.y = 0;
  calm0();
  if (n != 'metro') paused = true;
  hat = {n, s: null};
  hpt.clear();
  $('hat').hidden = false;
  hatCiz()
}
function hatKapa() {
  if (!hat) return;
  hat = null;
  $('hat').hidden = true;
  paused = false;
  hud()
}
/* bölge haritası: tek resim (Blender), üstünde sınırlar, ray, iğneler. Koordinatlar 100 x 56,25 */
const HRT = {"b": [[[25.0, 49.06],
  [21.91, 48.58], [18.8, 48.21], [15.62, 48.29], [12.74, 46.8], [9.94, 45.21], [6.77, 44.03], [6.02, 41.58],
  [4.45, 39.36], [3.12, 37.07], [3.0, 34.45], [3.48, 31.88], [4.17, 29.32], [6.95, 28.83], [9.77, 28.42],
  [12.5, 27.78], [15.45, 28.02], [17.95, 29.31], [20.83, 29.71], [22.49, 31.56], [24.03, 33.47], [26.04, 35.13],
  [26.54, 37.83], [26.48, 40.57], [27.08, 43.26], [26.23, 45.16], [25.96, 47.18]],
  [[4.17, 29.32], [3.69, 27.01], [4.14, 24.67], [3.65, 22.36], [4.82, 20.02], [6.31, 17.78], [7.29, 15.39],
    [11.29, 14.09], [15.15, 12.59], [18.75, 10.75], [23.29, 10.73], [27.74, 9.87], [32.29, 9.97], [35.3, 8.93],
    [38.43, 8.18], [41.67, 7.65], [44.35, 7.66], [46.9, 8.41], [49.58, 8.42], [48.57, 11.9], [47.71, 15.39],
    [49.03, 18.48], [50.31, 21.58], [49.59, 25.09], [48.54, 28.55], [49.42, 32.06], [50.62, 35.52], [48.27, 39.34],
    [46.25, 43.26], [46.58, 45.59], [47.08, 47.9], [42.92, 48.82], [38.61, 49.19], [34.38, 49.84], [31.27, 49.44],
    [28.14, 49.23], [25.0, 49.06], [25.96, 47.18], [26.23, 45.16], [27.08, 43.26], [26.48, 40.57], [26.54, 37.83],
    [26.04, 35.13], [24.03, 33.47], [22.49, 31.56], [20.83, 29.71], [17.95, 29.31], [15.45, 28.02], [12.5, 27.78],
    [9.77, 28.42], [6.95, 28.83]],
  [[49.58, 8.42], [52.44, 9.22], [55.46, 9.61], [58.33, 10.36], [60.33, 9.57], [62.37, 8.84], [64.58, 8.42],
    [66.72, 8.44], [68.69, 9.2], [70.83, 9.2], [71.62, 10.96], [71.99, 12.79], [72.4, 14.62], [71.72, 15.61],
    [71.26, 16.65], [70.83, 17.71], [72.34, 19.17], [74.28, 20.32], [76.04, 21.58], [76.34, 23.23], [77.6, 24.64],
    [78.12, 26.23], [78.87, 27.99], [79.28, 29.79], [79.17, 31.65], [78.02, 34.05], [76.87, 36.45], [75.0, 38.61],
    [74.8, 41.49], [75.45, 44.31], [76.04, 47.13], [72.93, 47.43], [69.79, 47.35], [66.67, 47.52], [63.11, 47.73],
    [59.62, 48.19], [56.25, 49.06], [53.12, 49.02], [50.13, 48.31], [47.08, 47.9], [46.58, 45.59], [46.25, 43.26],
    [48.27, 39.34], [50.62, 35.52], [49.42, 32.06], [48.54, 28.55], [49.59, 25.09], [50.31, 21.58], [49.03, 18.48],
    [47.71, 15.39], [48.57, 11.9]],
  [[70.83, 9.2], [73.45, 8.1], [76.36, 7.59], [79.17, 6.88], [82.76, 7.34], [86.23, 8.14], [89.58, 9.2],
    [91.67, 11.52], [93.67, 13.88], [95.83, 16.16], [96.12, 19.0], [96.1, 21.84], [96.35, 24.68], [93.49, 23.92],
    [90.43, 23.98], [87.5, 23.52], [84.26, 24.2], [81.06, 24.96], [78.12, 26.23], [77.6, 24.64], [76.34, 23.23],
    [76.04, 21.58], [74.28, 20.32], [72.34, 19.17], [70.83, 17.71], [71.26, 16.65], [71.72, 15.61], [72.4, 14.62],
    [71.99, 12.79], [71.62, 10.96]],
  [[78.12, 26.23], [81.06, 24.96], [84.26, 24.2], [87.5, 23.52], [90.43, 23.98], [93.49, 23.92], [96.35, 24.68],
    [96.49, 27.56], [97.17, 30.38], [97.92, 33.2], [96.51, 36.14], [93.97, 38.71], [92.71, 41.71], [89.62, 42.95],
    [87.24, 44.89], [84.38, 46.36], [81.57, 46.43], [78.82, 46.9], [76.04, 47.13], [75.45, 44.31], [74.8, 41.49],
    [75.0, 38.61], [76.87, 36.45], [78.02, 34.05], [79.17, 31.65], [79.28, 29.79], [78.87, 27.99]]],
  "ray": [[13.54, 37.03], [14.43, 36.91], [15.3, 36.83], [16.17, 36.78], [17.04, 36.69], [17.93, 36.54],
    [18.84, 36.28], [19.79, 35.87], [20.76, 35.27], [21.74, 34.49], [22.73, 33.6], [23.76, 32.66], [24.82, 31.72],
    [25.92, 30.83], [27.08, 30.07], [28.33, 29.39], [29.67, 28.76], [31.06, 28.17], [32.48, 27.61], [33.87, 27.1],
    [35.21, 26.63], [36.46, 26.2], [37.61, 25.79], [38.69, 25.4], [39.73, 25.05], [40.73, 24.74], [41.73, 24.5],
    [42.73, 24.33], [43.75, 24.26], [44.76, 24.29], [45.74, 24.43], [46.71, 24.66], [47.7, 24.94], [48.73, 25.23],
    [49.84, 25.53], [51.04, 25.81], [52.39, 26.1], [53.88, 26.45], [55.45, 26.83], [57.05, 27.19], [58.62, 27.49],
    [60.11, 27.69], [61.46, 27.74], [62.68, 27.66], [63.83, 27.48], [64.91, 27.21], [65.93, 26.85], [66.91, 26.43],
    [67.84, 25.95], [68.75, 25.42], [69.6, 24.79], [70.39, 24.03], [71.13, 23.19], [71.84, 22.33], [72.53, 21.47],
    [73.23, 20.68], [73.96, 20.0], [74.68, 19.4], [75.39, 18.83], [76.08, 18.31], [76.79, 17.84], [77.53, 17.44],
    [78.31, 17.12], [79.17, 16.9], [80.12, 16.76], [81.16, 16.68], [82.26, 16.68], [83.37, 16.76], [84.47, 16.95],
    [85.51, 17.25], [86.46, 17.68], [87.34, 18.26], [88.19, 19.01], [89.0, 19.87], [89.76, 20.82], [90.47, 21.83],
    [91.1, 22.86], [91.67, 23.87], [92.13, 24.9], [92.49, 25.97], [92.78, 27.08], [93.02, 28.21], [93.25, 29.36],
    [93.48, 30.49], [93.75, 31.61], [93.75, 31.61]],
  "d": [[12.92, 40.13], [36.46, 26.2], [61.46, 27.74], [79.17, 16.9], [93.75, 31.61]], "i": [0, 21, 42, 63, 84]},
  HIM = 'assets/bolge.webp', IGR = {siginak: '#6a6a2c', avm: '#8a5a1f', home: '#3f7f3a', metro: '#2f5f8f', city: '#a83226', 0: '#5c625e'},
  IGS = {siginak: 'M9 14h22v3H9zM12 18h16v3H12zM12 22h7v8h-7zM21 22h7v8h-7z', avm: 'M9 13h22l-2 6H11zM11 20h18v9H11zM18 22h4v7h-4zM13 22v3h3v-3zM24 22v3h3v-3z',
    home: 'M20 11l10 9h-3v9h-5v-6h-4v6h-5v-9h-3z',
    metro: 'M13 12h14v13l-3 2 2 3h-3l-2-3h-2l-2 3h-3l2-3-3-2zM15 14v6h10v-6zM15 22v2h2v-2zM23 22v2h2v-2z',
    city: 'M11 29V17h5v-6h8v9h5v9zM18 13v2h1.6v-2zM21 13v2h1.6v-2zM18 17v2h1.6v-2zM21 17v2h1.6v-2zM13 19v2h1.6v-2zM13 23v2h1.6v-2z',
    0: 'M14 19v-3a6 6 0 0112 0v3h2v10H12V19zm3 0h6v-3a3 3 0 00-6 0z'};
const hYol = (a, b) => 'M' + HRT.ray.slice(Math.min(a, b), Math.max(a, b) + 1).map(p => p.join(' ')).join('L'),
  hNo = k => HAT.findIndex(q => q[0] && q[0] == k);
{const i = new Image; i.src = HIM}
let hv = {x: 0, y: 0, z: 1, w: 1000}, hpt = new Map, hSur = 0;
const hW = () => hv.w * hv.z, hH = () => hW() * .5625;
function hYer() {
  const w = hW(), h = hH();
  hv.x = clamp(hv.x, Math.min(0, innerWidth - w), 0);
  hv.y = clamp(hv.y, Math.min(0, innerHeight - h), 0);
  const e = $('hrt');
  if (!e) return;
  e.style.width = w + 'px';
  e.style.height = h + 'px';
  e.style.transform = `translate(${hv.x}px,${hv.y}px)`
}
function hYak(k, x = innerWidth / 2, y = innerHeight / 2) {
  const z = clamp(hv.z * k, 1, 4.2);
  x -= hv.x;
  y -= hv.y;
  const r = z / hv.z;
  hv.x -= x * (r - 1);
  hv.y -= y * (r - 1);
  hv.z = z;
  hYer()
}
/* harita ekranı hep kaplar; açılışta bulunduğun yer ile şehir arası ortada */
function hSig() {
  hBoy = [innerWidth, innerHeight];
  hv.z = 1;
  hv.w = Math.max(innerWidth, innerHeight / .5625) * (innerWidth < innerHeight ? 1: 1.06);
  const a = HRT.d[Math.max(0, hNo(hat.n))], b = HRT.d[hNo(hat.n == 'city' ? 'metro': 'city')], w = hW();
  hv.x = innerWidth / 2 - w * (innerWidth < innerHeight ? a[0] * .62 + b[0] * .38: (a[0] + b[0]) / 2) / 100;
  hv.y = innerHeight * .45 - w * (a[1] + b[1]) / 200;
  hYer()
}
/* seçilen yer ekranda değilse oraya kay */
function hGit(k) {
  const p = HRT.d[hNo(k)], w = hW(), x = hv.x + w * p[0] / 100, y = hv.y + w * p[1] / 100, m = 70;
  const dx = x < m ? m - x: x > innerWidth - m ? innerWidth - m - x: 0, al = $('hkt').getBoundingClientRect(),
    alt = x + dx > al.left - 40 && x + dx < al.right + 40 ? al.top - 60: innerHeight - 90,
    dy = y < 110 ? 110 - y: y > alt ? alt - y: 0;
  if (!dx && !dy) return;
  hv.x += dx;
  hv.y += dy;
  const e = $('hrt');
  e.style.transition = 'transform .25s';
  hYer();
  setTimeout(() => e.style.transition = '', 270)
}
function hatKur() {
  const n = hat.n;
  $('hat').innerHTML = `<div id="hrt"><img src="${HIM}" alt="" draggable="false"><svg viewBox="0 0 100 56.25" preserveAspectRatio="none">${HRT.b.map((L,i)=>`<polygon class="bg${HAT[i][0]?'':' kp'}" data-b="${HAT[i][0]||''}" points="${L.map(p=>p.join()).join(' ')}"/>`).join('')}<path class="ry a" id="hga"/><path class="ry b" id="hgb"/><path class="ry g" id="hgd"/></svg>${HAT.map(([k,a],i)=>`<button class="ign${k?'':' kp'}" data-h="${k||''}" ${!k||k==n||uzakYer(k)&&!S.yb?'disabled':''} style="left:${HRT.d[i][0]}%;top:${HRT.d[i][1]/.5625}%;--r:${IGR[k]}"><span><i><svg viewBox="7 6 26 28"><path d="${IGS[k]}" fill="#fff" fill-rule="evenodd"/></svg></i></span><b>${a}${k==n?'<small>Buradasın</small>':uzakYer(k)&&!S.yb?'<small>Önce Yukarı</small>':k?'':'<small>Yakında</small>'}</b></button>`).join('')}</div><h2>Harita<small>Sürükle, gideceğin yere dokun</small></h2><div id="hyk"><button data-z="1.5" aria-label="Yakınlaştır">+</button><button data-z=".667" aria-label="Uzaklaştır">−</button></div><div id="hkt"></div>`;
  hSig()
}
function hatCiz() {
  const h = HAT.find(q => q[0] && q[0] == hat.s);
  if (!hat.k) {hat.k = 1; hatKur()}
  for (const e of $('hat').querySelectorAll('.bg,.ign'))
    e.classList.toggle('se', !!h && (e.dataset.b || e.dataset.h) == h[0]);
  if (h) {
    const a = HRT.i[hNo(hat.n)], b = HRT.i[hNo(h[0])];
    for (const i of['hga', 'hgb', 'hgd']) $(i).setAttribute('d', hYol(a, b));
    $('hgd').style.animationDirection = b < a ? 'reverse': 'normal'
  }
  $('hkt').innerHTML = `<h3>${h?h[1]:'Nereye gidiyorsun?'}</h3><p>${h?h[2]+(uzakYer(h[0])?' Ölürsen çantandakiler gider.':BASKIN&&h[0]=='home'&&S.trips>=2?' Eve varınca baskın gelebilir.':''):'Haritada bir yere dokun.'}</p><div class="ks"><button data-g="1" class="hot" ${h?'':'disabled'}>Git</button><button data-g="0">Vazgeç</button></div>`
}
const hSec = k => {
  if (!k || k == hat.n || uzakYer(k) && !S.yb || !HAT.some(q => q[0] == k)) return;
  hat.s = k;
  snd('al', null, .6);
  hatCiz();
  hGit(k);
  $('hat').querySelector('[data-g="1"]').focus({preventScroll: true})
};
$('hat').onclick = e => {
  if (!hat || hSur > 8 && e.detail) return;
  const b = e.target.closest('button'), p = e.target.closest('.bg');
  if (p) return hSec(p.dataset.b);
  if (!b) return;
  if (b.dataset.z) hYak(+b.dataset.z); else if (b.dataset.h) hSec(b.dataset.h); else if (b.dataset.g == '1') {
    const s = hat.s;
    hatKapa();
    trenGit(s)
  } else if (b.dataset.g) hatKapa()
};
/* sürükle, iki parmakla ya da tekerlekle yakınlaştır */
$('hat').addEventListener('pointerdown', e => {
  if (!hpt.size) hSur = 0;
  if (e.target.closest('#hkt,#hyk')) return;
  hpt.set(e.pointerId, {x: e.clientX, y: e.clientY})
});
addEventListener('pointermove', e => {
  const p = hat && hpt.get(e.pointerId);
  if (!p) return;
  const x = e.clientX, y = e.clientY, q = [...hpt].find(([i]) => i != e.pointerId);
  if (q) {
    const o = q[1], d0 = Math.hypot(p.x - o.x, p.y - o.y), d1 = Math.hypot(x - o.x, y - o.y);
    if (d0 > 8) hYak(d1 / d0, (x + o.x) / 2, (y + o.y) / 2)
  }
  hSur += Math.hypot(x - p.x, y - p.y);
  const n = q ? 2: 1;
  hv.x += (x - p.x) / n;
  hv.y += (y - p.y) / n;
  p.x = x;
  p.y = y;
  $('hat').classList.toggle('tu', hSur > 8);
  hYer()
});
for (const t of['pointerup', 'pointercancel'])
  addEventListener(t, e => {hpt.delete(e.pointerId); $('hat').classList.remove('tu')});
$('hat').addEventListener('wheel', e => {
  if (!hat) return;
  e.preventDefault();
  hYak(Math.exp(-e.deltaY * .0014), e.clientX, e.clientY)
}, {passive: false});
/* pencere boyu değişince yakınlık ve ortadaki yer korunur, ekran dönünce baştan ayarlanır */
let hBoy = [0, 0];
addEventListener('resize', () => {
  if (!hat) return;
  const z = hv.z, w = hW(), x = (hBoy[0] / 2 - hv.x) / w, y = (hBoy[1] / 2 - hv.y) / w,
    ayni = (hBoy[0] < hBoy[1]) == (innerWidth < innerHeight);
  hSig();
  if (ayni) {
    hv.z = z;
    hv.x = innerWidth / 2 - x * hW();
    hv.y = innerHeight / 2 - y * hW();
    hYer()
  }
  if (hat.s) hGit(hat.s)
});
