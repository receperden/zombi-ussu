/* KONU: Kağıt presi modeli: bisiklet tekeriyle dönen çamaşır merdanesi */
/* pres: gövde, presT: dönen teker ve pedal (ortası sıfırda, yeri PRT), presA: merdaneden geçen kağıt (çalışırken), presK: ipe asılan basılı kağıt (yerleri PRI) */
const PRB = .9, PRX = -.07, PRT = [.5 * PRB + PRX, .5 * PRB, .02 * PRB], PRI = [[-.35, 1.21, .05], [-.08, 1.2, -.04], [.2, 1.21, .07]].map(([x, y, r]) => [x * PRB + PRX, y * PRB, -.31 * PRB, r]);
{
  const PI = Math.PI, AH = '#8a6440', AK = '#5d4229', AC = '#a98257', DE = '#4a4f53', KO = '#2c2f32', PA = '#8d5a36', GR = '#8f9599',
    MA = '#3f86c6', KA = '#e6ddc4', KZ = '#b8392c', SR = '#d9a92f', LA = '#232426', YE = '#6f8f86';
  const kr = (ad, f, dx = PRX) => {
    const L = [], mt = (x, y, z, ry = 0, rx = 0, rz = 0) =>
        new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')).setPosition(x, y, z);
    f({k: (w, h, d, x, y, z, c, ry, rx, rz) => {
        const m = Math.min(w, h, d);
        L.push([m > .04 ? pahK(w, h, d, Math.min(.014, m * .22)): new THREE.BoxGeometry(w, h, d), mt(x, y, z, ry, rx, rz), hx(c)])
      },
      s: (a, b, h, x, y, z, c, n = 14, rx = 0, rz = 0) => L.push([new THREE.CylinderGeometry(a, b, h, n), mt(x, y, z, 0, rx, rz), hx(c)]),
      /* halka; ek: ekseni */
      h: (r, k, x, y, z, c, ek = 'x', n = 26, m = 6) => L.push([new THREE.TorusGeometry(r, k, m, n), mt(x, y, z, ek == 'x' ? PI / 2: 0, ek == 'y' ? PI / 2: 0), hx(c)]),
      /* iki nokta arası çubuk */
      c: (a, b, r, c, n = 6) => {
        const A = new V3(...a), D = new V3(...b).sub(A), l = D.length();
        L.push([new THREE.CylinderGeometry(r, r, l, n), new THREE.Matrix4().compose(A.addScaledVector(D, .5),
          new THREE.Quaternion().setFromUnitVectors(new V3(0, 1, 0), D.normalize()), new V3(1, 1, 1)), hx(c)])
      },
      /* dişli, ekseni x */
      d: (r, w, x, y, z, c, n = 12) => {
        L.push([new THREE.CylinderGeometry(r, r, w, 16), mt(x, y, z, 0, 0, PI / 2), hx(c)]);
        for (let i = 0; i < n; i++) {
          const a = i / n * PI * 2;
          L.push([new THREE.BoxGeometry(w, r * .2, r * .22), mt(x, y + Math.cos(a) * r * 1.06, z + Math.sin(a) * r * 1.06, 0, a), hx(c)])
        }
      },
      /* kıvrık kağıt: (z,y) noktalarından geçen iki yüzlü şerit */
      p: (w, x, N, c, n = 10) => {
        const u = new THREE.CatmullRomCurve3(N.map(([z, y]) => new V3(0, y, z)));
        for (const s of[1, -1]) {
          const g = new THREE.PlaneGeometry(1, 1, 1, n), q = g.attributes.position;
          for (let i = 0; i < q.count; i++) {
            const v = u.getPoint((i >> 1) / n);
            q.setXYZ(i, x + (i % 2 ? .5: -.5) * w * s, v.y - (s < 0 ? .002: 0), v.z)
          }
          g.computeVertexNormals();
          L.push([g, mt(0, 0, 0), hx(c)])
        }
      }});
    const g = birles(L);
    g.scale(PRB, PRB, PRB).translate(dx, 0, 0);
    LIB[ad] = [geoM(g, mBoya)]
  };
  kr('pres', q => {
    for (let i = 0; i < 5; i++) q.k(.94, .045, .125, -.06, .56, -.27 + i * .135, [AH, AC, '#7d5a39', AH, '#94704a'][i]);
    for (const s of[-1, 1]) for (const z of[-.24, .24]) q.k(.08, .54, .08, -.06 + s * .4, .27, z, AK);
    for (const z of[-.24, .24]) q.k(.8, .06, .05, -.06, .17, z, AK);
    /* merdane gövdesi, sıkma kolları, iki merdane */
    for (const s of[-1, 1]) {
      const x = -.06 + s * .33;
      q.k(.05, .42, .15, x, .79, -.03, YE);
      q.k(.07, .05, .2, x, .6, -.03, '#55736b');
      q.s(.018, .018, .16, x, 1.06, -.03, GR, 8);
      q.h(.045, .011, x, 1.14, -.03, KZ, 'y', 12, 5);
      q.s(.076, .076, .03, -.06 + s * .28, .865, -.03, '#9c8f6d', 16, 0, PI / 2);
      q.s(.076, .076, .03, -.06 + s * .28, .715, -.03, KO, 16, 0, PI / 2)
    }
    q.k(.74, .06, .13, -.06, 1, -.03, YE);
    q.s(.072, .072, .6, -.06, .865, -.03, '#d8d0b8', 18, 0, PI / 2);
    q.s(.072, .072, .6, -.06, .715, -.03, '#2f5f8a', 18, 0, PI / 2);
    /* dişliler, zincir, göbek mili */
    for (const y of[.715, .865]) {q.s(.018, .018, .14, .34, y, -.03, GR, 8, 0, PI / 2); q.d(.05, .016, .4, y, -.03, y > .8 ? GR: PA)}
    q.c([.4, .52, .105], [.4, .73, .03], .009, KO);
    q.c([.4, .51, -.065], [.4, .71, -.09], .009, KO);
    q.s(.014, .014, .36, .35, .5, .02, DE, 8, 0, PI / 2);
    /* kurutma ipi ve mandallar */
    for (const s of[-1, 1]) q.c([-.06 + s * .43, .55, -.29], [-.06 + s * .47, 1.42, -.31], .018, AK);
    const I = [[-.53, 1.4], [-.35, 1.355], [-.08, 1.33], [.2, 1.355], [.41, 1.4]];
    for (let i = 1; i < 5; i++) q.c([...I[i - 1], -.31], [...I[i], -.31], .006, '#d8cfae', 5);
    for (const [x] of I.slice(1, 4)) q.k(.018, .06, .022, x, 1.345, -.31, SR);
    /* mürekkep kovası ve fırça */
    q.s(.06, .05, .11, -.44, .64, .2, KO, 14);
    q.s(.053, .053, .01, -.44, .695, .2, MA, 14);
    q.c([-.44, .68, .2], [-.38, .83, .17], .009, AC)
  });
  kr('presT', q => {
    q.h(.37, .026, 0, 0, 0, LA, 'x', 32, 7);
    q.h(.342, .012, 0, 0, 0, GR, 'x', 32, 4);
    q.s(.03, .03, .13, 0, 0, 0, GR, 10, 0, PI / 2);
    for (let i = 0; i < 16; i++) {
      const a = i / 8 * PI;
      q.c([i % 2 ? .03: -.03, 0, 0], [0, Math.cos(a) * .34, Math.sin(a) * .34], .0035, '#b9bec1', 3)
    }
    q.d(.075, .016, -.1, 0, 0, PA, 14);
    q.k(.016, .24, .03, .085, .07, .07, GR, 0, .75);
    q.k(.1, .03, .07, .14, .16, .155, KZ)
  }, 0);
  kr('presA', q => {
    q.p(.4, -.06, [[-.42, .98], [-.26, .87], [-.12, .8], [-.03, .79]], KA);
    q.p(.4, -.06, [[-.03, .79], [.1, .785], [.22, .7], [.33, .61], [.42, .5]], '#5d9fd8');
    for (let i = 0; i < 3; i++) q.k(.26, .003, .012, -.06, .715 - i * .043, .215 + i * .048, '#d9ebf8', 0, .74)
  });
  kr('presK', q => {
    q.k(.19, .25, .006, 0, 0, 0, MA);
    for (let i = 0; i < 4; i++) q.k(.13, .01, .004, 0, .07 - i * .04, .005, '#d9ebf8')
  }, 0)
}
