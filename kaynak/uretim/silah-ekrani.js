/* KONU: Silah parçası ekranı: silah ortada, yuvalar çizgiyle bağlı, parça seçme, etkiler */
/* ==== düzen ==== solda silahların, ortada seçili silah ve dört yuva kartı, sağda özellikler. Üst kartlar nişan ve namlu, alt kartlar
   şarjör ve kabza. Yuvada "Seç" denince karşı sıradaki kartların yerine o yuvaya uyan parçalar gelir (bench.yu: açık yuva) */
{
  const st = document.createElement('style');
  st.textContent = `#bek{position:absolute;pointer-events:none}
#bek svg.cz{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
#bek .cz path{fill:none;stroke:#0b0c09;stroke-width:4;stroke-linejoin:round}
#bek .cz .ic{stroke:#e9e2c4;stroke-width:1.8}
#bek .cz .ac{stroke:#dcc43c}
#bek .cz circle{fill:#e9e2c4;stroke:#0b0c09;stroke-width:1.5}
#bek .kr{position:absolute;pointer-events:auto;box-sizing:border-box;width:calc(50% - 4px);background:#161713f0;border:1px solid #45463b;border-radius:4px;padding:5px 7px}
#bek .kr.sl{left:0}#bek .kr.sg{right:0}#bek .kr.us{top:0}#bek .kr.al{bottom:0}
#bek .kr.ac{border-color:#dcc43c}
#bek .kr.pr{background:#24241aF5;border-color:#7d7436}
#bek .kb{display:flex;align-items:center;gap:7px}
#bek .ks{flex:none;width:42px;height:38px;display:grid;place-items:center;background:#0d0e0b;border:1px solid #3a3b32;border-radius:3px;font-size:24px;line-height:1;color:#7f7d6c}
#bek .ks :is(svg,img){width:36px;height:36px}
#bek .ka{flex:1;min-width:0;font-size:15px;font-weight:700;line-height:1.1;color:#fff}
#bek .ka small{display:block;font-size:13px;font-weight:500;color:var(--dim)}
#bek .kb button{flex:none;min-height:36px;min-width:58px;padding:0 9px;font-size:15px}
#bek .ke{display:grid;grid-template-columns:1fr 1fr;gap:0 9px;margin-top:4px;font-size:13px;line-height:15px;color:#d5d2c0}
#bek .ke div{display:flex;justify-content:space-between;white-space:nowrap}
#bek .ke .iy{color:#7ddc50}#bek .ke .ko{color:#ff7a62}
.modk #bl{background:none;scrollbar-width:none}
.modk #bl .sl1{display:grid;gap:5px}
.modk #bl .it{position:relative;inset:auto;width:100%;background:#161713e8;border:1px solid #45463b;border-radius:4px;display:grid;place-items:center;overflow:hidden}
.modk #bl .it.sel{border-color:#dcc43c;background:#38341ce8}
.modk #bl .it>:is(svg,img){position:static;max-width:92%;max-height:88%}
#bench.low.modk #bi{width:200px}
.modk #bi .krt{display:block!important}
#bench.low.modk #bi .krt{font-size:15px;line-height:17px}
#bench.low.modk #bi .krt div{padding:0 10px}
#bench.low.modk #bi .krt .bas{padding:2px 10px}
.modk #bi .krt i{display:none}
#bench.low.modk #btm{min-height:38px}
#btm small{display:flex;justify-content:center;gap:8px;font-size:14px;font-weight:600;line-height:18px}
#btm small span{display:flex;align-items:center;gap:3px}
#btm small svg{width:18px;height:16px}
@media(min-height:480px){#bek .kr{padding:8px 10px;max-width:290px}#bek .ka{font-size:18px}#bek .ke{font-size:15px;line-height:18px}}
@media(max-height:330px){#bek .kr{padding:3px 6px}#bek .ks{height:34px}#bek .ke{margin-top:2px;line-height:14px}#bek .kb button{min-height:34px}
#bench.low.modk #bi h3{font-size:16px;line-height:18px;padding:1px 10px}#bench.low.modk #bi .krt{font-size:14px;line-height:14.5px}.modk #bi .krt .cl svg{height:14px}.modk #bi .krt .cl{line-height:14px}#bench.low.modk #bi .mod{padding-bottom:4px}#bench.low.modk #bi footer{font-size:13px;line-height:15px;padding:1px 10px}#bench.low.modk #bi{bottom:4px}#bench.low.modk #btm{min-height:30px;height:30px;padding:0 6px;margin-top:2px;font-size:15px;display:flex;align-items:center;justify-content:center;gap:8px}#btm small{font-size:13px;gap:5px}}`;
  document.head.append(st)
}
/* bir parçanın bu silahtaki etkisi, oyunun kullandığı gerçek sayılardan: [ad, yazı, iyi mi] */
function parcaEt(k, w, y, e) {
  const a = silO(k, {...w, ek: {...w.ek, [y]: ''}}), b = silO(k, {...w, ek: {...w.ek, [y]: e}}), L = [],
    R = (ad, q, yz, az) => {
    const f = Math.round(yz ? (b[q] / a[q] - 1) * 100: b[q] - a[q]);
    if (f) L.push([ad, (f > 0 ? '+': '−') + (yz ? '%': '') + Math.abs(f), az ? f < 0: f > 0])
  };
  if (b.ss && !a.ss) L.push(['Ses', '−%70', true]);
  R('İsabet', 'is');
  R('Menzil', 'mz', 1);
  R('Mermi', 'mg');
  R('Dikey tepme', 'dy', 1, 1);
  R('Yatay tepme', 'yy', 1, 1);
  R('Kullanım', 'er');
  R('Hasar', 'd', 1);
  R('Güven', 'gv');
  R('Doldurma', 'rl', 1, 1);
  return L
}
const parcaYz = (k, w, y, e) => `<div class="ke">${parcaEt(k, w, y, e).map(([a, b, i]) => `<div><span>${a}</span><b class="${i ? 'iy': 'ko'}">${b}</b></div>`).join('')}</div>`;
/* yuvanın silah üstündeki yeri (modelin kendi ölçüsünde) */
const ekNok = (k, y) => masaHazir(k) && MNTB[k] && MNTB[k][y] || ekYer(k, y, 'nokta').slice(1, 4);
/* dört köşe: üstte nişan ve namlu; altta şarjör ve kabza, silahtaki sırasıyla (pompalıda şarjör önde) */
function yuvaYer(k) {
  const Y = EKY[k], o = {}, alt = ['s', 't'].filter(y => Y[y]).sort((a, b) => ekNok(k, a)[2] - ekNok(k, b)[2]);
  if (Y.o) o.o = 'us sl';
  if (Y.n) o.n = 'us sg';
  alt.forEach((y, i) => o[y] = 'al ' + (i ? 'sg': 'sl'));
  return o
}
function modCiz() {
  const r = modW(), low = $('bench').className.includes('low');
  bench.ws = r && r.w;
  bench.ck = null;
  $('bl').innerHTML = `<div class="sl1">${bench.b.i.map((o, i) => `<button class="it${o.r0.w==bench.ws?' sel':''}" data-w="${i}" aria-label="${IT[o.k].n}" title="${IT[o.k].n}, ${o.r0.y.toLocaleLowerCase('tr')}" style="height:${low?46:64}px">${icon(o.k)}${sagB(o.r0.w)}</button>`).join('')}</div>`;
  $('btags').innerHTML = '';
  const s = B3.spotI, E = $('bek');
  s.clear();
  for (const g of B3.M2) g.clear();
  if (!r) {
    $('bi').innerHTML = '<h3>Silahın yok</h3><div class="bb"><p style="display:block!important">Önce bir silah ya da zırh üret, ya da şehirde bul.</p></div>';
    E.hidden = true;
    return
  }
  const {k, w} = r, g = IT[k].eq == 'g', t = tamirC(w), ok = t && can(t), h = w.du >= 99.5, ms = modelW(k, w);
  s.add(ms);
  $('bi').innerHTML = `<h3>${IT[k].n}</h3><div class="bb mod">${kartS(k,w,bench.pw)}${h?'':`<button id="btm" class="hot" ${ok?'':'disabled'}>${ok?'Tamir et':'Malzeme yetmiyor'}<small>${Object.entries(t).map(([q,n])=>`<span>${icon(q)}${total(q)}/${n}</span>`).join('')}</small></button>`}</div><footer><span>${g?ekS(k,w):r.y}</span><span>${kgS(k,w)}</span></footer>`;
  E.hidden = !g;
  if (!g) return;
  const Y = EKY[k], yer = yuvaYer(k), ac = Y[bench.yu] ? bench.yu: null, ust = ac && yer[ac].startsWith('us');
  let H = '';
  for (const y in yer) {
    const e = w.ek[y];
    if (ac && y != ac && yer[y].startsWith('us') != ust) continue;
    H += `<div class="kr ${yer[y]}${y==ac?' ac':''}" data-k="${y}"><div class="kb"><div class="ks">${e?icon(e):'+'}</div><div class="ka">${e?IT[e].n:YUV[y]}<small>${e?YUV[y]:'Boş'}</small></div>${e?`<button data-e="${e}">Çıkar</button>`:`<button data-y="${y}" class="${y==ac?'':'hot'}">${y==ac?'Vazgeç':'Seç'}</button>`}</div>${e?parcaYz(k,w,y,e):''}</div>`
  }
  if (ac) Y[ac].forEach((e, i) => {
    const n = total(e);
    H += `<div class="kr pr ${ust?'al':'us'} ${i?'sg':'sl'}"><div class="kb"><div class="ks">${icon(e)}</div><div class="ka">${IT[e].n}<small>${n?`Sende ${n} var`:'Sende yok'}</small></div>${n?`<button data-e="${e}" class="hot">Tak</button>`:`<button data-u="${e}">Üret</button>`}</div>${parcaYz(k,w,ac,e)}</div>`
  });
  E.innerHTML = '<svg class="cz" aria-hidden="true"></svg>' + H;
  /* çizgilerin silahtaki ucu: modelin içindeki parça noktaları */
  const i = ms.children[0] && ms.children[0].children[0];
  bench.ck = i && {i, L: [...E.querySelectorAll('.kr[data-k]')].map(e => ({e, y: e.dataset.k, p: new V3(...ekNok(k, e.dataset.k))})), s: ''};
  const f = bench.free;
  if (f) E.style.cssText = `left:${f.x + 8}px;top:${f.y + 6}px;width:${f.w - 16}px;height:${f.h - (innerHeight < 330 ? 10: 16)}px`
}
/* silahın ekrandaki büyüklüğü: yuva kartlarının arasına sığar */
function modPpu(f) {
  const r = modW(), u = r && B3.model(r.k).userData;
  if (!u || !u.w) return f.w / 1.2;
  const kr = IT[r.k].eq == 'g' ? innerHeight < 330 ? 152: innerHeight < 480 ? 176: 230: f.h * .4;
  return Math.min(f.w * .72 / u.w, Math.max(60, f.h - kr) * 1 / (u.z * .87))
}
/* her karede: silah kıpırdarsa çizgiler yeniden çizilir */
function modCizgi(be, W, H) {
  const c = bench.ck, E = $('bek');
  if (!c || E.hidden) return;
  c.i.updateWorldMatrix(true, false);
  const x0 = E.offsetLeft, y0 = E.offsetTop;
  let s = '';
  for (const q of c.L) {
    scr.copy(q.p).applyMatrix4(c.i.matrixWorld).project(be);
    const x = Math.round((scr.x + 1) / 2 * W - x0), y = Math.round((1 - scr.y) / 2 * H - y0), e = q.e, us = e.classList.contains('us'),
      a = clamp(x, e.offsetLeft + 16, e.offsetLeft + e.offsetWidth - 16), b = us ? e.offsetTop + e.offsetHeight: e.offsetTop,
      d = `M${a} ${b}` + (Math.abs(a - x) < 2 ? '': `V${Math.round((b + y) / 2)}H${x}`) + `V${y}`;
    s += `<path d="${d}"/><path class="ic${bench.yu == q.y ? ' ac': ''}" d="${d}"/><circle cx="${x}" cy="${y}" r="4"/>`
  }
  if (s != c.s) {c.s = s; E.firstChild.innerHTML = s}
}
$('bek').onclick = e => {
  const b = e.target.closest('button');
  if (!b || bench.an) return;
  if (b.dataset.y) {
    bench.yu = bench.yu == b.dataset.y ? null: b.dataset.y;
    bench.pw = null;
    snd('tik');
    modCiz()
  } else if (b.dataset.e) {bench.yu = null; modTak(b.dataset.e)}
    else if (b.dataset.u) {const k = b.dataset.u; benchTab(5); pickRec(k)}
};
