/* KONU: Araştırma ağacı */
/* ==== ARAŞTIRMA AĞACI ==== düzenlenecek yer burası.
   A(anahtar, ...altındakiler): yalnızca Araştırma kağıdıyla açılır
   L(anahtar, ...altındakiler): kağıt + planı ister (planı yoksa eşyanın kendisi feda edilir)
   D('Dal adı', A(...)): dalın başına ad yazar. Üstteki açılmadan alttaki açılmaz */
/* kağıt fiyatı = soldaki kademe numarası */
const AGAC = (() => {
  const A = (k, ...a) => ({k, a}), L = (k, ...a) => ({k, a, p: 1}), D = (g, n) => ({...n, g});
  return [{id: 'arma', n: 'İnşaat',
    a: [A('bench',
      A('malz', D('Yapı', A('fence', A('citkapi'), A('pencere', A('spike')))),
        D('Depolama', A('kitaplik', A('pres'), A('ward', L('fridge')), A('rack', A('mraf', L('msandik')), A('cop')))),
        D('Mobilya', A('bed', A('sofa', L('radyo')), A('ocak', A('sebil'), ...(MADEN ? [A('eritme')]: []), ...(DERI ? [A('tabak')]: [])))),
        D('Tarım', A('tarla', A('varil', L('sera')), A('kumes'))), D('Güvenlik', A('dtelli')),
        D('Dekorasyon', A('hali', A('perde'), A('tablo', A('lamba'))))))]},
    {id: 'bench', n: 'Çalışma masası',
      a: [D('Yakın dövüş',
        A('axe', A('pickaxe', A('crowbar', L('sledge'), A('pick'))),
          A('pan', A('knife', L('machete')), A('bbat', A('bat'))))),
        D('Menzilli',
          A('pistol', A('ammo', A('sacma', A('tufek'))), L('smg', L('shotgun', L('rifle', L('sniper')))),
            A('agizlik', A('uzsarjor', L('susturucu')), A('tutamak', L('nokta', L('durbun'), L('lazer')))))),
        D('Tuzak', A('kapan', A('tbomba'))),
        D('Kıyafet', A('pack0', A('pack1', L('pack2')), A('belt', A('pants', A('kz1'), A('helmet', L('vest', L('kz3', L('kz4'))))), ...(DERI ? [A('deldiven', A('cizme', A('ceket', A('packd'))))]: [])))),
        D('Sağlık', A('band', L('ilkyardim')))]},
    {id: 'malz', n: 'Malzeme tezgahı',
      a: [D('Ahşap', A('kalas', A('hip', A('halat')))),
        D('Metal', A('civi', A('vida', A('metal')), A('tel', A('dtel')))),
        D('Kumaş ve ip', A('cloth', A('iplik', A('ip'))))]}]
})();
/* plan bulma şansı: sandık, silahlı adam, dolap ve raflar, zombi */
const PLAN_SANS = {chest: .15, guard: .07, raider: .07, kutu: .035, zombi: .012};
/* Araştırma kağıdı: [bulma şansı, en az, en çok]. kutu: listede olmayan bütün dolap ve raflar */
const KAGIT = {ofis: [.08, 1, 1],
  kitap: [.08, 1, 1], ev: [.03, 1, 1], chest: [.6, 1, 2], guard: [.12, 1, 1], raider: [.12, 1, 1], kutu: [.015, 1, 1],
  tank: [.1, 1, 1], zombi: [0, 1, 1]};
const AGN = {};
{
  const g = (n, s, u, d) => {
    Object.assign(n, {s, u, d, c: {akagit: d}});
    AGN[n.k] = n;
    n.a.forEach(q => g(q, s, n, d + 1))
  };
  AGAC.forEach(s => s.a.forEach(n => g(n, s, null, 1)))
}
const agAd = k => DEF[k] ? DEF[k].n: IT[k].n, agAcik = k => !AGN[k] || !!(S.ar && S.ar[k]),
  recKil = k => !S.dk && !agAcik(k), agTez = s => s.id == 'arma' || S.dk || agAcik(s.id),
  agSira = n => agTez(n.s) && (!n.u || agAcik(n.u.k)), agKg = n => n.c.akagit,
  agFe = n => n.p && !DEF[n.k] && !total('pl_' + n.k) && total(n.k) > 0,
  agOl = n =>
    !agAcik(n.k) && agSira(n) &&
      (!S.kgt || total('akagit') >= agKg(n) && (!n.p || total('pl_' + n.k) > 0 || agFe(n)));
for (const k in AGN) if (AGN[k].p) {
  IT['pl_' + k] = {n: 'Plan: ' + agAd(k), w: 1, h: 1, s: 1, kg: .05, v: 150, d: 'Araştırma masasında kilit açar'};
  if (IKO.k.plan) {IKO.k['pl_' + k] = IKO.k.plan; IKP['pl_' + k] = IKP.plan}
}
/* henüz öğrenilmemiş ve elde olmayan bir plan düşer */
function planAt(t, p) {
  const kg = t == 'pig' || t == 'dog' ? null: KAGIT[t] || (UNIT[t] ? KAGIT.zombi: KAGIT.kutu);
  if (kg && R() < kg[0]) p('akagit', kg[1] + (R() * (kg[2] - kg[1] + 1) | 0), 1);
  const c = t == 'pig' || t == 'dog' ? 0: PLAN_SANS[t] ?? (UNIT[t] ? PLAN_SANS.zombi: PLAN_SANS.kutu);
  if (!(R() < c)) return;
  const l = Object.values(AGN).filter(n => n.p && !agAcik(n.k) && !total('pl_' + n.k));
  if (l.length) p('pl_' + l[R() * l.length | 0].k, 1, 1)
}
let agE = null;
const agR = k => DEF[k] ? `<img src="${THUMB[k]}" alt="">`: icon(k);
function agAc(e) {
  if (inv) closeInv();
  if (!THUMB) thumbs();
  paused = true;
  calm0();
  stick.x = stick.y = 0;
  for (const k in keys) keys[k] = 0;
  agE = {t: 0, k: null, d: innerWidth < innerHeight};
  $('ag').hidden = false;
  snd('sayfa');
  agSek(0)
}
function agKapa() {
  agE = null;
  $('ag').hidden = true;
  paused = false;
  hud()
}
function agSek(i) {
  agE.t = (i + AGAC.length) % AGAC.length;
  const L = Object.values(AGN).filter(n => n.s == AGAC[agE.t]);
  agE.k = (L.find(agOl) || L.find(n => !agAcik(n.k) && agSira(n)) || L[0]).k;
  agCiz();
  agOrt()
}
function agOrt() {
  const e = $('agl').querySelector('.sec');
  if (e) {
    const l = $('agl');
    l.scrollLeft = e.offsetLeft + e.offsetWidth / 2 - l.clientWidth / 2;
    l.scrollTop = e.offsetTop + e.offsetHeight + 12 < l.clientHeight ? 0:
      e.offsetTop + e.offsetHeight / 2 - l.clientHeight / 2;
    agKat()
  }
}
const agKat = () => {
  const l = $('agl'), x = Math.max(0, l.scrollLeft - (l.querySelector('.aga') || l).offsetLeft);
  l.style.setProperty('--sx', x + 'px')
};
$('agl').addEventListener('scroll', agKat, {passive: true});
/* yerleşim: yaprak sayısı kadar sütun, üstteki altındakilerin ortasında */
function agYer(s, W0, H0) {
  let x = 0;
  const L = [], et = new Set, g = (n) => {
    L.push(n);
    if (n.g) et.add(n.d);
    if (!n.a.length) n.X = x++; else {n.a.forEach(g); n.X = (n.a[0].X + n.a[n.a.length - 1].X) / 2}
  };
  s.a.forEach((n, i) => {
    if (i && n.g) x += .25;
    g(n)
  });
  const D = Math.max(...L.map(n => n.d)), Y = [0];
  let y = 64;
  for (let d = 1; d <= D; d++) {
    y += et.has(d) ? 50: 26;
    Y[d] = y;
    y += H0
  }
  return {L, Y, D, w: x * W0, h: y + 16, kx: x * W0 / 2, et}
}
function agCiz() {
  const s = AGAC[agE.t], low = innerHeight < 480, W0 = low ? 80: 90, H0 = low ? 86: 98, X0 = 46,
    q = agYer(s, W0, H0), mx = n => X0 + n.X * W0 + W0 / 2, tz = agTez(s);
  $('agk').innerHTML = `${icon('akagit')}<b>${total('akagit')}</b>`;
  $('agt').innerHTML = AGAC.map((a, i) => {
    const l = Object.values(AGN).filter(n => n.s == a);
    return `<button role="tab" data-i="${i}" aria-selected="${i==agE.t}">${agR(a.id)}<span>${a.n}<small>${agTez(a)?l.filter(n=>agAcik(n.k)).length+'/'+l.length:'Kilitli'}</small></span></button>`
  }).join('');
  const kx = X0 + s.a.reduce((t, n) => t + n.X, 0) / s.a.length * W0 + W0 / 2, ln = (x0, y0, n) => {
    const b = q.Y[n.d] - (q.et.has(n.d) ? 38: 13), x = mx(n);
    return `<path class="${agAcik(n.k)?'ac':''}" d="M${x0} ${y0}V${b}H${x}V${q.Y[n.d]}"/>`
  };
  let cz = [], h = '';
  const cift = [];
  for (const n of q.L) cift.push([ln(n.u ? mx(n.u): kx, n.u ? q.Y[n.u.d] + H0: 58, n), agAcik(n.k)]);
  cz = cift.sort((a, b) => a[1] - b[1]).map(a => a[0]);
  for (let d = 1; d <= q.D; d++) h += `<i class="kat" style="top:${q.Y[d]+H0/2-13}px">${d}</i>`;
  for (const n of q.L) {
    const ac = agAcik(n.k), si = agSira(n), ol = agOl(n);
    if (n.g) h += `<em style="left:${mx(n)}px;top:${q.Y[n.d]-29}px">${n.g}</em>`;
    h += `<button class="dg ${ac?'ac':ol?'ol':si?'si':'ka'}${n.k==agE.k?' sec':''}" data-k="${n.k}" style="left:${mx(n)-W0/2+4}px;top:${q.Y[n.d]}px;width:${W0-8}px;height:${H0}px" aria-label="${agAd(n.k)}, ${ac?'açık':si?'açılabilir':'kilitli'}">${agR(n.k)}<b>${agAd(n.k)}</b>${ac?'':`<q>${icon('akagit')}${agKg(n)}</q>`}${ac?'<u>✓</u>':si?'':`<u>${KLT}</u>`}${n.p&&!ac?`<s>${icon('plan')}</s>`:''}</button>`
  }
  const l = $('agl'), sx = l.scrollLeft, sy = l.scrollTop;
  l.innerHTML = `<div class="aga" style="width:${X0+q.w+10}px;height:${q.h}px"><svg width="${X0+q.w+10}" height="${q.h}" aria-hidden="true">${cz.join('')}</svg><div class="kok" style="left:${kx}px">${agR(s.id)}</div>${h}</div>`;
  l.scrollLeft = sx;
  l.scrollTop = sy;
  const n = AGN[agE.k], ac = agAcik(n.k), si = agSira(n), ol = agOl(n), r = REC.find(r => r.k == n.k),
    pl = 'pl_' + n.k, fe = agFe(n);
  $('agb').innerHTML = `<h3>${agR(n.k)}<span>${agAd(n.k)}<small>${n.d}. kademe</small></span></h3><p>${r?r.s:BINF[n.k]||''}</p>${ac?`<p class="tm">Açıldı. ${DEF[n.k]?'İnşa et ekranında.':(n.s.id=='malz'?'Malzeme tezgahında':'Çalışma masasında')+' üretebilirsin.'}</p>`:`<div class="nd"><div class="${total('akagit')>=agKg(n)||!S.kgt?'':'low'}">${icon('akagit')}<span>Araştırma kağıdı</span><b>${total('akagit')}/${agKg(n)}</b></div>${n.p?`<div class="${total(pl)||fe||!S.kgt?'':'low'}">${icon('plan')}<span>Planı</span><b>${total(pl)?'Sende':fe?'Eşyası sende':'Yok'}</b></div>`:''}</div>${!S.kgt?'<p class="ip">Bedava araştırma açık: şu an kağıt ve plan istemiyor.</p>':fe?`<p class="ip">Planı yok ama kendisi sende. Açarsan ${agAd(n.k).toLocaleLowerCase('tr')} parçalanır ve gider.</p>`:n.p&&!total(pl)?`<p class="ip">Planı dışarıda az şansla çıkar.${DEF[n.k]?'':' Eşyanın kendisini bulursan onu parçalayıp da açabilirsin.'}</p>`:''}<button id="ago" class="hot" ${ol?'':'disabled'}>${!tz?`Önce ${s.n.toLocaleLowerCase('tr')} açılmalı`:!si?`Önce ${agAd(n.u.k).toLocaleLowerCase('tr')} açılmalı`:ol?S.kgt&&fe?'Parçala ve aç':'Kilidi aç':total('akagit')<agKg(n)?'Kağıt yetmiyor':'Plan gerekli'}</button>`}`
}
function agKil(k) {
  const n = AGN[k];
  if (!n || !agOl(n)) return false;
  if (S.kgt) {
    const f = agFe(n);
    pay(n.c, 1);
    if (n.p) pay({[f ? k: 'pl_' + k]: 1}, 1);
    if (f) say(`${agAd(k)} parçalandı, planı çıkarıldı.`, 3)
  }
  (S.ar = S.ar || {})[k] = 1;
  snd('bitti');
  save();
  if (agE) {
    agCiz();
    const e = $('agl').querySelector('.sec');
    e && e.classList.add('yn')
  }
  return true
}
$('agt').onclick = e => {
  const b = e.target.closest('[data-i]');
  if (b) agSek(+b.dataset.i)
};
$('agx').onclick = agKapa;
$('agb').onclick = e => {
  if (e.target.closest('#ago')) agKil(agE.k)
};
/* fareyle tutup kaydırma; parmakta tarayıcının kendi kaydırması çalışır */
{
  const l = $('agl');
  let d = null, s = 0;
  l.addEventListener('pointerdown', e => {
    s = 0;
    if (e.pointerType == 'mouse') d = [e.clientX, e.clientY, l.scrollLeft, l.scrollTop]
  });
  addEventListener('pointermove', e => {
    if (!d) return;
    const x = e.clientX - d[0], y = e.clientY - d[1];
    s = Math.max(s, Math.hypot(x, y));
    if (s > 5) {l.scrollLeft = d[2] - x; l.scrollTop = d[3] - y}
  });
  addEventListener('pointerup', () => {d = null});
  l.onclick = e => {
    const b = e.target.closest('[data-k]');
    if (!b || s > 5) return;
    agE.k = b.dataset.k;
    snd('tik');
    agCiz()
  }
}
addEventListener('resize', () => {
  if (agE) {
    agCiz();
    const d = innerWidth < innerHeight;
    if (d != agE.d) {agE.d = d; agOrt()}
    agKat()
  }
});
function agTus(k, e) {
  if (k == 'escape' || k == 'e') agKapa();
    else if (k == 'a' || k == 'd') agSek(agE.t + (k == 'd' ? 1: -1)); else if (k.startsWith('arrow')) {
    e.preventDefault();
    const n = AGN[agE.k], kr = n.u ? n.u.a: n.s.a, i = kr.indexOf(n),
      q = k == 'arrowup' ? n.u: k == 'arrowdown' ? n.a[0]: kr[i + (k == 'arrowright' ? 1: -1)];
    if (q) {
      agE.k = q.k;
      agCiz();
      agOrt()
    }
  }
}
