/* KONU: Araba modelleri */
/* ==== terk edilmiş arabalar: kavisli gövde, cam, jant; kodla kurulur ==== */
const ARB = {sedan: {L: 1.55,
  W: .61, bl: .65, hd: .61, dk: .66, cw: -.58, rf: -.2, rr: .46, rb: .92, ry: 1.07, wz: [-.98, .98], pl: [.13]},
  hatch: {L: 1.42, W: .59, bl: .66, hd: .63, dk: .66, cw: -.62, rf: -.3, rr: 1.02, rb: 1.3, ry: 1.09,
    wz: [-.9, .88], pl: [.1, .62]},
  van: {L: 1.68, W: .65, bl: .8, hd: .72, dk: .8, cw: -1.16, rf: -.78, rr: 1.52, rb: 1.62, ry: 1.44,
    wz: [-1.08, 1.04], pl: [-.22, .62]},
  pikap: {L: 1.66, W: .63, bl: .7, hd: .68, dk: .7, cw: -.66, rf: -.3, rr: .2, rb: .34, ry: 1.14, wz: [-1.04, 1.0],
    pl: [], kasa: [.44, 1.56]}};
const arbT = ctex(cv2(1024, 256, g => {
  const n = 256;
  /* 0 tozlu cam, 1 örümcek çatlak, 2 delik, 3 düz */
  for (let c = 0; c < 4; c++) {
    g.save();
    g.beginPath();
    g.rect(c * n, 0, n, n);
    g.clip();
    g.translate(c * n, 0);
    g.fillStyle = 'rgba(38,50,54,.62)';
    g.fillRect(0, 0, n, n);
    for (let i = 0; i < 34; i++) {
      const x = R() * n, y = n * (1 - R() * R()), r = rnd(18, 70), q = g.createRadialGradient(x, y, 0, x, y, r);
      q.addColorStop(0, 'rgba(150,140,118,.2)');
      q.addColorStop(1, 'rgba(150,140,118,0)');
      g.fillStyle = q;
      g.fillRect(0, 0, n, n)
    }
    if (c == 1 || c == 2) {
      const X = n * rnd(.35, .65), Y = n * rnd(.35, .65);
      g.lineCap = 'round';
      for (let i = 0; i < 17; i++) {
        let a = i * .37 + rnd(-.1, .1), x = X, y = Y;
        for (let k = 0; k < 12; k++) {
          const l = rnd(9, 20), u = x + Math.cos(a) * l, v = y + Math.sin(a) * l;
          g.strokeStyle = `rgba(214,226,226,${(.85-k*.05).toFixed(2)})`;
          g.lineWidth = 1.7 - k * .08;
          g.beginPath();
          g.moveTo(x, y);
          g.lineTo(u, v);
          g.stroke();
          x = u;
          y = v;
          a += rnd(-.22, .22)
        }
      }
      for (const r of[14, 30, 52, 80]) {
        g.strokeStyle = 'rgba(214,226,226,.5)';
        g.lineWidth = 1.1;
        g.beginPath();
        for (let i = 0; i <=
          17; i++) {const a = i * .37, q = r * rnd(.8, 1.2); g.lineTo(X + Math.cos(a) * q, Y + Math.sin(a) * q)}
        g.stroke()
      }
      if (c == 2) {
        g.globalCompositeOperation = 'destination-out';
        g.beginPath();
        for (let i = 0; i < 22; i++) {
          const a = i / 22 * 6.283, q = n * (i % 2 ? rnd(.3, .36): rnd(.4, .52));
          g.lineTo(X + Math.cos(a) * q, Y + Math.sin(a) * q)
        }
        g.fill();
        g.globalCompositeOperation = 'source-over'
      }
    }
    g.restore()
  }
}));
arbT.anisotropy = 4;
const arbCam = MS({map: arbT, transparent: true, roughness: .12, metalness: .25, side: 2, depthWrite: false}),
  arbPar = MS({vertexColors: true, roughness: .72, metalness: .12, side: 2}),
  arbBoy = MS({roughness: .5, metalness: .18, side: 2});
arbBoy.onBeforeCompile = s => {
  s.vertexShader = 'varying vec3 vO;varying vec3 vK;varying float vS;\n' +
    s.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nvO=position;vK=normal;\n#ifdef USE_INSTANCING\nvS=fract(instanceMatrix[3].x*.371+instanceMatrix[3].z*.713);\n#else\nvS=.4;\n#endif');
  s.fragmentShader = `varying vec3 vO;varying vec3 vK;varying float vS;float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}float n31(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}float f31(vec3 p){return n31(p)*.5+n31(p*2.1+5.)*.28+n31(p*4.4+9.)*.22;}\n` +
    s.fragmentShader.replace('#include <color_fragment>',
      `vec3 q0=vO+vS*vec3(37.,11.,53.);float up=smoothstep(.45,.9,vK.y),alt=smoothstep(.46,.2,vO.y);
  float rn=f31(q0*2.6)*.5+f31(q0*9.)*.42+n31(q0*30.)*.16+alt*.16+up*.02;float esik=mix(.72,.6,vS);float ps=smoothstep(esik-.01,esik+.07,rn)*.93,hal=smoothstep(esik-.17,esik,rn);
  vec3 by=vColor;float lum=dot(by,vec3(.3,.59,.11));by=mix(by,vec3(lum)*.92+.012,.12+.26*up*n31(q0*1.7));by*=mix(.82,1.1,f31(q0*1.3+3.));
  vec3 rs=mix(vec3(.06,.024,.012),vec3(.17,.068,.027),n31(q0*21.));rs=mix(rs,vec3(.05,.026,.017),.7*smoothstep(.45,.75,n31(q0*8.)));
  by=mix(by,by*vec3(.66,.47,.34),hal*.8);by*=1.-.4*smoothstep(.5,.8,n31(vec3(q0.x*9.,q0.y*1.1,q0.z*9.)))*(1.-up);
  vec3 cc=mix(by,rs,ps);cc=mix(cc,vec3(.12,.105,.082),clamp(up*.34*f31(q0*2.2)*1.7+alt*.5*n31(q0*6.),0.,.6));diffuseColor.rgb*=cc;`).replace('#include <roughnessmap_fragment>',
      'float roughnessFactor=mix(mix(.34,.62,up*.6+alt*.4),.96,ps);').replace('#include <metalnessmap_fragment>',
      'float metalnessFactor=metalness*(1.-ps);')
};
arbBoy.customProgramCacheKey = () => 'arabaBoya';
/* hafif gövdenin kesit yerleri: yalnız biçimin değiştiği noktalar */
function arbKesit(p, h, hz) {
  const L = p.L, Z = [0, p.cw, p.rb, (p.cw - L) / 2];
  for (const s of[-1, 1]) for (const d of[0, .02, .07, .2]) Z.push(s * (L - d));
  for (const q of p.wz) for (const d of[0, .11, .2, .26, .288, .3]) Z.push(q - d, q + d);
  if (h == 2) Z.push(hz[0] - .02, hz[0] + .02, hz[1] - .02, hz[1] + .02);
  if (p.kasa) Z.push(p.kasa[0] - .02, p.kasa[0] + .02, p.kasa[1] - .02, p.kasa[1] + .02);
  Z.sort((a, b) => a - b);
  return Z.filter((z, i) => z >= -L && z <= L && (!i || z - Z[i - 1] > .008))
}
/* hafif arabada yere ve arabanın içine bakan, hiç görünmeyen yüzler atılır */
function arbGorunen(k) {
  const A = new V3(), B = new V3(), C = new V3(), I = [];
  for (let i = 0; i < k.i.length; i += 3) {
    A.fromArray(k.p, k.i[i] * 3);
    B.fromArray(k.p, k.i[i + 1] * 3).sub(A);
    C.fromArray(k.p, k.i[i + 2] * 3).sub(A);
    B.cross(C).normalize();
    if (B.y < -.8 || Math.abs(A.x) > .3 && A.y < .5 && B.x * Math.sign(A.x) < -.8) continue;
    I.push(k.i[i], k.i[i + 1], k.i[i + 2])
  }
  return I
}
/* tip t, hasar h: 0 az, 1 cam kırık + lastik patlak, 2 kaput açık + teker yok; hf 1: ev ve AVM'nin hafif modeli */
function arbYap(t, h, hf = 0) {
  const p = ARB[t], {L, W, bl} = p, rn = TOH(t.length * 31 + h * 17 + 5), bG = {p: [], i: []},
    kG = {p: [], c: [], i: []}, cG = {p: [], u: [], i: []}, ry = .25, rr = .29;
  const v = (G, x, y, z) => {G.p.push(x, y, z); return G.p.length / 3 - 1}, col = new THREE.Color();
  /* gövde kabuğu: önden arkaya kesitler */
  const hz = [-L + .12, p.cw - .03], ust = z => {
    const kap = clamp((z + L) / (p.cw + L), 0, 1);
    return z < p.cw ? lerp(p.hd - .05, p.hd + .035, Math.sin(kap * 1.57)):
      z > p.rb ? lerp(p.dk, p.dk - .03, (z - p.rb) / (L - p.rb + .001)): bl
  }, Z = hf ? arbKesit(p, h, hz): arr(75, i => -L + 2 * L * i / 74), N = Z.length - 1, Q = [];
  for (let s = 0; s <= N; s++) {
    const z = Z[s], e = (L - Math.abs(z)) / .2,
      uc = e < 1 ? 1 - Math.sqrt(Math.max(0, 1 - (1 - e) * (1 - e))): 0,
      w = W * (1 - .075 * Math.pow(Math.abs(z) / L, 3) - .12 * uc), T0 = ust(z) - .13 * uc, sil = .2 + .07 * uc,
      ic = h == 2 && z > hz[0] && z < hz[1] ? .36: p.kasa && z > p.kasa[0] && z < p.kasa[1] ? .38: T0 + .004;
    let ar = 0;
    for (const q of p.wz) {
      const d = Math.abs(z - q);
      if (d < rr) ar = Math.max(ar, ry + Math.sqrt(rr * rr - d * d))
    }
    const sh = Math.max(ar + .02, T0 - .075),
      pr = [[w * .9, sil], [w * .985, .31], [w, .45], [w * .99, sh], [w * .955, Math.max(sh + .005, T0 - .018)],
        [w * .87, T0], [w * .83, ic], [w * .42, ic + (ic < .5 ? 0: .014)], [0, ic + (ic < .5 ? 0: .019)]].map(([a,
        b]) =>
        [a, Math.max(b, Math.min(ar, sh - .004))]);
    const row = [];
    for (const [a, b]of pr) row.push(v(bG, a, b, z));
    for (let j = pr.length - 2; j >= 0; j--) row.push(v(bG, -pr[j][0], pr[j][1], z));
    Q.push(row)
  }
  for (let s = 0; s < N; s++) for (let j = 0; j < Q[0].length - 1; j++) {
    const a = Q[s][j], b = Q[s][j + 1], c = Q[s + 1][j], d = Q[s + 1][j + 1];
    bG.i.push(a, c, b, b, c, d)
  }
  for (const [s, f]of[[0, 1], [N, -1]]) {
    const r = Q[s], o = v(bG, 0, .42, f < 0 ? L: -L);
    for (let j = 0; j < r.length - 1; j++) f > 0 ? bG.i.push(o, r[j], r[j + 1]): bG.i.push(o, r[j + 1], r[j]);
    f > 0 ? bG.i.push(o, r[r.length - 1], r[0]): bG.i.push(o, r[0], r[r.length - 1])
  }
  /* yüzey dışa bakmıyorsa çevir: ortası (cx,cy,cz) */
  const dis = (i0, cy) => {
    let t = 0;
    const A = new V3(), B = new V3(), C = new V3(), I = bG.i, q = (o, i) => o.fromArray(bG.p, i * 3);
    for (let i = i0; i < I.length; i += 3) {
      q(A, I[i]);
      q(B, I[i + 1]);
      q(C, I[i + 2]);
      const m = A.clone().add(B).add(C).divideScalar(3);
      B.sub(A);
      C.sub(A);
      B.cross(C);
      t += B.x * m.x + B.y * (m.y - cy) + B.z * m.z * .2
    }
    if (t < 0) for (let i = i0; i < I.length; i += 3) {
      const w = I[i + 1];
      I[i + 1] = I[i + 2];
      I[i + 2] = w
    }
  };
  dis(0, .42);
  /* kutu ve silindir ekleri */
  const ekle = (G, g, m, c) => {
    const b = G.p.length / 3, a = g.attributes.position, q = new V3();
    for (let i = 0; i < a.count; i++) {
      q.fromBufferAttribute(a, i).applyMatrix4(m);
      G.p.push(q.x, q.y, q.z);
      if (G.c) G.c.push(c.r, c.g, c.b)
    }
    for (const i of g.index.array) G.i.push(b + i)
  },
    M4 = (x, y, z, rx = 0, rY = 0, rz = 0) =>
      new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, rY, rz, 'YXZ')).setPosition(x, y, z),
    k = (c, w, y1, d, x, y, z, rx, rY, rz) =>
      ekle(kG, new THREE.BoxGeometry(w, y1, d), M4(x, y, z, rx, rY, rz), col.set(c).convertSRGBToLinear().clone()),
    s = (c, r1, r2, l, x, y, z, rx, rY, rz, n = 14) =>
      ekle(kG, new THREE.CylinderGeometry(r1, r2, l, hf ? Math.max(6, n * .6 | 0): n), M4(x, y, z, rx, rY, rz),
        col.set(c).convertSRGBToLinear().clone());
  const cub = (G, A, B, t1, t2, c) => {
    const d = new V3().subVectors(B, A), l = d.length(),
      m = new THREE.Matrix4().compose(new V3().addVectors(A, B).multiplyScalar(.5),
        new THREE.Quaternion().setFromUnitVectors(new V3(0, 1, 0), d.normalize()), new V3(1, 1, 1));
    ekle(G, new THREE.BoxGeometry(t1, l, t2), m, c)
  };
  /* kabin: tavan, direkler, camlar */
  const wa = W * .875, wt = W * .72,
    P0 = (sd, i) =>
      [new V3(sd * wa, bl - .02, p.cw), new V3(sd * wt, p.ry, p.rf), new V3(sd * wt, p.ry - .01, p.rr),
        new V3(sd * wa * .98, bl - .02, p.rb)][i];
  {
    const n = hf ? 6: 10, m = hf ? 4: 8, o = bG.p.length / 3, i0 = bG.i.length;
    for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) {
      const a = i / n * 2 - 1, b = j / m, ke = Math.max(Math.abs(a), Math.abs(b * 2 - 1));
      v(bG, a * (wt + .028), p.ry + .03 * (1 - a * a) + .018 * (1 - (b * 2 - 1) **2) - (ke > .99 ? .035: 0),
        lerp(p.rf - .03, p.rr + .03, b))
    }
    for (let i = 0; i < n; i++)
      for (let j = 0; j <
        m; j++) {const a = o + i * (m + 1) + j, b = a + m + 1; bG.i.push(a, a + 1, b, b, a + 1, b + 1)}
    dis(i0, .6)
  }
  for (const sd of[-1, 1]) {
    cub(bG, P0(sd, 0), P0(sd, 1), .05, .055);
    cub(bG, P0(sd, 3), P0(sd, 2), .055, t == 'hatch' || t == 'van' ? .09: .075);
    cub(bG, P0(sd, 1), P0(sd, 2), .045, .04);
    for (const z of p.pl) cub(bG, new V3(sd * wa, bl - .02, z), new V3(sd * wt, p.ry - .01, z), .045, .07)
  }
  const cam = (a, b, c, d, ti) => {
    if (ti < 0) return;
    const o = cG.p.length / 3;
    for (const q of[a, b, c, d]) cG.p.push(q.x, q.y, q.z);
    const u = ti / 4 + .004, w = .242;
    cG.u.push(u, 0, u + w, 0, u, 1, u + w, 1);
    cG.i.push(o, o + 1, o + 2, o + 2, o + 1, o + 3)
  }, hc = () => h == 0 ? (rn() < .75 ? 0: 1): h == 1 ? [1, 2, 2, -1, 0][rn() * 5 | 0]: [0, 1, 2, -1][rn() * 4 | 0];
  cam(P0(-1, 0), P0(1, 0), P0(-1, 1), P0(1, 1), h == 1 ? 1: h == 2 ? 2: 0);
  cam(P0(1, 3), P0(-1, 3), P0(1, 2), P0(-1, 2), h == 1 ? 2: hc());
  for (const sd of[-1, 1]) {
    const zs = [p.cw, ...p.pl, p.rb], zt = [p.rf, ...p.pl, p.rr];
    for (let i = 0; i < zs.length - 1; i++) {
      const kap = t == 'van' && i > 0;
      const a = new V3(sd * wa, bl - .01, zs[i]), b = new V3(sd * wa, bl - .01, zs[i + 1]),
        c = new V3(sd * wt, p.ry - .015, zt[i]), d = new V3(sd * wt, p.ry - .015, zt[i + 1]);
      if (kap) {
        const o = bG.p.length / 3;
        for (const q of[a, b, c, d]) v(bG, q.x, q.y, q.z);
        sd > 0 ? bG.i.push(o, o + 2, o + 1, o + 1, o + 2, o + 3): bG.i.push(o, o + 1, o + 2, o + 2, o + 1, o + 3)
      } else cam(a, b, c, d, hc())
    }
  }
  /* iç: zemin, koltuk, direksiyon */
  k('#0b0b0c', W * 1.5, .05, 2 * L - .5, 0, .3, 0);
  k('#0d0d0e', W * 1.42, .24, 2 * L - .4, 0, .36, h == 2 || p.kasa ? p.cw + .95: 0, 0, 0, 0);
  if (h != 2 && !p.kasa) k('#0d0d0e', W * 1.4, .2, .5, 0, .4, -L + .5);
  const kz = p.cw + .62;
  for (const x of[-.25, .25]) {
    k('#4a3a2c', .36, .11, .36, x, .52, kz);
    k('#524131', .36, .42, .1, x, .72, kz + .2, .18);
    k('#524131', .2, .12, .08, x, .97, kz + .25, .18)
  }
  if (p.rr - kz > .5) {
    k('#4a3a2c', .9, .11, .32, 0, .52, Math.min(kz + .72, p.rr));
    k('#524131', .9, .36, .1, 0, .7, Math.min(kz + .9, p.rr + .2), .2)
  }
  k('#1a1a1b', W * 1.55, .13, .2, 0, bl - .05, p.cw + .17);
  ekle(kG, new THREE.TorusGeometry(.1, .014, hf ? 3: 5, hf ? 8: 16), M4(-.25, bl + .06, p.cw + .32, -.5), col.set('#111').clone());
  /* tamponlar, ızgara, farlar, plaka */
  for (const f of[-1, 1]) {
    k('#3c3d3e', W * 1.86, .11, .09, 0, .31, f * (L + .012));
    k('#55585a', W * 1.8, .022, .1, 0, .352, f * (L + .012));
    for (const x of[-1, 1]) k('#3c3d3e', .05, .1, .26, x * W * .93, .31, f * (L - .1), 0, x * f * -.12)
  }
  k('#0c0c0d', W * 1.02, .1, .03, 0, .47, -L + .008);
  for (let i = 0; i < 4; i++) k('#6b6d6c', W * .98, .009, .034, 0, .435 + i * .024, -L + .004);
  for (const x of[-1, 1]) {
    const kr = h && rn() < .6;
    s('#77797a', .075, .075, .03, x * W * .72, .475, -L + .014, 1.57);
    s(kr ? '#0a0a0a': '#cfc9b2', .06, .06, .034, x * W * .72, .475, -L + .009, 1.57);
    k('#b5651d', .05, .05, .03, x * W * .9, .47, -L + .05);
    k(h && rn() < .4 ? '#1a0605': '#7a1712', .17, .085, .03, x * W * .72, .49, L - .006);
    k('#a5601c', .045, .08, .03, x * W * .72 + x * .11, .49, L - .012)
  }
  k('#c9c6b8', .26, .07, .012, 0, .32, -L - .04);
  k('#c9c6b8', .26, .07, .012, 0, .44, L + .006);
  /* kapı çizgileri, kollar, ayna, silecek, marşpiyel */
  for (const x of[-1, 1]) {
    for (const z of[p.cw + .05, ...p.pl.slice(0, t == 'sedan' ? 1: 2),
      t == 'sedan' ? p.rr + .2:
        p.kasa ? p.rb - .06: p.pl[0] + .5]) {k('#0a0a0a', .007, bl - .32, .011, x * W * .997, (bl + .25) / 2 + .02,
          z); }
    for (const z of p.pl.length ? p.pl: [p.rb - .2]) k('#7a7c7c', .018, .018, .1, x * (W + .004), bl - .12, z - .1);
    k('#17181a', .09, .07, .045, x * (wa + .07), bl + .07, p.cw + .12);
    k('#2a2a2b', .03, .035, p.wz[1] - p.wz[0] - .62, x * W * .955, .22, (p.wz[0] + p.wz[1]) / 2);
    k('#101011', .3, .008, .012, x * .2 - .05, bl + .03, p.cw + .05, 0, .12)
  }
  if (h != 2) {
    for (const x of[-1, 1])
      k('#0a0a0a', .008, .006, p.cw + L - .2, x * W * .78, p.hd + .002, (p.cw - L) / 2 + .05, -.03);
    k('#0a0a0a', W * 1.56, .006, .01, 0, p.hd + .03, p.cw - .05)
  }
  if (t == 'sedan') k('#0a0a0a', W * 1.56, .006, .01, 0, p.dk + .012, p.rb + .06);
  if (h == 2) {
    /* açık kaput ve motor */
    const b = p.cw - .06, l = b + L - .14, a = .95;
    const o = bG.p.length / 3, n = hf ? 3: 6, i0 = bG.i.length;
    for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) {
      const x = (i / n * 2 - 1) * W * .82, d = j / n * l, e = .03 * (1 - (i / n * 2 - 1) **2);
      v(bG, x, p.hd + .03 + Math.sin(a) * d + Math.cos(a) * e, b - Math.cos(a) * d + Math.sin(a) * e)
    }
    for (let i = 0; i < n; i++)
      for (let j = 0; j <
        n; j++) {const q = o + i * (n + 1) + j, r = q + n + 1; bG.i.push(q, r, q + 1, q + 1, r, r + 1)}
    dis(i0, 0)
    const z = (b - L) / 2;
    k('#2c2c2d', .42, .2, .4, 0, .46, z);
    k('#4a4b4b', .3, .07, .3, .02, .58, z);
    s('#5a5b5a', .09, .09, .06, .02, .63, z, 0, 0, 0, 12);
    k('#6b2a1c', .15, .13, .12, .32, .46, z + .12);
    k('#1d1e1f', .5, .16, .05, 0, .46, -L + .2);
    s('#17181a', .02, .02, .4, -.2, .56, z, 1.2, .4)
  }
  if (p.kasa) {
    k('#17181a', .03, .03, 1.1, -W * .8, .72, 1);
    const kr = ['#6a4a30', '#7d5939'];
    if (h == 1)
      for (let i = 0; i < 3; i++) k(kr[i % 2], .4 - i * .05, .24, .34, (i - 1) * .3, .5, .75 + i * .28, 0, i * .5);
    if (h == 0) {
      s('#1c1d1f', .24, .24, .16, .1, .47, .8);
      s('#8a3a24', .17, .17, .44, -.25, .6, 1.2, 0, 0, 0, 14)
    }
  }
  /* tekerlekler */
  const lp = (hf ? [[.13, -.075], [.236, -.08], [.254, 0], [.236, .08], [.13, .075]]: [[.13, -.075], [.2, -.088], [.236, -.08], [.252, -.055], [.254, 0], [.252, .055],
    [.236, .08], [.2, .088], [.13, .075]]).map(([a, b]) =>
    new THREE.Vector2(a, b)),
    lg = new THREE.LatheGeometry(lp, hf ? 14: 22);
  let ti = 0;
  const yok = h == 2 ? rn() * 4 | 0: -1;
  for (const z of p.wz) for (const x of[-1, 1]) {
    const X = x * (W - .095), pat = h == 1 && (ti == 1 || ti == 2), y = pat ? .215: ry;
    if (ti++ == yok) {
      s('#5b3a28', .11, .11, .03, X, ry, z, 0, 0, 1.57);
      s('#3a3c3d', .05, .05, .08, X, ry, z, 0, 0, 1.57);
      for (let i = 0; i < 2; i++) k('#8a4a34', .24, .09, .14, x * .36, .05 + i * .09, z, 0, i * .4);
      continue
    }
    const m = M4(X, y, z, rn() * 6, 0, 0).multiply(new THREE.Matrix4().makeRotationZ(1.57));
    if (pat) {
      const q = new THREE.Matrix4().makeScale(1.25, .86, 1.1).setPosition(X, y,
        z).multiply(new THREE.Matrix4().makeRotationZ(1.57));
      ekle(kG, lg, q, col.set('#19191b').convertSRGBToLinear().clone())
    } else ekle(kG, lg, m, col.set('#1b1b1d').convertSRGBToLinear().clone());
    s('#6a5a4c', .142, .142, .12, X, y, z, 0, 0, 1.57, 18);
    s('#8a8782', .1, .12, .02, X + x * .062, y, z, 0, 0, x * -1.57, 16);
    s('#3a322b', .04, .045, .03, X + x * .07, y, z, 0, 0, 1.57, 10);
    if (!hf) for (let i = 0; i < 6; i++) {
      const a = i * 1.047;
      s('#141312', .017, .017, .012, X + x * .071, y + Math.sin(a) * .077, z + Math.cos(a) * .077, 0, 0, 1.57, 7)
    }
    k('#070707', .02, .5, .56, x * (W - .24), .4, z)
  }
  const son = G => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(G.p, 3));
    if (G.c) g.setAttribute('color', new THREE.Float32BufferAttribute(G.c, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(G.u || new Float32Array(G.p.length / 3 * 2), 2));
    g.setIndex(G.i);
    return g
  };
  const b = son(bG);
  b.computeVertexNormals();
  if (hf) kG.i = arbGorunen(kG);
  let kg = son(kG).toNonIndexed();
  kg.computeVertexNormals();
  const c = son(cG);
  c.computeVertexNormals();
  LIB['ar_' + t + h + (hf ? 'h': '')] = [geoM(b, arbBoy, {tint: 1}), geoM(kg, arbPar), geoM(c, arbCam, {cast: 0, ro: 3})]
}
for (const t in ARB) for (let h = 0; h < (t == 'hatch' ? 3: 6); h++) arbYap(t, h % 3, h > 2 ? 1: 0);
LIB.ortuluArabah = LIB.ortuluAraba.map(q => ({...q, g: bitkiSade(q.g, q.g.index.count / 3 * .5 | 0)}));
/* arabanın bu haritadaki adı: evde ve AVM'de hafifi; küçük arabanın modeli zaten hafif */
const arbAd = n => LIB[n + 'h'] && (G.avm || G.kind == 'home') ? n + 'h': n;
for (const m of[arbBoy, arbPar, arbCam]) MATS.add(m);
const ARK = ['sedan', 'sedan', 'hatch', 'hatch', 'van', 'pikap'],
  ARR = ['#7d1f1a', '#2f5a6e', '#a59f8c', '#94742c', '#3f5a40', '#6b7276', '#23282d', '#8a4a26'].map(hx);
/* k tipi eski çağrılardan gelir; hasar, renk ve pikap yere göre seçilir */
function araba3(k, x, z, ry, v, h) {
  const q = Math.abs(Math.sin(x * 12.9898 + z * 78.233) * 43758.5453) % 1,
    t = k == 'van' && q > .5 || k == 'hatch' && q > .8 ? 'pikap': k, d = q * 7 % 1 < .42 ? 0: q * 7 % 1 < .76 ? 1: 2,
    n = arbAd('ar_' + t + d);
  ao(x, z, 2.1, 3.9, ry);
  put(n, x, 0, z, ry, 1, 1, 1, d == 1 ? .012: 0, d == 1 ? .028: d == 2 ? -.02: 0, h || ARR[(v ?? q) * 97 % 8 | 0],
    h || WHITE)
}
const turn = (e, x, y) => {const n = at(x, y); return n && (n.t == 'wall' || n.t == 'door' || n.t == 'brick')},
  car3 = (k, x, z, ry, p, h) => araba3(k, x, z, ry, null, h);
const flat0 = (x, y) => S.fl[x + ',' + y];
