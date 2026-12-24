/* KONU: Villa cephesi, çatısı, bahçesi */
/* ---- villa cephesi ve çatısı ---- */
const mSid = MS({vertexColors: true, map: sidT, normalMap: CATI_N.s,
  roughness: .82, color: new THREE.Color(.66, .65, .63)}),
  VSK = new Map;
DOK.siding = 1;
DVM.siding = icM({vertexColors: true, map: sidT, roughness: .85, color: new THREE.Color(.62, .61, .59)});
/* çokgen yüz: P köşeler, uv eğim boyunca metre */
function yuzler(L) {
  const p = [], n = [], u = [], ix = [];
  for (const [Q, ek]of L) {
    const [a, b, c] = Q.map(q => new V3(...q)), N = b.clone().sub(a).cross(c.clone().sub(a)).normalize();
    if (N.y < 0 || N.y < .01 && ek && N.dot(ek) < 0) {Q.reverse(); N.negate()}
    const o = p.length / 3, U = Math.abs(N.x) > Math.abs(N.z) ? new V3(0, 0, 1): new V3(1, 0, 0),
      Vv = N.clone().cross(U).normalize(), t = new V3();
    for (const q of Q) {
      t.set(...q);
      p.push(...q);
      n.push(N.x, N.y, N.z);
      u.push(t.dot(U), t.dot(Vv))
    }
    for (let i = 2; i < Q.length; i++) ix.push(o, o + i - 1, o + i)
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2));
  g.setIndex(ix);
  return g
}
function villaSkin(b) {
  const v = b.vil, X = b.x, Y = b.y, W = b.w, D = b.h, H = b.H, rn = TOH(X * 131 + Y * 17 + 7), g1 = new Map,
    bx = (w, h, d) => {
    const k = w + '|' + h + '|' + d;
    let g = g1.get(k);
    g || g1.set(k, g = new THREE.BoxGeometry(w, h, d));
    return g
  }, S = [], B = [], K = [], CA = [],
    kp = (l, w, h, d, x, y, z, c, ry = 0, rx = 0, rz = 0) =>
      l.push([bx(w, h, d),
        new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')).setPosition(x, y, z),
        c.isColor ? c: hx(c)]),
    BY = b.vil.hr ? '#a59f8f': '#dcd7c9';
  kp(S, W, H, D, X + W / 2, H / 2, Y + D / 2, v.c);
  kp(B, W + .12, .75, D + .12, X + W / 2, .375, Y + D / 2, v.al);
  kp(B, W + .2, .07, D + .2, X + W / 2, .78, Y + D / 2, BY);
  for (const x of[X, X + W]) for (const z of[Y, Y + D]) kp(B, .2, H, .2, x, H / 2, z, BY);
  /* çatı: uzun kenara koşut mahya, dik mahya ya da dört yana kırma */
  const s = .5, x0 = X - s, x1 = X + W + s,
    z0 = Y - s, z1 = Y + D + s, xm = X + W / 2, zm = Y + D / 2,
    ew = b.gar ? 0: v.ru == 'dik' ? 0: v.ru == 'uzun' ? 1: W >= D, sp = (ew ? D: W) / 2 + s,
    rh = sp * (b.gar ? .42: .44), y0 = H - .12, yt = y0 + rh, O = [];
  if (v.ru == 'kirma' && !b.gar) {
    const e = ew ? [[x0 + sp, zm], [x1 - sp, zm]]: [[xm, z0 + sp], [xm, z1 - sp]],
      [p, q] = e.map(([a, c]) => [a, yt, c]), A = [x0, y0, z0], Bb = [x1, y0, z0], C = [x1, y0, z1], E = [x0, y0, z1];
    if (ew) O.push([[E, C, q, p]], [[A, Bb, q, p]], [[A, E, p]], [[Bb, C, q]]);
      else O.push([[A, E, q, p]], [[Bb, C, q, p]], [[A, Bb, p]], [[E, C, q]]);
    kp(B, ew ? W + 1 - 2 * sp: .22, .1, ew ? .22: D + 1 - 2 * sp, xm, yt, zm, '#6a625a')
  } else if (ew) {
    O.push([[[x0, y0, z1], [x1, y0, z1], [x1, yt, zm], [x0, yt, zm]]],
      [[[x0, y0, z0], [x1, y0, z0], [x1, yt, zm], [x0, yt, zm]]]);
    kp(B, W + 1, .1, .24, xm, yt, zm, '#6a625a')
  } else {
    O.push([[[x0, y0, z0], [x0, y0, z1], [xm, yt, z1], [xm, yt, z0]]],
      [[[x1, y0, z0], [x1, y0, z1], [xm, yt, z1], [xm, yt, z0]]]);
    kp(B, .24, .1, D + 1, xm, yt, zm, '#6a625a')
  }
  if (v.ru != 'kirma' || b.gar) {
    /* kalkan duvarı ve saçak tahtası */
    const k = rh * (sp - s) / sp;
    for (const q of[0, 1]) {
      const t = ew ? (q ? X + W: X): (q ? Y + D: Y), dy = y0 + rh * s / sp * 0,
        T3 = ew ? [[t, H - .2, Y], [t, H - .2, Y + D], [t, y0 + k + rh * s / sp, zm]]:
          [[X, H - .2, t], [X + W, H - .2, t], [xm, y0 + k + rh * s / sp, t]],
        nn = ew ? new V3(q ? 1: -1, 0, 0): new V3(0, 0, q ? 1: -1);
      S.push([yuzler([[T3, nn]]), new THREE.Matrix4(), hx(v.c)]);
      const L2 = Math.hypot(sp, rh), a = Math.atan2(rh, sp), tt = ew ? (q ? x1: x0): (q ? z1: z0);
      for (const r of[-1, 1])
        ew ? kp(B, .08, .2, L2, tt, y0 + rh / 2 - .06, zm + r * sp / 2, BY, 0, r * a):
          kp(B, L2, .2, .08, xm + r * sp / 2, y0 + rh / 2 - .06, tt, BY, 0, 0, -r * a);
      if (q && !b.gar) {
        const cy = y0 + rh * .5;
        ew ? kp(B, .08, .7, .7, t + .02, cy, zm, BY): kp(B, .7, .7, .08, xm, cy, t + .02, BY);
        ew ? kp(B, .1, .5, .5, t + .03, cy, zm, '#2b2a28'): kp(B, .5, .5, .1, xm, cy, t + .03, '#2b2a28')
      }
    }
  }
  if (v.ru == 'kirma' && !b.gar || ew) for (const z of[z0, z1]) kp(B, W + 1, .16, .1, xm, y0 - .03, z, BY);
  if (v.ru == 'kirma' && !b.gar || !ew) for (const x of[x0, x1]) kp(B, .1, .16, D + 1, x, y0 - .03, zm, BY);
  if (!b.gar) {
    /* baca, havalandırma, çanak anten */
    const cx = ew ? X + W * (.22 + rn() * .5): xm + sp * .45, cz = ew ? zm - sp * .35: Y + D * .3;
    kp(B, .75, 1.7, .6, cx, yt - .35, cz, '#7d4a3a');
    kp(B, .9, .12, .75, cx, yt + .5, cz, '#8f8a7e');
    kp(B, .24, .24, .24, cx - .15, yt + .62, cz, '#5a3a2c');
    const px = ew ? X + W * .8: xm - sp * .5, pz = ew ? zm + sp * .4: Y + D * .7;
    kp(B, .14, .5, .14, px, y0 + rh * .62, pz, '#8f9696');
    kp(B, .24, .05, .24, px, y0 + rh * .62 + .26, pz, '#8f9696')
  }
  /* pencereler: güney ve doğu; kepenkli */
  const cep = (sd, len) => {
    const P2 = (t, o) =>
      sd == 's' ? [X + t, Y + D + o]: sd == 'n' ? [X + t, Y - o]: sd == 'e' ? [X + W + o, Y + t]: [X - o, Y + t],
      ry = sd == 's' || sd == 'n' ? 0: 1.5708,
      k = (l, w, h, d, t, y, o, c, rz = 0) => {const [x, z] = P2(t, o); kp(l, w, h, d, x, y, z, c, ry, 0, rz)},
      dr = b.d.filter(q => q[0] == sd).map(q => q[1] + b.dw / 2);
    if (b.gar) {
      if (dr.length) {
        const t = dr[0];
        k(B, 3.3, 2.4, .1, t, 1.2, .03, BY);
        k(B, 2.9, .5, .1, t, 2, .06, '#cfcabb');
        for (let i = 0; i < 3; i++) k(B, 2.9, .03, .12, t, 1.8 + i * .16, .06, '#8f8a7e');
        k(B, 2.9, 1.75, .1, t, .9, .05, '#17181a')
      } else if (sd == 'e') k(B, 1.1, .9, .1, len / 2, 1.55, .03, BY), k(CA, .9, .7, .1, len / 2, 1.55, .05, '#fff');
      return
    }
    const n = Math.max(1, Math.floor((len - 1) / 3)), st = len / n;
    for (let i = 0; i < n; i++) {
      const t = (i + .5) * st;
      if (dr.some(q => Math.abs(q - t) < 1.75)) continue;
      const gen = rn() < .35 ? 1.5: .95, ka = rn();
      k(B, gen + .24, 1.25, .1, t, 1.62, .02, BY);
      const kr = v.hr && rn() < .6;
      kr ? k(B, gen, 1.02, .1, t, 1.62, .04, '#0d0e0f'): k(CA, gen, 1.02, .1, t, 1.62, .04, '#fff');
      k(B, .05, 1.02, .1, t, 1.62, .055, BY);
      if (!kr) k(B, gen, .05, .1, t, 1.66, .055, BY);
        else for (let j = 0; j < 4; j++)
          k(B, .05 + rn() * .13, .1 + rn() * .22, .02, t + (rn() - .5) * gen * .85,
            1.17 + rn() * .1 + (j > 2 ? .8: 0), .095, '#8fa3a6', rn() * 3);
      k(B, gen + .36, .08, .22, t, .98, .06, BY);
      for (const s2 of[-1, 1]) {
        if (ka < .12 && s2 > 0 || v.hr && rn() < .3) continue;
        const eg = v.hr && rn() < .34 ? s2 * -.2: 0;
        k(B, .36, 1.2, .07, t + s2 * (gen / 2 + .32) - eg * .4, 1.62 - Math.abs(eg) * .3, .05 + Math.abs(eg) * .1,
          v.ke, eg);
        if (!eg)
          for (let j = 0; j < 5; j++)
            k(B, .27, .03, .08, t + s2 * (gen / 2 + .32), 1.24 + j * .19, .06, hx(v.ke).multiplyScalar(.62))
      }
      if (v.hr ? ka > .42: ka > .84)
        for (const y of v.hr ? ka > .75 ? [1.3, 1.62, 1.92]: [1.4, 1.8]: [1.35, 1.75])
          k(B, gen + .3, .17, .05, t, y, .13 + rn() * .03,
            v.hr ? ['#6f5338', '#7d6045', '#5d4732'][rn() * 3 | 0]: '#8a6442', v.hr ? (rn() - .5) * .34: 0);
      if (ka > .3 && ka < .42) k(B, .6, .4, .45, t, 1.2, .2, '#b9b8ae'); else if (ka < .3 && sd == 's') {
        k(B, gen, .2, .24, t, .86, .18, '#6a4a30');
        for (let j = 0; j < 6; j++)
          k(B, .13, .16, .14, t - gen / 2 + .12 + j * gen / 6, 1.02, .19, j % 3 ? '#4f6b35': '#a8432f')
      }
    }
    for (const t of dr) {
      k(B, 1.4, 2.3, .1, t, 1.15, .03, BY);
      k(B, 1.02, 2.05, .1, t, 1.03, .05, v.hr ? '#0c0c0b': v.kp);
      if (v.hr) {
        const [x, z] = P2(t - .82, .42);
        kp(B, .98, 2, .06, x, 1.02, z, v.kp, ry + 1.1, 0, .04);
        k(B, 1.5, .12, .5, t, .06, .25, '#77736a');
        continue
      }
      k(CA, .5, .5, .1, t, 1.6, .07, '#fff');
      k(B, .04, .5, .12, t, 1.6, .07, v.kp);
      k(B, .07, .07, .12, t + .38, 1.02, .08, '#c2a45c');
      k(B, 1.5, .12, .5, t, .06, .25, '#8f8a7e');
      k(B, .14, .24, .16, t + .95, 1.9, .1, '#2a2622')
    }
  };
  for (const [q, l]of[['s', W], ['e', D], ['n', W], ['w', D]]) cep(q, l);
  if (v.hr) {
    const q = harapCati(O, B, b, rn, y0);
    O.length = 0;
    O.push(...q)
  }
  if (v.vr && !b.gar) {
    /* veranda çatısı */
    const [a, z, w, d] = v.vr;
    O.push([[[a - .25, 2.05, z + d + .3], [a + w + .25, v.hr ? 1.5: 2.05, z + d + .3], [a + w + .25, 2.62, z - .02],
      [a - .25, 2.62, z - .02]]]);
    kp(B, w + .5, .16, .08, a + w / 2, v.hr ? 1.73: 2, z + d + .3, BY, 0, 0, v.hr ? -Math.atan2(.55, w + .5): 0);
    for (const x of[a + .12, a + w - .12])
      v.hr && x > a + 1 ? kp(B, .14, 1.5, .14, x + .12, .72, z + d - .12, BY, 0, 0, .16):
        kp(B, .14, 1.95, .14, x, 1, z + d - .12, BY)
  }
  const key = v.id + (b.gar ? 'g': '');
  let M = VSK.get(key);
  if (!M) {
    M = [mSid.clone(), mBoya.clone(),
      MS({map: kirmT, normalMap: CATI_N.k, roughness: .92, side: 2,
        color: hx(v.ca).multiplyScalar(v.hr ? 1.15: 1.5)}),
      CM.cam.clone()];
    VSK.set(key, M);
    for (const m of M) MATS.add(m)
  }
  const gr = new THREE.Group(), ek = (g, m, c) => {
    const o = new THREE.Mesh(g, m);
    o.castShadow = c;
    o.receiveShadow = true;
    gr.add(o)
  };
  ek(birles(S), M[0], true);
  ek(birles(B), M[1], true);
  ek(yuzler(O.map(q => [q[0]])), M[2], true);
  if (CA.length) ek(birles(CA), M[3], false);
  let M9 = M;
  if (v.hr) {M9 = [...M]; harapKir(b, gr, M9)}
  sc.add(gr);
  skins.push({b, gr, o: 1, M: M9})
}
/* çit, veranda tabanı, taş yol: arsa başına tek parça */
function bahce3(add0, M, add, VL = VILLA) {
  const BT = [];
  for (const v of VL) {
    const L = [], [lx, ly, lw, lh] = v.lot, rn = TOH(v.n * 97 + 3), C = new Map,
      k = (w, h, d, x, y, z, c, ry = 0, rz = 0) => {
      const q = w + '|' + h + '|' + d;
      let g = C.get(q);
      g || C.set(q, g = new THREE.BoxGeometry(w, h, d));
      L.push([g, new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0, ry, rz)).setPosition(x, y, z),
        c.isColor ? c: hx(c)])
    };
    for (const [x, z, d]of v.seg) {
      const p = (t, o = 0) => d ? [x + o, z + t]: [x + t, z + o], r = d ? 1.5708: 0, kr = rn(),
        eg = v.hr && v.ci != 'cali' && kr < .3 ? (kr - .15) * 1.3: 0;
      const kt = (w, h, dd, t, y, c, o = 0, rz = 0) => {
        if (v.hr && v.ci != 'cali' && h > .8 && rn() < .16) return;
        const [a, b] = p(t, o + eg * y);
        k(w, h, dd, a, y, b, v.hr ? hx(c).multiplyScalar(.72 + rn() * .16): c, r, rz + eg * .4)
      };
      if (v.ci == 'tahta') {
        for (const y of[.32, .98]) kt(1, .08, .05, 0, y, '#5a4330', -.05);
        if ((x + z | 0) % 2) kt(.11, 1.35, .11, -.45, .67, '#5a4330', -.06);
        for (let i = 0; i < 5; i++)
          if (rn() > .05)
            kt(.185, 1.25, .03, -.4 + i * .2, .65, ['#7d5f42', '#735539', '#86684a'][rn() * 3 | 0], 0,
              rn() < .05 ? .12: 0)
      } else if (v.ci == 'beyaz') {
        for (const y of[.28, .68]) kt(1, .07, .04, 0, y, '#cfcabb');
        if ((x + z | 0) % 2) kt(.1, 1, .1, -.45, .5, '#d6d1c3');
        for (let i = 0; i < 4; i++)
          if (rn() > .06)
            kt(.11, .85, .03, -.37 + i * .25, .46, rn() < .8 ? '#d6d1c3': '#b9b4a4', .03, rn() < .06 ? .2: 0)
      } else if (v.ci == 'cali') {
        const c = ['#3f5a30', '#4a6637', '#37502b'];
        kt(1.04, .95, .62, 0, .48, c[kr * 3 | 0]);
        for (let i = 0; i < 20; i++) {
          const q = rn(), t = rn() - .5, u = q < .55 ? (rn() - .5) * .6: .33, h = q < .55 ? .97: .1 + rn() * .85;
          k(.17, .05, .12, x + (d ? u: t), h, z + (d ? t: u),
            ['#4f6e38', '#587a3e', '#35502a', '#6a8446'][rn() * 4 | 0], rn() * 3, (rn() - .5) * 1.2)
        }
      } else if (v.ci == 'tas') {
        kt(1, .62, .36, 0, .31, '#857f74');
        kt(1.02, .08, .44, 0, .66, '#a39d8f');
        for (let i = 0; i < 3; i++)
          kt(.28, .17, .38, -.33 + i * .33, .15 + rn() * .35, rn() < .5 ? '#958e81': '#746e64')
      } else {
        kt(1, .24, .24, 0, .12, '#8f8a7e');
        for (const y of[.38, 1.02]) kt(1, .05, .05, 0, y, '#1f2224');
        if ((x + z | 0) % 3 == 0) kt(.12, 1.3, .12, -.45, .65, '#1f2224');
        for (let i = 0; i < 5; i++) kt(.035, 1, .035, -.4 + i * .2, .68, '#26292b')
      }
    }
    /* kapı direkleri ve açık kanat */
    const y1 = ly + lh - .5;
    for (const [a, w]of v.kap) {
      for (const x of[a - .02, a + w + .02])
        k(.2, 1.35, .2, x, .67, y1,
          v.ci == 'beyaz' ? '#d6d1c3': v.ci == 'tas' ? '#857f74': v.ci == 'demir' ? '#1f2224': '#5a4330');
      if (w < 3) k(.06, .9, .9, a + .1, .55, y1 - .5, v.ci == 'beyaz' ? '#cfcabb': '#6a4a30', .35)
    }
    for (const [a, b, w, h]of v.yol) {
      const u = w > h;
      for (let i = 0; i < (u ? w: h); i += .98)
        k(.86, .05, .86, a + (u ? i + .5: .5) + (rn() - .5) * .06, .03, b + (u ? .5: i + .5) + (rn() - .5) * .06,
          ['#8b867a', '#7d786d', '#979285'][rn() * 3 | 0], (rn() - .5) * .12)
    }
    if (v.vr) {
      const [a, z, w, d] = v.vr;
      for (let i = 0; i < w * 4; i++)
        k(.235, .07, d, a + .125 + i * .25, .05, z + d / 2, ['#7d5f42', '#735539', '#86684a'][rn() * 3 | 0]);
      for (const x of[a + .5, a + w - .9]) k(.5, .42, .5, x, .28, z + .45, x > a + 1 ? '#8a4f35': '#6a4a30', .2)
    }
    if (v.oto) {const [a, z, w, h] = v.oto; BT.push(kb(w + .4, .05, h + 1.4, a + w / 2, .025, z + h / 2 + .7))}
      else if (!v.hr) BT.push(kb(2, .05, 1.2, v.kap[0][0] + 1, .025, ly + lh + .3));
    const o = add0(birles(L), mBoya, 0);
    o.castShadow = true;
    if (v.hr) continue;
    add('posta', v.pk[0], v.pk[1], 1, 0);
    add('copKova', v.pk[0] + (v.pk[0] > lx + lw - 4 ? -3.2: 1), v.pk[1] - .1, 1, .1);
    for (let i = 0; i < 4; i++)
      add(pick1(['paper', 'can', 'bottle', 'tire']), lx + 2 + R() * (lw - 4), ly + 2 + R() * (lh - 4), rnd(.8, 1.1))
  }
  M(BT, CM.yol)
}
