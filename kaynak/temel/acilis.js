/* KONU: Yükleme perdesi, ana döngü ve oyunun başlaması */
/* ---- ses sonu ---- */

/* ---- bekletme perdesi: uzun hazırlıklarda boş ekran yerine yazı durur ---- */
let PER = 0, KOP = 0, hatN = 0;
const bekle = n => new Promise(k => setTimeout(k, n));
function perdeAc(t, dugme) {
  PER = 1;
  $('lt').textContent = t;
  $('lb').parentNode.style.visibility = dugme ? 'hidden': '';
  $('lb').style.width = '100%';
  let b = $('lyen');
  if (dugme && !b) {
    b = document.createElement('button');
    b.id = 'lyen';
    b.className = 'hot';
    b.textContent = 'Yeniden aç';
    b.style.cssText = 'justify-self:center;padding:12px 22px';
    b.onclick = () => {
      try {save()} catch(e) {}
      location.reload()
    };
    $('load').append(b)
  }
  if (b) b.hidden = !dugme;
  $('load').hidden = false
}
function perdeKapat() {
  PER = 0;
  $('load').hidden = true;
  last = performance.now()
}
/* Ekran kartı bir malzemeyi ilk çizişinde hazırlar ve oyun o an takılır. Bu yüzden sahne açılırken, perde arkasında her malzemeden bir örnek yerin altında çizilir */
let isG = null, isR = 0, isP = 0;
const isS = [];
const isM = new Set();
function isit() {
  isG = G;
  isR = 1;
  for (const k in LIB) {
    const L = LIB[k];
    if (!Array.isArray(L) || L.every(q => isM.has(q.m))) continue;
    for (const q of L) isM.add(q.m);
    try {put(k, P.x / T, -9, P.y / T, 0)} catch(e) {}
  }
  if (!isP && !G.met) {
    isP = 1;
    for (const t of['ally', 'raider', 'guard', 'walker', 'runner', 'tank', 'dog', 'pig']) {
      const k = HB[t] ? t: LOOK[t] && LOOK[t][0];
      if (!CH[k] && !HB[k]) continue;
      const r = rigFor({type: t, siz: 1}, k);
      if (t == 'ally') dress(r, {c: 1, l: 1})
    }
  }
}
/* gizli duran parçalar (duman, fener huzmesi, kan) da o ilk karede bir kez çizilir */
/* Bütün ışık kodları ekran kartına toplu verilir, aynı anda derlenir; sonuç tarayıcının belleğinde kalır ve asıl hazırlık kısa sürer.
   Bu turdaki programlar yalnız ön hazırlıktır: malzemeler bırakılır, çizimde yeniden (hazır olarak) alınır */
function onDerle() {
  const x = gl.getContext(), p0 = gl.info.programs.length, A = [], Y = gl.getRenderTarget(),
    e0 = gl.debug.checkShaderErrors, D = [];
  x.linkProgram = function(p) {A.push(p); return WebGL2RenderingContext.prototype.linkProgram.call(x, p)};
  x.getProgramParameter = function(p, e) {
    return e == x.ACTIVE_UNIFORMS || e == x.ACTIVE_ATTRIBUTES ? 0:
      e == x.LINK_STATUS ? true: WebGL2RenderingContext.prototype.getProgramParameter.call(x, p, e)
  };
  x.deleteProgram = p => {D.push(p)};
  gl.debug.checkShaderErrors = false;
  try {
    gl.setRenderTarget(comp.readBuffer);
    gl.compile(sc, eye);
    if (gl.info.programs.length != p0 || A.length) {
      const S = new Set();
      sc.traverse(o => {
        if (o.material) for (const m of[].concat(o.material)) S.add(m)
      });
      for (const m of S) m.dispose()
    }
  } finally {
    delete x.linkProgram;
    delete x.getProgramParameter;
    delete x.deleteProgram;
    gl.debug.checkShaderErrors = e0;
    gl.setRenderTarget(Y)
  }
  for (const p of A) x.getProgramParameter(p, x.LINK_STATUS);
  return () => {
    for (const p of D) x.deleteProgram(p)
  }
}
function isitCiz() {
  isR = 0;
  const t0 = performance.now(), p0 = gl.info.programs.length, H = [];
  sc.traverse(o => {
    if (!(o.isMesh || o.isSprite || o.isPoints || o.isLine) || o.isInstancedMesh || !o.material) return;
    let g = 0;
    for (let q = o; q; q = q.parent) if (!q.visible) {
      g = 1;
      H.push([q, 'visible', false]);
      q.visible = true
    }
    if (g && o.frustumCulled) {H.push([o, 'frustumCulled', true]); o.frustumCulled = false}
  });
  let sil = null;
  if (gl.capabilities.isWebGL2) try {sil = onDerle()} catch(e) {console.warn('ön derleme', e)}
  const t1 = performance.now() - t0 | 0;
  comp.render();
  sil && sil();
  for (const [o, k, v]of H.reverse()) o[k] = v;
  isS.push([G.kind, t1, performance.now() - t0 | 0, p0, gl.info.programs.length])
}
/* AVM'nin bütün katlarının içi perde arkasında birer kez çizilir: ışıkları ve eşyaları hazır olur, merdivende takılmaz */
function katHazir() {
  if (!G.avm) return;
  const y0 = {x: P.x, y: P.y}, t0 = time, c0 = {...cam}, git = (x, y) => {
    P.x = cam.x = x;
    P.y = cam.y = y;
    G.nc = null
  };
  try {
    for (const L of[0, 1, 2]) {
      const g = AVG.find(g => g.L2 == L), [x, y] = avYer(L, ...g.v);
      git(x * T, y * T);
      /* çatı ve kabuk yavaş yavaş kaybolur: hem solarken hem kapalıyken çizilsin */
      for (const d of[0, .05, .3]) {time += d; draw()}
    }
  } catch(e) {console.warn('kat', e)}
  git(y0.x, y0.y);
  time = t0;
  Object.assign(cam, c0);
  draw()
}
async function perdeyle(t, f, res) {
  const L = $('load'), t0 = performance.now();
  if (res) {
    L.classList.add('avm');
    L.querySelector('h1').textContent = 'Alışveriş merkezi'
  }
  perdeAc(t);
  await bekle(60);
  if (res && avmR) await Promise.race([avmR.decode().catch(() => {}), bekle(1500)]), await bekle(60);
  try {
    await f();
    cam.x = P.x;
    cam.y = P.y;
    draw();
    katHazir()
  } catch(e) {
    console.error(e);
    perdeAc('Bir hata oldu: ' + e.message + '. Bu yazıyı bana gönder.', 1);
    return
  }
  if (res) {
    await bekle(Math.max(0, 2200 - (performance.now() - t0)));
    L.classList.remove('avm');
    L.querySelector('h1').textContent = 'SON DURAK'
  }
  perdeKapat()
}
/* resim trene binince iner, varınca hazır olur */
/* AVM'nin kaliteli eşyaları: yalnız AVM'ye gidince iner, gelmezse eskiler durur */
let av2P = null;
function av2Yukle() {
  if (!av2P) av2P = glb('avm3.glb').then(g => {
    const X = index(g);
    for (const n of new Set(Object.keys(X).map(n => n.replace(/_[0-9]+$/, '')).filter(n => /^v_/.test(n))))
      lib(n, X, new RegExp('^' + n + '(_[0-9]+)?$'), {s: 1});
    for (const [k, v]of[['camasirM', .6], ['klozet', .7], ['lavabo', .7], ['kasaBant', .6], ['mOcak', .8],
      ['kahve', .7]])
      for (const p of LIB['v_' + k]) p.m.color.multiplyScalar(v)
  }).catch(e => {av2P = null; console.warn('avm3', e)});
  return Promise.race([av2P, new Promise(k => setTimeout(k, 25000))])
}
let avmR = null;
const avmOn = () => {
  av2Yukle();
  if (!avmR) {avmR = new Image(); avmR.src = 'assets/avm-giris.webp'}
};
$('gl').addEventListener('webglcontextlost', e => {
  e.preventDefault();
  KOP = 1;
  perdeAc('Ekran kartı görüntüyü bıraktı, toparlanıyor…');
  setTimeout(() => KOP && perdeAc('Görüntü geri gelmedi. Oyunu yeniden aç, kaydın duruyor.', 1), 7000)
});
$('gl').addEventListener('webglcontextrestored', () => {KOP = 0; perdeyle('Görüntü geri geliyor…', () => {})});
/* tek karelik hata oyunu durdurmaz; sürüyorsa ne olduğu yazılır */
/* telefonda yatay oynanır: dik tutulunca oyun durur */
const DIKM = matchMedia('(pointer:coarse) and (orientation:portrait) and (max-width:760px)');
const dikMi = () => DIKM.matches;
{
  const s = document.createElement('style');
  s.textContent = `body:has(#panel:not([hidden])) #gor,body:has(#bench:not([hidden])) #gor,body:has(#ag:not([hidden])) #gor{display:none}@media(max-height:480px) and (orientation:landscape){#gor:not(.ev) .ok,#gor:not(.ev) .si~div~div,#gor.ev:has(.si) .ok:not(:nth-last-child(2)){display:none}}#yan{position:fixed;inset:0;z-index:60;display:none;place-content:center;justify-items:center;gap:14px;padding:24px;background:#0b0d0a;color:#f1eee0;text-align:center}@media(pointer:coarse) and (orientation:portrait) and (max-width:760px){#yan{display:grid}}#yan svg{width:120px;height:120px;color:#d9c24a}#yan svg g{transform-origin:60px 60px;animation:yancev 2.6s ease-in-out infinite}#yan h2{margin:0;font-size:30px}#yan p{margin:0;font-size:18px;opacity:.75;max-width:280px}@keyframes yancev{0%,20%{transform:rotate(0)}60%,100%{transform:rotate(-90deg)}}@media(prefers-reduced-motion:reduce){#yan svg g{animation:none;transform:rotate(-90deg)}}`;
  document.head.appendChild(s);
  const d = document.createElement('div');
  d.id = 'yan';
  d.innerHTML = '<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="5" aria-hidden="true"><g><rect x="38" y="20" width="44" height="80" rx="8"/><path d="M54 90h12"/></g></svg><h2>Telefonunu yan çevir</h2><p>Dönmüyorsa telefonunun ekran döndürme kilidini kapat.</p>';
  document.body.appendChild(d);
  DIKM.addEventListener('change', () => {
    if (dikMi()) {
      try {calm0()} catch(e) {}
      stick.x = stick.y = 0;
      for (const k in keys) keys[k] = 0
    }
  })
}
function loop(t) {
  if (!PER && !KOP && !dikMi()) try {kare(t); hatN = 0} catch(e) {
    if (!hatN++) console.error(e);
    if (hatN > 45) perdeAc('Bir hata oldu: ' + e.message + '. Bu yazıyı bana gönder.', 1)
  } else last = t;
  requestAnimationFrame(loop)
}
let last = 0, ht = 0;
function kare(t) {
  if (ANA) {last = t; return }
  const raw = (t - last) / 1000 || 0, dt = Math.min(.12, raw);
  last = t;
  const o0 = OLC.on ? performance.now(): 0;
  if (!paused && dt > 0) {
    const n = Math.ceil(dt / (hiz5() ? .018: .034)), n1 = dt / n;
    for (let i = 0; i < n; i++) step(n1)
  }
  if ((yerT -= dt) <= 0) {yerT = 5; save()}
  hear(dt);
  if ((ht -= dt) <= 0) {ht = .1; hud()}
  const o1 = OLC.on ? performance.now(): 0;
  draw();
  if (OLC.on && TST.S) tstKare(raw, performance.now() - o0); else if (OLC.on) olcKare(raw, o1 - o0, performance.now() - o1);
  if (!phone && AU.v.q == null && raw > .034 && raw < .3) {
    if (++slow > 70 && qual < 2) {
      qual++;
      slow = 0;
      sun.shadow.mapSize.setScalar(qual > 1 ? 1024: 2048);
      if (sun.shadow.map) {sun.shadow.map.dispose(); sun.shadow.map = null}
      W = 0
    }
  } else if (raw < .024 && slow > 0) slow -= .5
}
async function start(d) {
  if (S) return;
  try {S = d && d.S || JSON.parse(localStorage.getItem(KEY))} catch(e) {}
  if (S && S.home && S.sif !== SIF) {
    try {localStorage.setItem(KEY + '-yedek' + (S.sif || ''), JSON.stringify(S))} catch(e) {}
    S = null
  }
  S = bind(S && S.home ? S: fresh());
  let back = '';
  if (!TURRETS) {
    const old = S.home.filter(e => e.t == 'turret');
    if (old.length) {
      const sum = {};
      for (const e of old) for (let i = 0; i < e.lv; i++) {
        const k = DEF.turret.cost[i];
        for (const q in k) sum[q] = (sum[q] || 0) + k[q]
      }
      for (const q in sum) S.stash[q] += sum[q];
      S.home = S.home.filter(e => e.t != 'turret');
      back = `Taretler kaldırıldı, malzemesi iade edildi: ${cost(sum)}.`
    }
  }
  try {IKU = URL.createObjectURL(await(await get('ikon.webp')).blob())} catch(e) {}
  ikonR.src = IKU;
  await Promise.race([ikonR.decode().catch(() => {}), new Promise(k => setTimeout(k, 6000))]);
  try {await ikonKes()} catch(e) {console.warn('ikon', e)}
  try {kazmaKur(index(await kazG))} catch(e) {console.warn('kazma', e)}
  try {madenModel(index(await madG))} catch(e) {console.warn('maden', e)}
  try {evIkon()} catch(e) {console.warn('ikon2', e)}
  try {degisKur(index(await degG))} catch(e) {console.warn('degis', e)}
  try {firinKur(index(await firG))} catch(e) {console.warn('firin', e)}
  perdeAc('Dünya hazırlanıyor, ilk açılış biraz sürebilir…');
  await bekle(60);
  grafUyg();
  await metroYukle();
  if (S.yer && S.yer.k == 'avm') await av2Yukle();
  yerBasla();
  save();
  if (back) say(back, 8);
  draw();
  katHazir();
  perdeKapat();
  $('load').classList.remove('ilk');
  OLC.yuk = performance.now();
  if (OLC.on) olcAc(1);
  if (d && d.S && S.mt.gir) $('ana').hidden = true; else anaAc();
  requestAnimationFrame(loop);
  window.__t = {OLC, TST, tstBasla, olcAc, olcGoster, olcRapor, sendele, titre, sarsTik, set shk(v) {shake = v}, get shk() {return shake}, hurt, unitT: unit, av2Yukle, sergiGit, sergiPlan, sergiYukle, SERGI, get glr() {return gl}, tzL, tzBasla, tzPat, tzKul,
    TZS, usable, use, BKU, BKV, los, get sc3() {return sc}, anaKapa, anaAc, setPanel, get ANA() {return ANA},
    get MZ() {return MZ}, get qual() {return qual}, ygGor, isS, get isM() {return isM.size}, get karK() {return karK},
    karMi, avOda, MI, depoGit, torch, fenAc, dagAt, flash, TPK, donYer, donK, vurSw, DUM, delikAt, sarjAt, avKat,
    avOd, AVG, AVD, avmMap, avTasi, avmTik, avYer, avKt, AVY, avBin, avTaban, avYazi, avPusula, avAln, AVHT, avTur,
    avB, yasO, yasIc, YAS, benchR, doluMu, blocked, zemAt, zemKur, stops, inceVar, at, shoot, stick, LIB_: LIB,
    get skins_() {return skins}, GRYd: () => GRY.map(g => yolVar(g[0]) ? 1: 0), hatAc, usable, use, atla, closeInv,
    yolBasla, yolBit, yolTik, yolHedef, yolVar, yolAd, HAT, get baskin() {return BASKIN}, set baskin(v) {BASKIN = v},
    AGAC, AGN, agAc, agKapa, agSek, agKil, agOl, agAcik, recKil, planAt, loot, get agE() {return agE}, yerBasla, save,
    moveT: move, verT: give, kulT: k => useItem(k), POSTA, posYeni, posAc, posAl, posKur, YG, yagiyor, yagSn, varDol,
    ocHal, ocPis, yumN, CT, oda, EKK, halici, ACIK, CATS, set ZMN(f) {ZMN = f}, tarHal, tarKul, sebDol, evYazi,
    get toh() {return toh}, SEB, suBul, stops, get RAD() {return RAD}, radSes, KT, CES, katAc, katCiz, hiz, menAc,
    dokun, get tool() {return tool}, basVur, set EKG(v) {EKG = v}, get kon() {return kon}, get tic() {return tic},
    ticAc, konKapa, metroOldur, trenGit, hatAc, polGir, polCik, get PLG() {return PLG}, ates, GRV, METKUL, metroYukle,
    get MTR() {return MTR}, metroKonus, metroYakin, metroKullan, HALK, IKO, ygYeni, ygKur, ygSec, ygYer, ygKutu, see,
    drawInv, GS, EKY, MNT, silO, newW, lootW, EW, gs, doldur, modW, modTak, modTamir, modS, modCiz, kartKoy, etki,
    leke, sapma, SIL, set sel(v) {sel = v}, GK, MEL, MELEE, GUNS, DRAW, icon, EKL, get yaw() {return YAW}, engel,
    atla, vBoy, use, usable, drink, suTop, CITY, NC, get skins() {return skins}, cityMap, farSpot, cellOf, cam,
    get now() {return time}, tick(d) {time += d}, SENSE, nav, path, eyes, hark, calmU, herd, blocked, clear, AU, snd,
    hear, setPanel, mapPanel, say2, die, hurt, sees, shown, gaze, grade, HB, unit, HC, OCAK, regrow, raidSpot, home,
    IT, STO, DEF, boxes, hitCell, proj: proj, chopAt, REC, make, openBench, closeBench, benchTab, pickRec, craft,
    total, get bench() {return bench}, get B3() {return B3}, SLOT, mkbox, add, rem, cnt, fits, loot, openInv,
    closeInv, drop, send, equip, useItem, pickSlot, tidy, setGear, bagH, capKg, armor, bind, fresh, doll,
    get inv() {return inv}, set S(v) {S = v}, mouse, pull, manual, rigs, CL, CH, HOLD, WP,
    get useGun() {return useGun}, set useGun(v) {useGun = v}, stick, keys, U, M, LIB, cam, eye, sun,
    get S() {return S}, get G() {return G}, get P() {return P}, step, scene, wave, clan, attack, use, finish, place,
    pick, proj, gl, draw, hud, setTool, turnB, plan, get build() {return build}, close}
}
const hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) hot.snapshot(() => {save(); return {S: S.dev ? DEVA: S}});
const basla = d => start(d).catch(e => {
  console.error(e);
  perdeAc('Oyun açılamadı: ' + e.message + '. Bu yazıyı bana gönder.', 1)
});
if (hot && hot.ready) {hot.ready(basla); setTimeout(() => basla(hot.data), 5000)} else basla(hot && hot.data);
