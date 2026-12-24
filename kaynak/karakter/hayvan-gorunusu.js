/* KONU: Köpek ve domuzun modeli */
/* ---- hayvanlar: gövde burada yontulur (yumuşak birleşen kapsüller → yüzey ağı), üstüne kat kat kürk ---- */
const HB = {}, BEAST = {dog: 1, pig: 1}, FURN = phone ? 4: 7;
{
  const smin = (a, b, k) => {const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25};
  /* prim: [kemik, ax,ay,az, bx,by,bz, ra, rb, yassılık x] */
  const build = (k, o) => {
    const Pm = o.prims.flatMap(q =>
      q[1] && q[0] >= 8 || q[0] >= 20 ?
        [q, q.map((v, i) => i == 0 ? (v >= 20 ? 21: v + 3): i == 1 || i == 4 ? -v: v)]: [q]),
      dv = new Float32Array(Pm.length);
    const f = (x, y, z) => {
      let d = 9;
      for (let i = 0; i < Pm.length; i++) {
        const q = Pm[i], s = q[9] || 1, ax = q[1], bx = q[4] - ax, by = q[5] - q[2], bz = q[6] - q[3], px = x - ax,
          py = y - q[2], pz = z - q[3], L = bx * bx + by * by + bz * bz,
          t = L ? clamp((px * bx + py * by + pz * bz) / L, 0, 1): 0, ex = (px - bx * t) / s, ey = py - by * t,
          ez = pz - bz * t,
          e = (Math.sqrt(ex * ex + ey * ey + ez * ez) - (q[7] + (q[8] - q[7]) * t)) * Math.min(1, s);
        dv[i] = e;
        d = smin(d, e, o.k)
      }
      return d
    };
    const [X0, Y0, Z0, X1, Y1, Z1] = o.box, h = o.h, nx = Math.ceil((X1 - X0) / h) + 1,
      ny = Math.ceil((Y1 - Y0) / h) + 1, nz = Math.ceil((Z1 - Z0) / h) + 1, F = new Float32Array(nx * ny * nz),
      ix = (i, j, l) => i + nx * (j + ny * l);
    for (let l = 0; l < nz; l++)
      for (let j = 0; j < ny; j++)
        for (let i = 0; i < nx; i++) F[ix(i, j, l)] = f(X0 + i * h, Y0 + j * h, Z0 + l * h);
    const id = new Int32Array(nx * ny * nz).fill(-1), V = [], I = [];
    for (let l = 0; l < nz - 1; l++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
      let sx = 0, sy = 0, sz = 0, c = 0;
      const g = (a, b, d) => F[ix(i + a, j + b, l + d)], E = (a, b) => {
        const p = g(...a), q = g(...b);
        if (p < 0 != q < 0) {
          const t = p / (p - q);
          sx += a[0] + (b[0] - a[0]) * t;
          sy += a[1] + (b[1] - a[1]) * t;
          sz += a[2] + (b[2] - a[2]) * t;
          c++
        }
      };
      for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) {
        E([0, a, b], [1, a, b]);
        E([a, 0, b], [a, 1, b]);
        E([a, b, 0], [a, b, 1])
      }
      if (c) {id[ix(i, j, l)] = V.length / 3; V.push(X0 + (i + sx / c) * h, Y0 + (j + sy / c) * h,
        Z0 + (l + sz / c) * h)}
    }
    const quad = (a, b, c, d, fl) => {
      if (a < 0 || b < 0 || c < 0 || d < 0) return;
      fl ? I.push(a, c, b, a, d, c): I.push(a, b, c, a, c, d)
    };
    for (let l = 1; l < nz - 1; l++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
      const s = F[ix(i, j, l)] < 0;
      if (s != F[ix(i + 1, j, l)] < 0)
        quad(id[ix(i, j - 1, l - 1)], id[ix(i, j, l - 1)], id[ix(i, j, l)], id[ix(i, j - 1, l)], !s);
      if (s != F[ix(i, j + 1, l)] < 0)
        quad(id[ix(i - 1, j, l - 1)], id[ix(i - 1, j, l)], id[ix(i, j, l)], id[ix(i, j, l - 1)], !s);
      if (s != F[ix(i, j, l + 1)] < 0)
        quad(id[ix(i - 1, j - 1, l)], id[ix(i, j - 1, l)], id[ix(i, j, l)], id[ix(i - 1, j, l)], !s)
    }
    const n = V.length / 3, N = new Float32Array(n * 3), si = new Uint8Array(n * 4), sw = new Uint8Array(n * 4),
      fu = new Float32Array(n * 4), col = new Float32Array(n * 3), v = new V3(), c = new THREE.Color();
    for (let i = 0; i < n; i++) {
      let x = V[i * 3], y = V[i * 3 + 1], z = V[i * 3 + 2];
      const e = .004;
      for (let t = 0; t < 2; t++) {
        const d = f(x, y, z);
        v.set(f(x + e, y, z) - d, f(x, y + e, z) - d, f(x, y, z + e) - d).normalize();
        x -= v.x * d;
        y -= v.y * d;
        z -= v.z * d
      }
      V[i * 3] = x;
      V[i * 3 + 1] = y;
      V[i * 3 + 2] = z;
      v.set(f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z),
        f(x, y, z + e) - f(x, y, z - e)).normalize().toArray(N,
        i * 3);
      f(x, y, z);
      const wb = new Float32Array(nB);
      let mb = 0;
      for (let q = 0; q < Pm.length; q++) {
        const w = Math.exp(-Math.max(0, dv[q]) / o.tau);
        if (w > wb[Pm[q][0]]) wb[Pm[q][0]] = w
      }
      const od = [...wb.keys()].sort((a, b) => wb[b] - wb[a]).slice(0, 4), sm = od.reduce((s, b) => s + wb[b], 0);
      let left = 255;
      od.forEach((b, j) => {
        si[i * 4 + j] = b;
        const w = j == 3 ? left: Math.min(left, Math.round(wb[b] / sm * 255));
        sw[i * 4 + j] = w;
        left -= w
      });
      if (left > 0) sw[i * 4] += left;
      mb = od[0];
      const r = o.look(x, y, z, v, mb, c);
      fu.set([r[0], r[1], r[2], 0], i * 4);
      c.toArray(col, i * 3)
    }
    /* kürk katları: 0 deri, sonrası dışa ve geriye taranmış */
    const cnt = n * (FURN + 1), big = new THREE.BufferGeometry(), rep = (a, s) => {
      const t = new a.constructor(a.length * (FURN + 1));
      for (let q = 0; q <= FURN; q++) t.set(a, q * a.length);
      return t
    }, Vb = rep(Float32Array.from(V)), Fb = rep(fu), Ib = new Uint32Array(I.length * (FURN + 1));
    for (let q = 0; q <= FURN; q++) {
      for (let i = 0; i < n; i++) Fb[(q * n + i) * 4 + 3] = q / FURN;
      for (let i = 0; i < I.length; i++) Ib[q * I.length + i] = I[i] + q * n
    }
    big.setAttribute('position', new THREE.BufferAttribute(Vb, 3));
    big.setAttribute('normal', new THREE.BufferAttribute(rep(N), 3));
    big.setAttribute('color', new THREE.BufferAttribute(rep(col), 3));
    big.setAttribute('aF', new THREE.BufferAttribute(Fb, 4));
    big.setAttribute('skinIndex', new THREE.BufferAttribute(rep(si), 4));
    big.setAttribute('skinWeight', new THREE.BufferAttribute(rep(sw), 4, true));
    big.setIndex(new THREE.BufferAttribute(Ib, 1));
    const bones = o.bones.map(b => new V3(...b)),
      ch = HB[k] = {g: big, b: bones, off: bones.map((b, i) => i ? b.clone().sub(bones[BP[i]]): b.clone()),
        tri: I.length / 3, grow: [], o,
        mat: new THREE.MeshStandardMaterial({vertexColors: true, roughness: .88, skinning: true}),
        fx: m =>
          paintFx(m, 'kurk',
            `float L=vF.w;if(L>0.){if(vF.x<.002)discard;vec3 q=vR*vec3(95.,95.,46.);vec3 ce=floor(q);float h=h3(ce+3.);vec2 dd=length(fract(q)-.5)*vec2(1.);if(h<L*L*.9+.06||dd.x>.72-.42*L)discard;}float nn=n3(vR*14.);c*=mix(vF.x>.002?.42:1.,1.22,L)*(.72+.56*nn);`,
            {vh: 'attribute vec4 aF;varying vec4 vF;\n',
              v: 'vF=aF;float fl=aF.w*aF.x;transformed+=normal*fl+vec3(0.,aF.z,-aF.y)*fl*aF.w;',
              fh: 'varying vec4 vF;\n'})};
    return ch
  };
  const col = (c, a, b, t) => c.copy(a).lerp(b, clamp(t, 0, 1)), K = (h) => hx(h), hard = (ch, mat, list) => {
    const geo = merge(list.map(q => [q.g, q.m])), n = geo.attributes.position.count, si = new Uint8Array(n * 4),
      sw = new Uint8Array(n * 4);
    let o = 0;
    for (const q of list) {
      const c = q.g.attributes.position.count;
      for (let i = 0; i < c; i++) {si[(o + i) * 4] = q.b; sw[(o + i) * 4] = 255}
      o += c
    }
    geo.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4));
    geo.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4, true));
    mat.skinning = true;
    MATS.add(mat);
    ch.grow.push({g: geo, m: mat})
  },
    ball = (b, x, y, z, s, sy = s, sz = s) =>
      ({b, g: new THREE.IcosahedronGeometry(1, 2),
        m: new THREE.Matrix4().compose(new V3(x, y, z), new THREE.Quaternion(), new V3(s, sy, sz))}),
    tooth = (b, p, d, r, h) =>
      ({b, g: new THREE.ConeGeometry(r, h, 6).translate(0, h / 2, 0),
        m: new THREE.Matrix4().compose(new V3(...p),
          new THREE.Quaternion().setFromUnitVectors(AY, new V3(...d).normalize()), new V3(1, 1, 1))});
  /* KÖPEK: kaburgası sayılan, yarasıyla başıboş sürü köpeği */
  {
    const a = K('#1d1917'), b = K('#8a5c34'), d = K('#17120e'), w = K('#6e1c14'), t = K('#a8835a');
    const ch = build('dog',
      {h: .021, k: .05, tau: .022, box: [-.22, -.03, -.88, .22, 1.02, .92],
        bones: [[0, .62, -.3], [0, .63, -.06], [0, .61, .18], [0, .68, .34], [0, .84, .5], [0, .79, .56],
          [0, .66, -.4], [0, .6, -.58], [.085, .56, .24], [.088, .35, .17], [.088, .14, .21], [-.085, .56, .24],
          [-.088, .35, .17], [-.088, .14, .21], [.08, .58, -.32], [.088, .37, -.24], [.088, .2, -.42],
          [-.08, .58, -.32], [-.088, .37, -.24], [-.088, .2, -.42], [.055, .93, .47], [-.055, .93, .47]],
        prims: [[0, 0, .62, -.33, 0, .62, -.16, .095, .085], [1, 0, .625, -.16, 0, .61, .02, .084, .105],
          [2, 0, .6, .05, 0, .59, .22, .128, .118, .86], [2, 0, .52, .12, 0, .55, .26, .075, .07],
          [3, 0, .65, .27, 0, .8, .45, .085, .072], [4, 0, .85, .48, 0, .85, .53, .078, .07],
          [4, 0, .835, .56, 0, .815, .72, .046, .033], [5, 0, .79, .55, 0, .782, .7, .026, .018],
          [6, 0, .66, -.4, 0, .6, -.58, .03, .026], [7, 0, .6, -.58, 0, .58, -.8, .027, .012],
          [8, .07, .57, .21, .085, .4, .19, .062, .04], [9, .086, .36, .17, .088, .16, .205, .034, .022],
          [10, .088, .14, .21, .088, .05, .225, .022, .02], [10, .088, .026, .235, .088, .022, .275, .026, .024, 1.1],
          [14, .065, .58, -.32, .085, .42, -.25, .082, .05], [15, .087, .38, -.24, .088, .22, -.4, .042, .021],
          [16, .088, .2, -.42, .088, .06, -.375, .021, .019],
          [16, .088, .026, -.365, .088, .022, -.32, .026, .023, 1.1],
          [20, .05, .9, .465, .085, 1.0, .45, .038, .012, .8]],
        look: (x, y, z, n, m, c) => {
      const s = Math.sin(x * 31 + z * 17) * Math.cos(z * 23 + y * 19);
      col(c, b, a, (y - .54) * 7 + s * .35 + n.y * .4);
      if (m == 4 || m == 5 || m >= 20) col(c, b, d, (z - .6) * 8 + .35);
      if (m >= 8 && m < 20 && y < .34) col(c, t, b, (y - .08) * 4);
      if (z > .735 && m == 4 && y > .8) c.copy(d);
      if (m >= 20 || m == 4 && y > .905 && z < .5) c.lerp(d, .55);
      if (m == 3) c.lerp(a, .5);
      const sc = Math.hypot((x - .1) * 1, (y - .6), (z + .12) * .8), s2 = Math.hypot(x + .08, y - .72, z - .32);
      let f = .038;
      if (sc < .075 || s2 < .05) {c.copy(w); f = .004}
        else if (m == 3 || m == 2 && y > .62) f = .06;
          else if (m == 4) f = z > .58 ? .007: .024;
            else if (m == 5) f = .004;
              else if (m == 7 || m == 6) f = .05; else if (m >= 20) f = .014; else if (m >= 8) f = y < .3 ? .01: .028;
      /* kaburga */
      if (m < 3 && Math.abs(x) > .06 && z > -.15 && z < .14 && y < .67) c.multiplyScalar(.8 + .3 * Math.sin(z * 95));
      return [f, m >= 8 && m < 20 ? .2: .9, n.y > 0 ? .05: -.4]
    }});
    hard(ch, MS({color: K('#0c0a09'), roughness: .25}), [ball(4, 0, .825, .757, .02, .017, .018)]);
    hard(ch, MS({color: K('#ffc23a'), emissive: K('#ff9a1c'), emissiveIntensity: 1.1, roughness: .2}),
      [ball(4, .043, .866, .578, .0125), ball(4, -.043, .866, .578, .0125)]);
    hard(ch, MS({color: K('#e6dcc2'), roughness: .4}),
      [1, -1].flatMap(s =>
        [tooth(4, [s * .019, .802, .715], [0, -1, .1], .0065, .034),
          tooth(5, [s * .014, .785, .69], [0, 1, .1], .0055, .026),
          ...arr(3, i => tooth(4, [s * .026, .803, .685 - i * .03], [0, -1, 0], .005, .016))]));
    hard(ch, MS({color: K('#8d2f33'), roughness: .4}), [ball(5, 0, .797, .635, .013, .005, .055)])
  }
  /* DOMUZ: yüksek omuzlu, yeleli, azı dişli yaban domuzu */
  {
    const a = K('#2b231d'), b = K('#5a4634'), d = K('#16110e'), s = K('#8d5f56'), g = K('#7c6a55');
    const ch = build('pig',
      {h: .026, k: .08, tau: .03, box: [-.34, -.03, -.84, .34, 1.12, 1.02],
        bones: [[0, .62, -.36], [0, .66, -.08], [0, .68, .2], [0, .67, .4], [0, .62, .54], [0, .52, .6],
          [0, .68, -.58], [0, .6, -.66], [.13, .5, .26], [.135, .3, .22], [.135, .13, .25], [-.13, .5, .26],
          [-.135, .3, .22], [-.135, .13, .25], [.125, .5, -.36], [.135, .31, -.3], [.135, .17, -.42],
          [-.125, .5, -.36], [-.135, .31, -.3], [-.135, .17, -.42], [.1, .78, .5], [-.1, .78, .5]],
        prims: [[0, 0, .62, -.42, 0, .63, -.2, .17, .2], [1, 0, .61, -.2, 0, .63, .05, .205, .225],
          [2, 0, .65, .08, 0, .66, .28, .235, .215, .88], [2, 0, .8, .14, 0, .78, .3, .1, .09, .6],
          [3, 0, .67, .36, 0, .65, .48, .19, .155], [4, 0, .64, .5, 0, .61, .62, .142, .105],
          [4, 0, .58, .64, 0, .51, .88, .076, .052], [4, 0, .51, .86, 0, .5, .91, .055, .055],
          [5, 0, .5, .62, 0, .455, .8, .046, .03], [6, 0, .68, -.58, 0, .6, -.66, .02, .015],
          [7, 0, .6, -.66, 0, .46, -.68, .014, .02], [8, .12, .54, .25, .135, .34, .23, .1, .056],
          [9, .135, .31, .22, .135, .15, .25, .046, .032], [10, .135, .13, .25, .135, .04, .262, .031, .036],
          [14, .11, .55, -.38, .135, .36, -.31, .13, .065], [15, .135, .32, -.3, .135, .19, -.41, .052, .034],
          [16, .135, .17, -.42, .135, .04, -.39, .031, .036], [20, .1, .75, .5, .175, .9, .46, .06, .016, .9]],
        look: (x, y, z, n, m, c) => {
      const q = Math.sin(x * 27 + z * 13) * Math.cos(z * 19 + y * 21);
      col(c, b, a, (y - .5) * 2.6 + q * .35);
      if (m == 4 || m == 5) col(c, g, a, (.72 - z) * 5);
      if (m >= 8 && m < 20) col(c, d, a, (y - .12) * 3);
      if (y < .07) c.copy(d);
      if (z > .875) c.copy(s);
      const rg = Math.abs(x) < .07 && n.y > .3 && z < .62;
      if (rg && m < 5) c.copy(d); else if (m < 4) c.lerp(b, clamp((Math.abs(x) - .09) * 5, 0, .7));
      if (m >= 20) c.copy(d);
      let f = m == 4 || m == 5 ? z > .7 ? .006: .03: m >= 20 ? .03: m >= 8 ? y < .3 ? .012: .04: .05;
      if (rg && m < 5) f = .13 * clamp((z + .55) * 2, .3, 1);
      if (m == 7) f = .07;
      if (z > .875 || y < .07) f = 0;
      return [f, .75, rg ? .45: -.3]
    }});
    hard(ch, MS({color: K('#e9dfc4'), roughness: .35}),
      [1, -1].flatMap(q =>
        [tooth(5, [q * .042, .485, .77], [q * .75, .75, .25], .0165, .12),
          tooth(4, [q * .05, .53, .8], [q * .7, .65, -.1], .014, .075)]));
    hard(ch, MS({color: K('#120b09'), roughness: .4}),
      [ball(4, .021, .505, .962, .011, .016, .008), ball(4, -.021, .505, .962, .011, .016, .008)]);
    hard(ch, MS({color: K('#e08a3a'), emissive: K('#c04a10'), emissiveIntensity: .6, roughness: .2}),
      [ball(4, .093, .668, .655, .0135), ball(4, -.093, .668, .655, .0135)])
  }
}
/* hayvan pozu: gövde yayları + ayak hedefli bacaklar */
const BQ = arr(nB, Qn), bq = Qn(), bv = Vn(), mD0 = new THREE.Matrix4();
function beast3(u, dead) {
  const ch = HB[u.type], pig = u.type == 'pig', r = rigFor(u, u.type),
    s = HU * (pig ? .98: 1.08) * (u.siz ?? (u.siz = rnd(.94, 1.08)));
  r.f = frameN;
  const A = u.an || (u.an = {ph: R(), t: R() * 9, lt: time, v: 0, g: 0, l: 0, hd: 0, jw: 0, hit: 0, sw: 9, bk: 9}),
    dt = clamp(time - A.lt, 0, .1) * donK(u);
  A.lt = time;
  A.t += dt;
  const v = dead ? 0: Math.hypot(u.vx, u.vy) / T / s;
  A.v = damp(A.v, v, 10, dt);
  u.ra ??= u.ang || 0;
  const da = wrapA((u.ang || 0) - u.ra);
  u.ra += da * (1 - Math.exp(-9 * dt));
  A.bend = damp(A.bend || 0, clamp(da, -.8, .8), 8, dt);
  const gal = clamp((A.v - (pig ? 1.9: 2.2)) / 1.2, 0, 1), trot = clamp((A.v - .9) / .8, 0, 1) * (1 - gal),
    mv = clamp(A.v / .35, 0, 1), St = lerp(lerp(pig ? .32: .36, pig ? .44: .5, trot), pig ? .62: .78, gal),
    D = lerp(lerp(.64, .5, trot), .36, gal);
  if (!dead) A.ph = (A.ph + dt * A.v * D / St) % 1;
  const pw = A.ph * 6.2832;
  if (u.hit > 0) A.hit = 1;
  A.hit = damp(A.hit, 0, 8, dt);
  if (u.sw > 0 && u.sw >= (A.ls || 0) + .01) A.sw = 0;
  A.ls = u.sw > 0 ? u.sw: 0;
  A.sw += dt;
  const bite = A.sw < .4 ? Math.sin(clamp(A.sw / .4, 0, 1) * Math.PI): 0, mad = u.awake ? 1: 0;
  const graze = !pig ? u.snf > 0 && !dead && A.v < 2 ? 1: 0:
    !mad && mv < .3 && !dead ? clamp(Math.sin(A.t * .45) * 3 + 1.2, 0, 1): 0;
  A.g = damp(A.g, graze, 3, dt);
  A.l = damp(A.l, mad, 5, dt);
  const sc = u.aim > 0 ? 1: 0;
  A.sc = damp(A.sc || 0, sc, 10, dt);
  const up = gal * Math.sin(pw + .6), flex = gal * Math.sin(pw + 1.9),
    bob = -mv * (.012 + .02 * trot) * Math.cos(pw * 2) + gal * .05 * Math.sin(pw - .4),
    br = Math.sin(A.t * (mad ? 5: 2)) * .012;
  const e = (i, x, y = 0, z = 0) => BQ[i].setFromEuler(eu.set(x, y, z, 'YXZ')), bn = A.bend;
  e(0, up * .12 - flex * .16 - A.hit * .16 + (pig ? .05: .02) * A.sc, -bn * .25, mv * (1 - gal) * Math.sin(pw) * .05);
  e(1, flex * .2 + br, bn * .3);
  e(2, flex * .16 - br - (u.lunge > 0 ? .22: 0) + A.sc * .1, bn * .3, -mv * (1 - gal) * Math.sin(pw) * .06);
  if (pig) {
    e(3, .12 + A.g * .62 + A.l * .22 + A.sc * .2 - bite * .75 - up * .12 + mv * .05 * Math.sin(pw * 2),
      bn * .4 + (1 - A.l) * (1 - A.g) * Math.sin(A.t * .5) * .25);
    e(4, A.g * (.32 + .13 * Math.sin(A.t * 7)) - A.l * .05 - bite * .35, A.g * Math.sin(A.t * 1.3) * .15,
      A.g * Math.sin(A.t * 3) * .05);
    e(5, .04 + A.g * .12 * Math.max(0, Math.sin(A.t * 9)) + bite * .3)
  } else {
    e(3, .1 + A.g * .78 + A.l * (.42 - A.g * .3) - bite * .5 - up * .14 + (u.lunge > 0 ? -.35: 0) + A.hit * .3,
      bn * .4 + (1 - A.l) * Math.sin(A.t * .6) * .4);
    e(4, -A.l * .4 + bite * .25 + (1 - A.l) * (.25 + .2 * Math.sin(A.t * .37)),
      (1 - A.l) * Math.sin(A.t * .6 + .6) * .3, Math.sin(A.t * .8) * .08);
    const bark = u.bark > 0 ? Math.abs(Math.sin(A.t * 16)): 0;
    if (bark) BQ[4].multiply(bq.setFromAxisAngle(AX, -.3 * bark));
    e(5, .06 + A.l * (.26 + .07 * Math.sin(A.t * 14)) + bark * .45 + (u.lunge > 0 ? .55: 0) - bite * .1)
  }
  e(6, pig ? -.2 - gal * 1.2: lerp(.15, -.55, A.l) - gal * .3,
    Math.sin(A.t * (pig ? 6: mad ? 3: 1.6)) * (pig ? .5: .22));
  e(7, pig ? 0: lerp(.35, -.1, A.l) - flex * .2, Math.sin(A.t * (pig ? 6: 2) - 1) * .3);
  const fl = Math.max(0, Math.sin(A.t * 2.3 + u.siz * 50) - .93) * 7;
  for (const i of[20, 21]) e(i, -A.l * (pig ? .3: .35) - gal * .45, 0, (i == 20 ? -1: 1) * (fl * .4));
  if (dead) for (const i of[3, 4]) e(i, -.18 * Math.min(1, dead), .2);
  GP[0].copy(ch.off[0]);
  GP[0].y += bob - A.g * .02 - A.sc * .05 - (u.lunge > 0 ? .03: 0);
  GQ[0].copy(BQ[0]);
  for (let i = 1; i < nB; i++) {
    const p = BP[i];
    GP[i].copy(ch.off[i]).applyQuaternion(GQ[p]).add(GP[p]);
    GQ[i].multiplyQuaternions(GQ[p], BQ[i])
  }
  /* bacaklar: ayak yerde kayar, havada öne savrulur */
  const fall = dead ? Math.min(1, dead) **2 * (3 - 2 * Math.min(1, dead)): 0;
  for (const [a, o1, o2, o3, back]of LEGS) {
    const o = lerp(lerp(o1, o2, trot), o3, gal), p = ((A.ph + o) % 1 + 1) % 1, b0 = ch.b[a], b1 = ch.b[a + 1],
      b2 = ch.b[a + 2];
    let z = 0, y = 0, cv = 0;
    if (p < D) z = lerp(.5, -.5, p / D); else {
      const q = (p - D) / (1 - D);
      z = lerp(-.5, .5, q * q * (3 - 2 * q));
      y = Math.sin(q * Math.PI);
      cv = y
    }
    z *= St * mv;
    y *= mv * (.05 + .05 * trot + .12 * gal);
    cv *= mv;
    if (u.lunge > 0 && !back) {
      z = .32;
      y = .3;
      cv = .4
    } else if (u.lunge > 0) {z = -.3; y = .02}
    if (pig && A.sc > .05 && a == 8) {
      const q = Math.max(0, Math.sin(A.t * 11));
      z = A.sc * (.12 - .24 * ((A.t * 1.75) % 1));
      y = A.sc * q * .06
    }
    if (fall) {
      z = lerp(z, back ? -.1: .14, fall);
      y = lerp(y, .12 + .05 * Math.sin(u.siz * 90 + a), fall);
      cv = .5 * fall
    }
    /* ayak bileği: havadayken geriye kıvrılır */
    const pf = cv * (back ? .75: .95), ly = b2.y, ty = y + ly * Math.cos(pf), tz = b2.z + z - ly * Math.sin(pf);
    const H = GP[a], l1 = Math.hypot(b1.y - b0.y, b1.z - b0.z), l2 = Math.hypot(b2.y - b1.y, b2.z - b1.z);
    let vy = ty - H.y, vz = tz - H.z;
    const L = clamp(Math.hypot(vy, vz), Math.abs(l1 - l2) + .01, (l1 + l2) * .997), ph = Math.atan2(vz, vy),
      ca = clamp((l1 * l1 + L * L - l2 * l2) / (2 * l1 * L), -1, 1), k1 = ph + (back ? -1: 1) * Math.acos(ca),
      ky = H.y + Math.cos(k1) * l1, kz = H.z + Math.sin(k1) * l1, ey = H.y + Math.cos(ph) * L,
      ez = H.z + Math.sin(ph) * L, k2 = Math.atan2(ez - kz, ey - ky), r1 = Math.atan2(b1.z - b0.z, b1.y - b0.y),
      r2 = Math.atan2(b2.z - b1.z, b2.y - b1.y), X = H.x;
    GQ[a].setFromAxisAngle(AX, k1 - r1);
    GP[a + 1].set(X + (b1.x - b0.x), ky, kz);
    GQ[a + 1].setFromAxisAngle(AX, k2 - r2);
    GP[a + 2].set(X + (b2.x - b0.x), ey, ez);
    GQ[a + 2].setFromAxisAngle(AX, pf)
  }
  const air = u.lunge > 0 ? Math.sin(clamp(1 - u.lunge / .38, 0, 1) * Math.PI) * .28: 0, hw = pig ? .2: .11;
  mat(mU, u.x / T, zemU(u) + air + (fall * hw - (dead > 4 ? (dead - 4) * .35: 0)) * s, u.y / T, u.ra, s, s, s,
    -(u.lunge > 0 ? .12: 0), fall * 1.5 * (u.siz * 100 % 2 > 1 ? 1: -1));
  if (fall) {mD0.makeTranslation(0, -(pig ? .6: .6) * fall * .92, 0); mU.multiply(mD0)}
    else ao(u.x / T, u.y / T, pig ? 1.15: .8, pig ? 1.6: 1.35, u.ra);
  const bm = r.sk.boneMatrices;
  for (let i = 0; i < nB; i++) {
    mW.compose(GP[i], GQ[i], one);
    a1.copy(ch.b[i]).negate();
    mW.multiply(mD0.makeTranslation(a1.x, a1.y, a1.z)).toArray(bm, i * 16)
  }
  if (r.sk.boneTexture) r.sk.boneTexture.needsUpdate = true;
  r.m.matrix.copy(mU);
  r.m.matrixWorldNeedsUpdate = true;
  r.m.visible = true;
  r.m.material.color.copy(r.base);
  if (G.met) r.m.material.color.multiplyScalar(1.55);
  if (u.hit > 0) r.m.material.color.multiplyScalar(1.7);
  r.m.material.emissive.setRGB(u.hit > 0 ? .05: 0, 0, 0)
}
