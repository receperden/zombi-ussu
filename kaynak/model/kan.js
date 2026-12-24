/* KONU: Kan izlerinin resmi: sıçrama, fışkırma, göl */
{
  const R0 = '#8f0503', R1 = '#640302', R2 = '#2c0101';
  const damla = (g, x, y, r, c, o = 1) => {
    g.globalAlpha = o;
    g.fillStyle = c;
    g.beginPath();
    g.arc(x, y, r, 0, 7);
    g.fill()
  }, /* kenarı girintili leke */
    obek = (g, r, x, y, q, c, o = 1, z = .3) => {
    const n = 26, f = [r() * 6, r() * 6, r() * 6];
    g.globalAlpha = o;
    g.fillStyle = c;
    g.beginPath();
    for (let i = 0; i <= n; i++) {
      const a = i / n * 6.2832,
        k = q * (1 - z / 2 + z * (.5 * Math.sin(a * 3 + f[0]) + .3 * Math.sin(a * 5 + f[1]) + .25 * Math.sin(a * 9 + f[2])));
      g.lineTo(x + Math.cos(a) * k, y + Math.sin(a) * k)
    }
    g.fill()
  }, /* ucu damlayla biten akıntı */
    kol = (g, r, x, y, a, l, w, c) => {
    const X = x + Math.cos(a) * l, Y = y + Math.sin(a) * l, s = Math.sin(a) * w, k = Math.cos(a) * w;
    g.globalAlpha = 1;
    g.fillStyle = c;
    g.beginPath();
    g.moveTo(x - s, y + k);
    g.quadraticCurveTo((x + X) / 2, (y + Y) / 2, X, Y);
    g.quadraticCurveTo((x + X) / 2, (y + Y) / 2, x + s, y - k);
    g.fill();
    damla(g, X, Y, w * (.25 + r() * .3), c);
    if (r() < .6) damla(g, X + Math.cos(a) * w * 1.6, Y + Math.sin(a) * w * 1.6, w * .22, c)
  };
  /* pıhtı: içi benek benek koyulaşır */
  const pihti = (g, r, n, R) => {
    g.globalCompositeOperation = 'source-atop';
    for (let i = 0; i < n; i++) {
      const a = r() * 6.283, q = Math.sqrt(r()) * R;
      damla(g, 128 + Math.cos(a) * q, 128 + Math.sin(a) * q, 2 + r() * 11, r() < .65 ? R2: R0, .1 + r() * .22)
    }
    g.globalCompositeOperation = 'source-over'
  };
  const sicra = no => cv2(256, 256, g => {
    const r = TOH(no);
    for (let i = 0; i < 24; i++) {
      const a = r() * 6.283;
      kol(g, r, 128 + Math.cos(a) * 26, 128 + Math.sin(a) * 26, a, 18 + r() * r() * 78, 2 + r() * 5, r() < .5 ? R0: R1)
    }
    obek(g, r, 128, 128, 50, R0, 1, .42);
    obek(g, r, 124, 131, 37, R1, .9, .4);
    obek(g, r, 128, 130, 22, R2, .75, .4);
    for (let i = 0; i < 46; i++) {
      const a = r() * 6.283, q = 50 + r() * 70;
      damla(g, 128 + Math.cos(a) * q, 128 + Math.sin(a) * q, .8 + r() * r() * 5, r() < .5 ? R0: R1)
    }
    pihti(g, r, 90, 70)
  }), /* vuruşun gittiği yöne açılan yelpaze */
    fiskir = () => cv2(256, 256, g => {
    const r = TOH(41);
    for (let i = 0; i < 20; i++)
      kol(g, r, 128 + (r() - .5) * 16, 14 + r() * 26, Math.PI / 2 + (r() - .5) * .9, 50 + r() * 150, 1.5 + r() * 4.5,
        r() < .6 ? R0: R1);
    for (let i = 0; i < 110; i++) {
      const q = Math.pow(r(), .7) * 232, a = Math.PI / 2 + (r() - .5) * 1.05;
      damla(g, 128 + Math.cos(a) * q, 12 + Math.sin(a) * q, .8 + r() * r() * 6, r() < .6 ? R0: R1)
    }
    obek(g, r, 128, 24, 15, R1, 1, .4);
    pihti(g, r, 120, 125)
  }), gol = () => cv2(256, 256, g => {
    const r = TOH(77);
    obek(g, r, 128, 128, 100, R1, 1, .3);
    obek(g, r, 128, 128, 90, '#7a0402', 1, .3);
    obek(g, r, 126, 130, 70, R1, .8, .35);
    obek(g, r, 130, 126, 44, R2, .7, .35);
    for (let i = 0; i < 16; i++) {
      const a = r() * 6.283, q = 100 + r() * 22;
      damla(g, 128 + Math.cos(a) * q, 128 + Math.sin(a) * q, 1 + r() * 4, R1)
    }
    pihti(g, r, 170, 105)
  });
  /* gök yansıması kanı pembeye çevirmesin: yalnız kırmızı kalır */
  const kirmizi = m => {
    m.onBeforeCompile = s => {
      s.fragmentShader = s.fragmentShader.replace('gl_FragColor = vec4( outgoingLight',
        'outgoingLight = vec3(outgoingLight.r * .66, outgoingLight.gb * .16);\ngl_FragColor = vec4( outgoingLight')
    };
    m.customProgramCacheKey = () => 'kan';
    return m
  };
  for (const k of['kanp', 'kiz0', 'kiz1', 'kiz2']) LIB[k].forEach(p => kirmizi(p.m));
  [['blood', sicra(11)], ['blood1', sicra(23)], ['blood2', fiskir()], ['blood3', gol()]].forEach(([k, t]) => {
    LIB[k] = [geoM(flatG,
      kirmizi(MS({map: ctex(t), transparent: true, roughness: .62, depthWrite: false, polygonOffset: true,
        polygonOffsetFactor: -4})),
      {cast: 0, ro: 2})]
  })
}
/* taze kan parlak kırmızı, kurudukça koyulaşır */
const KNR = new THREE.Color(), kanRenk = e => KNR.setScalar(1 - .5 * clamp((e - 8) / 70, 0, 1));
