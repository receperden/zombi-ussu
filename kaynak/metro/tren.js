/* KONU: Tren yolculuğu */
/* yolculukta küçük harita: tren hattın üstünde ilerler */
function trenYol(a, b) {
  const A = HRT.i[hNo(a)], B = HRT.i[hNo(b)];
  return `<div class="yh"><div id="yhr"><img src="${HIM}" alt=""><svg viewBox="0 0 100 56.25"><path class="ry a" d="${hYol(A,B)}"/><path class="ry b" d="${hYol(A,B)}"/></svg><u id="yhn"></u></div></div>`
}
function yolIler(y, t) {
  const e = $('yhr');
  if (!e) return;
  const A = HRT.i[Math.max(0, hNo(y.k0))], B = HRT.i[hNo(y.h)], q = A + (B - A) * ss(clamp(t, 0, 1)),
    i = Math.min(HRT.ray.length - 2, Math.floor(q)), f = q - i, p = HRT.ray[i], r = HRT.ray[i + 1],
    X = (p[0] + (r[0] - p[0]) * f) / 100, Y = (p[1] + (r[1] - p[1]) * f) / 56.25, k = e.parentNode;
  $('yhn').style.left = X * 100 + '%';
  $('yhn').style.top = Y * 100 + '%';
  e.style.transform = `translate(${k.clientWidth/2-X*1150}px,${k.clientHeight/2-Y*647}px)`
}
/* varınca ne olacak */
async function trenVar(h, k0) {
  document.body.classList.remove('tren-on');
  $('yol').hidden = $('gec').hidden = true;
  P.otur = null;
  const ad = HAT.find(q => q[0] == h)[1];
  await perdeyle(ad + ' durağına yaklaşılıyor…', async() => {
    if (h == 'metro') {
      await metroYukle();
      scene('metro');
      say(S.mt.ilk ? 'Son Durak. Burası güvenli.': 'Son Durak\'a hoş geldin.', 6);
      S.mt.ilk = 1;
      save()
    } else if (h == 'city' || h == 'avm') {
      if (h == 'avm') await av2Yukle();
      scene(h);
      say('Topla ve açık metro duraklarından birine ulaş. Haritayı açıp yolunu bul.', 5)
    } else if (h == 'siginak') {
      scene(h);
      say('Ağır kapılar yanlarındaki düğmeyle açılır. Çıkmak için girişe dön.', 5)
    } else if (uzakYer(k0)) {G.vardi = 1; leave()} else if (!S.yb) yolBasla(); else home()
  }, h == 'avm')
}
async function trenGit(h) {
  if (PER) return;
  yolAd();
  if (G.kind == 'metro' && basta()) return say('Önce hazırlığını bitir.', 2.5);
  const k0 = G.kind;
  if (h == 'avm') avmOn();
  if (uzakYer(h)) {S.mt.sf++; S.trips++}
  save();
  await perdeyle('Kapılar kapanıyor…', async() => {
    await metroYukle();
    const can = P.hp, st = P.st;
    scene('tren');
    P.hp = can;
    P.st = st;
    G.yo = {h, k0, t: 0, d: 9};
    document.body.classList.add('tren-on');
    $('yol').hidden = $('gec').hidden = false;
    const a = HAT.find(q => q[0] == k0) || HAT[0], b = HAT.find(q => q[0] == h);
    $('yol').innerHTML = `${trenYol(a[0],h)}<span>${a[1]}</span><div class="yb"><i id="yolb"></i></div><span>${b[1]}</span>`;
    yolIler(G.yo, 0);
    $('yolb').style.transform = 'scaleX(0)'
  })
}
$('gec').onclick = () => {
  if (G && G.yo) G.yo.t = 99
};
const TLAF = ['Kapıya yaslanma, kilidi bozuk.', 'Bu tünelde ışıklar hep söner.', 'Kaç durak kaldı?',
  'Raylar soğuk ses çıkarıyor bugün.', 'Uyursam beni Son Durak\'ta dürt.', 'Şehirden gelen kokuyu alıyor musun?'];
function trenHalk() {
  P.otur = {x: 17 * T, y: 19.9 * T, ang: 0, oy: 0, poz: 'otur', ex: 17 * T, ey: 21 * T};
  P.ang = P.ra = 0;
  if (!CH.asker) return;
  for (const [k, x, z, a, p, o]of[['ihtiyar', 18.05, 19.9, 0, 'oku', {el: 'gazete'}],
    ['isci', 11.62, 20.6, -B2, 'masa', {col: '#4a5560'}], ['kadin2', 15.5, 19.9, 0, 'otur', {}],
    ['asker', 14.2, 20.7, -B2, '', {elde: 'rifle', col: '#4b5244'}],
    ['kapson', 22.4, 19.9, 0, 'otur', {col: '#4a3a3a'}], ['cocuk', 16.1, 19.9, 0, 'otur', {oy: .13}]])
    if (R() < .8 || k == 'asker' || k == 'isci') hEkle(null, k, x, z, a, p, {...o, laf: TLAF})
}
function trenTik(dt) {
  const y = G.yo;
  if (!y) return;
  y.t += dt;
  $('yolb').style.transform = `scaleX(${clamp(y.t/y.d,0,1)})`;
  yolIler(y, y.t / y.d);
  if (P.mv) P.mv = 0;
  if (!P.otur) P.otur = {x: 17 * T, y: 19.9 * T, ang: 0, oy: 0, poz: 'otur', ex: 17 * T, ey: 21 * T};
  if (TREN) {
    const h = ss(y.t / 2.4) * (1 - ss((y.t - y.d + 2) / 2) * .8);
    TREN.x += h * 15 * dt;
    y.tk = (y.tk || 0) + h * 15 * dt;
    if (y.tk > 7) {
      y.tk = 0;
      nota('ray', null, 1, .5);
      setTimeout(() => nota('ray', null, 1.12, .4), 130);
      if (!calm) shake = Math.max(shake, 1.4)
    }
  }
  if (y.t > y.d && !y.bit) {y.bit = 1; trenVar(y.h, y.k0)}
}
/* tünel: 12,4 birimlik parça tekrar eder, tren yerinde durur, tünel akar */
function trenHazir() {
  if (TREN) return;
  metroModel1();
  const say0 = [mAn.isik, mAn.lamba, mAn.ates], Y = metroYap(1), {k, s, bk, EM, isik, mt, PI, rr, rn} = Y, vag = [],
    topla = () => {
    const g = new THREE.Group();
    for (const q of Y.KV.values()) {
      const o = new THREE.Mesh(Y.bol(q), q.m);
      o.receiveShadow = q.m != mt.isk;
      o.castShadow = !!q.cast && !q.gn;
      g.add(o)
    }
    Y.KV.clear();
    return g
  };
  const cm2 = metroVagon(Y, 10, 14, 0, vag, 1, 1);
  const grup = topla();
  for (const [x, y, z, w]of cm2) {
    const o = new THREE.Mesh(new THREE.BoxGeometry(w, .7, .03), mCamI);
    o.position.set(x, y, z);
    grup.add(o)
  }
  const B0 = 12.4;
  for (let m = -2; m < 5; m++) {
    const x0 = m * B0;
    k(mt.btK, B0, .1, 9, x0 + B0 / 2, -.78, 21, 0, 0, 0, {i: 't'});
    k(mt.btK, B0, 4.4, .3, x0 + B0 / 2, 1.4, 17.2, 0, 0, 0, {i: 't'});
    for (let i = 0; i < 20; i++) k(mt.thK, .2, .1, 2.5, x0 + i * .62, -.66, 21, rr(-.03, .03), 0, 0, {i: 't'});
    for (const q of[-.72, .72]) bk(B0, .12, .07, x0 + B0 / 2, -.55, 21 + q, '#6d6a64', 0, 0, 0, {i: 't'});
    for (const q of[0, 6.2]) {
      k(mt.bt, .5, 4.4, .4, x0 + q, 1.4, 17.5, 0, 0, 0, {i: 't'});
      k(mt.bt, .5, .3, 7.4, x0 + q, -.72, 21, 0, 0, 0, {i: 't'})
    }
    for (const [y, r]of[[.9, .05], [1.15, .05], [2.6, .09]])
      s(mt.pas, r, r, B0, x0 + B0 / 2, y, 17.5, 8, 0, PI / 2, {i: 't'});
    EM(.5, .12, .08, x0 + 3.1, 1.9, 17.42, '#ffb665', 4, 0, 0, {i: 't'});
    bk(.6, .2, .06, x0 + 3.1, 1.9, 17.38, '#3a3f40', 0, 0, 0, {i: 't'});
    for (let i = 0; i < 5; i++)
      bk(rr(.2, .7), rr(.05, .2), rr(.2, .5), x0 + rn() * B0, -.68, rn() < .5 ? rr(17.6, 19): rr(23.4, 25),
        '#3a352c', rn() * 3, 0, 0, {i: 't'})
  }
  const tun = topla();
  for (const o of tun.children) {o.castShadow = false}
  const L = mAn.isik.slice(), mi = miIsle(L, 34, 30, (x, z) => false);
  [mAn.isik, mAn.lamba, mAn.ates] = say0;
  envK = -1;
  TREN = {grup, tun, mi, vag, x: 0}
}
function trenSahne() {
  trenHazir();
  if (MTR) {sc.remove(MTR.grup); MTR.oda && sc.remove(MTR.oda)}
  sc.add(TREN.grup, TREN.tun);
  MI.A.value = TREN.mi.A;
  MI.B.value = TREN.mi.B;
  MI.K.value.set(MIX, TREN.mi.w, TREN.mi.h, 1);
  G.fires = null;
  G.deco = [];
  gmesh.visible = false;
  G.zum = .84
}
function trenCiz(dt, ff) {
  const t = TREN;
  t.tun.position.x = t.x % 12.4;
  for (const v of t.vag) v.u.value = 1.02;
  const f = Math.sin(time * 31) * Math.sin(time * 3.7) > .86 ? .55: 1;
  MI.K.value.x = MIX * f;
  /* duvar lambaları yanından geçer */
  const x = 3.1 + ((t.x % 12.4) + 12.4) % 12.4 + (P.x / T > 12 ? 12.4: 0);
  G.lampAt = [x, 18.6];
  bulb.intensity = 2.2 * Math.max(0, 1 - Math.abs(x - 17) / 7);
  bulb.position.set(x, 2, 18.6);
  G.zum = G.zumS || .84
}
