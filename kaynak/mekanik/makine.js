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
/* odun yuvası (fırın ve ocak): e.od içindeki odun. Yuvada yeterli odun yoksa yanmaz. Dokununca dolar, doluysa geri alınır */
const ODN = 10, odVar = (e, n) => !S.mal || (e.od || 0) >= n, odAl = e => e.od >= ODN || e.od > 0 && !total('wood');
function odKoy(e) {
  if (odAl(e)) e.od -= give('wood', e.od); else {
    const n = Math.min(ODN - (e.od || 0), total('wood'));
    if (!n) return say('Odunun yok. Ağaç kes ya da yerden topla.', 2.5);
    pay({wood: n}, 1);
    e.od = (e.od || 0) + n
  }
  snd('koy', mid(e));
  save();
  hud()
}
const odKutu = (e, id, n) => `<button id="${id}" class="odk${odVar(e, n) ? '': ' bos'}">${icon('wood')}<b>${e.od || 0}/${ODN}</b><span>${odAl(e) ? 'Geri al': 'Odun koy'}</span></button>`;
/* tek satırlık tarif oku: içinde süre yazar */
const okY = s => [s > 59 && (s / 60 | 0) + ' dk', s % 60 && s % 60 + ' sn'].filter(Boolean).join(' '), okS = s => `<span class="eok">${okY(s)}</span>`;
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
  st.textContent = `#erp{position:fixed;left:calc(50% - 10px);top:50%;transform:translate(-50%,-50%);z-index:5;width:min(480px,calc(100vw - 340px));min-width:350px;box-sizing:border-box;background:#2a1a13 center/cover;border:3px solid #17130f;border-radius:6px;padding:0;box-shadow:0 8px 30px #000a,inset 0 0 0 1px #ffffff1c;overflow:hidden}
#erp[hidden]{display:none}
#erp h4{margin:0;padding:0 50px 0 12px;font-size:18px;line-height:32px;color:#f3ecd6;text-shadow:0 1px 2px #000;background:linear-gradient(#5b5a54,#3d3c38);border-bottom:2px solid #17130f}
#erp #erx{position:absolute;right:0;top:0;width:46px;height:32px;min-height:0;padding:0;background:none;box-shadow:none}
#erp .eg{display:grid;grid-template-columns:auto 58px minmax(0,1fr) 76px;align-items:center;gap:9px;padding:9px 10px 5px}
#erp .et{align-self:stretch;display:grid;align-content:start;gap:2px;padding:4px 5px 5px;background:linear-gradient(160deg,#e4d8b4,#cdbd92);border-radius:2px;box-shadow:0 3px 8px #000a;color:#3a2f1d}
#erp .et small{font-size:13px;font-weight:700;line-height:17px;text-align:center;color:#6b5a38}
#erp .er{display:grid;grid-template-columns:18px 28px 18px 28px minmax(36px,auto);align-items:center;justify-items:center;gap:2px;height:32px;min-height:0;padding:0 3px;background:none;border:0;border-radius:3px;box-shadow:none;font-size:14px;font-weight:700;color:#3a2f1d;white-space:nowrap}
#erp .er.sec{background:#fff6d8;box-shadow:0 0 0 2px #8a5a1e}
#erp .er.yok{opacity:.42;filter:grayscale(1)}
#erp .er:disabled:not(.sec){opacity:.42}
#erp .er :is(svg,img){width:28px;height:28px}
#erp .er i{width:16px;height:12px;background:#7a5a2c;clip-path:polygon(0 30%,55% 30%,55% 0,100% 50%,55% 100%,55% 70%,0 70%)}
#erp .er b{font-size:13px;font-weight:600}
#erp .ec{display:grid;justify-items:center;gap:3px;padding:5px 0;background:#0009;border-radius:4px}
#erp .ek{position:relative;width:50px;height:48px;min-height:0;padding:0;display:grid;place-items:center;background:#1a1613e0;border:1px solid #6a5a48;border-radius:3px;box-shadow:inset 0 2px 5px #000}
#erp .ek :is(svg,img){width:38px;height:38px}
#erp .ek b{position:absolute;right:3px;bottom:0;font-size:15px;color:#fff;text-shadow:0 0 3px #000,0 1px 2px #000}
#erp .ek.sol :is(svg,img){opacity:.3}
#erp .ek.al,#erp .ek.bos{border-color:#ffd24a;box-shadow:0 0 0 2px #ffd24a,inset 0 2px 5px #000}
#erp #era{width:76px;height:72px}
#erp #era :is(svg,img){width:54px;height:54px}
#erp .ec small{font-size:12px;line-height:12px;color:#e8dcc2}
#erp .ea{position:relative;width:24px;height:26px}
#erp .ea svg{position:absolute;inset:0;width:100%;height:100%}
#erp .ea .y{position:absolute;inset:0;clip-path:inset(calc((1 - var(--a,0))*100%) 0 0 0)}
#erp .ea.yan{animation:erAlev .5s infinite alternate;transform-origin:50% 100%}
@keyframes erAlev{to{transform:scale(1.1,1.16)}}
@media(prefers-reduced-motion:reduce){#erp .ea.yan{animation:none}}
#erp .eo{display:grid;justify-items:center;gap:7px;font-size:15px;font-weight:600;color:#fff;text-align:center;line-height:1.1;text-shadow:0 1px 2px #000}
#erp .ey{position:relative;width:100%;height:26px;background:#83766399;clip-path:polygon(0 28%,76% 28%,76% 0,100% 50%,76% 100%,76% 72%,0 72%)}
#erp .ey i{position:absolute;inset:0;background:linear-gradient(90deg,#ff7a1c,#ffd24a);transform:scaleX(0);transform-origin:left}
#erp .eo button{min-height:40px;width:100%;max-width:170px;padding:2px 4px;font-size:16px;line-height:1.05;text-shadow:none}
#erp p{margin:0;padding:0 10px 7px;font-size:14px;line-height:17px;color:#f0e6cd;text-align:center;text-shadow:0 1px 2px #000}
.eok{display:flex;align-items:center;justify-content:center;white-space:nowrap;height:24px;padding-right:12px;font-size:13px;background:#4b4c3f;clip-path:polygon(0 12%,80% 12%,80% 0,100% 50%,80% 100%,80% 88%,0 88%)}
.odk{display:flex;align-items:center;justify-content:center;gap:6px;min-height:0;height:32px;padding:0 9px;background:#24251f;border:1px solid #45463b;border-radius:4px;font-size:14px;white-space:nowrap}
.odk :is(svg,img){width:28px;height:22px;flex:none}
.odk.bos{border-color:#dcc43c;box-shadow:0 0 0 1px #dcc43c}
@media(max-height:480px){#erp{top:auto;bottom:8px;transform:translateX(-50%)}}
@media(max-height:330px){#erp{bottom:4px}#erp h4,#erp #erx{line-height:28px;height:28px}}
@media(orientation:portrait){#erp{left:50%;width:calc(100vw - 16px)}}`;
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
    if (b.id == 'ero') {odKoy(e); erTik()} else if (b.dataset.k) {erK = b.dataset.k; snd('tik'); erCiz()} else if (b.id == 'erb') erKoy(e, erK); else if (b.id == 'era') erAl(e)
  }
}
function erKapa() {erE = null; $('erp').hidden = true}
/* pencerenin arka planı: fırının kendi tuğlası ya da eski tahta; ilk açılışta bir kez yüklenir */
const erF = {};
function erFon(k) {
  const g = u => $('erp').style.backgroundImage = `linear-gradient(#0a060399,#0a0603b0),url(${u})`;
  if (typeof erF[k] == 'string') return g(erF[k]);
  if (erF[k]) return;
  erF[k] = 1;
  $('erp').style.backgroundImage = '';
  get(k == 'tugla' ? 'pencere_tugla.webp': 'weathered_planks_d.jpg').then(r => r.blob()).then(b => {
    erF[k] = URL.createObjectURL(b);
    if (erE && (ERM[erE.t].yak.wood ? 'tugla': 'tahta') == k) g(erF[k])
  }).catch(() => {erF[k] = 0})
}
const ALV = (a, b) => `<svg viewBox="0 0 24 26" aria-hidden="true"><path fill="${a}" d="M12 0c1 5 8 8 8 16a8 9 0 01-16 1c0-4 2-6 3-9 1 2 2 3 3 3 2-3 0-7 2-11z"/><path fill="${b}" d="M12 11c1 3 4 5 4 8.500a4 5 0 01-8 0c0-3 3-4.500 4-8.500z"/></svg>`;
function erCiz() {
  const e = erE, h = erHal(e), o = e.oc, k = h ? o.k: erK, M = ERM[e.t], Q = M.T, {g, o: kac} = Q[k], n = h ? o.n: erAdet(e, k), bek = erBek(e),
    gir = h ? (o.n - erCik(e)) * kac: n * kac, kc = q => IT[q].n;
  const od = M.yak.wood || 0, ov = odVar(e, od);
  erFon(od ? 'tugla': 'tahta');
  $('erp').innerHTML = `<h4>${M.ad}</h4><button id="erx" aria-label="Kapat">✕</button><div class="eg"><div class="et"><small>Tarifler</small>` +
    Object.keys(Q).map(q => `<button class="er${q == k ? ' sec': ''}${total(Q[q].g) < Q[q].o ? ' yok': ''}" data-k="${q}" aria-pressed="${q == k}" aria-label="${Q[q].o} ${kc(Q[q].g)}, ${kc(q)}" ${h ? 'disabled': ''}><span>${Q[q].o}</span>${icon(Q[q].g)}<i></i>${icon(q)}<b>${okY(Q[q].s)}</b></button>`).join('') +
    `</div><div class="ec"><div class="ek${gir ? '': ' sol'}" role="img" aria-label="Giren: ${gir} ${kc(g)}">${icon(g)}<b>${gir}</b></div>` +
    (od ? `<div class="ea${h == 'is' ? ' yan': ''}">${ALV('#4a4038', '#37302a')}<div class="y">${ALV('#ff7a1c', '#ffdc5a')}</div></div><button id="ero" class="ek${e.od ? '': ' sol'}${h || ov ? '': ' bos'}" aria-label="Odun: ${e.od || 0}, en çok ${ODN}">${icon('wood')}<b>${e.od || 0}</b></button><small>${odAl(e) ? 'Geri al': 'Odun koy'}</small>`: '') +
    `</div><div class="eo"><div class="ey"><i></i></div>` +
    (h ? '<span id="ert"></span>': `<button id="erb" class="hot" ${n && ov ? '': 'disabled'}>${!n ? 'Malzeme yetmiyor': ov ? M.bas: 'Önce odun koy'}</button>`) +
    `</div><button id="era" class="ek${bek ? ' al': ' sol'}" ${bek ? '': 'disabled'} aria-label="${bek ? bek + ' ' + kc(k) + ' al': kc(k)}">${icon(k)}<b>${h ? bek: n}</b></button></div>` +
    `<p>${kac} ${kc(g)} → 1 ${kc(k)} · Sende ${total(g)} var${od ? ` · ${od} odun yakar`: ''}</p>`
}
/* iki kareliğin yakın yarısına bakılır */
const erUzak = e => {const [a, b] = DEF[e.t].w2 ? D4[e.r || 0]: [0, 0], m = mid(e); return Math.min(dist(P, m), dist(P, {x: m.x + a * T, y: m.y + b * T}))};
/* her göstergede bir: uzaklaşınca kapanır, yeni bir tane çıkınca yenilenir, ok dolar */
function erTik() {
  const e = erE;
  if (!e) return;
  if (build || inv || G.act || P.hp <= 0 || at(e.x, e.y) != e || erUzak(e) > 92) return erKapa();
  const h = erHal(e), y = [h, erBek(e), h ? erCik(e): erK, Object.values(erT(e)).map(q => total(q.g)), total('wood'), e.od].join();
  if (y != erY) {erY = y; erCiz()}
  if (h) {
    $('erp').querySelector('.ey i').style.transform = `scaleX(${h == 'is' ? erGec(e) / erT(e)[e.oc.k].s % 1: 0})`;
    const al = $('erp').querySelector('.ea .y');
    al && al.style.setProperty('--a', h == 'is' ? .25 + .75 * (1 - erGec(e) / erT(e)[e.oc.k].s / e.oc.n): 0);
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
  if (erHal(e) || !n || !odVar(e, yak.wood || 0)) return;
  pay({[q.g]: n * q.o});
  if (S.mal && yak.wood) e.od -= yak.wood;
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
