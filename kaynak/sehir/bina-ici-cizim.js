/* KONU: Bina içi duvarları, pencere, afiş ve mobilya çizimi */
function icDuvar(b, sk) {
  const I = G.ic[b.id];
  if (!I) return;
  const {g, rm, od, W, H} = I, X0 = b.x, Y0 = b.y,
    ch = (x, y) => x < 0 || y < 0 || x >= W || y >= H ? '~': g[y * W + x],
    od2 = (x, y) => x < 0 || y < 0 || x >= W || y >= H ? -1: rm[y * W + x], kon = c => '#+=!:'.includes(c),
    gr = new THREE.Group(), rn = TOH(b.x * 31 + b.y * 7 + 3), tone = od.map((o, i) => i * 7 + b.x);
  const BK = {}, ek = (k, al) => BK[k + al] = BK[k + al] || {k, al, p: [], n: [], c: [], u: [], a: [], ix: []},
    gorR = (id, j) => {
    const o = GOR[od[id]] || GOR.depo, v = o[j];
    const c = Array.isArray(v) ? v[1]: v;
    return [Array.isArray(v) ? v[0]: 'siva', hx(Array.isArray(c) ? c[tone[id] % c.length]: c)]
  };
  /* dikdörtgen yüz: a,b köşeleri taban çizgisi, dışa bakan normal */
  const yuz = (mk, col, ax, az, bx, bz, y0, y1, nx, nz, C) => {
    const q = ek(mk, y1 <= ALC + .001 ? 1: 0), o = q.p.length / 3,
      ko = [[ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az]];
    for (const [x, y, z]of ko) {
      q.p.push(X0 + x, y, Y0 + z);
      q.n.push(nx, 0, nz);
      const kr = y < .02 ? .62: 1;
      q.c.push(col.r * kr, col.g * kr, col.b * kr);
      q.u.push(nx ? z: x, y);
      q.a.push(...C)
    }
    const f = (bx - ax) * -nz + (bz - az) * nx;
    f < 0 ? q.ix.push(o, o + 1, o + 2, o, o + 2, o + 3): q.ix.push(o, o + 2, o + 1, o, o + 3, o + 2)
  };
  const ust = hx('#26231f'), tepe = (x0, z0, x1, z1, y, C) => {
    const q = ek('boya', 0), o = q.p.length / 3;
    for (const [x, z]of[[x0, z0], [x1, z0], [x1, z1], [x0, z1]]) {
      q.p.push(X0 + x, y, Y0 + z);
      q.n.push(0, 1, 0);
      q.c.push(ust.r, ust.g, ust.b);
      q.u.push(x, z);
      q.a.push(...C)
    }
    q.ix.push(o, o + 2, o + 1, o, o + 3, o + 2)
  };
  const D3 = [], CAM = [],
    kutu = (w, h, d, x, y, z, c, C, ry = 0, rx = 0) =>
      D3.push([new THREE.BoxGeometry(w, h, d),
        new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, 0, 'YXZ')).setPosition(X0 + x, y, Y0 + z),
        hx(c), C]),
    cam = (w, h, d, x, y, z, C) =>
      CAM.push([new THREE.BoxGeometry(w, h, d), new THREE.Matrix4().makeTranslation(X0 + x, y, Y0 + z), WHITE, C]),
    bol = (w, h, d, x, y, z, c, C) => {
    const a = y - h / 2, e = y + h / 2;
    if (a < ALC - .01 &&
      e > ALC + .01) {kutu(w, ALC - a, d, x, (a + ALC) / 2, z, c, C); kutu(w, e - ALC, d, x, (ALC + e) / 2, z, c, C)}
      else kutu(w, h, d, x, y, z, c, C)
  };
  const BR = [0, .5 - KAL, .5 + KAL, 1], FL = new Map, zem = (id, x0, z0, x1, z1) => {
    if (id < 0) return;
    const k = (GOR[od[id]] || GOR.depo)[0].join();
    let q = FL.get(k);
    q || FL.set(k, q = {m: zemin(...(GOR[od[id]] || GOR.depo)[0]), p: [], u: [], n: [], ix: []});
    const o = q.p.length / 3;
    for (const [x, z]of[[x0, z0], [x1, z0], [x1, z1], [x0, z1]]) {
      q.p.push(X0 + x, .09, Y0 + z);
      q.n.push(0, 1, 0);
      q.u.push(X0 + x, Y0 + z)
    }
    q.ix.push(o, o + 2, o + 1, o, o + 3, o + 2)
  };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const c = ch(x, y), id = od2(x, y);
    if (c == '~') continue;
    if (id >= 0) {
      let e = x;
      while (e < W && od2(e, y) == id) e++;
      if (od2(x - 1, y) != id) zem(id, x, y, e, y + 1);
      continue
    }
    for (const sx of[-1, 1]) for (const sz of[-1, 1]) {
      const q = [[sx, 0], [0, sz], [sx, sz]].map(([a, d]) => od2(x + a, y + d)).find(v => v >= 0);
      if (q != null) zem(q, x + (sx > 0 ? .5: 0), y + (sz > 0 ? .5: 0), x + (sx > 0 ? 1: .5), y + (sz > 0 ? 1: .5))
    }
    const L = kon(ch(x - 1, y)), Rr = kon(ch(x + 1, y)), U = kon(ch(x, y - 1)), Dd = kon(ch(x, y + 1)), yat = L || Rr;
    if (c == '#') {
      const dolu = (i, j) =>
        i < 0 || j < 0 || i > 2 || j > 2 ? 0:
          i == 1 && j == 1 || j == 1 && (i == 0 && L || i == 2 && Rr) || i == 1 && (j == 0 && U || j == 2 && Dd) ?
            1: 0,
        disa = (i, j) => {const a = i - 1, d = j - 1; return a < 0 && !L && 0 || 0};
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
        if (!dolu(i, j)) continue;
        const o = i != 1 ? 0: j != 1 ? 1: yat ? 0: 1, C = [X0 + x + .5, Y0 + y + .5, o];
        tepe(x + BR[i], y + BR[j], x + BR[i + 1], y + BR[j + 1], YUK, C);
        for (const [a, d]of DIR.map(q => [q[0], q[1]])) {
          const ni = i + a, nj = j + d;
          if (dolu(ni, nj)) {
            /* birleşme yeri: bitişik parça öbür yöne bağlı alçalıp bunu açıkta bırakabilir, üst yarısına yüz konur */
            const o2 = ni != 1 ? 0: nj != 1 ? 1: yat ? 0: 1;
            if (o2 == o || a < 0 || d < 0) continue;
            const X = i - 1 || a, Z = j - 1 || d;
            let r2 = -1;
            for (const [p, q]of a ? [[X, -1], [X, 1], [-X, -1], [-X, 1]]: [[-1, Z], [1, Z], [-1, -Z], [1, -Z]])
              if ((r2 = od2(x + p, y + q)) >= 0) break;
            const ux = a ? BR[i + 1]: BR[i], uz = d ? BR[j + 1]: BR[j], vx = a ? ux: BR[i + 1], vz = d ? uz: BR[j + 1],
              [mu, cu] = r2 < 0 ? ['siva', hx('#8f8a7e')]: gorR(r2, 1);
            yuz(mu, cu, x + ux, y + uz, x + vx, y + vz, ALC, YUK - .1, a, d, C);
            yuz('boya', r2 < 0 ? cu: gorR(r2, 3)[1], x + ux, y + uz, x + vx, y + vz, YUK - .1, YUK, a, d, C);
            continue
          }
          if (ni < 0 || ni > 2 || nj < 0 || nj > 2) {
            if ('#=!'.includes(ch(x + a, y + d)) && ch(x + a, y + d) != '!' && ch(x + a, y + d) != '=') continue
          }
          const sx = i - 1, sz = j - 1;
          let rid = -1;
          for (const [p, q]of[[a, d], [a || sx, d || sz], [sx, sz]])
            if ((p || q) && (rid = od2(x + p, y + q)) >= 0) break;
          const ax = a > 0 ? BR[i + 1]: BR[i], az = d > 0 ? BR[j + 1]: BR[j], bx = a ? ax: BR[i + 1],
            bz = d ? az: BR[j + 1],
            f = (k, cl, y0, y1) => yuz(k, cl, x + ax, y + az, x + bx, y + bz, y0, y1, a, d, C);
          if (rid < 0) {
            if (b.vil) {
              f('boya', hx(b.vil.al), 0, .78);
              f('siding', hx(b.vil.c), .78, ALC);
              f('siding', hx(b.vil.c), ALC, YUK);
              continue
            }
            const q = hx('#8f8a7e');
            f('siva', q, 0, ALC);
            f('siva', q, ALC, YUK);
            continue
          }
          const [ma, ca] = gorR(rid, 2), [mu, cu] = gorR(rid, 1), [, cs] = gorR(rid, 3);
          f('boya', cs, 0, .12);
          f(ma, ca, .12, 1);
          f('boya', cs, 1, 1.07);
          f(mu, cu, 1.07, ALC);
          f(mu, cu, ALC, YUK - .1);
          f('boya', cs, YUK - .1, YUK)
        }
      }
    } else if (c == '=') {
      const C = [X0 + x + .5, Y0 + y + .5, yat ? 0: 1], w = yat ? 1: .14, d = yat ? .14: 1;
      kutu(yat ? 1: .3, .34, yat ? .3: 1, x + .5, .17, y + .5, '#4a4d4e', C);
      kutu(yat ? 1: .34, .04, yat ? .34: 1, x + .5, .36, y + .5, '#8f9492', C);
      bol(yat ? .05: .12, 1.78, yat ? .12: .05, x + (yat ? .02: .5), 1.25, y + (yat ? .5: .02), '#2c3032', C);
      kutu(w, .2, d, x + .5, YUK - .1, y + .5, '#2c3032', C);
      cam(yat ? .95: .02, ALC - .4, yat ? .02: .95, x + .5, .4 + (ALC - .4) / 2, y + .5, C);
      cam(yat ? .95: .02, .93, yat ? .02: .95, x + .5, ALC + .465, y + .5, C)
    } else if (c == '!' && b.gar) {
      const C = [X0 + x + .5, Y0 + y + .5, 0];
      kutu(1, .3, .5, x + .5, YUK - .15, y + .5, '#b9b4a4', [C[0], C[1], C[2] + 2])
    } else if (c == '+' || c == '!' && b.vil) {
      const h = ch(x - 1, y) == '#' && ch(x + 1, y) == '#', C = [X0 + x + .5, Y0 + y + .5, h ? 0: 1],
        r0 = [od2(x, y - 1), od2(x, y + 1), od2(x - 1, y), od2(x + 1, y)].filter(v => v >= 0).map(v => od[v]),
        kc = c == '!' ? b.vil.kp:
          r0.some(v => /wc|banyo/.test(v)) ? '#c4c0b0': r0.includes('depo') ? '#6f7a7c': '#7a5638';
      for (const s of[.04, .96])
        bol(h ? .1: .72, YUK - .2, h ? .72: .1, x + (h ? s: .5), (YUK - .2) / 2, y + (h ? .5: s), '#5a4330', C);
      kutu(h ? 1: .72, .2, h ? .72: 1, x + .5, YUK - .1, y + .5, '#5a4330', [C[0], C[1], C[2] + 2]);
      /* açık kapı kanadı: duvara dayanık */
      const yn = rn() < .5 ? 1: -1, a = (1.25 + rn() * .25) * yn, u = .4;
      if (b.akp && b.akp.has(x + ',' + y)) {
        /* kanadı ayrı çizilir: avKapCiz */
      } else if (b.kpb && b.kpb.has(x + ',' + y)) {
        /* barikatlı kapı kapalı durur; kalın ki duvar kesilince içi boş görünmesin */
        for (const [y0, y1]of[[.03, ALC], [ALC, 1.98]])
          kutu(h ? .92: .54, y1 - y0, h ? .54: .92, x + .5, (y0 + y1) / 2, y + .5, kc, C)
      } else if (h) {
        const X = x + .08 + Math.cos(a) * u, Z = y + .5 + yn * .2 + Math.abs(Math.sin(a)) * u * yn;
        for (const [y0, y1]of[[.03, ALC], [ALC, 1.98]]) kutu(.8, y1 - y0, .045, X, (y0 + y1) / 2, Z, kc, C, -a);
      } else {
        const X = x + .5 + yn * .2 + Math.abs(Math.sin(a)) * u * yn, Z = y + .08 + Math.cos(a) * u;
        for (const [y0, y1]of[[.03, ALC], [ALC, 1.98]]) kutu(.045, y1 - y0, .8, X, (y0 + y1) / 2, Z, kc, C, a)
      }
    }
  }
  /* duvar süsleri: kameranın gördüğü yüzler (güneye ve doğuya bakan) */
  const AFQ = [], as = (i, w, h, x, y, z, f, C, cer) => {
    AFQ.push([i, w, h, x, y, z, f, C]);
    if (cer) kutu(f ? .03: w + .05, h + .05, f ? w + .05: .03, x - (f ? .012: 0), y, z - (f ? 0: .012), cer, C)
  }, yuksek = 'RxeukHgDCFAvtqIBX&?z>';
  let son = 0;
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
    const id = od2(x, y);
    if (id < 0) continue;
    const o = od[id], c = ch(x, y);
    for (const f of[0, 1]) {
      const wx = f ? x - 1: x, wy = f ? y: y - 1;
      if (ch(wx, wy) != '#') continue;
      const C = [X0 + wx + .5, Y0 + wy + .5, f], px = f ? wx + .5 + KAL + .02: x + .5,
        pz = f ? y + .5: wy + .5 + KAL + .02, dis = f ? wx == 0: wy == 0,
        yn = (s, q) => f ? [px + q, pz - s]: [px + s, pz + q];
      if ('TEO'.includes(c) && c != '.') {
        if (c == 'O') {
          const [a, d] = yn(0, .2);
          kutu(f ? .4: .8, .14, f ? .8: .4, a, 1.62, d, '#9aa09e', C);
          kutu(f ? .24: .3, .6, f ? .3: .24, yn(0, .12)[0], 1.98, yn(0, .12)[1], '#8a908e', C)
        } else {
          const [a, d] = yn(0, .17);
          kutu(f ? .34: .98, .58, f ? .98: .34, a, 1.72, d, '#a07a50', C);
          for (const s of[-.24,
            .24]) {const [p, q] = yn(s, .35); kutu(f ? .02: .44, .5, f ? .44: .02, p, 1.72, q, '#b08a5e', C)}
        }
        continue
      }
      if (c == 'L') {as(15, .55, .62, px, 1.62, pz, f, C, '#8f9696'); continue}
      if (yuksek.includes(c)) continue;
      const r = rn(),
        kn = ch(f ? x - 1: x - 1, f ? y - 1: y - 1) == '#' && ch(f ? x - 1: x + 1, f ? y + 1: y - 1) == '#';
      if (!kn || son > 0) {son--; continue}
      if (/salon\d?$|yatak|cocuk|mutfak/.test(o) && dis && r < .55) {
        /* pencere: çerçeve, cam, perde */
        const [a, d] = yn(0, 0);
        kutu(f ? .05: 1, 1, f ? 1: .05, a, 1.72, d, '#d9d3c2', C);
        kutu(f ? .06: .86, .86, f ? .86: .06, a, 1.72, d, '#31444c', C);
        kutu(f ? .075: .05, .9, f ? .05: .075, a, 1.72, d, '#d9d3c2', C);
        kutu(f ? .075: .9, .05, f ? .9: .075, a, 1.72, d, '#d9d3c2', C);
        const pc = ['#8f4a44', '#6f7f58', '#c4b07a', '#5c6b7c'][tone[id] % 4];
        for (const s of[-.52,
          .52]) {const [p, q] = yn(s, .05); kutu(f ? .07: .22, 1.02, f ? .22: .07, p, 1.72, q, pc, C)}
        son = 1
      }
        else if (/salon\d?$|yatak|cocuk|hol/.test(o) &&
          r < .5) {as(rn() * 3 | 0, .62, .5, px, 1.7, pz, f, C, '#4a3422'); son = 2}
          else if (o == 'ofis' && r < .6) {
        as(r < .2 ? 3: r < .42 ? 12: 8, r < .2 ? .42: .78, r < .2 ? .42: .6, px, 1.72, pz, f, C, '#4a3422');
        son = 1
      }
        else if (o == 'market' && r < .6) {as(4 + (rn() * 3 | 0), .74, .74, px, 1.68, pz, f, C); son = 2}
          else if (o == 'eczane' && r < .6) {as(r < .3 ? 7: r < .45 ? 3: 11, .6, .6, px, 1.7, pz, f, C); son = 2}
            else if (/fuaye|oyun/.test(o) &&
              r < .7) {as(r < .35 ? 9: 10, .66, .92, px, 1.66, pz, f, C, '#c9a13a'); son = 1}
              else if (o == 'kafe' && r < .7) {as(r < .45 ? 14: 2, 1, .8, px, 1.72, pz, f, C, '#4a3422'); son = 1}
                else if (/giyim|moda|elektronik|oyuncak|kitap|silah|avm/.test(o) && r < .42) {
        as(o == 'silah' ? (r < .2 ? 0: 8): r < .22 ? 4: r < .32 ? 10: 3, .62, .62, px, 1.7, pz, f, C,
          o == 'silah' ? '#33261a': 0);
        son = 2
      }
        else if (/depo|wc/.test(o) && r < .24) {as(r < .12 ? 11: 3, .42, .42, px, 1.7, pz, f, C); son = 2}
          else if (r > .93) {const [p, q] = yn(0, 0); kutu(f ? .03: .1, .14, f ? .1: .03, p, 1.16, q, '#d9d3c2', C)}
    }
  }
  /* halılar: sehpanın ve büyük yatağın altında */
  if (b.vil) {
    const hl = (cx, cz, w, d, i) => {
      for (const [a, e]of[[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
        while (w > 1.2 && od2(cx + a * w / 2 | 0, cz + e * d / 2 | 0) != od2(cx | 0, cz | 0)) w -= .2;
        while (d > 1 && od2(cx + a * w / 2 | 0, cz + e * d / 2 | 0) != od2(cx | 0, cz | 0)) d -= .2
      }
      const g2 = new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2).translate(X0 + cx, .101, Y0 + cz);
      const o = new THREE.Mesh(g2, KLM(i));
      o.receiveShadow = true;
      gr.add(o)
    };
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const c = ch(x, y);
      if (c == 'm') hl(x + .5, y + .6, 3.3, 2.3, b.vil.n);
        else if (c == '%' && ch(x - 1, y) != '%' && ch(x, y - 1) != '%') hl(x + 1, y + 1.5, 2.7, 1.9, b.vil.n + 2)
    }
  }
  /* sinema perdesi */
  if (b.id == 'z') {
    const C = [X0 + 14.5, Y0 + .5, 0], z = .5 + KAL;
    bol(19, 1.95, .04, 14.5, 1.3, z + .03, '#cfcdc2', C);
    for (const x of[4.2, 24.8])
      for (let i = 0; i < 6; i++)
        bol(.2, 2.15, .1 + i % 2 * .06, x - .55 + i * .2, 1.2, z + .08, i % 2 ? '#6a1b1b': '#7f2422', C)
  }
  const at3 = (g2, n, C) => g2.setAttribute('aC', new THREE.Float32BufferAttribute(C, 3)), ekle = (geo, m, cast) => {
    const o = new THREE.Mesh(geo, m);
    o.receiveShadow = true;
    o.castShadow = !!cast;
    gr.add(o);
    return o
  };
  for (const q of Object.values(BK)) {
    const g2 = new THREE.BufferGeometry();
    for (const [k, v, n]of[['position', 'p', 3], ['normal', 'n', 3], ['color', 'c', 3], ['uv', 'u', 2],
      ['aC', 'a', 3]])
      g2.setAttribute(k, new THREE.Float32BufferAttribute(q[v], n));
    g2.setIndex(q.ix);
    ekle(g2, q.k == 'boya' ? icBoya: DVM[q.k], q.al)
  }
  for (const q of FL.values()) {
    const g2 = new THREE.BufferGeometry();
    for (const [k, v, n]of[['position', 'p', 3], ['normal', 'n', 3], ['uv', 'u', 2]])
      g2.setAttribute(k, new THREE.Float32BufferAttribute(q[v], n));
    g2.setIndex(q.ix);
    ekle(g2, q.m)
  }
  const ac = (l) => {
    const a = [];
    for (const [g2, , , C]of l) for (let i = 0; i < g2.attributes.position.count; i++) a.push(...C);
    return a
  };
  for (const [l, m]of[[D3.filter(q => q[1].elements[13] < ALC), icBoya],
    [D3.filter(q => q[1].elements[13] >= ALC), icBoya], [CAM, icCam]])
    if (l.length) {
    const g2 = birles(l);
    at3(g2, 0, ac(l));
    ekle(g2, m, l != CAM && l[0][1].elements[13] < ALC)
  }
  if (AFQ.length) {
    const p = [], n = [], u = [], a = [], ix = [];
    for (const [i, w, h, x, y, z, f, C]of AFQ) {
      const o = p.length / 3, U = i % 4 / 4, V = 1 - ((i / 4 | 0) + 1) / 4;
      for (const [s, t]of[[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        p.push(X0 + x + (f ? .012: s * w / 2), y + t * h / 2, Y0 + z + (f ? -s * w / 2: .012));
        n.push(f ? 1: 0, 0, f ? 0: 1);
        u.push(U + (s > 0 ? .249: .001), V + (t > 0 ? .249: .001));
        a.push(...C)
      }
      ix.push(o, o + 1, o + 2, o, o + 2, o + 3)
    }
    const g2 = new THREE.BufferGeometry();
    g2.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g2.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
    g2.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2));
    at3(g2, 0, a);
    g2.setIndex(ix);
    ekle(g2, icAf)
  }
  if (b.akp) avKapCiz(b, gr);
  sc.add(gr);
  sk.ic = gr
}
/* görüş karartması için: bu duvar şu an ne kadar yüksek çiziliyor */
const icBoy = (b, X, Y) => {
  const I = G.ic && G.ic[b.id];
  if (!I) return 1.35;
  const x = X - b.x | 0, y = Y - b.y | 0,
    k = (a, d) => {const c = I.g[(y + d) * I.W + x + a]; return c && '#+=!:'.includes(c)}, yat = k(-1, 0) || k(1, 0);
  return (yat ? Math.floor(Y) + .5 - P.y / T: Math.floor(X) + .5 - P.x / T) < -.5 ? YUK: ALC
};
/* mobilyayı çizer */
const YAZ = new Map;
const ATR = ['#ffffff', '#ffb4a0', '#a8c8ff', '#c8ffb8'].map(c => hx(c));
function ic1(e, x, z, ht) {
  const X = x + e.dx, Z = z + e.dy, r = e.ry;
  let k = e.mob;
  if (e.sb != null) k = 'sebil' + Math.min(4, Math.ceil(e.sb / 2));
  const id = k + (e.t == 'low' ? 's': e.n) + (e.v * 6 | 0) + (r > 3 || r < 0 ? 'a': '') + (e.bm ? 'b': '');
  let m = YAZ.get(id);
  if (!m) {
    const al = e.of2 && (r > 3 || r < 0) && LIB[k + 'a1'] ? 'a': '',
      B = 'bnk' + (b0 => LIB['bnk' + b0] ? b0: 'mutfak')(e.bt);
    if (k == 'bnk') m = B;
      else if (k == 'vitrin') m = (e.lt == 'silah' ? 'vitrinS': 'vitrin') + (e.n ? 1 + (e.v * 2 | 0): 0);
        else if (RAF[k] || /^(mrkG|oynG|ktpG|slhG|slh|dolapCam|reyon|aski|katMasa)$/.test(k))
          m = k + al + (e.n ? 1 + (e.v * 2 | 0): LIB[k + al + 4] ? (e.bm ? 4: e.v < .5 ? 0: 3): 0);
          else if (LIB[k + '2']) m = k + (e.v * 3 | 0);
            else if (LIB[k + '1'] && LIB[k + '0']) m = k + (k == 'koli' ? (e.n ? 1: 0): e.v * 2 | 0); else m = k;
    if (k != 'bnk') YAZ.set(id + (k == 'vitrin' ? e.lt: ''), m)
  }
  if (G.avm) {
    const v = 'v_' + (m == 'atari1' ? 'atari0': /^kanepe/.test(m) ? 'kanepeY': /^yatak/.test(m) ? 'demirYat': m);
    if (LIB[v]) m = v
  }
  const L = LIB[m];
  if (!L) throw Error('mobilya yok: ' + m);
  if (L.kz == null) kalin(m);
  const o = e.of2 ? Math.max(0, 1 - KAL - L.kz - .01): 0;
  ao(X - Math.sin(r) * o * .6, Z - Math.cos(r) * o * .6, e.dx || e.dy ? 2.3: 1.35, e.mob == 'merdivenIc' ? 3: 1.15,
    r);
  put(m, X - Math.sin(r) * o, .08, Z - Math.cos(r) * o, r, 1, 1, 1, 0, 0,
    ht || (m == 'v_atari0' ? ATR[e.v * 4 | 0]: null));
  if (e.top)
    put(G.avm && LIB['v_' + e.top] ? 'v_' + e.top: e.top, X, e.top == 'yazarkasa' ? .98: .98, Z,
      r + (e.top == 'yazarkasa' ? 0: 0))
}
