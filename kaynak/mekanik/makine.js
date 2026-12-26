/* KONU: Zamanla iş gören makineler: eritme fırını ve kağıt presi; ortak pencereleri */
/* ERM: makine: {ad, bas: düğme, is: çalışırken, kul: yanındaki düğme, hz: bitince, yak: her seferinde gider, T: tarifler}
   T: çıkan eşya: {g: giren, o: bir tane için kaç giren, s: tanesi kaç saniye}. Yeni tarif buraya bir satır.
   Bir seferde en çok ERN (makinede en varsa o kadar) tane. e.oc = {k: çıkan, n, T, a: alınan}. Teker teker çıkar, çıkan hemen alınabilir */
const ERN = 5, ERM = {
  eritme: {ad: 'Eritme fırını', bas: 'Erit', is: 'Eriyor', kul: 'Fırını kullan', hz: k => k == 'cam' ? 'Cam': 'Külçe', yak: {wood: 2},
    T: {kbronz: {g: 'bronz', o: 2, s: 60}, kdemir: {g: 'demir', o: 2, s: 60}, kaltin: {g: 'altin', o: 2, s: 60}, cam: {g: 'kcam', o: 2, s: 30}}},
  pres: {ad: 'Kağıt presi', bas: 'Bas', is: 'Basılıyor', kul: 'Presi kullan', hz: () => 'Kağıt', yak: {}, T: {akagit: {g: 'hkagit', o: 4, s: 120}}},
  tabak: {ad: 'Tabaklama tezgâhı', bas: 'İşle', is: 'Deri işleniyor', kul: 'Tezgâhı kullan', hz: () => 'Deri', en: TBN, yak: {}, T: {deri: {g: 'hderi', o: 1, s: TBS / TBN}}}
};
const erT = e => ERM[e.t].T;
/* tek satırlık tarif oku: içinde süre yazar */
const okS = s => `<span class="eok">${[s > 59 && (s / 60 | 0) + ' dk', s % 60 && s % 60 + ' sn'].filter(Boolean).join(' ')}</span>`;
/* geçen saniye, çıkan, alınmayı bekleyen */
const erGec = e => Math.max(0, (ZMN() - e.oc.T) / 1e3), erCik = e => Math.min(e.oc.n, erGec(e) / erT(e)[e.oc.k].s | 0),
  erBek = e => e.oc ? Math.max(0, erCik(e) - (e.oc.a || 0)): 0,
  erHal = e => !e.oc ? '': erCik(e) < e.oc.n ? 'is': 'hazir',
  erSure = e => {const s = Math.ceil(e.oc.n * erT(e)[e.oc.k].s - erGec(e)); return s > 59 ? Math.ceil(s / 60) + ' dakika': s + ' saniye'},
  erYazi = e => erBek(e) ? `${ERM[e.t].hz(e.oc.k)} hazır (${erBek(e)})`: erHal(e) ? ERM[e.t].is + ', ' + erSure(e): ERM[e.t].kul,
  erAdet = (e, k) => Math.min(ERM[e.t].en || ERN, total(erT(e)[k].g) / erT(e)[k].o | 0);
/* pencere: üstte tarifler, altta giren malzeme, ok ve çıkan. erE: açık makine, erK: seçili tarif, erY: son çizilen hâl */
let erE = null, erK = '', erY = '';
{
  const st = document.createElement('style');
  st.textContent = `#erp{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:5;width:min(440px,calc(100vw - 365px));min-width:340px;background:#161713fa;border-radius:6px;padding:8px;box-shadow:0 8px 30px #0009}
#erp[hidden]{display:none}
#erp h4{margin:0 48px 6px 4px;font-size:18px;line-height:30px}
#erp #erx{position:absolute;right:4px;top:4px;width:44px;height:36px;min-height:0;padding:0;background:none}
#erp .er,#erp .eb{display:grid;grid-template-columns:1.4fr 74px 1.1fr;align-items:center;gap:8px;width:100%;text-align:left;padding:0 8px}
#erp .eb{font-size:13px;line-height:20px;color:var(--dim)}
#erp .er{min-height:0;height:40px;margin-top:3px;background:#24251f;border:0;border-radius:4px;font-size:15px;box-shadow:inset 3px 0 0 #0000}
#erp .er.sec{background:#38392f;box-shadow:inset 3px 0 0 #dcc43c}
#erp .er span{display:flex;align-items:center;gap:6px;white-space:nowrap}
#erp .er :is(svg,img){width:30px;height:30px;flex:none}
#erp .er .eok,.eok{display:flex;align-items:center;justify-content:center;white-space:nowrap;height:24px;padding-right:12px;font-size:13px;background:#4b4c3f;clip-path:polygon(0 12%,80% 12%,80% 0,100% 50%,80% 100%,80% 88%,0 88%)}
#erp .eb span:nth-child(2){text-align:center;padding-right:12px}
#erp .er.sec .eok{background:#dcc43c;color:#17170f}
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
@media(max-height:480px){#erp{top:auto;bottom:6px;transform:translateX(-50%)}#erp .er{height:33px}}
@media(max-height:330px){#erp{bottom:3px;padding:3px 6px 5px}#erp h4{display:none}#erp #erx{top:0;right:2px;height:28px}#erp .er{height:30px;margin-top:2px}#erp .er :is(svg,img){width:26px;height:26px}#erp .ef{margin-top:5px;padding:5px 12px}#erp .ek{height:56px}#erp .eo button{height:30px}}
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
  const e = erE, h = erHal(e), o = e.oc, k = h ? o.k: erK, M = ERM[e.t], Q = M.T, {g, o: kac} = Q[k], n = h ? o.n: erAdet(e, k), bek = erBek(e),
    gir = h ? (o.n - erCik(e)) * kac: n * kac, kc = q => IT[q].n;
  $('erp').innerHTML = `<h4>${M.ad}</h4><button id="erx" aria-label="Kapat">✕</button><div class="eb"><span>Malzeme</span><span>Süre</span><span>Eşya</span></div>` +
    Object.keys(Q).map(q => `<button class="er${q == k ? ' sec': ''}" data-k="${q}" aria-pressed="${q == k}" ${h ? 'disabled': ''}><span>${icon(Q[q].g)}${Q[q].o} ${kc(Q[q].g)} <small class="${total(Q[q].g) < Q[q].o ? 'az': ''}">(${total(Q[q].g)})</small></span>${okS(Q[q].s)}<span>${icon(q)}${kc(q)}</span></button>`).join('') +
    `<div class="ef"><div class="ek${gir ? '': ' sol'}" role="img" aria-label="Giren: ${gir} ${kc(g)}">${icon(g)}<b>${gir}</b></div><div class="eo"><div class="ey"><i></i></div>` +
    (h ? '<span id="ert"></span>': `<button id="erb" class="hot" ${n && can(M.yak) ? '': 'disabled'}>${!n ? 'Malzeme yetmiyor': can(M.yak) ? M.bas: 'Odun yetmiyor'}</button>${M.yak.wood ? `<span>${M.yak.wood} odun yakar</span>`: ''}`) +
    `</div><button id="era" class="ek${bek ? ' al': ' sol'}" ${bek ? '': 'disabled'} aria-label="${bek ? bek + ' ' + kc(k) + ' al': kc(k)}">${icon(k)}<b>${h ? bek: n}</b></button></div>`
}
/* iki kareliğin yakın yarısına bakılır */
const erUzak = e => {const [a, b] = DEF[e.t].w2 ? D4[e.r || 0]: [0, 0], m = mid(e); return Math.min(dist(P, m), dist(P, {x: m.x + a * T, y: m.y + b * T}))};
/* her göstergede bir: uzaklaşınca kapanır, yeni bir tane çıkınca yenilenir, ok dolar */
function erTik() {
  const e = erE;
  if (!e) return;
  if (build || inv || G.act || P.hp <= 0 || at(e.x, e.y) != e || erUzak(e) > 92) return erKapa();
  const h = erHal(e), y = [h, erBek(e), h ? erCik(e): erK, Object.values(erT(e)).map(q => total(q.g)), total('wood')].join();
  if (y != erY) {erY = y; erCiz()}
  if (h) {
    $('erp').querySelector('.ey i').style.transform = `scaleX(${h == 'is' ? erGec(e) / erT(e)[e.oc.k].s % 1: 0})`;
    $('ert').textContent = h == 'is' ? `${erSure(e)} kaldı`: 'Sağdaki kutudan al'
  }
}
function erKul(e) {
  erE = e;
  erY = '';
  const L = Object.keys(erT(e));
  if (!L.includes(erK) || !erHal(e) && !erAdet(e, erK)) erK = L.find(k => erAdet(e, k)) || L[0];
  $('erp').hidden = false;
  erTik()
}
function erKoy(e, k) {
  const q = erT(e)[k], n = q ? erAdet(e, k): 0, yak = ERM[e.t].yak;
  if (erHal(e) || !n || !can(yak)) return;
  pay({[q.g]: n * q.o, ...yak});
  e.oc = {k, n, T: ZMN()};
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
