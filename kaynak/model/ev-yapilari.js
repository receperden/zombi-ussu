/* KONU: Tel, varil, sera, ocak, kümes, halı, lamba, posta kutusu */
/* ==== çit kapısı, dikenli tel, varil, sera, ocak, kümes, dekorasyon modelleri ==== */
{
  const {ub, cyl, wm, fu, fu2, w2, w2b, plainT, MT} = EVM, G2 = (l, m, o) => geoM(merge(l), m, o), PI = Math.PI,
    rn = TOH(909), mm = (c, r = .5, m = .55) => MS({map: plainT, color: hx(c), roughness: r, metalness: m}),
    fw2 = wm(1.6, 1.4, 1.15),
    mZ = (g, x, y, z, rx = 0, ry = 0, rz = 0) =>
      [g, new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)).setPosition(x, y, z)],
    sil = (a, b, h, x, y, z, n = 20) => mZ(new THREE.CylinderGeometry(a, b, h, n), x, y, z),
    hal = (R0, r, x, y, z, rx = PI / 2, ry = 0) => mZ(new THREE.TorusGeometry(R0, r, 6, 22), x, y, z, rx, ry),
    pl = (w, h, x, y, z, rx = 0, ry = 0, rz = 0) => mZ(new THREE.PlaneGeometry(w, h), x, y, z, rx, ry, rz),
    rodQ = q => (r, a, b, c, s = 6) => {
    const d = b.map((v, i) => v - a[i]), l = Math.hypot(...d);
    q.s(r, r, l, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, c, s, Math.atan2(d[2], d[1]),
      -Math.asin(clamp(d[0] / l, -1, 1)))
  }, ekle = (ad, f) => {
    yap('_g', f);
    const l = LIB._g;
    delete LIB._g;
    LIB[ad] = (LIB[ad] || []).concat(l)
  }, isT = c => ctex(cv2(128, 128, g => {
    const q = g.createRadialGradient(64, 64, 4, 64, 64, 62);
    q.addColorStop(0, c);
    q.addColorStop(.5, c + '55');
    q.addColorStop(1, '#000');
    g.fillStyle = '#000';
    g.fillRect(0, 0, 128, 128);
    g.fillStyle = q;
    g.fillRect(0, 0, 128, 128)
  })),
    isM = (c, o) =>
      new THREE.MeshBasicMaterial({map: isT(c), transparent: true, opacity: o, blending: THREE.AdditiveBlending,
        depthWrite: false});
  /* çit kapısı: iki direk, menteşeli kanat */
  LIB.gkd = [G2([...[-1, 1].flatMap(a => [ub(.12, 1.0, .12, a * .45, .5, 0), ub(.16, .045, .16, a * .45, 1.01, 0)])],
    fw2)];
  LIB.gkl = [G2([ub(.07, .8, .05, .03, .46, .05), ub(.07, .8, .05, .75, .46, .05), ub(.05, .78, .045, .03, .44, 0),
    ub(.05, .78, .045, .75, .44, 0), ...[.17, .7].map(y => ub(.76, .075, .035, .39, y, .0, 0, 0, 0, 1)),
    ub(.9, .085, .03, .39, .44, .062, 0, 0, .62, 1),
    ...arr(5, i => ub(.095, .74 + (i % 2) * .04, .022, .1 + i * .145, .46, .032, 0, 0, (i - 2) * .012))],
    wm(2.3, 2.0, 1.6)),
    G2([...[.17, .7].map(y => ub(.2, .035, .012, .1, y, .048)), ub(.11, .03, .03, .72, .56, .05),
      sil(.012, .012, .05, .7, .56, .07, 8)],
      mRust)];
  /* dikenli tel: çapraz kazıklar arasında sarmal */
  LIB.dtk = [G2([-1, 1].flatMap(a =>
    [ub(.05, .86, .05, a * .42, .33, 0, .62), ub(.05, .86, .05, a * .42, .33, 0, -.62),
      ub(.05, .05, .62, a * .42, .05, 0)]).concat([ub(.92,
    .045, .045, 0, .36, 0, 0, 0, 0, 1)]),
    fu2)];
  {
    const pt = [], D = [];
    for (let i = 0; i <= 130; i++) {
      const t = i / 130, a = t * PI * 2 * 6.5;
      pt.push(new V3(-.5 + t, .31 + Math.cos(a) * .21, Math.sin(a) * .25))
    }
    const tel = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pt), 260, .0065, 4), dk = mm('#8d8a84', .45, .7);
    for (let i = 0; i < 58; i++) {
      const t = (i + .5) / 58, a = t * PI * 2 * 6.5, x = -.5 + t, y = .31 + Math.cos(a) * .21, z = Math.sin(a) * .25;
      D.push(mZ(new THREE.BoxGeometry(.055, .005, .005), x, y, z, rn() * 3, rn() * 3, rn() * 3),
        mZ(new THREE.BoxGeometry(.005, .055, .005), x, y, z, rn() * 3, rn() * 3, rn() * 3))
    }
    LIB.dtt = [G2([[tel, new THREE.Matrix4()], ...D], dk)]
  }
  /* kurutma askısı: iki ayak, iki sırık, ip */
  LIB.kask = [G2([...[-1, 1].flatMap(a => [ub(.045, 1.16, .045, a * .44, .57, .09, .16), ub(.045, 1.16, .045, a * .44, .57, -.09, -.16),
    ub(.035, .035, .3, a * .44, .3, 0)]), ub(1, .045, .045, 0, 1.12, 0, 0, 0, 0, 1)], fu2),
    G2([sil(.008, .008, .86, 0, 1.07, 0, 5)].map(([g, m]) => [g, new THREE.Matrix4().makeTranslation(0, 1.07, 0).multiply(new THREE.Matrix4().makeRotationZ(PI / 2))]).concat([-1, 1].map(a => hal(.035, .009, a * .4, 1.12, 0, 0, PI / 2))),
      mm('#b9a677', .95, 0))];
  /* yağmur varili ve suyu (ayrı çizilir, seviyesi oynar) */
  {
    const c = [];
    for (let i = 0; i < 18; i++) {
      const a = i / 18 * 6.283;
      c.push(mZ(new THREE.BoxGeometry(.112, .72, .028), Math.sin(a) * .3, .42, Math.cos(a) * .3, 0, a, 0))
    }
    LIB.varil = [G2(c, wm(1.05, .78, .55)), G2([sil(.29, .29, .03, 0, .075, 0)], fu2),
      G2([hal(.317, .014, 0, .16, 0), hal(.317, .014, 0, .42, 0), hal(.317, .014, 0, .68, 0),
        sil(.017, .017, .11, 0, .2, .35, 10)],
        mRust),
      G2([...[-1, 1].map(a => ub(.62, .07, .1, 0, .035, a * .17, 0, 0, 0, 1))], fu2)];
    LIB.varil[2].g = merge([hal(.317, .014, 0, .16, 0), hal(.317, .014, 0, .42, 0), hal(.317, .014, 0, .68, 0),
      mZ(new THREE.CylinderGeometry(.014, .014, .12, 10), 0, .2, .36, PI / 2),
      mZ(new THREE.CylinderGeometry(.01, .01, .06, 8), 0, .225, .39),
      mZ(new THREE.BoxGeometry(.07, .012, .014), 0, .255, .39)]);
    /* su toplayan bez huni */
    LIB.varil.push(G2([mZ(new THREE.CylinderGeometry(.5, .1, .2, 4, 1, true), 0, .98, 0, 0, PI / 4)],
      MS({map: clothT, color: hx('#7f8f86'), roughness: .95, side: 2})),
      G2([-1, 1].flatMap(a => [-1, 1].map(b => ub(.03, 1.1, .03, a * .34, .55, b * .34))), fu2));
    LIB.varS = [G2([mZ(new THREE.CircleGeometry(.285, 22), 0, 0, 0, -PI / 2)],
      MS({color: hx('#3d6a78'), roughness: .05, metalness: .25, envMapIntensity: 1.5}), {cast: 0})]
  }
  /* sera: her kare bir tonoz; kenarlar yalnızca dışta */
  {
    const cam = MS({color: hx('#bcdcd8'), transparent: true, opacity: .2, roughness: .06, metalness: .1,
      depthWrite: false, side: 2}),
      bey = mm('#c9cdc4', .55, .35), e = .42, L0 = Math.hypot(.5, e), A = Math.atan2(e, .5);
    LIB.serC = [G2([-1, 1].map(a =>
      pl(1, L0, 0, 1.42 + e / 2, a * .25, -(PI / 2 - A) * a + (a < 0 ? 0: 0), a < 0 ? PI: 0)),
      cam, {cast: 0}),
      G2([ub(1, .035, .035, 0, 1.42 + e, 0),
        ...[-1, 1].flatMap(a =>
          [ub(1, .04, .04, 0, 1.42, a * .49),
            ...[-.5, 0].map(x => mZ(new THREE.BoxGeometry(.022, .022, L0), x, 1.42 + e / 2, a * .25, a * A, 0, 0))])],
        bey)];
    LIB.serC[0].g = (() => {
      const g = new THREE.BufferGeometry(), y0 = 1.42, y1 = 1.42 + e,
        v = [-.5, y0, .5, .5, y0, .5, .5, y1, 0, -.5, y1, 0, -.5, y0, -.5, .5, y0, -.5, .5, y1, 0, -.5, y1, 0];
      g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(16), 2));
      g.setIndex([0, 1, 2, 0, 2, 3, 5, 4, 7, 5, 7, 6]);
      g.computeVertexNormals();
      return g
    })();
    LIB.serY = [G2([pl(1, .5, 0, 1.17, .5)], cam, {cast: 0}),
      G2([ub(1, .03, .03, 0, .92, .5), ub(.022, .5, .022, 0, 1.17, .5)], bey)];
    LIB.serU = [(() => {
      const g = new THREE.BufferGeometry(),
        v = [.5, .92, -.5, .5, .92, .5, .5, 1.42, .5, .5, 1.42 + e, 0, .5, 1.42, -.5];
      g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(10), 2));
      g.setIndex([0, 1, 2, 0, 2, 4, 4, 2, 3]);
      g.computeVertexNormals();
      return geoM(g, cam, {cast: 0})
    })(),
      G2([ub(.03, .03, 1, .5, .92, 0), ub(.03, .03, 1, .5, 1.42, 0), ub(.022, .9, .022, .5, 1.38, 0),
        ...[-1, 1].map(a => mZ(new THREE.BoxGeometry(.03, .03, L0), .5, 1.42 + e / 2, a * .25, a * A, 0, 0))],
        bey)];
    LIB.serD = [G2([ub(.055, 1.44, .055, 0, .72, 0), ub(.12, .03, .12, 0, .03, 0)], bey)]
  }
  /* ocak: taş gövde, döküm tabla, boru */
  {
    const tas = [];
    for (let k = 0; k < 5; k++) {
      const y = .075 + k * .128, o = k % 2;
      for (let i = 0; i < 4; i++) {
        const x = -.33 + i * .22 + (o ? .02: -.02), on = k > 0 && k < 4 && (i == 1 || i == 2);
        if (!on) tas.push(ub(.205, .118, .1, x, y, .27, 0, (rn() - .5) * .06, (rn() - .5) * .03));
        tas.push(ub(.205, .118, .1, x, y, -.27, 0, (rn() - .5) * .06))
      }
      for (let i = 0; i < 3; i++)
        for (const a of[-1, 1]) tas.push(ub(.1, .118, .17, a * .36, y, -.17 + i * .17, 0, (rn() - .5) * .06))
    }
    LIB.ocak = [G2(tas, MS({map: mConc.map, normalMap: mConc.normalMap, color: hx('#9c9486'), roughness: .95})),
      G2([ub(.72, .62, .44, 0, .33, -.02)], MT('#17120e', {roughness: 1})),
      G2([ub(.88, .045, .68, 0, .7, 0),
        ...[[-.2, .05], [.2, .05]].flatMap(([x, z]) =>
          [sil(.13, .13, .012, x, .727, z, 22), hal(.13, .008, x, .734, z)]),
        sil(.075, .075, 1.15, .2, 1.28, -.24, 16), sil(.09, .09, .04, .2, .75, -.24, 16),
        sil(.09, .09, .03, .2, 1.3, -.24, 16), mZ(new THREE.ConeGeometry(.15, .1, 16), .2, 1.92, -.24),
        ...arr(5, i => ub(.018, .3, .018, -.16 + i * .08, .34, .3)), ub(.42, .022, .022, 0, .5, .305),
        ub(.42, .022, .022, 0, .2, .305)],
        mm('#33373a', .55, .5))];
    LIB.ocakA = [G2([pl(.42, .36, 0, .33, .245)], (() => {
      const m = MS({map: ctex(cv2(128, 128, g => {
        g.fillStyle = '#200803';
        g.fillRect(0, 0, 128, 128);
        for (let i = 0; i < 60; i++) {
          const x = rn() * 128, h = 20 + rn() * 80, q = g.createLinearGradient(0, 128, 0, 128 - h);
          q.addColorStop(0, '#ffd36a');
          q.addColorStop(.5, '#ff7a1e');
          q.addColorStop(1, '#ff3a0000');
          g.fillStyle = q;
          g.beginPath();
          g.moveTo(x - 9, 128);
          g.quadraticCurveTo(x - 6, 128 - h * .6, x, 128 - h);
          g.quadraticCurveTo(x + 6, 128 - h * .6, x + 9, 128);
          g.fill()
        }
      })), color: hx('#333333')});
      m.emissive = hx('#ffffff');
      m.emissiveMap = m.map;
      m.emissiveIntensity = 1.6;
      return m
    })(), {cast: 0}), G2([pl(1.7, 1.3, 0, .02, .8, -PI / 2)], isM('#ff8a34', .5), {cast: 0})];
    ekle('ocak', q => {
      q.s(.13, .12, .15, -.2, .81, .05, '#5d6266', 20);
      q.s(.135, .135, .012, -.2, .89, .05, '#83888b', 20);
      for (const a of[-1, 1]) q.k(.05, .018, .03, -.2 + a * .15, .85, .05, '#26282a');
      q.k(.1, .025, .03, .35, .735, .2, '#8a6238', .6);
      q.s(.02, .02, .1, -.36, .77, -.25, '#cfc8b4', 10);
      q.s(.02, .02, .1, -.31, .77, -.27, '#7a4a2c', 10);
      for (let i = 0; i < 4; i++) q.s(.032, .034, .3, -.4 + i * .06, .035, .42, '#6b4a2c', 8, 0, 1.57)
    });
    LIB.tava = [];
    ekle('tava', q => {
      q.s(.115, .095, .035, .2, .752, .05, '#1e2021', 20);
      q.s(.1, .1, .004, .2, .765, .05, '#3a2a1c', 18);
      q.k(.03, .014, .2, .2, .77, .24, '#1e2021');
      q.k(.034, .02, .09, .2, .772, .3, '#6f4c2a')
    })
  }
  /* kümes: iki kare; folluk, rampa, tel kafes */
  {
    LIB.kumes = [G2([...arr(6,
      i => ub(1.12, .13, .025, -.36, .42 + i * .125, .36, 0, 0, (rn() - .5) * .02, 1)).filter((_, i) =>
      i < 0 || i > 3),
      ...arr(6, i => ub(1.12, .13, .025, -.36, .42 + i * .125, -.36, 0, 0, 0, 1)),
      ...[-1, 1].flatMap(a => arr(6, i => ub(.025, .13, .72, -.36 + a * .55, .42 + i * .125, 0, 0, 0, 0, 1))),
      ...[[-.78, .27], [.06, .27]].map(([x, w]) => ub(w, .5, .025, x, .6, .36)),
      ub(1.14, .03, .74, -.36, .355, 0, 0, 0, 0, 1)],
      w2),
      G2([...[-.9, .18, .92].flatMap(x =>
        [-1, 1].map(a => ub(.065, x > .5 ? .98: 1.12, .065, x, x > .5 ? .49: .56, a * .36))),
        ub(.76, .05, .05, .55, .96, .36, 0, 0, 0, 1), ub(.76, .05, .05, .55, .96, -.36, 0, 0, 0, 1),
        ub(.05, .05, .72, .92, .96, 0), ub(.76, .06, .04, .55, .05, .36, 0, 0, 0, 1),
        ub(.76, .06, .04, .55, .05, -.36, 0, 0, 0, 1), ub(.04, .06, .72, .92, .05, 0),
        mZ(new THREE.BoxGeometry(.24, .025, .56), -.38, .19, .62, .62),
        ...arr(5, i => ub(.24, .02, .02, -.38, .075 + i * .062, .78 - i * .088, .62)),
        ...[[-.51, 0], [-.25, 0]].map(([x]) => ub(.03, .52, .03, x, .6, .375)), ub(.29, .03, .03, -.38, .865, .375)],
        fu2),
      G2([-1, 1].map(a => mZ(new THREE.BoxGeometry(1.36, .02, .56), -.36, 1.24, a * .24, a * .5, 0, 0)), mCorr),
      G2([mZ(new THREE.BoxGeometry(.8, .02, .8), .56, .995, 0, 0, 0, -.03)], mCorr),
      G2([ub(.26, .48, .012, -.38, .6, .345)], MT('#0d0a08', {roughness: 1}))];
    const t = ctex(cv2(256, 256, g => {
      g.clearRect(0, 0, 256, 256);
      g.strokeStyle = '#aeb3ae';
      g.lineWidth = 3;
      const s = 32;
      for (let y = -1; y < 9; y++) for (let x = -1; x < 9; x++) {
        const X = x * s + (y % 2 ? s / 2: 0), Y = y * s;
        g.beginPath();
        g.moveTo(X, Y);
        g.lineTo(X + s / 2, Y + s * .35);
        g.lineTo(X + s / 2, Y + s);
        g.moveTo(X + s / 2, Y + s * .35);
        g.lineTo(X + s, Y);
        g.stroke()
      }
    }));
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    const tel = MS({map: t, alphaTest: .35, side: 2, roughness: .5, metalness: .5}), uw = (p, a, b) => {
      const u = p[0].attributes.uv;
      for (let i = 0; i < 4; i++) u.setXY(i, u.getX(i) * a, u.getY(i) * b);
      return p
    };
    LIB.kumes.push(G2([uw(pl(.74, .88, .55, .5, .362), 2, 2.4), uw(pl(.74, .88, .55, .5, -.362), 2, 2.4),
      uw(pl(.72, .88, .922, .5, 0, 0, PI / 2), 2, 2.4)],
      tel, {cast: 0}));
    ekle('kumes', q => {
      for (let i = 0; i < 60; i++) {
        const x = .24 + rn() * .64, z = (rn() - .5) * .62;
        q.k(.1 + rn() * .08, .006, .008, x, .012 + rn() * .02, z, rn() < .5 ? '#cdb06a': '#b8964e', rn() * 3,
          (rn() - .5) * .2)
      }
      for (let i = 0; i < 14; i++)
        q.k(.09, .006, .008, -.38 + (rn() - .5) * .22, .375, .32 + rn() * .05, '#cdb06a', rn() * 3);
      q.s(.09, .07, .05, .6, .03, .12, '#7d8688', 16);
      q.s(.078, .078, .004, .6, .052, .12, '#4a7f90', 16);
      q.k(.3, .06, .1, .6, .035, -.2, '#8a6238');
      q.k(.27, .01, .075, .6, .063, -.2, '#d6a94a');
      q.k(.02, .1, .05, -.9, 1.14, .39, '#c9a03a')
    });
    ekle('yumS', q => {
      for (let i = 0; i < 8; i++) {
        const a = i * .785;
        q.k(.09, .012, .02, Math.cos(a) * .06, .012, Math.sin(a) * .06, '#cdb06a', -a + 1.2)
      }
    });
    LIB.yumD = [G2([mZ(new THREE.SphereGeometry(.034, 10, 8).scale(1, 1.28, 1), 0, .04, 0, .5)],
      MT('#e3cfb0', {roughness: .55}))]
  }
  /* tavuk: gövde, baş, bacak ayrı oynar */
  for (const [v, A, B, K]of[[0, '#a8552c', '#7a3a1e', '#3a2418'],
    [1, '#e8e2d2', '#cfc6b0', '#b8ad94'], [2, '#4a4036', '#33291f', '#1e1914']]) {
    ekle('tavG' + v, q => {
      const S = [[0, .215, -.01, .092, .95], [0, .225, .05, .08, 1], [0, .235, -.07, .075, .95],
        [0, .27, -.12, .05, 1]];
      for (const [x, y, z, r, s]of S) q.t(r, x, y, z, A, s);
      for (const s of[-1, 1]) {q.t(.062, s * .062, .225, -.01, B, 1); q.t(.045, s * .066, .22, -.06, K, .8)}
      for (let i = 0; i < 7; i++) {
        const a = (i - 3) * .22;
        q.k(.022, .15, .012, Math.sin(a) * .05, .335, -.165 - Math.cos(a) * .01, i % 2 ? B: K, 0, -.55, -a)
      }
    });
    ekle('tavB' + v, q => {
      q.s(.032, .05, .12, 0, .05, .012, A, 10, .25);
      q.t(.042, 0, .125, .03, A, 1);
      q.k(.02, .016, .045, 0, .12, .082, '#d99a2e');
      for (let i = 0; i < 4; i++)
        q.k(.012, .035 - Math.abs(i - 1.3) * .006, .02, 0, .172 - i * .004, .055 - i * .02, '#b8261c');
      for (const s of[-1, 1]) {
        q.t(.0085, s * .034, .137, .052, '#120e0a');
        q.t(.013, s * .012, .092, .065, '#b8261c', 1.5)
      }
    })
  }
  ekle('tavL', q => {
    q.s(.026, .012, .05, 0, -.02, 0, '#8a5a34', 8);
    q.s(.008, .007, .1, 0, -.085, 0, '#c98f34', 6);
    for (const a of[-.5, 0, .5]) q.k(.009, .008, .05, Math.sin(a) * .025, -.136, .02, '#c98f34', a);
    q.k(.008, .008, .025, 0, -.136, -.016, '#c98f34')
  });
  /* halı */
  {
    const D = (w, h, f) => {
      const t = ctex(cv2(w, h, f));
      t.anisotropy = aniso;
      return t
    }, doku = (g, w, h) => {
      for (let i = 0; i < w * h / 22; i++) {
        g.fillStyle = rn() < .5 ? '#00000022': '#ffe2b012';
        g.fillRect(rn() * w, rn() * h, 1 + rn() * 3, 1)
      }
      for (let y = 0; y < h; y += 3) {g.fillStyle = '#00000014'; g.fillRect(0, y, w, 1)}
    }, bk = (g, x, y, r, c) => {
      g.fillStyle = c;
      g.beginPath();
      g.moveTo(x, y - r);
      g.lineTo(x + r, y);
      g.lineTo(x, y + r);
      g.lineTo(x - r, y);
      g.fill()
    };
    const orta = D(256, 256, g => {
      g.fillStyle = '#6f1f1c';
      g.fillRect(0, 0, 256, 256);
      for (const [x, y]of[[128, 128], [0, 0], [256, 0], [0, 256], [256, 256]]) {
        bk(g, x, y, 86, '#22304a');
        bk(g, x, y, 70, '#b8955a');
        bk(g, x, y, 60, '#7e2722');
        bk(g, x, y, 36, '#d8c08c');
        bk(g, x, y, 26, '#22304a');
        bk(g, x, y, 11, '#c9a45c')
      }
      for (const [x, y]of[[128, 0], [0, 128], [256, 128], [128, 256]]) {
        bk(g, x, y, 30, '#b8955a');
        bk(g, x, y, 22, '#2f4538');
        bk(g, x, y, 9, '#d8c08c')
      }
      doku(g, 256, 256)
    }), ken = D(256, 64, g => {
      g.fillStyle = '#22304a';
      g.fillRect(0, 0, 256, 64);
      g.fillStyle = '#b8955a';
      g.fillRect(0, 3, 256, 4);
      g.fillRect(0, 46, 256, 4);
      for (let i = 0; i < 8; i++) {bk(g, 16 + i * 32, 27, 14, '#7e2722'); bk(g, 16 + i * 32, 27, 6, '#d8c08c')}
      doku(g, 256, 64)
    }), sac = D(256, 32, g => {
      g.clearRect(0, 0, 256, 32);
      for (let i = 0; i < 64; i++) {
        g.strokeStyle = rn() < .5 ? '#d8cba6': '#c2b288';
        g.lineWidth = 2.4;
        g.beginPath();
        g.moveTo(2 + i * 4, 0);
        g.lineTo(2 + i * 4 + (rn() - .5) * 4, 22 + rn() * 9);
        g.stroke()
      }
    }), m = (t, o) => MS({map: t, roughness: 1, ...o});
    LIB.haliO = [G2([pl(1, 1, 0, .026, 0, -PI / 2)], m(orta), {cast: 0})];
    LIB.haliE = [G2([pl(1, .2, 0, .0285, .4, -PI / 2)], m(ken), {cast: 0})];
    LIB.haliS = [G2([pl(1, .09, 0, .022, .54, -PI / 2)], m(sac, {alphaTest: .4}), {cast: 0})]
  }
  /* ayaklı lamba */
  for (const v of[0, 1]) {
    ekle('lamba' + v, q => {
      q.s(.15, .17, .035, 0, .018, 0, '#2f2a26', 20);
      q.s(.05, .06, .05, 0, .055, 0, '#7a6234', 14);
      q.s(.014, .014, 1.12, 0, .62, 0, '#8a7038', 10);
      for (const y of[.35, .8]) q.t(.026, 0, y, 0, '#a8884a');
      q.k(.003, .16, .003, .06, 1.1, .02, '#c9b98a');
      q.t(.01, .06, 1.02, .02, '#c9b98a')
    });
    const ab = MS({map: clothT, color: hx(v ? '#f2d9a0': '#cbb588'), roughness: .95, side: 2});
    if (v) {ab.emissive = hx('#ff8a30'); ab.emissiveIntensity = 1.6}
    LIB['lamba' + v].push(G2([mZ(new THREE.CylinderGeometry(.13, .235, .28, 22, 1, true), 0, 1.3, 0)], ab, {recv: 0}),
      G2([hal(.235, .007, 0, 1.16, 0), hal(.13, .006, 0, 1.44, 0)], MT('#7a6234')));
    if (v) LIB.lamba1.push(G2([pl(4, 4, 0, .031, 0, -PI / 2)], isM('#ff8a34', .8), {cast: 0}))
  }
  /* perde: iki kanat, korniş */
  {
    const kan = x0 => {
      const g = new THREE.PlaneGeometry(.2, .72, 14, 8), p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), y = p.getY(i), k = (.36 - y) / .72, t = x / .2;
        p.setXYZ(i, x * (1 - .32 * Math.sin(clamp(k * 1.25, 0, 1) * PI)) + Math.sign(x0) * .025 * Math.sin(k * PI),
          y, Math.sin(t * PI * 5.5) * .017 * (.6 + k * .5))
      }
      g.computeVertexNormals();
      return mZ(g, x0, .74, .03)
    };
    LIB.perde = [G2([kan(-.285), kan(.285)], MS({map: clothT, color: hx('#8e3a30'), roughness: 1, side: 2})),
      G2([mZ(new THREE.CylinderGeometry(.012, .012, .86, 10), 0, 1.115, .03, 0, 0, PI / 2),
        ...[-1, 1].map(a => mZ(new THREE.SphereGeometry(.024, 10, 8), a * .44, 1.115, .03)),
        ...[-1, 1].map(a => ub(.02, .03, .05, a * .36, 1.115, .005))],
        MT('#8a7038', {roughness: .4, metalness: .5})),
      G2([-1, 1].map(a => ub(.13, .02, .05, a * .3, .66, .035)), MT('#c9a45c'))]
  }
  /* tablolar: dağ, deniz, vazo, orman */
  for (let v = 0; v < 4; v++) {
    const w = [.56, .52, .36, .5][v], h = [.38, .36, .46, .36][v], t = ctex(cv2(256, 192, g => {
      const gr = (a, b, y0 = 0, y1 = 192) => {
        const q = g.createLinearGradient(0, y0, 0, y1);
        q.addColorStop(0, a);
        q.addColorStop(1, b);
        g.fillStyle = q;
        g.fillRect(0, y0, 256, y1 - y0)
      };
      if (v == 0) {
        gr('#d9b98a', '#e8d6b0');
        for (const [c, y, a]of[['#8a94a0', 95, 40], ['#5f7078', 118, 34], ['#3f5248', 142, 22]]) {
          g.fillStyle = c;
          g.beginPath();
          g.moveTo(0, 192);
          for (let x = 0; x <= 256; x += 8) g.lineTo(x, y - Math.abs(Math.sin(x * .021 + y)) * a - rn() * 4);
          g.lineTo(256, 192);
          g.fill()
        }
      }
      if (v == 1) {
        gr('#e0a468', '#f0d9a8', 0, 96);
        gr('#3f6a7c', '#1f3f50', 96, 192);
        g.fillStyle = '#f6e2b0';
        g.beginPath();
        g.arc(170, 84, 15, 0, 7);
        g.fill();
        for (let i = 0; i <
          60; i++) {g.fillStyle = '#e8d2a033'; g.fillRect(130 + rn() * 80, 98 + rn() * 80, 8 + rn() * 22, 1.5)}
        g.fillStyle = '#2a1d16';
        g.beginPath();
        g.moveTo(60, 120);
        g.lineTo(110, 120);
        g.lineTo(100, 131);
        g.lineTo(70, 131);
        g.fill();
        g.fillStyle = '#e6dcc4';
        g.beginPath();
        g.moveTo(84, 118);
        g.lineTo(84, 72);
        g.lineTo(108, 112);
        g.fill()
      }
      if (v == 2) {
        gr('#4a3a30', '#6b5442');
        g.fillStyle = '#7a4a30';
        g.fillRect(0, 150, 256, 42);
        g.fillStyle = '#3f6f8f';
        g.beginPath();
        g.ellipse(128, 138, 30, 30, 0, 0, 7);
        g.fill();
        for (let i = 0; i < 26; i++) {
          const a = rn() * 6.28, r = rn() * 52;
          g.fillStyle = ['#c9463a', '#e0b84a', '#e6dcc4', '#8f4a7a'][i % 4];
          g.beginPath();
          g.arc(128 + Math.cos(a) * r, 72 + Math.sin(a) * r * .75, 9 + rn() * 7, 0, 7);
          g.fill()
        }
      }
      if (v == 3) {
        gr('#b8c4a8', '#6d7f5c');
        for (let i = 0; i < 26; i++) {
          const x = rn() * 256, d = rn(), H = 60 + d * 110;
          g.fillStyle = `rgb(${40+(1-d)*60|0},${58+(1-d)*60|0},${40+(1-d)*46|0})`;
          g.beginPath();
          g.moveTo(x - H * .17, 192 - (1 - d) * 30);
          g.lineTo(x, 192 - (1 - d) * 30 - H);
          g.lineTo(x + H * .17, 192 - (1 - d) * 30);
          g.fill()
        }
      }
      for (let i = 0; i < 900; i++) {
        g.fillStyle = rn() < .5 ? '#00000014': '#ffffff10';
        g.fillRect(rn() * 256, rn() * 192, 2 + rn() * 8, 1.5)
      }
    }));
    LIB['tablo' + v] = [G2([pl(w, h, 0, .8, .019)], MS({map: t, roughness: .8})),
      G2([ub(w + .07, .045, .035, 0, .8 + h / 2 + .012, .012), ub(w + .07, .045, .035, 0, .8 - h / 2 - .012, .012),
        ub(.045, h + .07, .035, w / 2 + .012, .8, .012), ub(.045, h + .07, .035, -w / 2 - .012, .8, .012)],
        v % 2 ? fu2: MT('#a8843f', {roughness: .4, metalness: .45})),
      G2([ub(w, h, .012, 0, .8, .004)], MT('#2a2018'))]
  }
  /* posta kutusu: direk, kubbeli kutu, kırmızı bayrak */
  LIB.posta = [G2([ub(.09, 1.0, .09, 0, .5, 0), ub(.09, .07, .34, 0, .86, .04), ub(.06, .3, .05, 0, .72, .12, -.75)],
    fw2),
    G2([ub(.24, .16, .44, 0, .98, .04),
      mZ(new THREE.CylinderGeometry(.12, .12, .44, 18, 1, false, -PI / 2, PI), 0, 1.06, .04, PI / 2, 0, PI)],
      mm('#5f7f8c', .5, .35)),
    G2([ub(.2, .18, .012, 0, 1.0, .266), ub(.05, .018, .02, 0, 1.06, .278)], mm('#c9ccc4', .45, .5))];
  for (const v of[0, 1])
    LIB['postaB' +
      v] = [G2(v ? [ub(.014, .25, .022, .13, 1.12, -.02), ub(.014, .085, .13, .13, 1.21, .045)]:
        [ub(.014, .022, .25, .13, 1.0, .06), ub(.014, .13, .085, .13, 1.05, .15)],
      mm('#c22d20', .5, .1))];
  LIB.dmla = [G2([mZ(new THREE.RingGeometry(.7, 1, 14), 0, 0, 0, -PI / 2)],
    new THREE.MeshBasicMaterial({color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending,
      depthWrite: false}),
    {cast: 0})];
  /* pişen yemeklerin resim modelleri */
  const kgt = (ad, z, cz, ya, mu) => ekle(ad, q => {
    const rn = TOH(77);
    q.k(1.02, 1.34, .02, .07, .68, -.05, ya, 0, 0, -.13);
    q.k(1.02, 1.34, .02, 0, .7, 0, z, 0, 0, .05);
    for (let i = 0; i < 7; i++)
      q.k(i == 0 ? .42: .5 + rn() * .26, .045, .024, i == 0 ? -.18: -.08, 1.16 - i * .13, .002, cz, 0, 0, .05);
    mu(q)
  });
  kgt('i_akagit', '#4a97dd', '#12406e', '#2f6fae', q => {
    q.s(.14, .14, .03, .28, .3, .012, '#dcecf8', 20, 1.5708);
    q.s(.09, .09, .034, .28, .3, .012, '#2f6fae', 20, 1.5708)
  });
  kgt('i_plan', '#e2cd96', '#7d6232', '#bfa467', q => {
    q.k(.62, .03, .03, 0, .42, .004, '#7d6232');
    q.k(.62, .03, .03, 0, .2, .004, '#7d6232');
    q.k(.03, .24, .03, -.3, .31, .004, '#7d6232');
    q.k(.03, .24, .03, .3, .31, .004, '#7d6232');
    q.s(.12, .12, .04, .36, 1.16, .012, '#a8322c', 16, 1.5708)
  });
  ekle('i_yumurta', q => {q.t(.3, -.2, .34, 0, '#e8d3b2', 1.3); q.t(.3, .25, .3, .2, '#dcc09a', 1.3)});
  const tab = (q, c = '#d8d2c0') => {q.s(.62, .42, .1, 0, .05, 0, c, 26); q.s(.52, .52, .02, 0, .105, 0, '#c4bda8',
    26)};
  ekle('i_pet', q => {
    tab(q);
    q.t(.3, -.08, .24, 0, '#7a3a1e', .6);
    q.t(.22, .16, .22, .08, '#8f4a26', .65);
    for (let i = 0; i < 4; i++) q.k(.4, .02, .03, -.02, .4, -.12 + i * .08, '#3a1a0e', .5);
    q.s(.035, .035, .34, .4, .26, -.1, '#e6dcc2', 8, 0, 1.2);
    q.t(.06, .55, .32, -.1, '#e6dcc2')
  });
  ekle('i_kpat', q => {
    tab(q);
    for (const [x, z, a]of[[-.2, .05, .2], [.18, .1, -.4], [0, -.2, .1]]) {
      q.t(.2, x, .24, z, '#8a5f34', .75);
      q.k(.26, .03, .06, x, .37, z, '#e8cf8a', a);
      q.t(.05, x, .4, z, '#f0dc9a', .5)
    }
  });
  ekle('i_kmis', q => {
    tab(q);
    for (const s of[-1, 1]) {
      q.s(.11, .08, .8, 0, .22, s * .15, '#dba632', 12, 0, 1.57);
      for (let i = 0; i < 14; i++)
        q.k(.05, .02, .05, -.34 + rn() * .68, .325, s * .15 + (rn() - .5) * .1, rn() < .6 ? '#6b3f16': '#f0c654',
          rn());
      q.s(.03, .03, .2, .48, .22, s * .15, '#8fa35a', 8, 0, 1.57)
    }
  });
  ekle('i_corba', q => {
    q.s(.56, .34, .36, 0, .2, 0, '#a8583a', 26);
    q.s(.6, .56, .04, 0, .39, 0, '#c07050', 26);
    q.s(.5, .5, .02, 0, .38, 0, '#cf6a2a', 26);
    for (let i = 0; i < 14; i++) {
      const a = rn() * 6.28, r = rn() * .38;
      q.k(.1, .05, .1, Math.cos(a) * r, .4, Math.sin(a) * r, ['#dd7429', '#e8cf8a', '#5f8a38', '#c9301f'][i % 4],
        rn() * 3)
    }
    q.k(.05, .03, .5, .36, .5, .1, '#b9bebc', .5, -.5)
  });
  ekle('i_omlet', q => {
    q.s(.56, .5, .1, 0, .06, 0, '#26282a', 26);
    q.s(.5, .5, .02, 0, .1, 0, '#3a2a1c', 26);
    q.k(.12, .05, .5, 0, .1, .72, '#26282a');
    for (const [x, z]of[[-.18, -.05],
      [.18, .08]]) {q.s(.27, .29, .03, x, .12, z, '#f2ecdc', 18); q.t(.1, x, .14, z, '#eda92c', .6)}
  });
}
/* ==== çatı: karelerden kırma çatı örer; yükseklik kenara uzaklıkla artar ==== */
const CT = {v: 0, k: '', f: 1, u: {value: 0}, m: null, y: 1.3};
