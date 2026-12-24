/* KONU: Tren vagonları ve sürücü kabini */
/* ---- vagonun içi: koltuklar, tutamaklar, kaplama ---- kb: önünde sürücü kabini var */
function vagonIc(Y, x0, n, kb) {
  const {k, bk, bs, EM, isik, afis, kt, mt, PI, mk} = Y,
    v = Y.vm ||
      (Y.vm = {ic: mk(mRust, [.78, .73, .6]), yer: mk(mTile, [.2, .26, .26]), mt: mk(mRust, [.5, .52, .52])}),
    rn = TOH(x0 * 7 + 3), KR = '#8f1f1a', DIR = '#b9a24a', LAS = '#17181a', kapi = x => [3, 4, 9, 10].includes(x),
    a0 = kb ? 3: 0;
  k(v.yer, n - .7, .02, 3, x0 + n / 2, .036, 21);
  /* kuzey duvarının iç kaplaması, pencere çerçeveleri */
  for (let j = a0; j < n; j++) {
    if (kapi(j)) continue;
    const e = j == 0 || j == n - 1, X = x0 + j + (j == 0 ? .66: j == n - 1 ? .34: .5), w = e ? .68: 1,
      pn = j % 2 == 1 || j == 6;
    k(v.ic, w, 1.14, .025, X, .62, 19.5);
    k(v.ic, w, .4, .025, X, 2.13, 19.5);
    if (pn) {
      for (const y of[1.21, 1.95]) bk(w, .045, .05, X, y, 19.51, LAS);
      for (const q of[-1, 1]) bk(.045, .74, .05, X + q * (w / 2 - .03), 1.58, 19.51, LAS)
    } else k(v.ic, w, .76, .025, X, 1.58, 19.5);
    bk(w, .03, .035, X, 1.19, 19.515, '#6a675a')
  }
  if (!kb) {
    for (const z of[19.8, 22.2]) k(v.ic, .025, 2.2, .62, x0 + .375, 1.15, z)
  }
  /* kapılar: içeri kaymış kanat, sarı eşik, hat şeridi, imdat kolu */
  for (const j of[3, 9]) {
    const X = x0 + j + 1;
    for (const z of[19.62, 22.38]) bk(1.96, .014, .16, X, .05, z, '#b3913a');
    for (const q of[-1, 1]) {
      k(v.mt, .13, 1.94, .05, X + q * .95, 1.02, 19.46);
      bk(.025, 1.94, .06, X + q * .875, 1.02, 19.46, LAS);
      k(v.mt, .13, .86, .05, X + q * .95, .48, 22.54);
    }
    bk(1.7, .23, .025, X, 2.17, 19.5, '#d5cfb8');
    bk(1.5, .028, .02, X, 2.16, 19.52, '#c9a13a');
    for (let i = 0; i < 5; i++)
      bs(.032, .032, .02, X - .7 + i * .35, 2.16, 19.53, i == 1 ? KR: '#f3efe0', 10, PI / 2);
    for (let i = 0; i < 5; i++) bk(.16, .022, .01, X - .7 + i * .35, 2.235, 19.516, '#4a463c');
    bk(.09, .15, .05, X + 1.17, 1.52, 19.53, '#d5cfb8');
    bk(.05, .09, .05, X + 1.17, 1.52, 19.56, KR)
  }
  /* koltuk sıraları */
  const sira = (a, b, z, d) => {
    const N = Math.round((b - a) / .56), g = (b - a) / N;
    k(v.mt, b - a, .3, .34, x0 + (a + b) / 2, .19, z - d * .03);
    for (let i = 0; i < (b - a) / .09; i++) bk(.03, .18, .01, x0 + a + .05 + i * .09, .19, z + d * .145, LAS);
    for (let i = 0; i < N; i++) {
      const X = x0 + a + g * (i + .5), c = ['#6d2f2a', '#63302b', '#743630'][rn() * 3 | 0], y = rn();
      bk(g - .03, .1, .45, X, .41, z + d * .02, c, (rn() - .5) * .03);
      bk(g - .03, .44, .08, X, .72, z - d * .17, c, 0, -d * .12);
      bk(g - .03, .025, .03, X, .95, z - d * .2, '#8f8d82');
      if (y < .28) {bk(.16, .012, .12, X + (rn() - .5) * .2, .463, z + d * .05, '#a99b78', rn() * 3)}
        else if (y < .42) bk(.2, .012, .05, X, .463, z, '#1d1c1a', rn() * 3)
    }
    for (const q of[a,
      b]) {k(v.mt, .035, .6, .5, x0 + q, .5, z); bs(.018, .018, 2.3, x0 + q, 1.2, z + d * .27, DIR, 8)}
  };
  for (const [z, d]of[[19.76, 1], [22.24, -1]]) {
    sira(5.15, 8.85, z, d);
    sira(11.15, 13.55, z, d);
    if (!kb) sira(.5, 2.85, z, d);
    /* tavan tutamağı ve askılar: kamera tarafına konmaz, önü kapatır */
    if (d < 0) continue;
    const A = a0 ? 3.1: .5, R0 = z + d * .27;
    bs(.018, .018, n - .5 - A, x0 + (A + n - .5) / 2, 2.24, R0, DIR, 8, 0, PI / 2);
    for (let x = A + .35; x < n - .6; x += .52) {
      if (kapi(Math.floor(x)) || rn() < .14) continue;
      bk(.025, .17, .012, x0 + x, 2.15, R0, LAS);
      kt(mt.boya, new THREE.TorusGeometry(.055, .011, 5, 12),
        new THREE.Matrix4().makeRotationZ((rn() - .5) * .3).setPosition(x0 + x, 2.02, R0), hx('#cfc8b0'))
    }
  }
  /* afişler, lambalar */
  [[5.6, 3], [6.6, 7], [7.7, 12], [8.5, 5], [11.6, 8], [12.7, 1],
    ...(kb ? []: [[1.2, 6], [2.2, 13]])].forEach(([x, i]) =>
    afis(i, .5, .33, x0 + x, 2.12, 19.516, 0, (rn() - .5) * .03));
  for (const q of kb ? [4.3, 7.4, 11.6]: [2.4, 7, 11.6]) {
    bk(1.24, .05, .2, x0 + q, 2.43, 20.1, '#55584f');
    EM(1.1, .04, .12, x0 + q, 2.4, 20.1, '#ffe0b0', 2.2);
    isik(x0 + q, 20.8, 2.2, '#ffd39c', 4, 5)
  }
}

/* ---- sürücü kabini: vagonun batı ucu, tren batıya gider ---- */
function vagonKabin(Y, x0, D, A, gU) {
  const {k, bk, bs, kt, EM, ET, isik, mt, PI} = Y, v = Y.vm, LAS = '#17181a', KR = '#a3241c', SR = '#c9a13a',
    YS = '#4f9a4a', Z = 20.6;
  /* ön cam: iki parça, silecekler */
  const X = x0 + .3;
  for (const z of[19.55, 21, 22.45]) k(D, .12, 1.05, z == 21 ? .12: .16, X, 1.48, z);
  k(D, .12, .38, 3.1, X, 2.16, 21);
  bk(.07, .05, 2.9, X + .04, 1.0, 21, LAS);
  bk(.07, .05, 2.9, X + .04, 1.97, 21, LAS);
  for (const z of[20.28, 21.72]) {
    k(mCamI, .02, .94, 1.32, X, 1.48, z, 0, 0, 0, null, 0);
    bk(.015, .6, .02, X - .05, 1.32, z, LAS, 0, z < 21 ? .5: -.5)
  }
  /* gösterge masası: gövde ve eğik panel */
  k(v.ic, .03, .95, 3, x0 + .38, .5, 21);
  k(v.mt, .5, .74, 2.86, x0 + .66, .4, 21);
  bk(.06, .1, 2.86, x0 + .9, .07, 21, LAS);
  const th = .5, CX = x0 + .7, CY = .9,
    ko = (u, h) => [CX + u * Math.cos(th) + h * Math.sin(th), CY - u * Math.sin(th) + h * Math.cos(th)];
  bk(.62, .05, 2.88, CX, CY, 21, '#2f3a37', 0, 0, -th);
  bk(.5, .012, 1.42, ...ko(-.02, .028), Z, '#1b2220', 0, 0, -th);
  const g = (u, z, r, c, h = .012, hh = .034) => {const [x, y] = ko(u, hh); bs(r, r, h, x, y, z, c, 18, 0, -th)};
  /* üç büyük gösterge, ibreler ışıklı */
  for (const [z, a, r]of[[Z - .34, -.7, .1], [Z, .6, .125], [Z + .34, 1.5, .1]]) {
    g(-.1, z, r + .014, '#8f9290', .02);
    g(-.1, z, r, '#e9e2c4', .012, .045);
    for (let i = 0; i < 9; i++) {
      const b = -2.2 + i * .55, [x, y] = ko(-.1 - Math.cos(b) * r * .8, .053);
      bk(.008, .004, .008, x, y, z + Math.sin(b) * r * .8, i > 6 ? KR: LAS, 0, 0, -th)
    }
    const [x, y] = ko(-.1 - Math.cos(a) * r * .36, .056);
    kt(mt.isk, new THREE.BoxGeometry(r * .78, .005, .011),
      new THREE.Matrix4().makeRotationZ(-th).multiply(new THREE.Matrix4().makeRotationY(Math.atan2(Math.sin(a),
        Math.cos(a)))).setPosition(x,
        y, z + Math.sin(a) * r * .36),
      hx('#ff5a2a').multiplyScalar(1.6), null, 0)
  }
  /* ikaz lambaları ve düğmeler */
  [[YS, 2.6], [YS, 2.6], ['#ffb02a', 2.6], ['#7a2a22', .5], [YS, 2.6],
    ['#6a5a2a', .5], ['#ff3a22', 2.4]].forEach(([c,
    p], i) => {const [x, y] = ko(.08, .045); EM(.035, .02, .045, x, y, Z - .36 + i * .12, c, p)});
  for (let i = 0; i < 9; i++)
    g(.17, Z - .44 + i * .11, .02, [KR, '#d8d2c0', '#d8d2c0', SR, '#2a5a3a', '#d8d2c0', KR, '#d8d2c0', SR][i], .035,
      .05);
  /* gaz ve fren kolu: yarım ay yuva, topuzlu kol */
  for (const [z, e, c]of[[Z - .62, -.35, SR], [Z + .64, .3, KR]]) {
    const [x, y] = ko(.06, .03);
    bk(.34, .03, .09, x, y, z, '#8f9290', 0, 0, -th);
    bk(.3, .035, .02, x, y + .004, z, LAS, 0, 0, -th);
    bk(.022, .26, .022, x + Math.sin(-e) * .11, y + .13, z, '#b5b8b4', 0, 0, e);
    kt(mt.boya, new THREE.SphereGeometry(.042, 10, 8),
      new THREE.Matrix4().makeTranslation(x + Math.sin(-e) * .24, y + .26, z), hx(c))
  }
  /* sağ yarı: telsiz, evrak, termos */
  {
    const [x, y] = ko(-.08, .09);
    bk(.2, .13, .34, x, y, 21.62, '#3a4238', 0, 0, -th);
    bk(.02, .08, .2, x + .11, y + .02, 21.6, '#1b2220', 0, 0, -th);
    EM(.012, .025, .07, x + .12, y + .05, 21.62, '#ffb02a', 1.8);
    const [a, b] = ko(.1, .06);
    bk(.05, .045, .2, a, b, 21.62, LAS, .3, 0, -th);
    const [p, r] = ko(.06, .03);
    bk(.24, .01, .18, p, r, 22.0, '#d2c8a8', .2, 0, -th);
    bk(.24, .012, .17, p - .01, r + .008, 22.04, '#bdb18c', -.12, 0, -th);
    bs(.045, .045, .22, x0 + .56, 1.1, 22.24, '#3f5a4a', 12);
    bs(.04, .04, .05, x0 + .56, 1.23, 22.24, '#9a9c96', 12)
  }
  /* cam üstü şalter kutusu */
  bk(.16, .17, 1.5, x0 + .47, 2.12, Z, '#39443f');
  for (let i = 0; i <
    8; i++) {bk(.02, .05, .03, x0 + .56, 2.11, Z - .6 + i * .17, i % 3 ? '#d8d2c0': KR, 0, 0, i % 2 ? .5: -.5)}
  bk(.02, .24, .5, x0 + .5, 1.93, 21.75, '#2a2f2c', 0, 0, -.5);
  /* koltuk: ayak, minder, sırt; dur pedalı */
  bs(.19, .22, .04, x0 + 1.62, .06, Z, LAS, 14);
  bs(.045, .045, .3, x0 + 1.62, .22, Z, '#6d6f6b', 10);
  bk(.46, .1, .48, x0 + 1.62, .42, Z, '#3a2f2a');
  bk(.09, .52, .46, x0 + 1.88, .76, Z, '#3a2f2a', 0, 0, -.1);
  bk(.02, .4, .34, x0 + 1.94, .78, Z, '#5a4a3e', 0, 0, -.1);
  for (const q of[-.27, .27]) bk(.3, .045, .05, x0 + 1.68, .62, Z + q, LAS);
  bk(.16, .03, .26, x0 + 1.05, .12, Z, '#8f9290', 0, 0, .35);
  /* kuzey duvarı: şalter dolabı, yangın tüpü, ceket askısı */
  k(v.ic, 2.3, 2.2, .025, x0 + 1.5, 1.16, 19.5);
  k(v.mt, .8, 1.25, .18, x0 + 1.15, 1.42, 19.6);
  for (const q of[-.19, .19]) {
    bk(.34, 1.1, .012, x0 + 1.15 + q, 1.42, 19.696, '#59635c');
    bk(.03, .12, .025, x0 + 1.15 + q * .35, 1.42, 19.71, LAS)
  }
  for (const r of[0, 2.09, 4.18])
    bk(.13, .018, .006, x0 + .96 + Math.sin(r) * .036, 1.72 + Math.cos(r) * .036, 19.706, SR, 0, 0, -r);
  /* elektrik dolabı ve kabin bölmesi: üstü içeri girince saydamlaşır */
  const B = x0 + 2.72;
  k(v.mt, .52, .92, 1.4, B - .3, .5, 20.2);
  bk(.5, .03, 1.42, B - .3, .975, 20.2, '#59635c');
  for (let i = 0; i < 3; i++) bk(.014, .5, .34, B - .565, .55, 19.78 + i * .42, '#59635c');
  for (let i = 0; i < 4; i++) bk(.12, .05, .05, B - .35, 1.01, 19.75 + i * .16, i % 2 ? SR: LAS);
  k(v.ic, .07, 1.0, 1.46, B, .52, 20.21);
  k(A, .07, 1.32, 1.46, B, 1.68, 20.21, 0, 0, 0, gU);
  k(v.ic, .07, 1.0, .5, B, .52, 22.22);
  k(A, .07, 1.32, .5, B, 1.68, 22.22, 0, 0, 0, gU);
  k(A, .07, .3, 1.05, B, 2.2, 21.45, 0, 0, 0, gU);
  for (const z of[20.95, 21.96]) bk(.09, z < 21 ? 1.05: 1.05, .05, B, .55, z, SR);
  bs(.07, .07, .36, B + .12, .55, 20.1, KR, 12);
  bs(.025, .025, .09, B + .12, .77, 20.1, LAS, 8);
  bk(.14, .02, .02, B + .12, .8, 20.1, LAS);
  /* kabin ışığı */
  bk(.3, .05, .18, x0 + 1.5, 2.42, 20.6, '#55584f');
  EM(.24, .03, .12, x0 + 1.5, 2.39, 20.6, '#ffe0b0', 2);
  isik(x0 + 1.7, 20.9, 2, '#ffd39c', 3, 3.4);
  isik(x0 + 1.05, Z, 1.25, '#ffb060', .9, 1.5);
  /* dışı: farlar, tampon, çeki kancası */
  for (const z of[20.2, 21.8]) {
    bs(.16, .16, .1, x0 + .18, .62, z, '#8f9290', 16, 0, PI / 2);
    ET(.115, x0 + .12, .62, z, '#fff0c8', 4)
  }
  for (const z of[19.75, 22.25]) EM(.03, .07, .12, x0 + .22, .62, z, '#ff3a22', 2);
  k(mt.dem, .3, .16, 2.7, x0 + .1, -.02, 21);
  k(mt.dem, .5, .12, .16, x0 - .1, -.2, 21);
  isik(x0 - 2, 21, 1, '#ffe6b0', 3.4, 6)
}
/* bir vagon: metroda duranlar ve yolculuktaki tren aynı parçadan */
function metroVagon(Y, x0, n, i, vag, yol, kb, son) {
  const {k, s, bk, mt, PI, mk} = Y, cam = [];
  const u = {value: 0}, f = (b, c, o) => {
    const m = mk(b, c, o);
    m.onBeforeCompile = q => {
      q.uniforms.uVg = u;
      q.fragmentShader = 'uniform float uVg;\n' +
        q.fragmentShader.replace('#include <clipping_planes_fragment>',
          '#include <clipping_planes_fragment>\n{float n=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));if(n*.98+.01<uVg)discard;}')
    };
    m.customProgramCacheKey = () => 'vagon';
    return m
  }, C = [[.3, .5, .44], [.66, .52, .36], [.44, .52, .56], [.56, .4, .32]][i],
    C2 = [[.46, .37, .12], [.3, .2, .14], [.17, .22, .25], [.24, .15, .12]][i], gU = {i: 'v' + x0, x: x0 + n / 2},
    A = f(mRust, C), TV = f(mRust, C.map(v => v * .42)), B = f(mRust, C2), D = mk(mRust, C), D2 = mk(mRust, C2),
    CM2 = f(mRust, [.1, .12, .12], {metalness: .4, roughness: .25, map: null, normalMap: null}), x1 = x0 + n,
    W = n - .5, cx0 = x0 + n / 2, kapi = x => [3, 4, 9, 10].includes(x);
  vag.push({x0, x1, u});
  bk(W, .05, 3.3, cx0, .0, 21, '#4a3a2a');
  k(mt.dem, W, .42, 2.9, cx0, -.24, 21, 0, 0, 0, null, 0);
  for (const q of[2.2, n - 2.2]) {
    for (const a of[-.55, .55])
      for (const z of[-.72, .72]) s(mt.dem, .32, .32, .14, x0 + q + a, -.36, 21 + z, 16, PI / 2);
    k(mt.dem, 2, .16, 1.9, x0 + q, -.3, 21)
  }
  /* yan duvarlar: alt gövde hep durur, üstü ve tavan içeri girince saydamlaşır */
  for (const [z, g]of[[19.42, 0], [22.58, 1]]) {
    for (let j = 0; j < n; j++) {
      if (kapi(j)) {
        if (j == 3 || j == 9) k(g ? A: D, 2, .34, .12, x0 + j + 1, 2.16, z, 0, 0, 0, gU);
        continue
      }
      const X = x0 + j + .5, w = j == 0 || j == n - 1 ? .75: 1, ox = j == 0 ? .125: j == n - 1 ? -.125: 0;
      k(D, w, .72, .12, X + ox, .4, z);
      k(D2, w, .2, .13, X + ox, .86, z);
      const pn = j % 2 == 1 || j == 6;
      if (g) {
        k(A, w, .3, .12, X + ox, 1.09, z, 0, 0, 0, gU);
        k(A, w, .4, .12, X + ox, 2.13, z, 0, 0, 0, gU);
        if (pn) k(CM2, w - .12, .7, .05, X + ox, 1.58, z, 0, 0, 0, gU);
          else k(A, w, .7, .12, X + ox, 1.58, z, 0, 0, 0, gU);
        k(B, w, .07, .14, X + ox, 1.96, z, 0, 0, 0, gU)
      } else {
        k(D, w, .3, .12, X + ox, 1.09, z);
        k(D, w, .4, .12, X + ox, 2.13, z);
        if (pn) yol ? cam.push([X + ox, 1.58, z, w - .12]): k(mk0(Y), w - .12, .7, .05, X + ox, 1.58, z);
          else k(D, w, .7, .12, X + ox, 1.58, z)
      }
    }
    for (const j of[3, 5, 9, 11]) k(g ? B: D2, .09, 2, .17, x0 + j, 1.25, z, 0, 0, 0, g ? gU: null)
  }
  for (const [x, g]of[[x0 + .3, 0], [x1 - .3, 1]]) {
    if (kb && !g) continue;
    if (!yol && !(g && son)) {
      /* körüğe açılan geniş geçit */
      if (1) {
        k(D, .12, .95, .7, x, .5, 19.76);
        k(D, .12, .95, .7, x, .5, 22.24);
        k(g ? A: D, .12, 1.35, .62, x, 1.65, 19.8, 0, 0, 0, g ? gU: null);
        k(g ? A: D, .12, 1.35, .62, x, 1.65, 22.2, 0, 0, 0, g ? gU: null);
        k(g ? A: D, .12, .3, 1.9, x, 2.18, 21, 0, 0, 0, g ? gU: null);
        for (const q of[-1, 1]) k(g ? B: D2, .15, 2.05, .06, x, 1.03, 21 + q * .91, 0, 0, 0, g ? gU: null)
      }
      continue
    }
    k(D, .12, .95, 3.1, x, .5, 21);
    k(g ? A: D, .12, 1.35, .9, x, 1.65, 19.95, 0, 0, 0, g ? gU: null);
    k(g ? A: D, .12, 1.35, .9, x, 1.65, 22.05, 0, 0, 0, g ? gU: null);
    k(g ? A: D, .12, .4, 1.4, x, 2.13, 21, 0, 0, 0, g ? gU: null)
  }
  for (const [z, y, r, w]of[[21, 2.5, 0, 1.5], [20.02, 2.42, .2, .95], [21.98, 2.42, -.2, .95]])
    k(TV, W, .07, w, cx0, y, z, 0, -r, 0, gU, 0);
  for (let j = 1; j < n; j += 2) k(B, .06, .05, 3.2, x0 + j + .5, 2.55, 21, 0, 0, 0, gU, 0);
  for (const q of[3, 8, 12]) k(TV, .9, .2, .8, x0 + q, 2.66, 21, 0, 0, 0, gU, 0);
  /* kapı rampaları: vagona menteşeli sac, kalkarken yukarı katlanır */
  if (!yol) for (const j of[3, 9]) for (const d of[-1, 1]) {
    const X = x0 + j + 1, z = 21 + d * 2.36;
    k(mt.dem, 1.9, .05, 1.5, X, .012, z);
    for (let q = 0; q < 6; q++) bk(1.8, .012, .03, X, .044, z - .6 + q * .24, '#6d706c');
    for (const q of[-.95, .95]) bk(.05, .07, 1.5, X + q, .04, z, '#b3913a');
    for (let q = 0; q < 9; q++)
      bk(.2, .014, .1, X - .86 + q * .215, .045, 21 + d * 3.04, q % 2 ? '#17181a': '#c79a2e');
    for (const q of[-.7, 0, .7]) Y.bs(.045, .045, .3, X + q, .04, 21 + d * 1.64, '#8f9290', 10, 0, PI / 2)
  }
  /* önceki vagona körük: kauçuk kıvrımlar, sac zemin, altında çeki demiri */
  if (!yol && !kb) {
    const a = x0 - 3 + (-.24), L = 3.48, KA = '#1f2122', KB = '#2c2e2e',
      R = f(mRust, [.16, .17, .17], {map: null, normalMap: null, roughness: .9}), N = 22;
    for (let q = 0; q < N; q++) {
      const X = a + (q + .5) * L / N, o = q % 2 ? .05: 0, w = L / N + .004;
      bk(w, 2.12, .09, X, 1.08, 20.02 - o, o ? KA: KB);
      bk(w, .86, .09, X, .45, 21.98 + o, o ? KA: KB);
      k(R, w, 1.26, .09, X, 1.51, 21.98 + o, 0, 0, 0, gU);
      k(R, w, .08, 2.05, X, 2.2 + o, 21, 0, 0, 0, gU, 0)
    }
    k(mt.dem, L, .05, 1.9, a + L / 2, .012, 21);
    for (const q of[.55, L - .55]) bk(.05, .014, 1.86, a + q, .045, 21, '#b3913a');
    bk(L - 1.2, .012, 1.5, a + L / 2, .042, 21, '#4a4d4b');
    bs2(a + L / 2)
  }
  function bs2(X) {
    k(mt.dem, 3.6, .12, .16, X, -.3, 21);
    k(mt.pas, .5, .26, .34, X, -.3, 21);
    for (const z of[20.55, 21.45]) Y.bs(.035, .035, 3.5, X, -.24, z, '#17181a', 8, 0, PI / 2)
  }
  vagonIc(Y, x0, n, kb);
  if (kb) vagonKabin(Y, x0, D, A, gU);
  return cam
}

/* ---- vagonlar, güney peronu, odaların içi ---- */
function metroGuney(Y) {
  const {k, s, bk, bs, koy, EM, ET, tb, afis, lamba, cplak, flor, ates, isik, ip, bez, camasir, blkR2, varil, mt, rn,
    rr, PI, BEZ, LB, mk} = Y,
    SAR = '#ffb665', MOR = '#b06cff';
  mAn.vag = [];
  VAG.forEach(([x0, n], i) => metroVagon(Y, x0, n, 0, mAn.vag, 0, !i, i == VAG.length - 1));
  const VT = VAG.map(v => ['SON DURAK · HAT 1', v[0]]);
  for (const [t, x]of VT) tb(t, t.length > 12 ? 2.9: 1.7, .36, x + 7, 1.14, 22.67, 0, {t: 'ask'});
  /* kışla */

  /* ---- güney peronu ---- */
  for (const x of[9, 17, 26, 35, 44, 60]) lamba(x, 28.6, 2.9, {p: 5, yk: 6});
  for (const x of[69, 77]) lamba(x, 28.6, 2.9, {p: 5, yk: 6, gr: 'jen'});
  /* kamp ateşi: tuğla çember, çevresinde oturanlar */
  const FX = 29.5, FZ = 28.6;
  for (let i = 0; i < 13; i++) {
    const a = i / 13 * 2 * PI;
    bk(.26, .16, .16, FX + Math.sin(a) * .55, .08, FZ + Math.cos(a) * .55, i % 3 ? '#7d4a3a': '#5f3a2e', a)
  }
  for (let i = 0; i < 5; i++)
    bs(.05, .06, .6, FX + Math.sin(i * 1.25) * .1, .16, FZ + Math.cos(i * 1.25) * .1, '#2e2118', 7, 1.2, i * 1.25);
  bs(.018, .018, 1.5, FX - .7, .6, FZ, '#3a3f40', 6, 0, .42);
  bs(.018, .018, 1.5, FX + .7, .6, FZ, '#3a3f40', 6, 0, -.42);
  bs(.02, .02, 1.4, FX, 1.2, FZ, '#3a3f40', 6, 0, PI / 2);
  bs(.16, .13, .2, FX, .78, FZ, '#26282a', 14);
  bk(.01, .3, .01, FX, 1.03, FZ, '#3a3f40');
  ates(FX, FZ, .12, 8, 9);
  blkR2(29, 28);
  for (const [a, x, z, r]of[['tabure', 29.35, 30.4, 0], ['log', FX - .1, 31.1, .05], ['tabure', 28.0, 27.9, 0],
    ['tabure', 27.9, 29.3, 0], ['tabure', 31.0, 29.4, 0], ['crateW', 31.2, 27.7, .6], ['tabure', 29.6, 26.9, 0]])
    koy(a, x, 0, z, r, a == 'log' ? .7: 1);
  blkR2(31, 27);
  /* oyun masası, okuma köşesi, berber */
  koy('mMasa', 12.6, 0, 27.2, PI / 2);
  koy('sofra2', 12.6, 0, 27.2, .4);
  koy('mSira', 11.9, 0, 27.2, PI / 2);
  koy('mSira', 13.3, 0, 27.2, PI / 2);
  blkR2(12, 26, 1, 2);
  koy('mYuvarlak', 17.4, 0, 31, 0);
  koy('sofra0', 17.4, 0, 31, 1);
  koy('mSandalye', 16.6, 0, 31, PI / 2);
  koy('mSandalye', 18.2, 0, 31, -PI / 2);
  blkR2(17, 30);
  ET(.02, 17.4, .83, 31, '#ffcf7a', 6);
  isik(17.4, 31, 1.2, '#ff9a42', 1.3, 2.8, 1);
  koy('bankM', 6.5, 0, 25.4, 0);
  blkR2(6, 25);
  koy('bankM', 46.6, 0, 25.4, 0);
  blkR2(46, 25, 2, 1);
  koy('bankM', 63.7, 0, 25.4, 0);
  blkR2(63, 25, 2, 1);
  /* pano: görev ve duyurular */
  /* batı duvarında, karargâhın önünde */
  k(mt.thK, .08, 1.4, 2.5, 3.06, 1.5, 13);
  for (const q of[-1.26, 1.26]) k(mt.thK, .12, 1.5, .09, 3.08, 1.5, 13 + q);
  k(mt.thK, .14, .09, 2.64, 3.09, 2.24, 13);
  tb('DUYURULAR', 2.1, .24, 3.12, 2.06, 13, PI / 2, {t: 'tahta'});
  for (let i = 0; i < 11; i++)
    tb(['ARANIYOR', 'YARDIM', 'SATILIK', 'KAYIP', 'İŞ VAR'][i % 5], rr(.3, .42), rr(.26, .4), 3.12,
      1.66 - (i / 6 | 0) * .45 + rr(-.05, .05), 13.95 - i % 6 * .39 + rr(-.04, .04), PI / 2,
      {t: 'kagit', s: .24, y: .2, rz: rr(-.12, .12), f: (g, W, H) => {
    g.fillStyle = '#5a4a3a88';
    for (let j = 0; j < 4; j++) g.fillRect(W * .14, H * (.42 + j * .13), W * rr(.4, .72), 2)
  }});
  lamba(4.3, 13, 2.5, {p: 4, yk: 5});
  lamba(22.4, 26, 2.5, {p: 3.4, yk: 5});
  /* çocuk köşesi */
  for (let i = 0; i < 4; i++) koy('yerOyuncak' + i % 3, 44 + i * .9, 0, 30.6 + i % 2 * .8, i);
  bk(2.6, .02, 1.7, 45, .012, 31, '#5a3f4a');
  koy('oyKutu0', 43.4, 0, 32.2, .2);
  blkR2(43, 32);
  /* tünel ağzındaki yer yatakları, çamaşır */
  koy('yerYatak0', 9.9, 0, 29.3, .1);
  koy('yerYatak1', 10.2, 0, 30.9, -.05);
  camasir(55, 30.4, 61.5, 30.4, 2.5, 7);
  for (const x of[55, 61.5]) bk(.07, 2.6, .07, x, 1.3, 30.4, '#3a2c1e');
  varil(58.4, 28.2);
  for (const [a, x, z, r]of[['mil', 67.4, 25.4, .1], ['mil', 68.4, 25.5, -.1], ['muhYig', 72.4, 25.5, .2],
    ['bombaS', 75.8, 25.6, 0], ['barrelB', 79.6, 26.5, 0], ['barrelB', 79.7, 27.4, 1], ['crate', 8.6, 32.4, .2],
    ['crateW', 4.6, 31.6, .4], ['barrelB', 4.4, 30.4, 0], ['box', 19.6, 32.4, .6], ['crateP', 40.4, 32.4, .3],
    ['bin', 34.6, 32.4, 0], ['jerry', 64.2, 32.4, .4], ['gen', 63.3, 32.4, .2], ['tire', 4.6, 26.4, 0],
    ['odunY', 32.4, 31.2, .3], ['crate', 26.4, 32.3, .4]]) {koy(a, x, 0, z, r); blkR2(Math.floor(x), Math.floor(z))}
  koy('suTank', 36.6, 0, 26.4, .3);
  blkR2(36, 26);
  koy('kovaM', 37.7, 0, 27);
  for (const [x, z]of[[7, 28.5], [7.6, 30]]) koy('yerYatak' + (z | 0) % 2, x, 0, z, .2);
  /* kapı üstü tabelaları: odaların kuzey yüzü görünmez, peronda ayaklı durur */
  for (const [t, x, m]of[['REVİR', 9.4, 'mavi'],
    ['KOĞUŞ', 27.3, 'ask'], ['HAMAM · ÇAMAŞIR', 43.2, 'mavi'],
    ['AİLELER', 56.5, 'tahta']]) {const w = t.length > 8 ? 2: 1.3; tb(t, w, .38, x, 2.72, 33.05, 0, {t: m})}
  /* oda ışıkları */
  for (const [x, z, c, p]of[[9, 37, BEYZ, 4], [15, 37, BEYZ, 3.6], [26, 35.6, SAR, 3],
    [35, 37.6, SAR, 3], [30.4, 39.4, SAR, 2.6], [45, 35, BEYZ, 2.6], [45, 39.5, BEYZ, 2.6], [53.5, 37, SAR, 3.2],
    [58.6, 37, SAR, 3.2]])
    c == BEYZ ? flor(x, z, 2.3, c, p, 6): cplak(x, z, 2.2, c, p, 5.5);
}
let camM = null;
const mk0 = Y =>
  camM || (camM = Y.mk(mRust, [.1, .12, .12], {metalness: .4, roughness: .25, map: null, normalMap: null}));
