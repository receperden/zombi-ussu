/* KONU: İstasyondaki insanlar ve davranışları */
const HKS = ['asker', 'subay', 'ihtiyar', 'tulum', 'kapson', 'asci', 'kadin1', 'kadin2', 'doktor', 'isci', 'cocuk'],
  KADIN = new Set(['asci', 'kadin1', 'kadin2', 'doktor']),
  PTR = ['subay', 'asker', 'ihtiyar', 'tulum', 'kapson', 'asci', 'kadin1', 'kadin2', 'doktor', 'isci', 'cocuk',
    'guard', 'raider', 'player'];
let HLK = null;
/* insan modelleri istasyona ilk girişte iner */
function metroYukle() {
  return HLK || (HLK = (async() => {
    try {
      const [b, A, N1] = await Promise.all([bin('halk.bin'), resim('halk.webp'), resim('halk_n.webp')]),
        n = new DataView(b).getUint32(0, true), J = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))),
        al = k => b.slice(4 + n + J[k][0], 4 + n + J[k][0] + J[k][1]);
      {
        const q = al('anim2'), [h, o] = binHead(q);
        for (const k in h) {
          const c = h[k];
          CL['h_' + k] = {...c, a: new Int16Array(q.slice(o + c.off, o + c.off + c.n * (nB * 4 + 3) * 2)),
            spd: c.dist / c.dur}
        }
      }
      HKS.forEach((k, i) => {
        const kes = (im, w, h) => cv2(w, h, g => g.drawImage(im, i % 2 * w, (i >> 1) * h, w, h, 0, 0, w, h)),
          t = ctex(kes(A, 1024, 512)), m = ctex(kes(N1, 512, 256), 0);
        t.anisotropy = m.anisotropy = aniso;
        chKur([k, al(k), t, m]);
        CH[k].mat.side = 2
      });
      return 1
    } catch(e) {
      console.warn('halk', e);
      HLK = null;
      return 0
    }
  })())
}
/* duruş -> hareketler */
const HPZ = {otur: ['sitA', 'sitB'], masa: ['tabA', 'tabB'], konus: ['talkA', 'talkB'],
  dinle: ['listen', 'wait'], calis: ['workT'], usta: ['workM'], ic: ['drink'], bek: ['wait', 'idle4'], yat: ['idle4'],
  oku: ['sitB'], gitar: ['sitA']},
  HPF = {otur: ['fsit'], masa: ['fsit', 'fsit'], konus: ['ftalk'], dinle: ['flisten'], bek: ['fidle'],
    ic: ['fidle'], calis: ['workT'], usta: ['workM'], oku: ['fsit']},
  hKlip = (u, poz) => {
  const L = (KADIN.has(u.k) && HPF[poz]) || HPZ[poz] || HPZ.bek;
  return CL['h_' + L[(u.no || 0) % L.length]] || CL.breathe
};
const HEL = {bardak: gr([-.045, -.01, -.095], [.1, 0, 1], [0, 1, 0]), smgR: 0}, poleGL = new V3(.9, -.7, .1),
  poleGR = new V3(-.9, -.5, -.2), hB = [Vn(), Vn(), Vn()], hM = new THREE.Matrix4(), hQ = Qn();
function halk3(u) {
  const me = u == P, k = me ? 'player': CH[u.k] ? u.k: null;
  if (!k) return;
  const r = rigFor(u, k), ch = r.ch, sz = (u.siz ?? (u.siz = me ? 1: rnd(.97, 1.03))) * (u.sc || 1), s = HU * sz,
    O = me ? P.otur: u;
  r.f = frameN;
  const A = u.ha || (u.ha = {t: R() * 30, ph: 0, v: 0, w: 1, c: null, c0: null, hy: 0, lt: time, mw: 0}),
    dt = clamp(time - A.lt, 0, .1);
  A.lt = time;
  A.t += dt;
  const sp = Math.hypot(u.vx || 0, u.vy || 0), v = sp / T / s;
  A.v = damp(A.v, v, 10, dt);
  A.mw = damp(A.mw, clamp(A.v / .5, 0, 1), 10, dt);
  const want = O.ang ?? 0;
  if (u.ra == null) u.ra = want;
  u.ra += wrapA(want - u.ra) * (1 - Math.exp(-8 * dt));
  const c = hKlip(u, O.poz || 'bek');
  if (A.c != c) {
    A.c0 = A.c;
    A.c = c;
    A.w = A.c0 ? 0: 1
  }
  A.w = Math.min(1, A.w + dt * 2.6);
  const faz = q => {
    if (q.loop || /work/.test(q.ad || '')) return A.t / q.dur;
    const f = (A.t / q.dur) % 2;
    return Math.min(.9999, f < 1 ? f: 2 - f)
  };
  if (A.w < 1 && A.c0) {sample(A.c0, faz(A.c0), LQ, hipA); mixIn(c, faz(c), ss(A.w))}
    else sample(c, faz(c), LQ, hipA);
  if (A.mw > .01) {
    const w = KADIN.has(u.k) && CL.h_fwalk && A.v < 2 ? CL.h_fwalk: A.v > 2.4 ? CL.run || CL.sprint: CL.walk;
    A.ph += dt * A.v / w.dist;
    mixIn(w, A.ph, A.mw)
  }
  hipA.multiplyScalar(ch.rest[0].p.y / .9);
  const otu = /otur|masa|oku|gitar/.test(O.poz || '');
  fk(ch);
  if (O.poz != 'yat') spin(SP2, AX, Math.sin(A.t * 1.5) * .012);
  /* başını yanına gelene çevirir */
  {
    let h = 0, e = 0;
    const d = me ? 999: dist(u, P);
    if (!me && O.poz != 'yat' && d < 150 && (u.hk || d < 90)) {
      const q = wrapA(angTo(u, P) - u.ra);
      if (Math.abs(q) < 1.9) {h = clamp(q, -1.15, 1.15); e = u.sc < .9 ? -.25: otu ? -.18: 0}
    }
    A.hy = damp(A.hy, h, 4, dt);
    A.hx = damp(A.hx || 0, e, 4, dt);
    if (Math.abs(A.hy) > .01) {
      spin(SP2, AY, A.hy * .2);
      spin(NECK, AY, A.hy * .4);
      spin(HEAD, AY, A.hy * .4)
    }
    if (Math.abs(A.hx) > .01) spin(HEAD, AX, A.hx)
  }
  let pr = null;
  if (!me && u.el && A.mw < .4) {
    const C = hB[0].copy(GP[SP2]);
    if (u.poz == 'gitar') {
      /* boyun yana yukarı, yüzü öne */
      const n = hB[1].set(.9, .4, .16).normalize(),
        f = hB[2].set(-.12, -.1, 1).normalize(), x = a6.crossVectors(f, n).normalize();
      f.crossVectors(n, x);
      hM.makeBasis(x, f, n);
      hQ.setFromRotationMatrix(hM);
      const o = C.clone().add(new V3(-.05, -.2, .24));
      const cal = u.cal ? 1: .25;
      wP.set(.02 + .0, .09, .36 + .05 * Math.sin(A.t * .9)).applyQuaternion(hQ).add(o);
      ik(7, wP, poleGL);
      wP.set(.03, .1, -.12).applyQuaternion(hQ).add(o);
      wP.y += Math.sin(A.t * 7.4) * .05 * cal;
      ik(11, wP, poleGR);
      pr = ['gitar', o, hQ, 1]
    } else if (u.el == 'gazete' || u.el == 'kitapE') {
      const o = C.clone().add(new V3(0, -.16, .36));
      for (const [a, d, p]of[[7, 1, poleGL], [11, -1, poleGR]]) {
        wP.copy(o);
        wP.x += d * (u.el == 'gazete' ? .24: .13);
        wP.y -= .02;
        wP.z -= .06;
        ik(a, wP, p)
      }
      hQ.setFromAxisAngle(AX, .75);
      pr = [u.el, o, hQ, 1];
      spin(HEAD, AX, .28)
    } else if (HEL[u.el]) {
      const g = HEL[u.el];
      mQ.copy(GQ[13]).multiply(q2.copy(ch.hand[1]).invert()).multiply(q3.copy(g.q).invert());
      mP.copy(g.p).applyQuaternion(mQ).multiplyScalar(-1).add(GP[13]);
      pr = [u.el, mP, mQ, 1]
    }
  }
  const lie = O.poz == 'yat';
  mat(mU, u.x / T, (O.oy || (otu || lie ? 0: zemU(u))) + (lie ? .12 * s: 0), u.y / T, u.ra, s, s, s, lie ? -1.53: 0);
  if (!lie && !(O.oy > .3)) ao(u.x / T, u.y / T, otu ? 1: .85 * sz);
  const bm = r.sk.boneMatrices;
  for (let i = 0; i < nB; i++) mW.compose(GP[i], GQ[i], one).multiply(ch.inv[i]).toArray(bm, i * 16);
  if (r.sk.boneTexture) r.sk.boneTexture.needsUpdate = true;
  r.m.matrix.copy(mU);
  r.m.matrixWorldNeedsUpdate = true;
  r.m.visible = true;
  r.m.material.color.copy(r.base).multiplyScalar(1.55);
  r.m.material.emissive.setRGB(0, 0, 0);
  if (pr) {mW.compose(pr[1], pr[2], one); putM(pr[0], mD.multiplyMatrices(mU, mW))}
  if (lie && u.yor)
    put('yorgan' + u.yor % 3, u.x / T - Math.sin(u.ra) * .42, (O.oy || 0), u.y / T - Math.cos(u.ra) * .42, u.ra, sz);
  if (me) {
    dress(r, S.eq);
    if (S.eq.h) onBone('helmet', HEAD, ch);
    if (S.eq.w) onBone('beltg', 1, ch)
  }
}

/* ---- kim nerede ---- : [ad, model, x, z, yön, duruş, seçenekler] */
const B2 = Math.PI / 2, PI2 = Math.PI;
const HALK = [['Komutan Rauf', 'subay', 7.6, 6.35, 0, 'bek',
  {kim: 'rauf', laf: ['Haritayı ezberleyin. Yukarıda sormaya vakit yok.', 'Dün gece tünelden yine ses geldi.']}],
  [0, 'asker', 10.6, 6.62, PI2, 'masa',
    {oy: .03, laf: ['Merkez, burası Son Durak. Duyan var mı?', 'Yine cızırtı…', 'Üçüncü kanal hâlâ sessiz.']}],
  ['Çavuş Demir', 'asker', 14.35, 14.95, B2, '',
    {kim: 'demir', elde: 'rifle',
      laf: ['Silah kılıfında kalsın, sorun çıkmasın.', 'Yaran var mı? Isırık varsa söyle.',
        'Hoş geldin. Yukarısı nasıl?']}],
  [0, 'asker', 12.05, 11.5, B2, '', {elde: 'smg', col: '#4b5244'}], [0, 'asker', 10.7, 10.7, .3, '', {elde: 'rifle'}],
  ['Nalan', 'kadin1', 18, 7.35, 0, 'bek',
    {kim: 'nalan', laf: ['Namluya bakma, fiyata bak.', 'Temiz silah hayat kurtarır.']}],
  ['Aşçı Zehra', 'asci', 49.4, 6.7, PI2, 'calis',
    {kim: 'zehra', don: 1, laf: ['Çorba kaynıyor, tabağını getir!', 'Tuz bitti yine…']}],
  [0, 'kapson', 53, 6.55, 0, 'bek', {el: 'bardak', col: '#5a4632', laf: ['Boş bardak görmek istemiyorum.']}],
  ['Doktor Selin', 'doktor', 10.4, 37.4, B2, 'bek',
    {kim: 'selin', laf: ['Yatak yok, ama yer buluruz.', 'Antibiyotik altından değerli artık.']}],
  ['Umut', 'cocuk', 45, 30.6, .4, 'bek',
    {kim: 'umut', sc: 1, laf: ['Ayıcığımın adı Komutan!', 'Büyüyünce ben de yukarı çıkacağım.']}],
  ['Kerem', 'kapson', 29.35, 30.35, PI2, 'gitar',
    {kim: 'kerem', el: 'gitar', oy: 0, laf: ['Bu şarkıyı metroda çalardım… yolculara.']}],
  /* kamp ateşi */
  [0, 'ihtiyar', 28.02, 27.92, 0, 'otur',
    {ates: 1, laf: ['Eskiden burada sabahları on tren geçerdi.', 'Ateş iyi geliyor kemiklere.']}],
  [0, 'isci', 31, 29.4, 0, 'otur', {ates: 1, el: 'bardak', laf: ['Yarın tünel nöbeti bende.']}],
  [0, 'kadin2', 27.92, 29.3, 0, 'otur', {ates: 1, col: '#6a4a4a', laf: ['Bir şarkı daha çal Kerem.']}],
  /* lokanta */
  [0, 'tulum', 49.2, 8.45, PI2, 'masa', {oy: .27, laf: ['Bir çay daha.']}],
  [0, 'asker', 52.8, 8.45, PI2, 'masa', {oy: .27, col: '#59603c', laf: ['İzin günüm, rahat bırak.']}],
  [0, 'kadin1', 58.4, 7.5, PI2, 'masa', {col: '#5a6a7a'}],
  [0, 'isci', 59.22, 6.6, -B2, 'masa', {laf: ['Duydun mu, doğudaki istasyon susmuş.']}],
  ['Mümtaz Dede', 'ihtiyar', 61.4, 8.5, -B2, 'masa',
    {kim: 'mumtaz', laf: ['Her eşyanın bir hikâyesi var evlat.', 'Altın hâlâ para ediyor, şaşılacak iş.']}],
  [0, 'kapson', 50.2, 13.02, PI2, 'masa', {}],
  [0, 'tulum', 50.95, 11.78, 0, 'masa', {col: '#4a5a6a', laf: ['Zar at hadi.']}],
  [0, 'asker', 55.4, 11.88, 0, 'masa', {laf: ['Üç gün uyumadım.']}],
  [0, 'subay', 54.6, 13.12, PI2, 'masa', {col: '#5a5a5a'}], [0, 'kadin2', 59.3, 11.78, 0, 'masa', {}],
  [0, 'cocuk', 60, 11.78, 0, 'otur', {oy: .13, sc: 1}],
  /* güney peronu */
  [0, 'ihtiyar', 11.92, 27.2, B2, 'masa', {col: '#5a6650', laf: ['Şah!', 'Bu elde blöf yapıyorsun.']}],
  [0, 'tulum', 13.3, 27.2, -B2, 'masa', {laf: ['Kart kimde?']}],
  [0, 'subay', 16.6, 31, B2, 'oku', {el: 'gazete', col: '#6a6a60', laf: ['Bu gazete dört yıllık. Ezberledim.']}],
  [0, 'kadin2', 46.2, 25.42, 0, 'otur', {laf: ['Çocuklar, uzaklaşmayın!']}],
  [0, 'kapson', 63.4, 25.42, 0, 'otur', {col: '#3a4a3a', laf: ['Bozuk paran var mı?']}],
  [0, 'ihtiyar', 14.3, 16.56, PI2, 'otur', {el: 'gazete'}], [0, 'kapson', 10.2, 30.9, B2, 'yat', {oy: .12, yor: 1}],
  [0, 'ihtiyar', 9.9, 29.3, B2, 'yat', {oy: .12, yor: 2}], [0, 'tulum', 7.8, 30, B2, 'yat', {oy: .12, yor: 3}],
  /* poligon ve öndeki vagonun nöbetçileri */
  ['Başçavuş Ekrem', 'asker', 37.2, 6.7, -B2, '',
    {kim: 'ekrem', elde: 'pistol',
      laf: ['Nefesini tut, tetiği okşa.', 'Hedef kayar, sen kaymayacaksın.', 'Namlu hep ileri!']}],
  ['Makinist', 'isci', 8.62, 20.6, -B2, 'masa',
    {kim: 'makinist', laf: ['Fren biraz sert, tutun.', 'Hat temiz, kalkışa hazırız.']}],
  [0, 'asker', 12.7, 20.55, 0, '', {elde: 'rifle'}],
  [0, 'asker', 19.5, 21.3, -B2, '', {elde: 'smg', col: '#4b5244'}]],
  /* gezenler: durak listesi */
  GEZ = [['asker', [[16.4, 13.4], [34, 16], [61, 14.4], [34, 11]], {elde: 'rifle', devriye: 1}],
    ['asker', [[16.4, 14.4], [35, 16.6], [61, 15.2], [33, 11.8]], {elde: 'smg', devriye: 1, col: '#5a5f4a'}],
    ['asker', [[51.5, 27], [42, 26.6], [10, 25.6], [42, 28]], {elde: 'rifle', devriye: 1}],
    ['kadin2',
      [[33.4, 14.6, PI2, 'bek', 7], [38.6, 17.1, PI2, 'bek', 6], [34.6, 10.7, PI2, 'konus', 9],
        [53, 10.6, PI2, 'konus', 8], [34.2, 10.5, PI2, 'dinle', 8]],
      {col: '#5a4a6a'}],
    ['tulum',
      [[26.4, 10.5, PI2, 'konus', 10], [38.4, 17.2, PI2, 'bek', 6], [60.4, 14.4, PI2, 'bek', 8],
        [4.6, 13.7, -B2, 'bek', 9]],
      {col: '#4a4f3a'}],
    ['kapson',
      [[18, 10.6, PI2, 'dinle', 9], [31.6, 16.4, PI2, 'bek', 10], [4.6, 12.4, -B2, 'bek', 8],
        [56.4, 28.4, B2, 'bek', 12]],
      {col: '#40464a'}],
    ['isci',
      [[36.6, 28, PI2, 'bek', 7], [58.4, 29.4, PI2, 'bek', 12], [56.6, 16.2, PI2, 'bek', 9],
        [27.6, 16.2, 0, 'bek', 5]],
      {}],
    ['kadin1',
      [[48, 30, 0, 'konus', 9], [33.6, 16.2, PI2, 'konus', 8], [45.8, 28, 1, 'bek', 7], [4.9, 13.1, -B2, 'dinle', 8]],
      {col: '#7a5a4a'}],
    ['ihtiyar', [[33.4, 10.6, PI2, 'konus', 10], [29.6, 25.8, 0, 'bek', 12], [38.8, 17.2, PI2, 'bek', 7]],
      {col: '#55504a'}],
    ['doktor', [[8.6, 38.9, B2, 'bek', 9], [12.4, 35.4, B2, 'usta', 10], [10, 28.6, 2, 'konus', 7]],
      {col: '#c0c8c8'}]],
  /* yatanlar: ranza ve yataklar kurulurken eklenir */
  OTY = [[48, 8.45, PI2, .27], [50.4, 8.45, PI2, .27],
    [51.6, 8.45, PI2, .27], [60.6, 7.6, 0, 0], [57, 9.3, B2, 0], [58, 10.1, PI2, 0], [51.2, 13.02, PI2, 0],
    [55.3, 13.12, PI2, 0], [59.6, 13.02, PI2, 0], [18.2, 31, -B2, 0], [29.6, 26.92, 0, 0], [23.5, 16.56, PI2, 0],
    [6.5, 25.42, 0, 0], [47, 25.42, 0, 0], [64.1, 25.42, 0, 0], [15, 16.56, PI2, 0]].map(o =>
    [XK(o[0], o[1]), ...o.slice(1)]).filter(o =>
    !KES(o[0], o[1]));
const LAFG = ['Yukarıda kar yağıyormuş diyorlar.', 'Su kuyruğu yine uzun.', 'Bugün ışıklar iki kere gitti.',
  'Doğu tünelinden ses geliyor, duydun mu?', 'Fiyatlar uçmuş yine.', 'Kardeşimden haber yok.', 'Ekmek bugün taze.',
  'Dikkat et, zemin ıslak.', 'Askerler dün geç döndü.', 'Burası soğuk ama güvenli.'];
function hEkle(ad, k, x, z, ang, poz, o = {}) {
  const u = unit(o.elde ? 'nobetci': 'halk', x * T, z * T, 'me',
    {hk: 1, k, ad: ad || null, ang, a0: ang, poz, no: G.units.length, ...o});
  u.hp = u.max = 100;
  if (o.elde) {u.siz = rnd(.98, 1.02)}
  if (o.ates) {u.ang = u.a0 = Math.atan2(29.5 - x, 28.6 - z)}
  if (!o.yol) u.sab = 1;
  return u
}
function metroHalk() {
  if (G.tren) return trenHalk();
  if (!CH.asker) {metroYukle().then(v => {
    if (v && G && G.met && !G.hlk) metroHalk()
  }); return }
  G.hlk = 1;
  G.lt = 2;
  for (const [ad, k, x, z, a, p, o]of HALK) {
    if (KES(XK(x, z), z)) continue;
    const u = hEkle(ad, k, XK(x, z), z, a, p, {...o})
  }
  for (const [k, Y, o]of GEZ) {
    const u = hEkle(null, k, Y[0][0], Y[0][1], 0, 'bek', {...o, yol: Y});
    u.yi = R() * Y.length | 0;
    const q = Y[u.yi];
    u.x = XK(q[0], q[1]) * T;
    u.y = q[1] * T;
    u.bk = rnd(1, 6);
    u.sab = 0
  }
  for (let i = 0; i < 3; i++) {
    const u = hEkle(null, 'cocuk', 44 + i * 3, 28 + i, 0, 'bek',
      {oyun: 1, yol: [], col: ['#a05a4a', '#5a7a9a', '#8a8a4a'][i],
        laf: ['Yakalayamazsın!', 'Ebe sensin!', 'Hahaha!']});
    u.sab = 0
  }
  metroYatan()
}
/* revir, koğuş, vagon ve ev yataklarında uyuyanlar */
function metroYatan() {
  const K = ['ihtiyar', 'tulum', 'isci', 'kadin2', 'kapson', 'ihtiyar', 'kadin1'], rn = TOH(91);
  let n = 0;
  const yat = (x, z, oy, ang, k) =>
    hEkle(null, k || K[n % 7], x + Math.sin(ang) * .66, z + Math.cos(ang) * .66, ang, 'yat',
      {oy, yor: 1 + n++ % 3, uy: 1, col: ['#6a6a5a', '#7a5a4a', '#4a5a6a'][n % 3]});
  for (const e of G.cells) if (e && e.im && e.mob) {
    const x = e.x + .5 + (e.dx || 0), z = e.y + .5 + (e.dy || 0), r = e.ry || 0;
    if (/^ranza/.test(e.mob)) {
      for (const y of[.36, 1.12]) if (rn() < .42) yat(x, z, y + .17, r + B2)
    } else if (/^yatak/.test(e.mob) && rn() < (e.y < 43 && e.x < 20 ? .75: .35)) yat(x, z, .47, r + B2)
  }
}

/* ---- davranış ---- */
function halkAkil(u, dt) {
  const d = dist(u, P);
  u.name = u.ad && d < 190 && !kon && !tic ? u.ad: null;
  u.col2 = u.col2 || 0;
  if (u.sab) {
    u.vx = u.vy = 0;
    if (u.jen && S.mt.gr.jen && S.mt.gr.jen.t) u.poz = 'bek';
    if (!u.uy && !/otur|masa|oku|gitar|yat/.test(u.poz)) {
      const ya = u.kim && d < 118;
      if (ya && (u.don || Math.abs(wrapA(angTo(u, P) - u.a0)) < 1.7)) {
        turnTo(u, angTo(u, P), 3, dt);
        u.poz0 = u.poz0 ?? u.poz;
        u.poz = G.kon == u ? 'konus': 'bek'
      } else {
        turnTo(u, u.a0, 2.4, dt);
        if (u.poz0 != null) {u.poz = u.poz0; u.poz0 = null}
      }
    }
    u.hd = u.ang;
    return
  }
  if (u.oyun) {
    /* çocuklar koşturur */
    if (u.bk > 0) {
      u.bk -= dt;
      halt(u, dt);
      return
    }
    if (!u.hg) {
      for (let i = 0; i < 12; i++) {
        const x = rnd(41, 54), z = rnd(25.4, 31);
        if (!at(x | 0, z | 0) && Math.hypot(x - u.x / T, z - u.y / T) > 3) {u.hg = {x: x * T, y: z * T, r: 16}; break}
      }
      if (!u.hg) return
    }
    const r = walkTo(u, u.hg, dt, u.hiz || (u.hiz = rnd(98, 128)));
    if (r) {
      u.hg = null;
      u.hiz = 0;
      u.bk = R() < .35 ? rnd(1, 4): 0
    }
    return
  }
  if (u.yol) {
    const q = u.yol[u.yi % u.yol.length];
    if (u.bk > 0) {
      u.bk -= dt;
      halt(u, dt);
      if (q[2] != null) turnTo(u, q[2], 3, dt);
      u.poz = u.elde ? '': q[3] || 'bek';
      if (u.bk <= 0) {u.yi++; u.poz = 'bek'}
      return
    }
    if (d < 44 && !u.elde) {
      halt(u, dt);
      turnTo(u, angTo(u, P), 3, dt);
      return
    }
    u.poz = 'bek';
    const r = walkTo(u, {x: XK(q[0], q[1]) * T, y: q[1] * T, r: 14}, dt, u.elde ? 58: u.k == 'ihtiyar' ? 44: 56);
    if (r) {
      u.gl = null;
      u.bk = u.devriye ? rnd(1, 3): (q[4] || 6) * rnd(.8, 1.3);
      if (r < 0) u.yi++
    }
  }
}
function metroTik(dt) {
  if (G.tren) trenTik(dt); else {
    polTik(dt);
    if (basta()) basTik()
  }
  if (P.hp < 6) P.hp = 6;
  /* sahne sesleri ve laflar */
  if ((G.lt -= dt) < 0) {
    G.lt = rnd(3.5, 8);
    const L = G.units.filter(u => u.hk && !u.uy && dist(u, P) < 330);
    if (L.length) {
      const u = L[R() * L.length | 0], q = u.laf && u.laf.length ? u.laf: u.sc ? null: LAFG;
      if (q) metroLaf(u, q[R() * q.length | 0])
    }
  }
  if (P.otur) {
    if (P.mv || P.hp <= 0) {
      P.x = P.otur.ex;
      P.y = P.otur.ey;
      P.otur = null
    } else {
      P.st = Math.min(STM, P.st + 13.8 * dt);
      P.x = P.otur.x;
      P.y = P.otur.y;
      P.vx = P.vy = 0;
      P.ang = P.otur.ang
    }
  }
}
function metroLaf(u, t) {G.blt = {u, t, b: time, s: time + 2.2 + t.length * .055}}
/* üst yazılar: konuşma balonu, görev işaretleri */
function metroUst() {
  if (PLG) polUst();
  const b = G.blt;
  if (b && time < b.s && !G.kon) {
    const a = Math.min(1, (time - b.b) * 5, (b.s - time) * 4),
      p = proj(b.u.x, b.u.uy ? 1: /otur|masa|oku|gitar/.test(b.u.poz) ? 1.5: b.u.k == 'cocuk' ? 1.3: 1.75, b.u.y);
    c.globalAlpha = a;
    c.font = '500 17px "Barlow Condensed",sans-serif';
    const K = b.t.split(' '), S2 = [''];
    for (const w of K) {
      const q = S2[S2.length - 1];
      if (c.measureText(q + ' ' + w).width > 210) S2.push(w); else S2[S2.length - 1] = q ? q + ' ' + w: w
    }
    const w = Math.max(...S2.map(q => c.measureText(q).width)) + 20, h = S2.length * 20 + 10,
      y = p.y - h - (b.u.name ? 24: 8);
    rr(p.x - w / 2, y, w, h, 5, '#12130fe0');
    c.fillStyle = '#12130fe0';
    c.beginPath();
    c.moveTo(p.x - 6, y + h);
    c.lineTo(p.x + 6, y + h);
    c.lineTo(p.x, y + h + 8);
    c.fill();
    c.fillStyle = '#f1ead2';
    S2.forEach((q, i) => c.fillText(q, p.x, y + 21 + i * 20));
    c.globalAlpha = 1
  }
  if (typeof metroIsaret == 'function') metroIsaret()
}
/* konuşulacak kişi, oturulacak yer */
function metroYakin() {
  let b = null, m = 132;
  if (P.otur) return null;
  for (const u of G.units) if (u.kim) {
    const d = dist(P, u) * (u.kim == 'rauf' ? .8: 1);
    if (d < m) {m = d; b = {hk: 'k', u, x: u.x / T, y: u.y / T, txt: 'Konuş: ' + u.ad}}
  }
  if (b && m < 84) return b;
  for (const q of typeof METKUL != 'undefined' ? METKUL: []) {
    const d = Math.hypot(q.x * T - P.x, q.z * T - P.y);
    if (d < (q.r || 70) && d < m &&
      (!q.var || q.var())) {m = d; b = {hk: 'n', q, txt: typeof q.txt == 'function' ? q.txt(): q.txt}}
  }
  if (!b || m > 84) for (const o of OTY) {
    const d = Math.hypot(o[0] * T - P.x, o[1] * T - P.y);
    if (d < 52 && d < m) {m = d; b = {hk: 'o', o, txt: 'Otur'}}
  }
  return b
}
function metroKullan() {
  const e = metroYakin();
  if (!e) return;
  if (e.hk == 'o') {
    const o = e.o, b = o[1] < 14 || o[0] == 18.2;
    P.otur = {x: o[0] * T, y: o[1] * T, ang: o[2], oy: o[3], poz: b ? 'masa': 'otur', ex: P.x, ey: P.y};
    P.ang = P.va = o[2];
    P.cr = 0;
    snd('koy', null, .5);
    return
  }
  if (e.hk == 'n') return e.q.f();
  if (e.u.kim) metroKonus(e.u)
}
function metroKayit(o) {
  if (o.mt && o.mt.odunc) {
    Object.assign(o.eq, o.mt.odunc.eq);
    o.ew = o.mt.odunc.ew;
    delete o.mt.odunc
  }
  o.para = o.para ?? 150;
  const m = o.mt = o.mt || {};
  m.gr = m.gr || {};
  m.itb = m.itb || 0;
  m.say = m.say || {};
  m.sat = m.sat || {};
  m.sf = m.sf || 0;
  m.bas = m.bas || 0;
  if (m.bas == 9 && !m.mak) m.bas = !m.lok ? 5: !m.rev ? 6: 7
}
function metroKur() {
  G.met = 1;
  if (G.kind == 'tren') {
    G.tren = 1;
    for (let y = 0; y < G.h; y++)
      for (let x = 0; x < G.w; x++) if (!((y == 20 || y == 21) && x > 10 && x < 24)) blk(x, y, 1);
    return
  }
  metroHazir();
  metroKare()
}
function metroCiz(dt, ff) {
  if (G.tren) return trenCiz(dt, ff);
  {
    const u = G.kon, z = u ? .62: PLG ? 1.08: 1, k = 1 - Math.exp(-5 * dt);
    G.zum = G.zumS || (G.zum || 1) + (z - (G.zum || 1)) * k;
    const tx = u ? (u.x + P.x) / 2 / T - cam.x / T + .9: PLG ? -3.6: 0,
      ty = u ? (u.y + P.y) / 2 / T - cam.y / T + 1.1: PLG ? -.4: 0;
    G.kx = (G.kx || 0) + (tx - (G.kx || 0)) * k;
    G.ky = (G.ky || 0) + (ty - (G.ky || 0)) * k
  }
  MI.K.value.w = .8 + (ff - 1) * 2.4 + .2;
  const px = P.x / T, pz = P.y / T;
  G.fyk = [...mAn.ates].sort((a, b) => Math.hypot(a[0] - px, a[1] - pz) - Math.hypot(b[0] - px, b[1] - pz)).slice(0,
    3);
  for (const v of mAn.vag) {
    const yk = G.kus || pz > 11 && pz < 25 && px > v.x0 - 3 && px < v.x1 + 3;
    v.u.value = clamp(v.u.value + ((yk ? 1.02: 0) - v.u.value) * Math.min(1, dt * 7), 0, 1.02)
  }
}
