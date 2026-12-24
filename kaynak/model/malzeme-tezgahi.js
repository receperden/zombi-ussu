/* KONU: Malzeme tezgâhının modeli */
/* ==== malzeme tezgahı: iki kare; solda kütük ve kalas, ortada ip ve kumaş, sağda ocak ve mengene ==== */
{
  const {ub, fu, fu2, wm, plainT} = EVM, G2 = (l, m, o) => geoM(merge(l), m, o), PI = Math.PI, rn = TOH(717),
    mm = (c, r = .5, m = .55) => MS({map: plainT, color: hx(c), roughness: r, metalness: m}), Y = .78,
    sil = (r1, r2, h, x, y, z, rx = 0, rz = 0, n = 18) =>
      [new THREE.CylinderGeometry(r1, r2, h, n),
        new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, 0, rz)).setPosition(x, y, z)],
    hal = (R0, r, x, y, z, rx = PI / 2, ry = 0, a = 6.283) =>
      [new THREE.TorusGeometry(R0, r, 7, 24, a),
        new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, 0)).setPosition(x, y, z)],
    ucT = ctex(cv2(256, 256, g => {
    g.fillStyle = '#b98a55';
    g.fillRect(0, 0, 256, 256);
    for (let r = 122; r > 4; r -= 5 + rn() * 4) {
      g.strokeStyle = rn() < .5 ? '#8a5c30': '#a4733f';
      g.lineWidth = 1.5 + rn() * 2;
      g.beginPath();
      for (let a = 0; a < 6.4; a += .2)
        g.lineTo(128 + Math.cos(a) * (r + Math.sin(a * 3) * 3), 128 + Math.sin(a) * (r + Math.sin(a * 2 + 1) * 3));
      g.stroke()
    }
    g.strokeStyle = '#5f3d1f';
    g.lineWidth = 2.5;
    for (let i = 0; i < 7; i++) {
      const a = i * .9;
      g.beginPath();
      g.moveTo(128 + Math.cos(a) * 14, 128 + Math.sin(a) * 14);
      g.lineTo(128 + Math.cos(a + .08) * (60 + rn() * 55), 128 + Math.sin(a + .08) * (60 + rn() * 55));
      g.stroke()
    }
    g.strokeStyle = '#4a3018';
    g.lineWidth = 9;
    g.beginPath();
    g.arc(128, 128, 123, 0, 7);
    g.stroke()
  })), ucM = MS({map: ucT, roughness: .95}),
    uc = (r, x, y, z, ry) =>
      [new THREE.CircleGeometry(r, 20), new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z)],
    cel = mm('#5c6468', .45, .6), kro = mm('#b0b5b4', .33, .8), kul = MS({map: ctex(cv2(128, 128, g => {
    g.fillStyle = '#2a0d05';
    g.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 170; i++) {
      g.fillStyle = ['#ff7a1c', '#ffb340', '#d63c0c', '#5c1605', '#1a0a06'][rn() * 5 | 0];
      g.beginPath();
      g.arc(rn() * 128, rn() * 128, 3 + rn() * 7, 0, 7);
      g.fill()
    }
  })), color: hx('#444444'), roughness: 1});
  kul.emissive = hx('#ffffff');
  kul.emissiveMap = kul.map;
  kul.emissiveIntensity = 1.5;
  const isik = ctex(cv2(128, 128, g => {
    const q = g.createRadialGradient(64, 64, 6, 64, 64, 62);
    q.addColorStop(0, '#ff8a34');
    q.addColorStop(.5, '#5a2408');
    q.addColorStop(1, '#000');
    g.fillStyle = q;
    g.fillRect(0, 0, 128, 128)
  })), top = wm(1.22, .95, .68), acik = wm(2.3, 1.75, 1.15), KX = -.6, KZ = .02, KY = Y + .155;
  const L = LIB.malz = [ /* kalın tabla, ayaklar, alt raf */ G2([0, 1, 2, 3, 4].map(i =>
    ub(1.96, .075, .178, 0, .7425 + (i % 2) * .002, -.35 + i * .18, 0, 0, 0, 1)),
    top),
    G2([...[-1, 0, 1].flatMap(a => [-1, 1].map(b => ub(.1, .7, .1, a * .88, .35, .01 + b * .34))),
      ...[-1, 1].map(b => ub(1.9, .1, .045, 0, .65, .01 + b * .385, 0, 0, 0, 1)),
      ...[-1, 0, 1].map(a => ub(.07, .08, .62, a * .88, .2, .01)),
      ...[-1, 1].map(a => ub(.045, .1, .7, a * .955, .65, .01)), ub(.62, .05, .035, -.44, .42, -.33, 0, 0, .62, 1),
      ub(.62, .05, .035, .44, .42, -.33, 0, 0, -.62, 1)],
      fu2),
    G2([0, 1, 2, 3].map(i => ub(1.82, .03, .155, 0, .255, -.24 + i * .165, 0, 0, 0, 1)), fu),
    /* arka takım tahtası */
    G2([0, 1, 2].map(i => ub(1.8, .155, .025, 0, 1.0 + i * .163, -.4, 0, 0, 0, 1)), wm(.95, .74, .55)),
    G2([...[-.9, 0, .9].map(x => ub(.055, .66, .05, x, 1.09, -.425)), ub(1.9, .035, .1, 0, 1.425, -.4, 0, 0, 0, 1)],
      fu2),
    /* kütük: kabuk ve kesik uçlar, takozlar */
    G2([sil(.12, .128, .62, KX, KY, KZ, 0, PI / 2),
      sil(.075, .08, .5, -.5, .35, .17, 0, PI / 2), sil(.07, .075, .52, -.52, .345, .01, 0, PI / 2),
      sil(.068, .072, .48, -.5, .47, .09, 0, PI / 2)],
      mBark),
    G2([uc(.128, KX + .3105, KY, KZ, PI / 2), uc(.12, KX - .3105, KY, KZ, -PI / 2),
      ...[[.08, .0, -.5, .35, .17, .25], [.075, .0, -.52, .345, .01, .26],
        [.072, .0, -.5, .47, .09, .24]].flatMap(([r, _, x, y, z, h]) =>
        [uc(r, x + h + .0006, y, z, PI / 2), uc(r * .94, x - h - .0006, y, z, -PI / 2)])],
      ucM),
    G2([...[-.78, -.42].flatMap(x =>
      [ub(.06, .05, .34, x, Y + .025, KZ, 0, 0, 0, 0), ub(.06, .05, .07, x, Y + .06, KZ + .12, .5),
        ub(.06, .05, .07, x, Y + .06, KZ - .12, -.5)]),
      /* biçilmiş kalaslar */
      ...[0, 1, 2, 3].map(i =>
        ub(.58 - i * .02, .026, .1, -.52 + i * .012, Y + .013 + (i >> 1) * .028, .29 + (i % 2) * .106, 0,
          (i - 1.5) * .035, 0, 1)),
      ...[0, 1, 2].map(i =>
        ub(.05, .85 - i * .06, .115, -.835 + i * .06, 1.2 - i * .03, -.33 + i * .014, -.05, 0, .02 * i, 0))],
      acik),
    /* ocak: tuğla gövde ve kor */
    G2([0, 1, 2, 3].flatMap(k => {
    const y = Y + .026 + k * .049, o = k % 2;
    return [...[-1, 1].flatMap(b =>
      (o ? [-.115, .0, .115]: [-.06, .06]).map(x =>
        ub(o ? .108: .113, .043, .055, .62 + x, y, -.17 + b * .135, 0, (rn() - .5) * .05))),
      ...[-1, 1].flatMap(a =>
        (o ? [-.052, .052]: [-.09, 0, .09]).map(z =>
          ub(.055, .043, o ? .098: .084, .62 + a * (o ? .146: .142), y, -.17 + z, 0, (rn() - .5) * .05)))]
  }), MS({map: mConc.map, color: hx('#a8614a'), roughness: .95})),
    G2([ub(.31, .19, .29, .62, Y + .095, -.17), ub(.42, .02, .38, .62, Y + .01, -.16)],
      MS({map: mConc.map, color: hx('#4a4540'), roughness: 1})),
    G2([[new THREE.PlaneGeometry(.235, .215),
      new THREE.Matrix4().makeRotationX(-PI / 2).setPosition(.62, Y + .1915, -.17)]],
      kul),
    G2([[new THREE.PlaneGeometry(.7, .6),
      new THREE.Matrix4().makeRotationX(-PI / 2).setPosition(.6, Y + .006, -.05)]],
      new THREE.MeshBasicMaterial({map: isik, transparent: true, opacity: .35, blending: THREE.AdditiveBlending,
        depthWrite: false}),
      {cast: 0}),
    /* pota, hurda, çelik köşeler */
    G2([sil(.055, .04, .09, .6, Y + .225, -.17),
      ...[-1, 1].flatMap(a => [-1, 1].map(b => ub(.07, .082, .012, a * .952, .742, .01 + b * .452))),
      ...[-1, 1].flatMap(a => [-1, 1].map(b => ub(.012, .082, .07, a * .984, .742, .01 + b * .42)))],
      cel),
    G2([ub(.24, .006, .17, .53, .31, .16, .1, .4, .18), ub(.2, .006, .2, .7, .33, .05, -.2, .9, -.15),
      ub(.17, .006, .12, .62, .37, .18, .3, 1.6, .2), hal(.07, .014, .78, .34, .16, 1.2, .4),
      sil(.022, .022, .34, .58, .395, .02, .2, 1.35), sil(.03, .03, .2, .74, .4, .08, .4, 1.1)],
      mRust)];
  yap('_g', q => {
    const rod = (r, a, b, c, s = 8) => {
      const d = b.map((v, i) => v - a[i]), l = Math.hypot(...d);
      q.s(r, r, l, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, c, s, Math.atan2(d[2], d[1]),
        -Math.asin(d[0] / l))
    }, KR = '#b0b5b4', DM = '#53585a', KA = '#1e2021', SP = '#a87545', cem = (x, y, z, R0, r, n, c, dik) => {
      for (let k = 0; k < n; k++) {
        const j = 16, o = (k - (n - 1) / 2) * r * 1.7, R1 = R0 - (k % 2) * r * .4;
        for (let i = 0; i < j; i++) {
          const a = i / j * 6.283, b = (i + 1.12) / j * 6.283,
            F = t =>
              dik ? [x + Math.cos(t) * R1, y + Math.sin(t) * R1, z + o]:
                [x + Math.cos(t) * R1, y + o, z + Math.sin(t) * R1];
          rod(r, F(a), F(b), c, 6)
        }
      }
    };
    /* kütüğe saplanmış el testeresi ve talaş */
    {
      const x = KX + .13;
      q.k(.004, .1, .5, x, KY + .09, KZ + .12, '#c4c8c6', 0, -.32);
      q.k(.024, .1, .1, x, KY + .2, KZ + .39, SP, 0, -.32);
      q.k(.026, .035, .045, x, KY + .2, KZ + .392, KA, 0, -.32)
    }
    for (let i = 0; i < 46; i++) {
      const a = rn() * 6.28, r = Math.sqrt(rn()) * .17;
      q.k(.012 + rn() * .014, .004, .01 + rn() * .01, KX + .15 + Math.cos(a) * r * 1.1, Y + .004 + rn() * .006,
        .17 + Math.sin(a) * r * .7, rn() < .5 ? '#d8b27a': '#c79c60', rn() * 3, rn() * .5)
    }
    q.s(.004, .075, .022, KX + .14, Y + .01, .14, '#cfa56a', 12);
    /* rende */
    q.k(.2, .045, .06, -.18, Y + .024, .33, SP, .45);
    q.k(.035, .06, .045, -.2, Y + .065, .34, KR, .45, 0, .5);
    q.t(.02, -.125, Y + .065, .303, '#7a4f28');
    q.k(.02, .055, .03, -.245, Y + .065, .363, '#7a4f28', .45, 0, -.3);
    /* mengene: ön sağ köşe */
    {
      const x = .7, z = .3, M = '#2f5a78';
      q.s(.07, .08, .035, x, Y + .017, z - .02, '#26465d', 16);
      q.k(.1, .08, .16, x, Y + .075, z - .02, M);
      q.k(.2, .08, .05, x, Y + .145, z - .075, M);
      q.k(.2, .08, .05, x, Y + .145, z + .075, M);
      for (const s of[-1, 1]) q.k(.19, .05, .012, x, Y + .155, z + s * .045, KR);
      q.k(.07, .05, .22, x, Y + .1, z + .06, '#26465d');
      rod(.017, [x, Y + .1, z + .14], [x, Y + .1, z + .225], KR, 10);
      rod(.008, [x - .085, Y + .075, z + .215], [x + .085, Y + .125, z + .215], KR);
      for (const s of[-1, 1]) q.t(.013, x + s * .085, Y + .1 + s * .025, z + .215, KR);
      q.k(.05, .014, .075, x + .01, Y + .19, z, '#8a5a3a', .2)
    }
    q.s(.047, .047, .004, .6, Y + .2705, -.17, '#ffb04a', 16);
    rod(.007, [.66, Y + .25, -.15], [.9, Y + .31, -.05], KA, 8);
    for (const [x, z]of[[.55, -.1], [.69, -.23], [.7, -.12], [.54, -.24], [.63, -.09]])
      q.t(.017, x, Y + .197, z, '#17120f', .7);
    /* külçeler ve dökme kalıbı */
    for (let i = 0; i < 6; i++) {
      const u = i < 3 ? 0: i < 5 ? 1: 2;
      q.k(.13, .03, .055, .34 + (i < 3 ? i - 1: i < 5 ? (i - 3.5): 0) * .002, Y + .016 + u * .032,
        -.3 + (i < 3 ? i: i < 5 ? i - 2.5: 1) * .064, ['#a9afaf', '#979e9f', '#b9bebd'][i % 3], (i % 3 - 1) * .07)
    }
    /* çivi ve vida tepsisi: dört göz */
    q.k(.34, .014, .2, .24, Y + .008, .1, '#6f4c2a');
    for (const s of[-1, 1]) {
      q.k(.34, .05, .012, .24, Y + .03, .1 + s * .1, '#7d5730');
      q.k(.012, .05, .2, .24 + s * .17, Y + .03, .1, '#7d5730')
    }
    q.k(.01, .045, .19, .24, Y + .028, .1, '#7d5730');
    q.k(.33, .045, .01, .24, Y + .028, .1, '#7d5730');
    for (let i = 0; i < 70; i++) {
      const g = i % 4, cx = .24 + (g % 2 ? .083: -.083), cz = .1 + (g > 1 ? .05: -.05), x = cx + (rn() - .5) * .11,
        z = cz + (rn() - .5) * .055, a = rn() * 3.14;
      q.k(g == 0 ? .045: g == 1 ? .032: g == 2 ? .02: .03, .005, g == 2 ? .02: .006, x, Y + .018 + rn() * .014, z,
        g == 0 ? KR: g == 1 ? '#c79a42': g == 2 ? '#8d9496': '#7a4a2c', a, (rn() - .5) * .6)
    }
    /* çekiç */
    rod(.011, [.42, Y + .018, .34], [.14, Y + .018, .36], SP, 8);
    q.k(.035, .035, .1, .135, Y + .02, .36, DM, .07);
    q.s(.02, .02, .022, .13, Y + .02, .42, KR, 10, 1.57);
    /* ortada: ip kangalı, tel makarası, kumaş topları */
    cem(-.02, Y + .045, -.16, .085, .014, 4, '#b08a52');
    cem(-.02, Y + .115, -.16, .06, .011, 2, '#c4a068');
    rod(.011, [.07, Y + .03, -.12], [.12, Y + .012, -.03], '#b08a52', 6);
    q.s(.055, .055, .012, .2, Y + .006, -.12, SP, 16);
    q.s(.03, .03, .09, .2, Y + .055, -.12, KR, 14);
    q.s(.055, .055, .012, .2, Y + .106, -.12, SP, 16);
    for (let i = 0; i < 7; i++)
      q.s(.036, .036, .006, .2, Y + .022 + i * .011, -.12, i % 2 ? '#c3c8c6': '#8d9496', 14);
    /* alt raf ortası: katlı kumaşlar, sağda hurda kasası */
    for (const [x, z, y, c, l]of[[-.02, .2, .325, '#a8493a', .38],
      [-.02, .06, .325, '#6d7a5c', .4], [-.02, .13, .43, '#c4b48c', .37], [-.02, -.08, .325, '#4d6478', .38]]) {
      q.s(.055, .055, l, x, y, z, c, 16, 1.57);
      q.s(.016, .016, l + .03, x, y, z, '#8a6238', 8, 1.57)
    }
    for (let i = 0; i < 4; i++) {
      const a = [[.65, .29], [.65, -.09], [.42, .1], [.88, .1]][i];
      i < 2 ? q.k(.48, .13, .02, a[0], .335, a[1], '#8a6238'): q.k(.02, .13, .38, a[0], .335, a[1], '#8a6238')
    }
    for (const x of[.43, .87]) for (const z of[-.08, .28]) q.k(.03, .15, .03, x, .342, z, '#5f4122');
    /* tahtadaki takımlar */
    const Z = -.372;
    for (const x of[-.62, -.42, -.2, .0, .16, .34, .52, .74]) rod(.006, [x, 1.32, -.395], [x, 1.325, -.35], KR, 6);
    q.k(.34, .085, .005, -.5, 1.25, Z, '#b9bebc', 0, 0, .06);
    q.k(.09, .1, .02, -.3, 1.265, Z, SP, 0, 0, .06);
    q.k(.03, .045, .022, -.3, 1.265, Z, KA);
    rod(.01, [-.05, 1.3, Z], [-.05, 1.06, Z], SP);
    q.k(.12, .045, .035, -.05, 1.31, Z, DM);
    q.k(.035, .03, .03, .02, 1.31, Z, KR);
    for (const s of[-1, 1]) {
      rod(.007, [.12 + s * .012, 1.32, Z], [.12 + s * .035, 1.05, Z], DM);
      rod(.007, [.12 + s * .012, 1.32, Z], [.12 - s * .014, 1.37, Z], DM)
    }
    for (const s of[-1, 1]) {
      rod(.009, [.3, 1.27, Z], [.3 + s * .03, 1.12, Z], '#a5301f');
      rod(.008, [.3, 1.27, Z], [.3 - s * .01, 1.33, Z], KR)
    }
    for (let i = 0; i < 3; i++) {
      const x = .44 + i * .06;
      rod(.005, [x, 1.2, Z], [x, 1.06 - i * .012, Z], KR);
      rod(.013, [x, 1.31, Z], [x, 1.2, Z], ['#c2782c', '#a5301f', '#2f5a78'][i], 10)
    }
    cem(.74, 1.21, Z, .085, .008, 3, '#9aa09e', 1);
    /* üst raf: teneke kutular ve yağdanlık */
    for (const [x, c, h]of[[-.75, '#7a2f25', .1], [-.65, '#3f5668', .085], [-.55, '#8a7440', .1]]) {
      q.s(.04, .04, h, x, 1.443 + h / 2, -.4, c, 16);
      q.s(.042, .042, .008, x, 1.443 + h, -.4, KR, 16);
      q.k(.05, .035, .003, x, 1.443 + h * .5, -.359, '#d8cfb4')
    }
    q.s(.02, .045, .09, .62, 1.49, -.4, '#5b6440', 14);
    rod(.005, [.62, 1.535, -.4], [.7, 1.61, -.4], KR, 6);
    q.k(.17, .1, .09, .28, 1.493, -.4, '#94724a', .12);
    /* boya kalıntısı ve yanık izi */
    for (let i = 0; i < 16; i++)
      q.k(.03 + rn() * .07, .0015, .008 + rn() * .02, .35 + rn() * .5, Y + .002, .0 + rn() * .25,
        rn() < .6 ? '#2c1d12': '#4a3420', rn() * 3)
  });
  L.push(...LIB._g);
  delete LIB._g
}
