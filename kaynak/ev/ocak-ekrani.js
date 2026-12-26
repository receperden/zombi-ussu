/* KONU: Ocak penceresi: yemek kağıdı, malzeme, alev, odun ve pişen yemek (fırınla aynı pencere) */
{
  const st = document.createElement('style');
  st.textContent = `#erp .et.oy{grid-template-columns:1fr 1fr;gap:2px 4px}#erp .et.oy small{grid-column:1/-1}
#erp .oy .er{grid-template-columns:27px 14px 27px;padding:0 2px}#erp .oy .er i{width:13px}
#erp .oy .er :is(svg,img){width:27px;height:27px}
#erp .oy .er.uz{grid-column:1/-1;grid-template-columns:repeat(4,21px) 14px 27px}#erp .oy .er.uz :is(svg,img):not(:last-child){width:21px;height:21px}
#erp .ek .cok{display:grid;grid-template-columns:1fr 1fr;gap:1px}#erp .ek .cok :is(svg,img){width:21px;height:21px}`;
  document.head.append(st)
}
let ocK = '';
/* listede: su ve yemekler. giren: [eşya, adet] */
const OCL = ['su', ...YEMK], ocGir = k => k == 'su' ? [['ksu', 1]]: [...Object.entries(YEM[k].c), ...(YEM[k].su ? [['water', 1]]: [])],
  ocCik = k => k == 'su' ? 'water': k, ocVar = k => k == 'su' ? kirSu().length > 0: ocOlur(k),
  ocAnah = e => [ocHal(e), e.oc && e.oc.k, ocK, e.od, OCL.map(k => ocVar(k) ? 1: 0).join(''), total('wood'), lt(kirSu().reduce((n, q) => n + q[1].su, 0))].join();
function ocCiz() {
  const e = erE, h = ocHal(e), k = h ? e.oc.L ? 'su': e.oc.k: ocK, va = ocVar(k), ov = odVar(e, 1), G1 = ocGir(k), hz = h == 'hazir', ad = q => IT[q].n,
    ks = kirSu().reduce((n, q) => n + q[1].su, 0), su = h && e.oc.L ? e.oc.L.reduce((a, b) => a + b, 0): ks,
    gir = G1.length > 1 ? `<div class="cok">${G1.map(q => icon(q[0])).join('')}</div>`: `${icon(G1[0][0])}<b>${k == 'su' ? lt(su): G1[0][1]}</b>`,
    al = `<b>${k == 'su' ? lt(su): 1}</b>`;
  erFon('beton');
  $('erp').innerHTML = `<h4>Ocak</h4><button id="erx" aria-label="Kapat">✕</button><div class="eg"><div class="et oy"><small>Yemekler</small>` +
    OCL.map(q => `<button class="er${q == k ? ' sec': ''}${ocVar(q) ? '': ' yok'}${ocGir(q).length > 1 ? ' uz': ''}" data-k="${q}" aria-pressed="${q == k}" aria-label="${ad(ocCik(q))}" ${h ? 'disabled': ''}>${ocGir(q).map(g => icon(g[0])).join('')}<i></i>${icon(ocCik(q))}</button>`).join('') +
    `</div><div class="ec"><div class="ek${!hz && (h || va) ? '': ' sol'}">${gir}</div><div class="ea${h == 'pis' ? ' yan': ''}">${ALV('#4a4038', '#37302a')}<div class="y">${ALV('#ff7a1c', '#ffdc5a')}</div></div>` +
    `<button id="ero" class="ek${e.od ? '': ' sol'}${h || ov ? '': ' bos'}" aria-label="Odun: ${e.od || 0}, en çok ${ODN}">${icon('wood')}<b>${e.od || 0}</b></button><small>${odAl(e) ? 'Geri al': 'Odun koy'}</small></div>` +
    `<div class="eo"><div class="ey"><i></i></div>${h ? '<span id="ert"></span>': `<button id="erb" class="hot" ${va && ov ? '': 'disabled'}>${!va ? 'Malzeme yetmiyor': !ov ? 'Önce odun koy': k == 'su' ? 'Kaynat': 'Pişir'}</button>`}</div>` +
    `<button id="era" class="ek${hz ? ' al': ' sol'}" ${hz ? '': 'disabled'} aria-label="${ad(ocCik(k))}">${icon(ocCik(k))}${al}</button></div>` +
    `<p>${k == 'su' ? 'Kirli su → Temiz su': G1.map(([q, n]) => (G1.length > 1 ? '': n + ' ') + ad(q)).join(', ') + ' → ' + ad(k)} · ${PISS} saniye · 1 odun yakar</p>`
}
function ocTik(e) {
  const y = ocAnah(e), h = ocHal(e);
  if (y != erY) {erY = y; ocCiz()}
  if (!h) return;
  const g = Math.min(1, (ZMN() - e.oc.T) / (PISS * 1e3)), kal = Math.max(1, Math.ceil(PISS * (1 - g)));
  $('erp').querySelector('.ey i').style.transform = `scaleX(${g})`;
  $('erp').querySelector('.ea .y').style.setProperty('--a', h == 'pis' ? 1 - .75 * g: 0);
  $('ert').textContent = h == 'pis' ? `${kal} saniye kaldı`: 'Sağdaki kutudan al'
}
/* yemek hazırsa alır; pencere her durumda açılır, sıradakini koyabilirsin */
function ocKul(e) {
  if (ocHal(e) == 'hazir') ocAl(e);
  erE = e;
  erY = '';
  if (!ocK || !ocHal(e) && !ocVar(ocK)) ocK = OCL.find(ocVar) || OCL[0];
  $('erp').hidden = false;
  erTik()
}
function ocBas(b, e) {
  if (b.id == 'ero') odKoy(e); else if (b.dataset.k) {ocK = b.dataset.k; snd('tik')}
    else if (b.id == 'erb') ocK == 'su' ? suKay(e): ocPis(e, ocK); else if (b.id == 'era') ocAl(e);
  erTik()
}
