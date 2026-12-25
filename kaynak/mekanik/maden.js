/* KONU: Mineraller (bakır, demir, altın), hangi haritada kaç tane çıktığı ve külçe yapan eritme fırını */
/* ad: düğmede yazan, renk: kıvılcım, son: kaya bitince çıkan. az: her vuruşta taş verir, mineral yalnız sonunda çıkar */
const MINR = {bronz: {ad: 'Bakırı kır', renk: '#d98a4a', son: 2}, demir: {ad: 'Demiri kır', renk: '#c9d0d6', son: 2},
  altin: {ad: 'Altını kır', renk: '#ffd45a', son: 2, az: 1}};
/* haritadaki sıradan kayalardan bu kadarı mineralli olur. Şimdilik boş: şehir haritası yenilenecek,
   o yüzden şehre ve AVM'ye maden konmadı; kayalar yalnız Eşya sergisinde. Koymak için ör. city: {demir: 5, bronz: 4, altin: 1} */
const MINS = {};
function madenKur(kind) {
  const L = G.cells.filter(e => e && e.nat && e.t == 'rock' && !e.of);
  for (const k in MINS[kind]) for (let i = 0; i < MINS[kind][k] && L.length; i++) {
    const e = L.splice(R() * L.length | 0, 1)[0];
    e.t = 'ore';
    e.mn = k
  }
}
/* ==== eritme fırını: ERO ham maden 1 külçe olur, bir seferde en çok ERN külçe, külçe başına ERS saniye.
   e.oc = {k: 'kbronz' | 'kdemir' | 'kaltin', n, T, a: alınan külçe}. Külçeler teker teker çıkar, çıkan hemen alınabilir ==== */
const ERO = 2, ERN = 5, ERS = 60, ERC = {wood: 2};
/* geçen saniye, çıkan külçe, alınmayı bekleyen külçe */
const erGec = e => Math.max(0, (ZMN() - e.oc.T) / 1e3), erCik = e => Math.min(e.oc.n, erGec(e) / ERS | 0),
  erBek = e => e.oc ? Math.max(0, erCik(e) - (e.oc.a || 0)): 0,
  erHal = e => !e.oc ? '': erCik(e) < e.oc.n ? 'is': 'hazir',
  erSure = e => {const s = Math.ceil(e.oc.n * ERS - erGec(e)); return s > 59 ? Math.ceil(s / 60) + ' dakika': s + ' saniye'},
  erYazi = e => erBek(e) ? `Külçe hazır (${erBek(e)})`: erHal(e) ? 'Eriyor, ' + erSure(e): 'Maden erit',
  erAdet = k => Math.min(ERN, total(k) / ERO | 0);
/* pencere: üstte tarifler, altta giren maden, ok ve çıkan külçe. erE: açık fırın, erK: seçili maden, erY: son çizilen hâl */
let erE = null, erK = 'bronz', erY = '';
{
  const st = document.createElement('style');
  st.textContent = `#erp{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:5;width:min(440px,calc(100vw - 365px));min-width:340px;background:#161713fa;border-radius:6px;padding:8px;box-shadow:0 8px 30px #0009}
#erp[hidden]{display:none}
#erp h4{margin:0 48px 6px 4px;font-size:18px;line-height:30px}
#erp #erx{position:absolute;right:4px;top:4px;width:44px;height:36px;min-height:0;padding:0;background:none}
#erp .er,#erp .eb{display:grid;grid-template-columns:1.15fr 1.35fr 62px;align-items:center;gap:8px;width:100%;text-align:left;padding:0 8px}
#erp .eb{font-size:13px;line-height:20px;color:var(--dim)}
#erp .er{min-height:0;height:40px;margin-top:3px;background:#24251f;border:0;border-radius:4px;font-size:15px;box-shadow:inset 3px 0 0 #0000}
#erp .er.sec{background:#38392f;box-shadow:inset 3px 0 0 #dcc43c}
#erp .er span{display:flex;align-items:center;gap:6px;white-space:nowrap}
#erp .er :is(svg,img){width:30px;height:30px;flex:none}
#erp .er small{font-size:13px;color:var(--dim)}
#erp .er .az{color:#ff8a72}
#erp .ef{display:grid;grid-template-columns:76px 1fr 76px;align-items:center;gap:10px;margin-top:8px;padding:8px 14px;background:#0d0e0b;border-radius:4px}
#erp .ek{position:relative;width:76px;height:68px;min-height:0;padding:0;display:grid;place-items:center;background:#24251f;border:1px solid #45463b;border-radius:4px}
#erp .ek :is(svg,img){width:52px;height:52px}
#erp .ek b{position:absolute;right:5px;bottom:2px;font-size:17px;text-shadow:0 0 3px #000,0 1px 2px #000}
#erp .ek.sol :is(svg,img){opacity:.3}
#erp .ek.al{border-color:#dcc43c;box-shadow:0 0 0 1px #dcc43c}
#erp .eo{display:grid;justify-items:center;gap:4px;font-size:14px;color:var(--dim);text-align:center;line-height:1.1}
#erp .ey{position:relative;width:100%;height:24px;background:#34352c;clip-path:polygon(0 30%,82% 30%,82% 0,100% 50%,82% 100%,82% 70%,0 70%)}
#erp .ey i{position:absolute;inset:0;background:linear-gradient(90deg,#b8461c,#ffb03a);transform:scaleX(0);transform-origin:left}
#erp .eo button{min-height:0;height:36px;width:100%;max-width:170px;padding:0;font-size:17px}
@media(max-height:330px){#erp{top:auto;bottom:4px;transform:translateX(-50%);padding:5px 6px}#erp h4{display:none}#erp #erx{top:0;right:2px;height:28px}#erp .er{height:33px}#erp .er :is(svg,img){width:26px;height:26px}#erp .ef{margin-top:5px;padding:5px 12px}#erp .ek{height:60px}}
@media(orientation:portrait){#erp{width:calc(100vw - 16px)}}`;
  document.head.append(st);
  const p = document.createElement('div');
  p.id = 'erp';
  p.hidden = true;
  document.body.append(p);
  p.onclick = ev => {
    const b = ev.target.closest('button'), e = erE;
    if (!b || !e || b.disabled) return;
    if (b.id == 'erx') return erKapa();
    if (P.hp <= 0) return;
    if (b.dataset.k) {erK = b.dataset.k; snd('tik'); erCiz()} else if (b.id == 'erb') erKoy(e, erK); else if (b.id == 'era') erAl(e)
  }
}
function erKapa() {erE = null; $('erp').hidden = true}
function erCiz() {
  const e = erE, h = erHal(e), o = e.oc, k = h ? o.k.slice(1): erK, n = h ? o.n: erAdet(k), bek = erBek(e),
    gir = h ? (o.n - erCik(e)) * ERO: n * ERO, kc = q => IT[q].n;
  $('erp').innerHTML = `<h4>Eritme fırını</h4><button id="erx" aria-label="Kapat">✕</button><div class="eb"><span>Eşya</span><span>Malzeme</span><span>Süre</span></div>` +
    Object.keys(MINR).map(q => `<button class="er${q == k ? ' sec': ''}" data-k="${q}" aria-pressed="${q == k}" ${h ? 'disabled': ''}><span>${icon('k' + q)}${kc('k' + q)}</span><span>${icon(q)}${ERO} ${kc(q)} <small class="${total(q) < ERO ? 'az': ''}">(${total(q)})</small></span><span>${ERS / 60} dk</span></button>`).join('') +
    `<div class="ef"><div class="ek${gir ? '': ' sol'}" role="img" aria-label="Eriyecek: ${gir} ${kc(k)}">${icon(k)}<b>${gir}</b></div><div class="eo"><div class="ey"><i></i></div>` +
    (h ? '<span id="ert"></span>': `<button id="erb" class="hot" ${n && can(ERC) ? '': 'disabled'}>${!n ? 'Maden yetmiyor': can(ERC) ? 'Erit': 'Odun yetmiyor'}</button><span>${ERC.wood} odun yakar</span>`) +
    `</div><button id="era" class="ek${bek ? ' al': ' sol'}" ${bek ? '': 'disabled'} aria-label="${bek ? bek + ' ' + kc('k' + k) + ' al': kc('k' + k)}">${icon('k' + k)}<b>${h ? bek: n}</b></button></div>`
}
/* her göstergede bir: uzaklaşınca kapanır, külçe çıkınca yenilenir, ok dolar */
function erTik() {
  const e = erE;
  if (!e) return;
  if (build || inv || G.act || P.hp <= 0 || at(e.x, e.y) != e || dist(P, mid(e)) > 92) return erKapa();
  const h = erHal(e), y = [h, erBek(e), h ? erCik(e): erK, Object.keys(MINR).map(total), total('wood')].join();
  if (y != erY) {erY = y; erCiz()}
  if (h) {
    $('erp').querySelector('.ey i').style.transform = `scaleX(${h == 'is' ? erGec(e) / ERS % 1: 0})`;
    $('ert').textContent = h == 'is' ? `${erSure(e)} kaldı`: 'Külçelere dokun, al'
  }
}
function erKul(e) {
  erE = e;
  erY = '';
  if (!erHal(e) && !erAdet(erK)) erK = Object.keys(MINR).find(erAdet) || erK;
  $('erp').hidden = false;
  erTik()
}
function erKoy(e, k) {
  const n = MINR[k] ? erAdet(k): 0;
  if (erHal(e) || !n || !can(ERC)) return;
  pay({[k]: n * ERO, ...ERC});
  e.oc = {k: 'k' + k, n, T: ZMN()};
  snd('koy', mid(e));
  save();
  hud();
  erTik()
}
function erAl(e) {
  const b = erBek(e), k = b && e.oc.k, n = b && give(k, b);
  if (!b) return;
  if (!n) return say('Koyacak yerin yok.');
  e.oc.a = (e.oc.a || 0) + n;
  if (e.oc.a >= e.oc.n) e.oc = null;
  snd('koy');
  float(cx(e), cy(e) - 26, `+${n} ${IT[k].n.toLocaleLowerCase('tr')}`, '#c5ec84');
  save();
  hud();
  erTik()
}
