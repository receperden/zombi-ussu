/* KONU: Deney tüpleri ve içindeki deneyler, iskelet, kemik ve kese modelleri */
const SGC = {};
/* tüplerin sıvısı: yarı saydam, içindeki görünsün */
function sgSivi(c) {
  const m = MS({color: hx(c), transparent: true, opacity: .4, roughness: .12, depthWrite: false, emissive: hx(c), emissiveIntensity: .1});
  bakM(m);
  MATS.add(m);
  return m
}
function sgModel2() {
  const BEY = '#d5d9d4', GRI = '#8d9794', KOY = '#3b4342', CEL = '#a9b2b0', KEM = '#cfc4a4', KE2 = '#b3a684';
  /* iki nokta arasında kol, bacak, kemik */
  const dal = (q, a, b, r0, r1, c, n = 7) => {
    const x = b[0] - a[0], y = b[1] - a[1], z = b[2] - a[2], L = Math.hypot(x, y, z), rx = Math.atan2(Math.hypot(x, z), y), ry = Math.atan2(x, z),
      m = 3;
    /* q.s kendi ekseninde dönemez: kısa toplarla örülür */
    const k = Math.max(m, Math.ceil(L / (Math.max(r0, r1) * 1.1)));
    if (n < 0) return q.k(r0 * 2, L, r0 * 2, a[0] + x / 2, a[1] + y / 2, a[2] + z / 2, c, ry, rx);
    for (let i = 0; i <= k; i++) {const t = i / k; q.t(lerp(r0, r1, t), a[0] + x * t, a[1] + y * t, a[2] + z * t, c, 1, 7, 5)}
  };
  const tup = (ad, sv, ic) => {
    yap(ad, q => {
      q.s(.44, .5, .3, 0, .15, 0, KOY, 18);
      q.s(.42, .42, .06, 0, .33, 0, CEL, 18);
      q.s(.42, .42, .24, 0, 1.68, 0, KOY, 18);
      q.s(.3, .38, .1, 0, 1.84, 0, CEL, 18);
      for (const a of[2.35, 3.9, 5.5]) q.k(.035, 1.24, .035, Math.sin(a) * .4, .96, Math.cos(a) * .4, CEL, a);
      q.k(.26, .16, .08, 0, .2, .46, GRI);
      q.k(.1, .05, .02, -.04, .22, .505, '#6fd08c');
      q.s(.05, .05, .5, .2, 1.95, -.1, GRI, 8, .5);
      /* deney tüpü doldursun diye biraz büyütülür */
      const B = 1.22, Y = y => .95 + (y - .95) * 1.06;
      ic({...q, k: (w, h, d, x, y, z, ...o) => q.k(w * B, h * 1.1, d * B, x * B, Y(y), z * B, ...o), t: (r, x, y, z, ...o) => q.t(r * B, x * B, Y(y), z * B, ...o)})
    });
    LIB[ad].push(geoM(new THREE.CylinderGeometry(.37, .37, 1.22, 18, 1, true).translate(0, .96, 0), SGC[sv] = SGC[sv] || sgSivi(sv), {cast: 0}))
  };
  /* 0: büzülmüş insansı deney */
  tup('sgTup0', '#5fbf7a', q => {
    const E = '#ffd0b4', E2 = '#d08a74';
    q.t(.17, 0, 1.24, .05, E, 1.08, 12, 9);
    q.t(.1, 0, 1.13, .13, E, .9);
    for (const s of[-1, 1]) q.t(.032, s * .065, 1.2, .2, '#1a1414');
    for (const [x, y, z, r]of[[0, 1.04, -.02, .1], [0, .92, -.05, .125], [0, .8, -.04, .13], [0, .7, .02, .12]]) q.t(r, x, y, z, E);
    for (let i = 0; i < 6; i++) q.t(.028, 0, 1.08 - i * .075, -.13 - Math.sin(i / 5 * 3) * .03, E2);
    for (const s of[-1, 1]) {
      dal(q, [s * .12, 1, .02], [s * .17, .84, .14], .042, .036, E);
      dal(q, [s * .17, .84, .14], [s * .05, .99, .21], .036, .028, E);
      dal(q, [s * .08, .7, .04], [s * .13, .86, .22], .06, .046, E);
      dal(q, [s * .13, .86, .22], [s * .08, .6, .2], .044, .032, E)
    }
    dal(q, [.02, .82, .1], [.1, .5, .05], .018, .018, '#8f3a34');
    dal(q, [.1, .5, .05], [0, .37, 0], .018, .018, '#8f3a34')
  });
  /* 1: belden kesik, hortumlara bağlı gövde */
  tup('sgTup1', '#7fae4a', q => {
    const E = '#c9dca0', E2 = '#7a2a22';
    q.t(.125, 0, 1.38, .05, E, 1.15, 12, 9);
    q.k(.13, .035, .05, 0, 1.3, .14, '#2a1412');
    for (const s of[-1, 1]) q.t(.026, s * .05, 1.41, .155, '#e8e0a0');
    q.t(.06, 0, 1.23, .01, E);
    q.k(.34, .16, .19, 0, 1.12, 0, E);
    q.k(.28, .2, .17, 0, .95, 0, E);
    for (let i = 0; i < 4; i++) q.k(.24, .018, .02, 0, 1.12 - i * .06, .1, KEM);
    q.k(.05, .24, .02, 0, 1.03, .104, E2);
    for (const s of[-1, 1]) {
      dal(q, [s * .19, 1.16, 0], [s * .25, .92, .03], .048, .04, E);
      dal(q, [s * .25, .92, .03], [s * .2, .68, .1], .038, .028, E);
      for (let i = 0; i < 3; i++) q.k(.012, .1, .012, s * (.17 + i * .025), .6, .11, E)
    }
    q.t(.12, 0, .84, 0, E2, .5);
    for (const [x, z, r]of[[-.05, .02, .022], [.04, -.03, .026], [.01, .06, .018]]) dal(q, [x, .84, z], [x * 2.2, .5, z * 1.6], r, r * .6, E2);
    for (let i = 0; i < 4; i++) q.t(.022, 0, .8 - i * .05, -.03, KEM);
    for (const s of[-1, 1]) dal(q, [s * .08, 1.2, -.08], [s * .18, 1.58, -.1], .013, .013, KOY)
  });
  /* 2: çok gözlü, dokungaçlı kütle */
  tup('sgTup2', '#b08a3a', q => {
    const E = '#d8706a', E2 = '#ffb498';
    for (const [x, y, z, r]of[[0, 1.1, 0, .2], [-.11, 1.24, .04, .13], [.12, 1.22, -.02, .14], [.08, .95, .07, .13], [-.1, .96, -.04, .14], [0, 1.34, .02, .1]])
      q.t(r, x, y, z, r > .15 ? E: E2, 1, 11, 8);
    for (const [x, y, z, r]of[[-.03, 1.13, .19, .05], [.12, 1.27, .115, .034], [-.15, 1.27, .15, .036], [.12, .98, .185, .03], [-.13, 1.01, .11, .026]]) {
      q.t(r, x, y, z, '#ece4c4');
      q.t(r * .55, x * 1.03, y, z + r * .68, '#16100c')
    }
    for (let i = 0; i < 6; i++) {
      const a = i * 1.05 + .3, s = Math.sin(a), c = Math.cos(a);
      dal(q, [s * .11, .94, c * .11], [s * .21, .7, c * .21], .04, .026, E);
      dal(q, [s * .21, .7, c * .21], [s * .12, .45 + i % 3 * .05, c * .2], .026, .012, E)
    }
  });
  /* ---- kalıntılar ---- */
  const kafa = (q, x, y, z, s = 1) => {
    q.t(.1 * s, x, y, z, KEM, 1.02, 11, 8);
    q.k(.115 * s, .08 * s, .1 * s, x, y - .07 * s, z + .05 * s, KE2);
    for (const k of[-1, 1]) q.t(.027 * s, x + k * .038 * s, y - .012 * s, z + .085 * s, '#17120e');
    q.k(.018 * s, .03 * s, .02 * s, x, y - .05 * s, z + .097 * s, '#17120e');
    q.k(.07 * s, .012 * s, .01 * s, x, y - .09 * s, z + .103 * s, '#3a3024')
  }, gog = (q, y0, z0, yat) => {
    /* göğüs kafesi: her kaburga üç parça */
    for (let i = 0; i < 5; i++) for (const s of[-1, 1]) {
      const w = .13 + Math.sin((i + 1) * .55) * .035, y = yat ? .13: y0 - i * .07, z = yat ? z0 + i * .075: z0;
      if (yat) {q.k(w, .018, .022, s * w * .5, .2, z, KEM, 0, 0, -s * .3); q.k(.02, .15, .022, s * w, .115, z, KE2)}
        else {q.k(w, .02, .02, s * w * .5, y, z - .06, KEM); q.k(.02, .02, .15, s * w, y - .015, z + .01, KEM); q.k(w * .75, .018, .02, s * w * .62, y - .03, z + .085, KE2)}
    }
  };
  /* oturan iskelet: sırtı -z yönünde */
  yap('sgKemO', q => {
    for (let i = 0; i < 9; i++) q.k(.05, .05, .05, 0, .12 + i * .068, -.12 + Math.sin(i * .35) * .02, KE2);
    gog(q, .64, -.04);
    q.k(.24, .09, .13, 0, .1, -.08, KEM);
    q.k(.34, .025, .03, 0, .69, -.06, KEM);
    kafa(q, .03, .8, .02);
    for (const s of[-1, 1]) {
      dal(q, [s * .1, .1, -.04], [s * .17, .36, .28], .022, .02, KEM, -1);
      dal(q, [s * .17, .36, .28], [s * .15, .03, .5], .018, .016, KEM, -1);
      q.k(.06, .03, .15, s * .15, .025, .56, KE2);
      dal(q, [s * .17, .68, -.06], [s * .27, .4, .02], .017, .016, KEM, -1);
      dal(q, [s * .27, .4, .02], [s * .24, .08, .2], .014, .013, KEM, -1);
      q.k(.05, .015, .08, s * .24, .03, .25, KE2)
    }
    /* yırtık gömlek ve bilek zinciri */
    q.k(.3, .16, .2, 0, .2, -.06, '#8a5a34', .1);
    q.s(.03, .03, .03, .24, .1, .19, '#4a4f50', 8);
    for (let i = 0; i < 7; i++) q.k(.035, .014, .02, .29 + i * .036, .016, .16 - i * .05, '#5a5f60', i % 2 * 1.2 + .8)
  });
  /* yerde yatan iskelet */
  yap('sgKemY', q => {
    for (let i = 0; i < 9; i++) q.k(.045, .04, .05, Math.sin(i * .6) * .02, .05, -.36 + i * .075, KE2);
    gog(q, 0, -.3, 1);
    q.k(.25, .1, .12, .01, .06, .34, KEM);
    kafa(q, .06, .1, -.56);
    for (const [a, b, r]of[[[-.09, .05, .38], [-.19, .06, .74], .023], [[-.19, .06, .74], [-.1, .03, 1.06], .018], [[.1, .05, .38], [.26, .05, .7], .023],
      [[.26, .05, .7], [.42, .03, .96], .018], [[-.17, .1, -.32], [-.38, .04, -.1], .018], [[-.38, .04, -.1], [-.3, .03, .16], .014],
      [[.17, .1, -.32], [.36, .04, -.52], .018], [[.36, .04, -.52], [.56, .03, -.64], .014]]) dal(q, a, b, r, r, KEM, -1);
    q.k(.3, .06, .22, 0, .06, .3, '#4f5a66', .15)
  });
  /* dağılmış kemikler */
  yap('sgKemP', q => {
    for (let i = 0; i < 9; i++) {
      const a = i * 2.4, r = .06 + i * .032, x = Math.sin(a) * r, z = Math.cos(a) * r, L = .14 + i % 3 * .07, y = .03 + (i < 3 ? .035: 0);
      q.k(L, .024, .026, x, y, z, i % 2 ? KEM: KE2, a * 1.7);
      for (const s of[-1, 1]) q.t(.022, x + Math.cos(a * 1.7) * L / 2 * s, y, z - Math.sin(a * 1.7) * L / 2 * s, KEM, 1, 6, 4)
    }
    kafa(q, -.13, .1, .1, .95)
  });
  yap('sgKemK', q => {
    kafa(q, 0, .11, 0);
    q.k(.2, .024, .026, .19, .02, .05, KE2, .7);
    q.k(.15, .02, .022, -.17, .02, .08, KEM, 2.2)
  });
  /* ---- şişman zombinin kesesi ve yerde bıraktığı irin ---- */
  yap('sgKese', q => {
    q.t(.17, 0, 0, 0, '#a08a3c', .92, 11, 8);
    for (const [x, y, z, r]of[[.1, .08, .06, .08], [-.11, .04, .05, .075], [.02, -.1, .1, .07], [-.04, .1, -.1, .08]]) q.t(r, x, y, z, '#b39a3e', 1, 8, 6);
    for (let i = 0; i < 5; i++) q.k(.02, .2, .02, Math.sin(i * 1.3) * .15, 0, Math.cos(i * 1.3) * .15, '#7a2420', i, .3);
    q.k(.05, .14, .04, .03, .18, 0, '#7a2a22', 0, .3, .3)
  });
  yap('sgIrin', q => {
    q.s(.34, .4, .012, 0, .006, 0, '#76802a', 14);
    for (let i = 0; i < 8; i++) {
      const a = i * .8 + .2, r = .36 + i % 3 * .1, b = .08 + i % 3 * .045;
      q.s(b, b * 1.2, .01, Math.sin(a) * r, .005, Math.cos(a) * r, i % 2 ? '#76802a': '#5f6a22', 9)
    }
    for (let i = 0; i < 4; i++) q.t(.05, Math.sin(i * 1.7) * .16, .012, Math.cos(i * 1.7) * .16, '#a3a83e', .4, 7, 5)
  })
}
