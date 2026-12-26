/* KONU: Çatı, bitki, ofis, kafe ve oyun salonu eşyaları */
const catiM = (() => {
  const rn = TOH(55), pad = ctex(cv2(512, 512, g => {
    const n = 8, h = 64;
    for (let r = 0; r < n; r++) {
      let x = -(r % 2) * 32;
      while (x < 512) {
        const w = 46 + rn() * 34, c = 74 + rn() * 42, k = rn();
        g.fillStyle = k < .12 ? `rgb(${c*.8|0},${c*.9|0},${c*.55|0})`: `rgb(${c*1.12|0},${c*.9|0},${c*.7|0})`;
        g.fillRect(x, r * h, w, h);
        for (let i = 0; i <
          7; i++) {g.fillStyle = rn() < .5 ? '#0000001f': '#ffffff12'; g.fillRect(x + rn() * w, r * h, 1.5, h)}
        g.fillStyle = '#120c08cc';
        g.fillRect(x + w - 3, r * h, 3, h);
        if (rn() < .1) {g.fillStyle = '#1a120ccc'; g.fillRect(x + rn() * w * .5, r * h + h * .55, w * .4, h * .45)}
        x += w
      }
      const q = g.createLinearGradient(0, r * h, 0, r * h + h);
      q.addColorStop(0, '#00000066');
      q.addColorStop(.25, '#00000000');
      q.addColorStop(.86, '#ffffff10');
      q.addColorStop(.9, '#000000cc');
      q.addColorStop(1, '#000000ee');
      g.fillStyle = q;
      g.fillRect(0, r * h, 512, h)
    }
    for (let i = 0; i < 30; i++) {
      const x = rn() * 512, y = rn() * 512, r = 12 + rn() * 40, q = g.createRadialGradient(x, y, 0, x, y, r);
      q.addColorStop(0, '#55663455');
      q.addColorStop(1, '#55663400');
      g.fillStyle = q;
      g.fillRect(x - r, y - r, 2 * r, 2 * r)
    }
  }));
  pad.wrapS = pad.wrapT = THREE.RepeatWrapping;
  pad.anisotropy = aniso;
  const sol = m => {
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, U, {uF: CT.u});
      s.fragmentShader = 'uniform vec4 uP;uniform vec2 uRes;uniform float uF;\n' +
        s.fragmentShader.replace('#include <clipping_planes_fragment>',
          `#include <clipping_planes_fragment>
 {vec2 q=gl_FragCoord.xy/uRes-uP.xy;q.x*=uRes.x/uRes.y;q/=min(1.,uRes.x/uRes.y);float k=smoothstep(.08,.17,length(q));if(vViewPosition.z>uP.z-.7)k=1.;k=min(k,1.-uF);float n=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));if(k<n*.96+.02)discard;}`)
    };
    m.customProgramCacheKey = () => 'cati';
    return m
  };
  const a = sol(MS({map: pad, roughness: .95, side: 2})),
    b = sol(MS({map: mPlank.map, color: hx('#8a735c'), roughness: .95, side: 2}));
  MATS.add(a);
  MATS.add(b);
  return [a, b]
})();
function catiGeo(L) {
  const var0 = new Set(L.map(([x, y]) => x + ',' + y)), in0 = (x, y) => var0.has(x + ',' + y), V = {},
    vk = (i, j) => i + ',' + j, EGIM = .44;
  for (const [x, y]of L)
    for (const [a, b]of[[0, 0], [1, 0], [0, 1], [1, 1]]) V[vk(x + a, y + b)] = {i: x + a, j: y + b, d: 1e9};
  const kom = (i, j) => [[-1, -1], [0, -1], [-1, 0], [0, 0]].map(([a, b]) => in0(i + a, j + b));
  let q = [];
  for (const k in V) {
    const v = V[k], n = kom(v.i, v.j);
    if (n.some(b => !b)) {
      v.d = 0;
      v.n = n;
      q.push(v)
    }
  }
  while (q.length) {
    const r = [];
    for (const v of q) for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) {
      const w = V[vk(v.i + a, v.j + b)];
      if (w && w.d > v.d + 1) {w.d = v.d + 1; r.push(w)}
    }
    q = r
  }
  for (const k in V) {
    const v = V[k];
    let x = v.i, z = v.j, y = Math.min(v.d, 5) * EGIM;
    if (!v.d) {
      const [n0, n1, n2, n3] = v.n.map(Number), sx = n1 + n3 - n0 - n2, sz = n2 + n3 - n0 - n1;
      x -= Math.sign(sx) * .2;
      z -= Math.sign(sz) * .2;
      y = -.09
    }
    v.p = [x, y, z]
  }
  const Pp = [], N0 = [], T0 = [], P2 = [], T2 = [], N2 = [], A = new V3(), B = new V3(), C = new V3(), n = new V3(),
    h = new V3(), e = new V3(), up = new V3(0, 1, 0);
  const uc = (a, b, c) => {
    A.fromArray(a);
    B.fromArray(b);
    C.fromArray(c);
    n.subVectors(B, A).cross(e.subVectors(C, A));
    if (n.lengthSq() < 1e-9) return;
    n.normalize();
    if (n.y < 0) {n.negate(); [b, c] = [c, b]}
    h.crossVectors(up, n);
    if (h.lengthSq() < 1e-6) h.set(1, 0, 0);
    h.normalize();
    e.crossVectors(n, h);
    for (const p of[a, b, c]) {
      Pp.push(...p);
      N0.push(n.x, n.y, n.z);
      C.fromArray(p);
      T0.push(C.dot(h) / 1.9, C.dot(e) / 1.9)
    }
  };
  for (const [x, y]of L) {
    const a = V[vk(x, y)], b = V[vk(x + 1, y)], c = V[vk(x, y + 1)], d = V[vk(x + 1, y + 1)],
      ad = Math.abs(a.p[1] - d.p[1]), bc = Math.abs(b.p[1] - c.p[1]);
    if (ad >= bc) {uc(a.p, b.p, d.p); uc(a.p, d.p, c.p)} else {uc(a.p, b.p, c.p); uc(b.p, d.p, c.p)}
    for (const [k, i, j, o, s]of[[0, x, y, x + 1, y], [1, x, y + 1, x + 1, y + 1], [2, x, y, x, y + 1],
      [3, x + 1, y, x + 1, y + 1]].map(r =>
      r)) {
      const [ox, oy] = [[0, -1], [0, 1], [-1, 0], [1, 0]][k];
      if (in0(x + ox, y + oy)) continue;
      const u = V[vk(i, j)].p, w = V[vk(o, s)].p, D = .085,
        q4 = [[u[0], u[1] + .012, u[2]], [w[0], w[1] + .012, w[2]], [w[0], w[1] - D, w[2]], [u[0], u[1] - D, u[2]]],
        uv = [[0, 0], [0, 1], [.1, 1], [.1, 0]];
      for (const t of[0, 1, 2, 0, 2, 3]) {
        P2.push(...q4[t]);
        N2.push(ox, 0, oy);
        T2.push(uv[t][0], uv[t][1] * 1.2)
      }
    }
  }
  const mk = (p, m, t) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(m, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(t, 2));
    return g
  };
  return [mk(Pp, N0, T0), mk(P2, N2, T2)]
}
{
  const o = [];
  for (let x = -1; x < 2; x++) for (let y = -1; y < 1; y++) o.push([x, y]);
  const g = catiGeo(o);
  LIB.catiK = g.map((q, i) =>
    geoM(q.translate(-.5, .1, 0), MS({map: catiM[i].map, color: catiM[i].color, roughness: .95, side: 2})))
}
/* yeni eşyaların çanta resmi modelden çekilir */
/* üç yapraklı dal ucu: kenarı dişli, ortadan hafif katlı, damarlı */
function yaprakModel() {
  const L = [], yap = (ry, bo, x, y, c, z0) => {
    const n = 14, m = 6, p = [], ix = [], D = new THREE.Matrix4().makeRotationZ(ry).setPosition(x, y, z0),
      v = new THREE.Vector3();
    for (let i = 0; i <= n; i++) {
      const t = i / n, w = bo * .36 * Math.pow(Math.sin(Math.PI * Math.pow(t, .72)), .85) * (1 + (i % 2 ? .09: -.05));
      for (let j = 0; j <= m; j++) {
        const u = j / m * 2 - 1;
        v.set(u * w, t * bo, Math.abs(u) * w * .42 - Math.sin(t * 2.6) * bo * .05).applyMatrix4(D);
        p.push(v.x, v.y, v.z)
      }
    }
    for (let i = 0; i < n; i++)
      for (let j = 0; j <
        m; j++) {const a = i * (m + 1) + j; ix.push(a, a + 1, a + m + 1, a + 1, a + m + 2, a + m + 1)}
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.setIndex(ix);
    g.computeVertexNormals();
    L.push({g,
      m: new THREE.MeshStandardMaterial({color: new THREE.Color(c).convertSRGBToLinear(), roughness: .62, side: 2})});
    const da = (x0, y0, x1, y1, r, zz) => {
      const l = Math.hypot(x1 - x0, y1 - y0),
        q = new THREE.CylinderGeometry(r * .35, r, l, 5).translate(0, l / 2, 0).rotateZ(-Math.atan2(x1 - x0,
          y1 - y0)).translate(x0,
          y0, zz).applyMatrix4(D);
      L.push({g: q, m: DM})
    };
    da(0, -bo * .12, 0, bo * .94, bo * .02, .012);
    for (let i = 1; i < 6; i++) {
      const t = .1 + i * .13, w = bo * .27 * Math.sin(Math.PI * Math.pow(t + .08, .72));
      for (const s of[-1, 1]) da(0, t * bo, s * w, (t + .15) * bo, bo * .009, .03 + w * .2)
    }
  }, DM = new THREE.MeshStandardMaterial({color: new THREE.Color(0xa9bf62).convertSRGBToLinear(), roughness: .7});
  yap(.95, .78, -.05, .1, 0x3f6a2a, -.1);
  yap(-.95, .78, .05, .1, 0x4a7a30, -.06);
  yap(0, 1, 0, .12, 0x5f9438, .06);
  L.push({g: new THREE.CylinderGeometry(.018, .03, .36, 7).translate(0, -.05, 0),
    m: new THREE.MeshStandardMaterial({color: new THREE.Color(0x6b4d2f).convertSRGBToLinear(), roughness: .9})});
  return L
}
function evIkon() {
  deriModel();
  LIB.i_yaprak = LIB.i_yaprak || yaprakModel();
  const n = 208, rt = new THREE.WebGLRenderTarget(n, n), s = new THREE.Scene(),
    q = new THREE.OrthographicCamera(-1, 1, 1, -1, .1, 20), buf = new Uint8Array(n * n * 4);
  rt.texture.encoding = THREE.sRGBEncoding;
  s.environment = sc.environment;
  s.add(new THREE.HemisphereLight(0xe8eef0, 0x6a5a44, 1));
  const l = new THREE.DirectionalLight(0xffecd0, 2);
  l.position.set(-1.5, 3, 3);
  s.add(l);
  const was = gl.getRenderTarget(), cc = gl.getClearColor(new THREE.Color()).clone(), ca = gl.getClearAlpha(),
    z0 = U.uP.value.z;
  U.uP.value.z = -99;
  for (const k of[...SEBK, ...SEBK.map(k => 't' + k), 'yumurta', 'pet', 'kpat', 'kmis', 'omlet', 'corba', 'plan',
    'akagit', 'yaprak', 'kapan', 'tbomba', 'bronz', 'demir', 'gumus', 'altin', 'kbronz', 'kdemir', 'kgumus', 'kaltin', 'cam', 'kcam', 'hkagit', 'olta', 'balik', 'pbalik', 'hderi', 'ceket', 'deldiven', 'cizme', 'packd', 'kz1', 'kz3', 'kz4', ...KZL]) {
    const g = new THREE.Group();
    for (const p of LIB['i_' + k]) g.add(new THREE.Mesh(p.g, p.m));
    g.rotation.y = k[0] == 't' && SEB[k.slice(1)] ? .28: .3;
    s.add(g);
    g.updateMatrixWorld(true);
    const b = new THREE.Box3().setFromObject(g), c = b.getCenter(new V3());
    q.position.set(c.x, c.y + 1.6, c.z + 4);
    q.lookAt(c);
    q.updateMatrixWorld();
    const e = Math.max(b.max.x - b.min.x, b.max.y - b.min.y) * .56;
    q.left = q.bottom = -e;
    q.right = q.top = e;
    q.updateProjectionMatrix();
    gl.setRenderTarget(rt);
    gl.setClearColor(0, 0);
    gl.clear();
    gl.render(s, q);
    gl.readRenderTargetPixels(rt, 0, 0, n, n, buf);
    s.remove(g);
    const im = new ImageData(new Uint8ClampedArray(buf.buffer.slice(0)), n, n),
      a = cv2(n, n, h => h.putImageData(im, 0, 0));
    IKO.k[k] = [0, 0, 104, 104];
    IKP[k] = {src: cv2(n, n, h => {h.setTransform(1, 0, 0, -1, 0, n); h.drawImage(a, 0, 0)}).toDataURL()}
  }
  gl.setRenderTarget(was);
  gl.setClearColor(cc, ca);
  U.uP.value.z = z0;
  rt.dispose();
  for (const k in AGN) if (AGN[k].p) {IKO.k['pl_' + k] = IKO.k.plan; IKP['pl_' + k] = IKP.plan}
}
yap('bitki', q => {
  const rn = TOH(5);
  q.s(.2, .15, .34, 0, .17, 0, '#8a4f35', 12);
  q.s(.18, .18, .02, 0, .34, 0, '#2e241a', 12);
  for (let i = 0; i < 22; i++) {
    const a = i * 2.4, h = .55 + rn() * .6, r = .1 + rn() * .2;
    q.k(.09, .34, .012, Math.sin(a) * r, h, Math.cos(a) * r,
      rn() < .25 ? '#8a7a3f': rn() < .5 ? '#4c6a35': '#3a5530', a, .45 + rn() * .5)
  }
});
yap('ofisMasa', q => {
  q.k(1.06, .04, .66, 0, .73, 0, '#a98a60');
  for (const s of[-1, 1]) q.k(.04, .7, .6, s * .5, .36, 0, '#6b6f70');
  q.k(1, .4, .03, 0, .5, -.28, '#7a7e7f');
  q.k(.32, .6, .56, .32, .4, .02, '#8a8e8e');
  for (const y of[.25, .45, .62]) q.k(.28, .16, .012, .32, y, .306, '#9da1a0');
  q.k(.4, .32, .32, -.14, .95, -.1, '#b9b4a2');
  q.k(.32, .23, .012, -.14, .96, .065, '#22343a');
  q.k(.4, .03, .15, -.14, .765, .17, '#c4bfae');
  q.k(.21, .012, .28, .3, .757, .1, '#e0dccf', .2)
});
yap('dosya', q => {
  q.k(.62, 1.36, .5, 0, .68, 0, '#7d8483');
  for (let i = 0; i < 4; i++) {
    q.k(.56, .3, .02, 0, .2 + i * .325, .25 + (i == 2 ? .1: 0), '#8f9695');
    q.k(.16, .03, .03, 0, .25 + i * .325, .27 + (i == 2 ? .1: 0), '#c9ccc8')
  }
  q.k(.4, .2, .34, 0, 1.46, 0, '#a88455', .2)
});
yap('manken', q => {
  const c = '#d8d0be';
  q.s(.2, .22, .03, 0, .02, 0, '#3a3c3d', 14);
  q.s(.02, .02, .7, 0, .38, 0, '#8f9696', 7);
  q.s(.13, .1, .24, 0, .82, 0, '#3f4a5a', 10);
  q.s(.17, .12, .42, 0, 1.13, 0, '#8a3f3a', 10);
  for (const s of[-1, 1]) q.s(.045, .04, .5, s * .21, 1.08, 0, '#8a3f3a', 7, 0, s * .12);
  q.s(.045, .05, .09, 0, 1.38, 0, c, 8);
  q.t(.095, 0, 1.5, 0, c, 1.25)
});
for (let v = 0; v < 3; v++) yap('aski' + v, q => {
  const rn = TOH(v * 21 + 2);
  for (const s of[-1, 1]) {
    q.k(.035, 1.22, .035, s * .47, .61, 0, '#9aa0a0');
    q.k(.05, .03, .5, s * .47, .03, 0, '#6b7071')
  }
  q.k(.98, .03, .03, 0, 1.22, 0, '#b4baba');
  for (let i = 0; i < 13; i++) if (rn() < [.12, .95, .65][v]) {
    const c = [...SLK, '#8a3f3a', '#33506b', '#a08a4c'][rn() * 11 | 0], h = .5 + rn() * .22;
    q.k(.04, h, .42, -.42 + i * .07, 1.17 - h / 2, 0, c, (rn() - .5) * .14);
    q.k(.03, .05, .2, -.42 + i * .07, 1.185, 0, c)
  }
});
for (let v = 0; v < 3; v++) yap('katMasa' + v, q => {
  const rn = TOH(v * 3 + 8);
  q.k(1, .05, .9, 0, .72, 0, '#a5835c');
  q.k(.9, .04, .8, 0, .25, 0, '#8a6b48');
  for (const a of[-.45, .45]) for (const b of[-.4, .4]) q.k(.05, .72, .05, a, .36, b, '#6b5134');
  for (const z of[-.24, .2]) mal(q, 'giy', rn, -.46, .46, .745, z, .42, .26, [.12, .95, .6][v]);
  mal(q, 'giy', rn, -.44, .44, .27, 0, .42, .3, [.1, .8, .5][v])
});
yap('kabin', q => {
  for (const s of[-1, 1]) q.k(.04, 1.8, .8, s * .49, .9, 0, '#8f7a5c');
  q.k(1, .05, .05, 0, 1.8, .4, '#6b5134');
  for (let i = 0; i < 7; i++)
    q.k(.085, 1.55, .05 + i % 2 * .03, -.44 + i * .09, .98, .4, i % 2 ? '#7a2a3c': '#8f3549')
});
{
  const X = index(await otoG), K = .045;
  yap('otoCam0', q => q.cam(.82, .62, .008, 0, 1.29, .366 + K));
  yap('otoCam1', q => q.cam(.59, 1.19, .008, -.125, 1.015, .366 + K));
  for (const i of[0, 1]) {
    lib('otomat' + i, X, new RegExp('^otomat' + i + '(_\\d+)?$'), {s: 1});
    for (const p of LIB['otomat' + i]) p.g.translate(0, 0, K);
    LIB['otomat' + i].push(...LIB['otoCam' + i]);
    delete LIB['otoCam' + i]
  }
}
yap('atari0', q => {
  q.k(.7, 1, .7, 0, .5, 0, '#22305c');
  q.k(.7, .8, .4, 0, 1.35, -.15, '#22305c');
  q.k(.6, .44, .02, 0, 1.3, .075, '#0f1a1e', 0, -.18);
  q.k(.5, .34, .01, 0, 1.3, .09, '#2f6a78', 0, -.18);
  q.k(.7, .05, .34, 0, 1.02, .2, '#1b1c20', 0, .12);
  q.k(.7, .17, .05, 0, 1.68, .06, '#c9962f');
  for (const x of[-.18, .02, .12, .22]) q.s(.022, .022, .05, x, 1.06, .24, x < 0 ? '#b0332a': '#d3c14a', 8);
  q.k(.72, .5, .02, 0, .45, .36, '#a8392f')
});
yap('atari1', q => {
  q.k(.7, 1, .7, 0, .5, 0, '#5c2230');
  q.k(.7, .8, .4, 0, 1.35, -.15, '#5c2230');
  q.k(.6, .44, .02, 0, 1.3, .075, '#0f1a1e', 0, -.18);
  q.k(.22, .2, .012, .1, 1.32, .09, '#77502f', 0, -.18);
  q.k(.7, .05, .34, 0, 1.02, .2, '#1b1c20', 0, .12);
  q.k(.7, .17, .05, 0, 1.68, .06, '#4d9471');
  q.k(.72, .5, .02, 0, .45, .36, '#c9962f')
});
yap('koltukS', q => {
  q.k(.62, .14, .5, 0, .42, .05, '#7a2220');
  q.k(.62, .62, .13, 0, .72, -.24, '#6a1b1b', 0, -.12);
  for (const s of[-1, 1]) {
    q.k(.09, .08, .5, s * .44, .62, 0, '#2a211c');
    q.k(.07, .6, .4, s * .44, .3, -.02, '#1d1b1b')
  }
});
yap('kafeMasa', q => {
  q.s(.4, .4, .035, 0, .73, 0, '#7a4a30', 18);
  q.s(.03, .03, .7, 0, .37, 0, '#2a2b2c', 8);
  q.s(.2, .23, .03, 0, .02, 0, '#2a2b2c', 14);
  q.s(.035, .03, .08, .12, .79, .06, '#d6d3c8', 9);
  q.k(.08, .12, .05, -.12, .81, 0, '#8a2f26')
});
yap('kafeS', q => {
  q.k(.38, .04, .38, 0, .43, 0, '#8a2f2a');
  for (const a of[-.16, .16]) for (const b of[-.16, .16]) q.k(.03, .42, .03, a, .21, b, '#2a2b2c');
  for (const a of[-.16, .16]) q.k(.03, .42, .03, a, .64, -.17, '#2a2b2c', 0, -.06);
  q.k(.36, .18, .03, 0, .76, -.185, '#8a2f2a', 0, -.06)
});
yap('plastikS', q => {
  q.k(.42, .04, .4, 0, .42, 0, '#4a6f86');
  q.k(.4, .32, .03, 0, .68, -.2, '#4a6f86', 0, -.1);
  for (const a of[-.17, .17]) for (const b of[-.16, .16]) q.s(.013, .013, .42, a, .21, b, '#9aa0a0', 6)
});
yap('ofisS', q => {
  for (let i = 0; i < 5; i++)
    q.k(.05, .03, .26, Math.sin(i * 1.257) * .13, .05, Math.cos(i * 1.257) * .13, '#1d1e20', i * 1.257);
  q.s(.025, .025, .34, 0, .24, 0, '#777', 7);
  q.k(.44, .07, .42, 0, .44, 0, '#2f3438');
  q.k(.4, .46, .06, 0, .76, -.2, '#2f3438', 0, -.1)
});
yap('barS', q => {
  q.s(.17, .17, .07, 0, .7, 0, '#7a2623', 14);
  q.s(.175, .175, .02, 0, .665, 0, '#9aa0a0', 14);
  q.s(.022, .022, .62, 0, .35, 0, '#9aa0a0', 7);
  q.s(.17, .19, .025, 0, .02, 0, '#6b7071', 14)
});
yap('merdivenIc', q => {
  for (let i = 0; i < 9; i++) {
    q.k(1.7, .2 * (i + 1), .3, 0, .1 * (i + 1), 1.2 - i * .3, '#8b877c');
    q.k(1.7, .03, .32, 0, .2 * (i + 1), 1.21 - i * .3, '#a5a093')
  }
  for (let i = 0; i < 9; i += 2) q.k(.03, .8, .03, .82, .2 * (i + 1) + .4, 1.2 - i * .3, '#2c2e30');
  q.k(.05, .05, 2.9, .82, 1.8, 0, '#6a4a30', 0, .588)
});
yap('patMis', q => {
  q.k(.6, .1, .42, 0, .05, 0, '#8a2220');
  for (const a of[-.27, .27]) for (const b of[-.18, .18]) q.k(.03, .5, .03, a, .33, b, '#c9962f');
  q.k(.62, .12, .44, 0, .62, 0, '#a8322c');
  q.k(.5, .13, .34, 0, .17, 0, '#dcc98a');
  q.s(.09, .07, .12, 0, .45, 0, '#9aa0a0', 10);
  q.cam(.54, .46, .36, 0, .33, 0)
});
