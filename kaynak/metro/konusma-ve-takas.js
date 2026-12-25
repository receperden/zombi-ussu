/* KONU: Konuşma ve takas ekranları */
/* ---- ekran ---- */
{
  const st = document.createElement('style');
  st.textContent = `
#msg:empty{display:none}#mpara{position:absolute;right:12px;top:10px;display:flex;gap:10px;align-items:center;background:#0a0b09d9;border:1px solid #000;border-radius:2px;box-shadow:0 0 0 1px #ffffff1c,0 2px 8px #0009;padding:3px 12px;font-size:16px;color:#c9c5b0}#mpara b{color:#f0d98a;font-size:20px;font-weight:700}
#mbil{position:fixed;left:50%;top:18%;transform:translate(-50%,-20px);opacity:0;transition:.25s;background:#141510f2;border-left:4px solid var(--hot);padding:9px 16px;font-size:18px;z-index:8;pointer-events:none;max-width:min(520px,88vw);border-radius:3px}#mbil.on{opacity:1;transform:translate(-50%,0)}#mbil b{color:#f0d98a}
.kon-on #stick,.kon-on #act,.kon-on #belt,.kon-on #res,.kon-on #msg,.kon-on #needs,.kon-on #top .bar,.kon-on #efk{visibility:hidden}
#kon{position:fixed;inset:auto 0 0 0;z-index:4;display:grid;justify-content:center;padding:70px 14px 18px;background:linear-gradient(#0000,#070604d9 34%,#070604f5)}
#kon .kw{width:min(860px,96vw);display:grid;grid-template-columns:200px 1fr;gap:20px;align-items:end}
.prt{background:url(assets/portre.webp) no-repeat;background-size:700% 200%;aspect-ratio:4/5;border-radius:4px;box-shadow:0 0 0 1px #57523f,0 14px 40px #000c}
#kon h3{margin:0;font-size:30px;line-height:1;color:#fff}#kon h3 small{display:block;font-size:16px;font-weight:500;color:#b5af96;margin-top:5px}
#kon p{margin:12px 0 14px;font-size:20px;line-height:1.35;font-weight:500;color:#eee8d3;max-width:60ch;user-select:text}
.ks{display:flex;flex-wrap:wrap;gap:8px}.ks button{min-height:46px;font-size:18px;background:#2c3028}.ks button.hot{background:var(--hot)}
.gl{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}.gl div{display:flex;align-items:center;gap:7px;background:#1c1d18;border-radius:4px;padding:4px 10px 4px 6px;font-size:17px}.gl svg{width:30px;height:30px}.gl .ok{box-shadow:inset 0 0 0 1px #7d9a4a;color:#c5e08f}.gl .od{background:#2e2914;color:#f0d98a}
#tic{position:fixed;inset:0;z-index:5;background:radial-gradient(ellipse at 50% 40%,#17130dd9,#060504f7);display:grid;grid-template-rows:auto 1fr;overflow:auto;padding:14px}
#tic .tu{display:flex;align-items:center;gap:14px;max-width:1180px;width:100%;margin:0 auto 10px}#tic .tu .prt{width:62px;flex:none}#tic .tu h3{margin:0;font-size:26px;line-height:1.1;color:#fff}#tic .tu p{margin:2px 0 0;font-size:17px;font-weight:500;color:#c9c3ab}#tic .tu div:nth-child(2){flex:1}#tic .tu b{font-size:28px;color:#f0d98a;white-space:nowrap}
#tic .ta{display:grid;grid-template-columns:auto minmax(230px,290px) auto;gap:22px;justify-content:center;align-items:start}
.tk h4{margin:0 0 6px;font-size:19px;color:#e9e3cc;display:flex;justify-content:space-between;gap:10px}.tk h4 span{font-weight:500;color:#a9a48e;font-size:16px}
.tk .tv{overflow:auto;max-height:calc(100vh - 170px);border:2px solid #45463b;border-radius:3px;background:#15160f;scrollbar-width:thin;scrollbar-color:#7a7560 #1a1b17}
.tk .it{cursor:pointer;padding:0;min-height:0;border-radius:0}.tk .it:active{transform:none}.tk .it.yk{opacity:.3}.tk .it u{position:absolute;left:3px;top:1px;text-decoration:none;font-size:13px;line-height:1.1;color:#f0d98a;text-shadow:0 0 3px #000,0 1px 2px #000}.tk .it.kl{filter:grayscale(1) brightness(.6)}
#tdt{background:#1a1b15;border-radius:4px;padding:14px;min-height:300px;display:flex;flex-direction:column;gap:8px}#tdt .rs{height:110px;display:grid;place-items:center}#tdt .rs svg{max-width:210px;height:104px}#tdt h4{margin:0;font-size:22px;color:#fff}#tdt p{margin:0;font-size:17px;font-weight:500;color:#cfc9b2}#tdt .fy{font-size:26px;color:#f0d98a;font-weight:700;margin-top:auto}#tdt .ks button{flex:1}
@media (max-width:760px){#mpara{top:auto;right:12px;top:84px;font-size:14px;padding:2px 9px}#mpara b{font-size:17px}
#kon{padding:50px 10px 12px}#kon .kw{grid-template-columns:92px 1fr;gap:12px}#kon h3{font-size:24px}#kon p{font-size:18px;margin:8px 0 10px}#kon .kg{grid-column:1/-1}.ks button{flex:1 1 44%;font-size:17px;padding:6px 8px}
#tic{padding:8px}#tic .ta{grid-template-columns:1fr;gap:10px;justify-items:center}#tic .tu b{font-size:22px}#tic .tu h3{font-size:21px}#tic .tu p{display:none}.tk .tv{max-height:31vh}#tdt{order:-1;width:100%;min-height:0;padding:8px 10px;position:sticky;top:0;z-index:2;display:grid;grid-template-columns:64px 1fr;gap:2px 10px;align-items:center}#tdt .rs{height:56px;grid-row:span 2}#tdt .rs svg{max-width:64px;height:54px}#tdt p{display:none}#tdt h4{font-size:19px}#tdt .fy{font-size:19px;margin:0}#tdt .ks{grid-column:1/-1}}
@media(orientation:landscape) and (max-height:450px){#tic{padding:6px 8px}#tic .tu{margin-bottom:5px}#tic .tu .prt{width:40px}#tic .tu h3{font-size:20px}#tic .tu p{display:none}#tic .tu b{font-size:22px}#tic .ta{grid-template-columns:auto minmax(180px,250px) auto;gap:10px;justify-items:stretch}.tk .tv{max-height:none;overflow:hidden;width:max-content}.tk h4 span{font-size:13px;white-space:nowrap}#tdt{align-items:stretch;order:0;width:auto;min-height:0;padding:8px 10px;gap:4px;display:flex;position:sticky;top:0}#tdt .rs{height:50px;grid-row:auto}#tdt .rs svg{height:48px}#tdt h4{font-size:18px}#tdt p{font-size:14px;line-height:1.2}#tdt .fy{font-size:21px}}
`;
  document.head.append(st);
  for (const [id, h]of[['mpara', 'top'], ['mbil', ''], ['kon', ''], ['tic', '']]) {
    const e = document.createElement('div');
    e.id = id;
    if (id == 'kon' || id == 'tic') e.hidden = true;
    h ? $(h).append(e): document.body.append(e)
  }
}
const prt = k => {
  const i = PTR.indexOf(k);
  return `<div class="prt" style="background-position:${i%7/6*100}% ${(i/7|0)*100}%" role="img"></div>`
};
let kon = null, tic = null;
/* konuşma: kamera yaklaşır, alttan pencere açılır */
function konAc(o) {
  const yeni = !kon;
  kon = o;
  G.kon = o.u || null;
  for (const k in keys) keys[k] = 0;
  stick.x = stick.y = 0;
  atkHeld = mouse.l = 0;
  document.body.classList.add('kon-on');
  $('kon').hidden = false;
  $('kon').innerHTML = `<div class="kw">${prt(o.p)}<div><h3>${o.ad}<small>${o.is}</small></h3><p>${o.m}</p></div><div class="kg" style="grid-column:2">${o.ek||''}<div class="ks">${o.d.map(([t,,h],i)=>`<button data-k="${i}" class="${h||''}" ${h=='yok'?'disabled':''}>${t}</button>`).join('')}</div></div></div>`;
  if (yeni) snd('canta', null, .4);
  const b = $('kon').querySelector('button:not(:disabled)');
  b && b.focus({preventScroll: true});
  paraCiz()
}
function konKapa() {
  if (!kon && !tic) return;
  kon = null;
  tic = null;
  G.kon = null;
  $('kon').hidden = $('tic').hidden = true;
  document.body.classList.remove('kon-on');
  save();
  hud()
}
$('kon').onclick = e => {
  const b = e.target.closest('[data-k]');
  if (b && kon) kon.d[b.dataset.k][1]()
};
function metroTus(k, e) {
  if (hat) {
    if (k == 'escape') hatKapa();
    return true
  }
  if (G && G.yo) {
    if (k == ' ' || k == 'escape') G.yo.t = 99;
    return true
  }
  if (!kon && !tic) return false;
  if (e.repeat) return true;
  if (k == 'escape') {tic ? ticKapa(): konKapa(); e.preventDefault()}
    else if (kon && k >= '1' && k <= '9') {const d = kon.d[k - 1]; d && d[2] != 'yok' && d[1]()}
  return true
}
const esyaK = (o, c = '') =>
  Object.entries(o).map(([k, n]) => `<div class="${c}">${icon(k)}${IT[k].n} ×${n}</div>`).join('');
const odulK = v =>
  `${v.para?`<div class="od">${lira(v.para)}</div>`:''}${v.itb?`<div class="od">+${v.itb} itibar</div>`:''}${v.esya?esyaK(v.esya,'od'):''}`;
const pick2 = a => a[R() * a.length | 0];
function metroKonus(u, yazi) {
  const k = u.kim;
  if (basta() && basKonus(u)) return;
  if (k == 'ekrem') return ekremKonus(u, yazi);
  const K = KIM[k], D = [], A = acikG(k), hz = A.find(hazir), su = A.find(g => GD(g.id) && !hazir(g)),
    ye = A.find(g => !GD(g.id));
  P.ang = P.va = angTo(P, u);
  if (hz) D.push([`Görevi teslim et: ${hz.ad}`, () => teslim(u, hz), 'hot']);
  if (K.mal) D.push([K.mal.length ? 'Alışveriş yap': 'Eşya sat', () => ticAc(u), hz ? '': 'hot']);
  if (ye && !hz) D.push([k == 'umut' ? 'Ne istersin?': 'Bir işin var mı?', () => gorevSor(u, ye)]);
  if (su) D.push([`Görev: ${su.ad}`, () => gorevSor(u, su)]);
  if (k == 'zehra')
    for (const [t, f, o]of[['Mantar çorbası, 25 ₺', 25, {hun: 40, hp: 10}],
      ['Et kızartma, 45 ₺', 45, {hun: 75, hp: 25}], ['Sıcak çay, 10 ₺', 10, {thi: 35, st: 100}]])
      D.push([t, () => ye2(u, t, f, o), S.para < f ? 'yok': '']);
  if (k == 'selin') D.push([P.hp >= 99 && !S.kn ? 'Sağlığım iyi': 'Beni tedavi et, 40 ₺', () => {
    ode(-40);
    P.hp = 100;
    kanDur();
    snd('sargi');
    metroKonus(u, 'Kıpırdama… tamam. Dikişleri zorlama, iki gün ağır kaldırma. Dinlemeyeceksin, biliyorum.')
  }, P.hp >= 99 && !S.kn || S.para < 40 ? 'yok': '']);
  if (k == 'kerem' && GD('kerem') && GD('kerem').d) D.push([G.cal ? 'Biraz sus': 'Bir şey çal', () => {
    G.cal = G.cal ? 0: 1;
    u.cal = G.cal;
    konKapa()
  }]);
  if (k == 'demir')
    D.push(['Tren ne zaman kalkıyor?',
      () =>
        metroKonus(u, 'Haritaya çıkmak için makinistle konuş, trenin önündeki kabinde. Şehre de eve de o götürür.')]);
  if (k == 'makinist') D.push(['Durak seç', () => hatAc('metro'), 'hot']);
  D.push(['Görüşürüz', konKapa]);
  konAc({u, p: K.p, ad: u.ad, is: K.is, m: yazi || pick2(K.sel), d: D})
}
function ye2(u, t, f, o) {
  if (S.para < f) return;
  const tok = o.hun ? S.hun >= 97: S.thi >= 97 && P.st > STM - 5;
  if (tok) return metroKonus(u, o.hun ? 'Karnın tok senin. Tabağı ziyan etmem.': 'Daha yeni içtin, nefes al.');
  ode(-f);
  S.hun = Math.min(100, S.hun + (o.hun || 0));
  S.thi = Math.min(100, S.thi + (o.thi || 0));
  P.hp = Math.min(100, P.hp + (o.hp || 0));
  if (o.st) P.st = STM;
  snd(o.hun ? 'yemek': 'su');
  metroKonus(u,
    o.hun ? pick2(['Yavaş ye, kaçmıyor.', 'Tuz yok, sevgi var. İdare et.', 'Bitir onu. Arkada kuyruk var.']):
      'Dikkat et sıcak. Bardağı geri getir.')
}
function gorevSor(u, g) {
  const q = GD(g.id), L = g.iste ? Object.entries(g.iste).map(([k, n]) => {
    const v = cnt(S.bag, k);
    return `<div class="${v>=n?'ok':''}">${icon(k)}${IT[k].n} ${Math.min(v,n)}/${n}</div>`
  }).join(''):
    Object.entries(g.vur).map(([k, n]) =>
      `<div class="${q&&(q[k]||0)>=n?'ok':''}">${VAD[k]} ${q&&q[k]||0}/${n}</div>`).join('');
  konAc({u, p: KIM[g.k].p, ad: u.ad, is: g.ad, m: g.m,
    ek: `<div class="gl">${L}</div><div class="gl">${odulK(g.ver)}</div>`,
    d: q ? [['Tamam', () => metroKonus(u)], ['Görevi bırak', () => {
    delete S.mt.gr[g.id];
    metroKonus(u, 'Peki. Fikrini değiştirirsen buradayım.')
  }]]: [['Kabul et', () => {
    S.mt.gr[g.id] = {};
    snd('iyi');
    save();
    hazir(g) ? teslim(u, g): (konKapa(), mBil(`Yeni görev: <b>${g.ad}</b>`))
  }, 'hot'], ['Şimdi olmaz', () => metroKonus(u, 'Anlıyorum. Yolun düşerse uğra.')]]})
}
function teslim(u, g) {
  if (!hazir(g)) return;
  if (g.iste && !g.yer) for (const k in g.iste) rem(S.bag, k, g.iste[k]);
  const v = g.ver;
  GD(g.id).d = 1;
  if (v.para) ode(v.para);
  if (v.itb) itibar(v.itb);
  let art = 0;
  for (const k in v.esya || {}) {
    const a = add(S.bag, k, v.esya[k]);
    if (a < v.esya[k]) {add(S.store, k, v.esya[k] - a); art = 1}
  }
  snd('iyi');
  snd('parca', null, .8);
  if (g.id == 'kerem') {G.cal = 1; u.cal = 1}
  save();
  konAc({u, p: KIM[g.k].p, ad: u.ad, is: 'Görev bitti: ' + g.ad, m: g.son,
    ek: `<div class="gl">${odulK(v)}</div>${art?'<p style="font-size:16px;margin-top:0">Çantana sığmayan ödül evdeki sandığına gönderildi.</p>':''}`,
    d: [['Sağ ol', () => acikG(g.k).some(q => !GD(q.id)) ? metroKonus(u): konKapa(), 'hot']]})
}

/* ---- takas masası ---- */
function ticAc(u) {
  kon = null;
  $('kon').hidden = true;
  tic = {u, k: u.kim, s: null};
  $('tic').hidden = false;
  ticCiz();
  $('tkp').focus({preventScroll: true})
}
function ticKapa() {
  const u = tic && tic.u;
  tic = null;
  $('tic').hidden = true;
  save();
  u ? metroKonus(u, pick2(['Başka bir şey?', 'Hayırlı olsun.', 'İyi alışverişti.'])): konKapa()
}
function ticCiz() {
  const K = KIM[tic.k], L = malGetir(tic.k), kis = innerHeight <= 450 && innerWidth > innerHeight, dar = innerWidth <= 760 && !kis,
    c = tic.c = dar ? Math.min(50, (innerWidth - 40) / 7 | 0):
      kis ? Math.max(30, Math.min(40, (innerWidth - 292) / 14 | 0)):
      Math.max(38, Math.min(56, ((innerWidth - 390) / 14) | 0)),
    M = tic.b = mkbox(7, 4, {g: 1});
  L.forEach((q, i) => {
    if (q[1] < 1) return;
    let n = q[1];
    const p = IT[q[0]].s;
    while (n > 0) {
      const m = Math.min(p, n), y = spot(M, q[0]);
      M.i.push({k: q[0], n: m, x: y.x, y: y.y, r: y.r, q0: q});
      n -= m
    }
  });
  M.h = Math.max(dar ? 3: kis ? 6: 7, M.i.reduce((h, o) => Math.max(h, o.y + dim(o.k, o.r)[1]), 0));
  const X = (b, y) => `<div class="grid" style="--c:${c}px;width:${b.w*c}px;height:${b.h*c}px">` + b.i.map((o, i) => {
    const [w, h] = dim(o.k, o.r), kl = y && o.q0[2] > S.mt.itb, f = y ? alF(o.k): satF(o, tic.k),
      se = tic.s && tic.s.y == y && (y ? tic.s.o.q0 == o.q0: tic.s.o == o);
    return `<button class="it${se?' sel':''}${!y&&!f?' yk':''}${kl?' kl':''}" data-t="${y}" data-i="${i}" aria-label="${IT[o.k].n}, ${f?lira(f):'almıyor'}" title="${IT[o.k].n}" style="left:${o.x*c}px;top:${o.y*c}px;width:${w*c}px;height:${h*c}px">${icon(o.k,o.r)}${f?`<u>${f<1?'¼':Math.round(f)} ₺</u>`:''}${o.n>1?`<b>${o.n}</b>`:''}</button>`
  }).join('') + '</div>';
  const o = tic.s, dg = S.bag.i.filter(q => q.k == 'para' || tic.k == 'mumtaz' && IT[q.k].v && !IT[q.k].ot && !IT[q.k].md),
    dt = dg.reduce((n, q) => n + q.n * satF(q, tic.k), 0);
  let D;
  if (!o)
    D = `<div class="rs"></div><h4>Takas masası</h4><p>Kendi çantandan bir şeye dokun: satarsın. ${K.mal.length?`Karşı taraftan bir şeye dokun: alırsın. Soluk eşyaları ${tic.u.ad} almıyor.`:`${tic.u.ad} yalnızca alır, bir şey satmaz.`}</p>`;
    else {
    const y = o.y, k = o.o.k, n = y ? o.o.q0[1]: o.o.n, f = y ? alF(k): satF(o.o, tic.k),
      kl = y && o.o.q0[2] > S.mt.itb,
      A = n > 1 ? [1, ...(n >= 10 ? [10]: n >= 5 ? [5]: []), n].filter((v, i, a) => a.indexOf(v) == i): [1];
    D = `<div class="rs">${icon(k)}</div><h4>${IT[k].n}</h4><p>${IT[k].d}${o.o.su&&o.o.su.k?`. Sağlamlık %${Math.round(o.o.su.du)}`:''}</p><div class="fy">${f?lira(Math.max(1,f)):kl?'':'Bunu almıyor'}${n>1&&f?' <small style="font-size:16px;color:#b5af96">tanesi</small>':''}</div>${kl?`<p>Bunu yabancıya satmıyor. En az <b>${RUT.find(q=>q[0]>=o.o.q0[2])[1]}</b> olmalısın.</p>`:f?`<div class="ks">${A.map((v,i)=>`<button data-n="${v}" class="${i==A.length-1&&!y||i==0&&y?'hot':''}" ${y&&S.para<Math.round(f*v)?'disabled':''}>${y?'Al':'Sat'}${v>1?' '+v:''}${!y&&IT[k].ot?': '+lira(otTop(k,v)):''}</button>`).join('')}</div>${!y&&IT[k].ot?`<p>${otDol()>=1?'Fiyatı düştü, yarına toparlar.':'Sattıkça fiyatı düşer.'}</p>`:''}`:''}`
  }
  $('tic').innerHTML = `<div class="tu">${prt(K.p)}<div><h3>${tic.u.ad}</h3><p>${K.is}</p></div><b>${lira(S.para)}</b><button id="tkp">Kapat</button></div><div class="ta"><div class="tk"><h4>Çantan<span>${Math.round(load()*10)/10}/${capKg()} kg</span></h4><div class="tv">${X(S.bag,0)}</div>${dg.length?`<button id="tdg" class="hot" style="width:100%;margin-top:8px">${tic.k=='mumtaz'?'Değerlileri sat':'Nakit parayı ver'}: ${lira(dt)}</button>`:''}</div><div id="tdt">${D}</div>${K.mal.length?`<div class="tk"><h4>${tic.u.ad}<span>Şehre gidip gelince mal yenilenir</span></h4><div class="tv">${X(M,1)}</div></div>`:''}</div>`
}
$('tic').onclick = e => {
  const b = e.target.closest('button');
  if (!b || !tic) return;
  if (b.id == 'tkp') return ticKapa();
  if (b.id == 'tdg') {
    let n = 0;
    for (const q of[...S.bag.i])
      if (q.k == 'para' ||
        tic.k == 'mumtaz' && IT[q.k].v && !IT[q.k].ot && !IT[q.k].md) {n += q.n * satF(q, tic.k); S.bag.i.splice(S.bag.i.indexOf(q), 1)}
    ode(n);
    snd('parca');
    tic.s = null;
    mBil(`<b>+${lira(n)}</b>`);
    return ticCiz()
  }
  if (b.dataset.i != null) {
    const y = +b.dataset.t;
    tic.s = {y, o: (y ? tic.b: S.bag).i[b.dataset.i]};
    snd('al', null, .6);
    const t = [...document.querySelectorAll('.tk .tv')].map(q => q.scrollTop);
    ticCiz();
    document.querySelectorAll('.tk .tv').forEach((q, i) => q.scrollTop = t[i]);
    return
  }
  if (b.dataset.n) ticYap(+b.dataset.n)
};
function ticYap(n) {
  const {y, o} = tic.s, k = o.k;
  if (y) {
    const f = alF(k), q = o.q0;
    n = Math.min(n, q[1]);
    if (S.para < Math.round(f * n) || q[2] > S.mt.itb) return;
    const a = add(S.bag, k, n);
    if (!a) {
      snd('olmaz');
      return mBil(room(k, k == 'water' ? 1: 0) < 1 ? 'Çantan bu ağırlığı taşımaz.': 'Çantanda yer yok.', 'no')
    }
    ode(-Math.round(f * a));
    q[1] -= a;
    if (a < n) mBil(`Yalnızca ${a} tane sığdı.`);
    if (q[1] < 1) tic.s = null
  } else {
    const f = satF(o, tic.k);
    if (!f || !S.bag.i.includes(o)) return;
    n = Math.min(n, o.n);
    const w = o.su && o.su.k ? o.su: null;
    if (w && w.ek) for (const s in w.ek) if (w.ek[s]) ode(fyt(w.ek[s]) * .4);
    ode(IT[k].ot ? otSat(k, n): Math.max(1, f * n));
    o.n -= n;
    if (o.n < 1) {S.bag.i.splice(S.bag.i.indexOf(o), 1); tic.s = null}
  }
  snd('parca');
  ticCiz()
}
