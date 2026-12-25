/* KONU: Zombi türlerinin görünüşü */
/* ---- zombi türleri: aynı iskelet, ayrı beden, doku ve çıkıntılar ---- */
const GLN = `varying vec3 vR;float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}\n`;
const paintFx = (m, key, code, o = {}) => {
  m.onBeforeCompile = s => {
    if (o.u) Object.assign(s.uniforms, o.u);
    s.vertexShader = 'varying vec3 vR;\n' + (o.vh || '') +
      s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvR=position;' + (o.v || ''));
    s.fragmentShader = GLN + (o.fh || '') +
      s.fragmentShader.replace('#include <map_fragment>',
        '#include <map_fragment>\n{vec3 c=diffuseColor.rgb;float l=dot(c,vec3(.3,.55,.15));' + code +
          'diffuseColor.rgb=c;}')
  };
  m.customProgramCacheKey = () => 'fx' + key
};
const eyeP = [[.033, 1.655, .1], [-.033, 1.655, .1]];
{
  const CHD = [1, 2, 3, 4, 5, -1, 7, 8, 9, -1, 11, 12, 13, -1, 15, 16, 17, -1, 19, 20, 21, -1];
  /* sc: kemik → [kalınlık, uzunluk], df: tepe noktalarını kaydırır */
  const variant = (k, base, sc, df, fx) => {
    const b = CH[base], dir = i => {
      const j = CHD[i];
      if (i == 9 || i == 13) return b.rest[i].p.clone().sub(b.rest[i - 1].p).normalize();
      return j < 0 ? new V3(0, 1, 0): b.rest[j].p.clone().sub(b.rest[i].p).normalize()
    }, D = b.rest.map((_, i) => dir(i)), S = (i, v) => {
      const q = sc[i];
      if (!q) return v;
      const t = v.dot(D[i]);
      return v.multiplyScalar(q[0]).addScaledVector(D[i], t * (q[1] - q[0]))
    };
    const g = b.g.clone(), p = g.attributes.position, n = g.attributes.normal, J = g.attributes.skinIndex.array,
      Wt = g.attributes.skinWeight.array, dom = new Uint8Array(p.count), v = new V3(), nn = new V3(), id = new Map(),
      ref = new Int32Array(p.count), acc = [];
    for (let i = 0; i < p.count; i++) {
      let m = 0;
      for (let j = 1; j < 4; j++) if (Wt[i * 4 + j] > Wt[i * 4 + m]) m = j;
      dom[i] = J[i * 4 + m];
      v.fromBufferAttribute(p, i);
      const key = v.toArray().map(q => Math.round(q * 2000)).join();
      if (!id.has(key)) {id.set(key, acc.length); acc.push(new V3())}
      ref[i] = id.get(key);
      nn.fromBufferAttribute(n, i).normalize();
      df(v, nn, dom[i]);
      p.setXYZ(i, v.x, v.y, v.z)
    }
    /* yeni biçime göre yumuşak normaller */
    const I = g.index.array, A = new V3(), B = new V3(), C = new V3();
    for (let i = 0; i < I.length; i += 3) {
      A.fromBufferAttribute(p, I[i]);
      B.fromBufferAttribute(p, I[i + 1]).sub(A);
      C.fromBufferAttribute(p, I[i + 2]).sub(A);
      B.cross(C);
      for (let j = 0; j < 3; j++) acc[ref[I[i + j]]].add(B)
    }
    const N = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) v.copy(acc[ref[i]]).normalize().toArray(N, i * 3);
    g.setAttribute('normal', new THREE.BufferAttribute(N, 3));
    const inv = b.rest.map((r, i) => {
      const m = new THREE.Matrix4(), e = m.elements;
      [AX, AY, AZ].forEach((a, c) => {
        const q = S(i, a.clone());
        e[c * 4] = q.x;
        e[c * 4 + 1] = q.y;
        e[c * 4 + 2] = q.z
      });
      return new THREE.Matrix4().makeRotationFromQuaternion(r.q.clone().invert()).multiply(m).multiply(new THREE.Matrix4().makeTranslation(-r.p.x,
        -r.p.y, -r.p.z))
    }),
      off = b.off.map((o, i) =>
        i ? S(PAR[i], b.rest[i].p.clone().sub(b.rest[PAR[i]].p)).applyQuaternion(b.rest[PAR[i]].q.clone().invert()):
          o.clone());
    return CH[k] = {...b, g, inv, off, dom, fx, grow: []}
  };
  /* gövdeye tutunan çıkıntı: en yakın tepe noktasının iskelet ağırlığını alır */
  const grow = (ch, mat, list) => {
    const p = ch.g.attributes.position, J = ch.g.attributes.skinIndex.array, Wt = ch.g.attributes.skinWeight.array,
      geo = merge(list.map(q => [q.g, q.m])), n = geo.attributes.position.count, si = new Uint8Array(n * 4),
      sw = new Uint8Array(n * 4);
    let o = 0;
    for (const q of list) {
      const c = q.g.attributes.position.count;
      for (let i = 0; i < c; i++)
        for (let j = 0; j < 4; j++) {si[(o + i) * 4 + j] = J[q.at * 4 + j]; sw[(o + i) * 4 + j] = Wt[q.at * 4 + j]}
      o += c
    }
    geo.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4));
    geo.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4, true));
    mat.skinning = true;
    MATS.add(mat);
    ch.grow.push({g: geo, m: mat})
  };
  const near1 = (ch, x, y, z, ok) => {
    const p = ch.g.attributes.position;
    let b = 0, m = 1e9;
    for (let i = 0; i < p.count; i++) {
      if (ok && !ok(ch.dom[i])) continue;
      const d = (p.getX(i) - x) **2 + (p.getY(i) - y) **2 + (p.getZ(i) - z) **2;
      if (d < m) {m = d; b = i}
    }
    return b
  },
    vat = (ch, i) =>
      [new V3().fromBufferAttribute(ch.g.attributes.position, i),
        new V3().fromBufferAttribute(ch.g.attributes.normal, i)],
    up = (d) => new THREE.Quaternion().setFromUnitVectors(AY, d.clone().normalize());
  const blob = (ch, i, s, sink = .35, fl = 1) => {
    const [p, n] = vat(ch, i);
    return {g: new THREE.IcosahedronGeometry(1, s > .06 ? 2: 1), at: i,
      m: new THREE.Matrix4().compose(p.addScaledVector(n, -s * sink), up(n), new V3(s, s * fl, s))}
  }, cone = (ch, i, d, r, h, sink = .01) => {
    const [p] = vat(ch, i), D = new V3(...d).normalize();
    return {g: new THREE.ConeGeometry(1, 1, 6, 1).translate(0, .5, 0), at: i,
      m: new THREE.Matrix4().compose(p.addScaledVector(D, -sink), up(D), new V3(r, h, r))}
  }, eyes = (ch, s, mat) => grow(ch, mat, eyeP.map(([x, y, z]) => {
    const i = near1(ch, x, y, z, b => b == 5 || b == 4), g = new THREE.IcosahedronGeometry(s, 1);
    return {g, at: i, m: new THREE.Matrix4().makeTranslation(x, y, vat(ch, i)[0].z + .002)}
  }));
  const glow = (c, k) => MS({color: hx(c), emissive: hx(c), emissiveIntensity: k, roughness: .4}),
    torso = b => b < 4 || b == 6 || b == 10;
  let sd = 5;
  const rn = () => (sd = sd * 16807 % 2147483647) / 2147483647;
  /* NORMAL: üstü başı kanlı, bildiğimiz yürüyen ölü */
  {
    const c = variant('normal', 'zomb1', {}, () => {}, m => {
      const uZ = m.userData.uZ = zkU();
      paintFx(m, 'normal',
        ZKN + `float n=n3(vY*9.)*.6+n3(vY*24.)*.4;float ch=smoothstep(.0,.06,vR.z)*(1.-smoothstep(.02,.15,abs(vR.x+.02)))*smoothstep(1.0,1.45,vR.y)*(1.-smoothstep(1.62,1.65,vR.y));float b=smoothstep(.62,.8,n*.8+n3(vR*70.)*.2+ch*.27);c=mix(c,mix(vec3(.09,.004,.003),vec3(.3,.01,.006),n3(vR*45.)),b*.9);c=mix(c,c*vec3(.55,.5,.4),smoothstep(.5,.75,n3(vR*5.+3.))*.6);`,
        {u: uZ, fh: ZKF})
    });
    eyes(c, .0105, glow('#dfe6d0', .55))
  }
  /* KOŞAN: derisi soyulmuş, sıska, uzun kollu; sırtı dikenli */
  {
    const arm = [.74, 1.2], leg = [.8, 1];
    const c = variant('kosan', 'zomb1',
      {7: arm, 8: [.7, 1.22], 9: [1.15, 1.35], 11: arm, 12: [.7, 1.22], 13: [1.15, 1.35], 14: leg, 15: [.74, 1],
        18: leg, 19: [.74, 1], 4: [.8, 1.12]},
      (v, n, b) => {
      if (b < 4 || b == 6 || b == 10) {
        const w = Math.exp(-(((v.y - 1.08) / .13) **2)), r = Math.exp(-(((v.y - 1.3) / .12) **2));
        v.x *= 1 - .3 * w - .05 * r;
        v.z = v.z < 0 ? v.z * (1 - .1 * w): v.z * (1 - .5 * w) + .012 * r
      }
      if (b == 5 && v.y < 1.62 && v.z > .03) {v.y -= .012; v.z += .004}
    },
      m =>
        paintFx(m, 'kosan',
          `float kM=smoothstep(.93,1.0,vR.y+(n3(vR*30.)-.5)*.09);float f=n3(vec3(vR.x*26.,vR.y*70.,vR.z*26.))*.55+n3(vR*22.)*.45;vec3 fl=mix(vec3(.11,.012,.009),vec3(.43,.085,.055),smoothstep(.25,.62,f));fl=mix(fl,vec3(.42,.22,.15),smoothstep(.6,.85,f)*.7);
  float t=(1.-smoothstep(.13,.17,abs(vR.x)))*smoothstep(1.12,1.17,vR.y)*(1.-smoothstep(1.38,1.42,vR.y));float rb=sin((vR.y+abs(vR.x)*.5+(n3(vR*18.)-.5)*.02)*150.);fl=mix(fl,mix(vec3(.05,.006,.005),mix(vec3(.4,.12,.08),vec3(.5,.3,.2),n3(vR*40.)),smoothstep(-.3,.8,rb)),t*(vR.z>0.?.62:.34)*smoothstep(.25,.5,n3(vR*11.)+.12));
  float hd=smoothstep(1.55,1.6,vR.y);vec3 sk=mix(vec3(.4,.23,.16),vec3(.2,.03,.02),smoothstep(.3,.7,n3(vR*vec3(30.,17.,30.))*.6+n3(vR*75.)*.4));float ey=1.-smoothstep(.016,.032,length(vec2(abs(vR.x)-.033,(vR.y-1.655)*1.1)));sk=mix(sk,vec3(.012),ey*step(.05,vR.z));sk=mix(sk,vec3(.05,.004,.004),(1.-smoothstep(.02,.034,abs(vR.x)))*(1.-smoothstep(.014,.026,abs(vR.y-1.583)))*step(.05,vR.z));fl=mix(fl,sk,hd);
  c=mix(c*vec3(.62,.5,.42)*mix(1.,.45,smoothstep(.5,.7,n3(vR*8.))),fl,kM);`));
    const L = [];
    for (let i = 0; i < 9; i++) {
      const y = 1.0 + i * .068;
      L.push(cone(c, near1(c, 0, y, -.3, torso), [(i % 2 - .5) * .25, .62, -1], .019,
        .075 + .085 * Math.sin(i / 8 * Math.PI)))
    }
    for (const s of[1, -1]) {
      L.push(cone(c, near1(c, s * .44, 1.24, -.12, b => b == (s > 0 ? 8: 12) || b == (s > 0 ? 7: 11)),
        [s * .3, .2, -1], .017, .12));
      L.push(cone(c, near1(c, s * .2, 1.55, -.05), [s * .7, 1, -.4], .02, .1));
      for (let j = 0; j < 4; j++) {
        const h = c.rest[s > 0 ? 9: 13].p, o = c.rest[s > 0 ? 8: 12].p, d = h.clone().sub(o).normalize(),
          e = h.clone().addScaledVector(d, .15).add(new V3(0, 0, (j - 1.5) * .022 + .02));
        L.push(cone(c, near1(c, e.x, e.y, e.z, b => b == (s > 0 ? 9: 13)), [d.x, d.y, d.z + (j - 1.5) * .1], .0085,
          .1, .03))
      }
    }
    grow(c, MS({color: hx('#8f7a5c'), roughness: .6}), L);
    eyes(c, .0125, glow('#ff4a1c', 2.6))
  }
  /* YAVAŞ: şişmiş gövde, patlamış gömlek, sırtında irin keseleri */
  {
    const limb = [1.3, 1];
    const c = variant('yavas', 'zomb2',
      {7: [1.5, .94], 8: [1.42, .95], 9: [1.3, 1.1], 11: [1.5, .94], 12: [1.42, .95], 13: [1.3, 1.1], 14: [1.38, 1],
        15: limb, 18: [1.38, 1], 19: limb, 16: [1.2, 1], 20: [1.2, 1], 4: [1.6, .9], 5: [1.06, 1.02]},
      (v, n, b) => {
      if (torso(b) || b == 14 || b == 18) {
        const w = Math.exp(-(((v.y - 1.06) / .17) **2)), u = Math.exp(-(((v.y - 1.34) / .15) **2)),
          f = clamp(n.z * .75 + .45, 0, 1);
        v.addScaledVector(n, .075 * w + .045 * u);
        v.z += w * f * .2 * (v.z > -.04 ? 1: 0);
        v.x *= 1 + .2 * w;
        v.y -= w * f * .035;
        if (n.z < -.1 && v.y > 1.25) v.z -= .06 * u
      }
    },
      m =>
        paintFx(m, 'yavas',
          `float n=n3(vR*8.)*.6+n3(vR*23.)*.4;float be=length(vec2(vR.x*.92,(vR.y-1.05)*1.02))+(n-.5)*.07;float k=(1.-smoothstep(.165,.185,be))*smoothstep(.08,.14,vR.z);float ve=smoothstep(.035,.0,abs(n3(vR*13.+7.)-.5));vec3 sk=mix(vec3(.2,.2,.085),vec3(.15,.085,.075),smoothstep(.42,.7,n));sk=mix(sk,vec3(.13,.07,.13),ve*.65);sk=mix(sk,vec3(.1,.015,.01),smoothstep(.13,.18,be)*.8);sk=mix(sk,vec3(.09,.03,.03),1.-smoothstep(.006,.016,length(vR.xy-vec2(0.,1.03))));
  float hd=max(smoothstep(1.5,1.54,vR.y)*(1.-smoothstep(1.665,1.68,vR.y)),smoothstep(.5,.54,abs(vR.x)));vec3 s2=mix(vec3(l)*vec3(1.45,1.55,.8)+.02,vec3(.13,.07,.12),ve*.5);c=mix(c,c*vec3(.6,.62,.42),.55);c=mix(c,s2,hd*.8);c=mix(c,sk,k);c=mix(c,vec3(.085,.075,.02),smoothstep(.5,.8,n3(vR*9.+11.)*.6+n3(vR*40.)*.4)*.4*(1.-k));`));
    const A = [], B = [], p = c.g.attributes.position, V = [];
    for (let i = 0; i < p.count; i++)
      if (p.getZ(i) < -.03 && p.getY(i) > 1.12 && p.getY(i) < 1.6 && torso(c.dom[i]) ||
        c.dom[i] == 7 && p.getY(i) > 1.33 ||
        c.dom[i] == 4 && p.getZ(i) < .02)
        V.push(i);
    for (const [x, y, z, s]of[[.1, 1.47, -.2, .115], [-.09, 1.42, -.24, .095], [.03, 1.3, -.3, .1],
      [.2, 1.5, -.06, .08], [-.19, 1.3, -.2, .07], [.13, 1.24, -.28, .066]])
      A.push(blob(c, near1(c, x, y, z, torso), s, .3));
    for (let i = 0; i < 34; i++)(i % 3 ? A: B).push(blob(c, V[rn() * V.length | 0], .018 + rn() * rn() * .05, .2));
    for (const [x, y, z, s]of[[.08, 1.68, .03, .045], [.06, 1.62, .07, .028], [.1, 1.62, 0, .034]])
      A.push(blob(c, near1(c, x, y, z, b => b == 5), s, .3));
    const irin = (m, k) => {
      m.fx = 1;
      paintFx(m, k,
        `float n=n3(vR*26.)*.6+n3(vR*80.)*.4;float ve=smoothstep(.05,.0,abs(n3(vR*38.)-.5));c=mix(vec3(.2,.052,.034),c,smoothstep(.3,.62,n));c=mix(c,vec3(.11,.02,.03),ve*.7);`);
      return m
    };
    grow(c, irin(MS({color: hx('#7c6832'), roughness: .45}), 'irin'), A);
    grow(c,
      irin(MS({color: hx('#97792c'), roughness: .4, emissive: hx('#6a4a08'), emissiveIntensity: .35}), 'irin2'), B)
  }
}
const BP = [-1, 0, 1, 2, 3, 4, 0, 6, 2, 8, 9, 2, 11, 12, 0, 14, 15, 0, 17, 18, 4, 4],
  LEGS = [[8, .25, 0, 0, 0], [11, .75, .5, .14, 0], [14, 0, .5, .5, 1], [17, .5, 1, .64, 1]];
const rigs = [];
let frameN = 0;
function rigFor(u, k) {
  if (u.rig && u.rig.u == u) return u.rig;
  let r = rigs.find(r => !r.u && r.k == k);
  if (!r) {
    const ch = CH[k] || HB[k],
      sk = new THREE.Skeleton(arr(nB, () => new THREE.Bone()), arr(nB, () => new THREE.Matrix4()));
    sk.update = () => {};
    const m = new THREE.SkinnedMesh(ch.g, ch.mat.clone());
    m.bindMode = 'detached';
    m.bind(sk, new THREE.Matrix4());
    m.frustumCulled = false;
    m.matrixAutoUpdate = false;
    m.castShadow = m.receiveShadow = true;
    MATS.add(m.material);
    if (ch.fx) ch.fx(m.material);
    for (const q of ch.grow || []) {
      const o = new THREE.SkinnedMesh(q.g, q.m);
      o.bindMode = 'detached';
      o.bind(sk, new THREE.Matrix4());
      o.frustumCulled = false;
      o.matrixAutoUpdate = false;
      o.castShadow = o.receiveShadow = true;
      m.add(o)
    }
    envK = -1;
    sc.add(m);
    r = {k, ch, m, sk};
    rigs.push(r)
  }
  r.u = u;
  u.rig = r;
  const c = r.m.material.color;
  c.copy(LOOK[u.type][1]);
  if (u.col) c.lerp(hx(u.col).multiplyScalar(2), .28);
  if (PLACED.has(u.type)) c.multiplyScalar(u.ton || (u.ton = .8 + R() * .4));
  r.base = c.clone();
  const H = r.m.material.userData.uZ;
  if (H) zkGiy(u, H);
  return r
}
const PROTO = {cast: true, recv: true};
const PLACED = new Set(['walker', 'runner', 'tank']);
/* kıyafetler: yelek ve pantolon gövdenin üstüne geçen ince kabuk, aynı iskeletle hareket eder */
function shell(ch, bones, y0, y1, d, tex) {
  const g = ch.g, p = g.attributes.position, n = g.attributes.normal.array, J = g.attributes.skinIndex.array,
    Wt = g.attributes.skinWeight.array, N0 = p.count, q = new Float32Array(N0 * 3), uv = new Float32Array(N0 * 2),
    ok = new Uint8Array(N0);
  for (let i = 0; i < N0; i++) {
    let b = 0;
    for (let j = 1; j < 4; j++) if (Wt[i * 4 + j] > Wt[i * 4 + b]) b = j;
    ok[i] = bones.includes(J[i * 4 + b]) ? 1: 0;
    for (let j = 0; j < 3; j++) q[i * 3 + j] = p.array[i * 3 + j] + n[i * 4 + j] / 127 * d;
    uv[i * 2] = (q[i * 3] + .27) / .54;
    uv[i * 2 + 1] = (q[i * 3 + 1] - y0) / (y1 - y0)
  }
  const I = [], s = g.index.array;
  for (let i = 0; i < s.length; i += 3)
    if (ok[s[i]] && ok[s[i + 1]] && ok[s[i + 2]]) I.push(s[i], s[i + 1], s[i + 2]);
  const o = new THREE.BufferGeometry();
  o.setAttribute('position', new THREE.BufferAttribute(q, 3));
  o.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  for (const k of['normal', 'skinIndex', 'skinWeight']) o.setAttribute(k, g.attributes[k]);
  o.setIndex(I);
  const m = new THREE.MeshStandardMaterial({map: ctex(tex), roughness: .88, skinning: true, alphaTest: .5, side: 2});
  MATS.add(m);
  envK = -1;
  return {g: o, m}
}
const speck = (g, w, h, n) => {
  g.globalCompositeOperation = 'source-atop';
  for (let i = 0; i < n; i++) {
    g.fillStyle = R() < .5 ? '#0000002e': '#ffffff17';
    g.fillRect(R() * w, R() * h, rnd(1, 4), rnd(1, 2))
  }
  for (let i = 0; i < 12; i++) {
    const x = R() * w, y = R() * h, r = rnd(10, 36), q = g.createRadialGradient(x, y, 0, x, y, r);
    q.addColorStop(0, '#1c150c55');
    q.addColorStop(1, '#1c150c00');
    g.fillStyle = q;
    g.fillRect(x - r, y - r, r * 2, r * 2)
  }
  g.globalCompositeOperation = 'source-over'
};
const vestT = () => cv2(256, 256, g => {
  const X = x => (x + .27) / .54 * 256, Y = y => 256 - (y - .98) / .58 * 256,
    bx = (x0, y0, x1, y1, f) => {g.fillStyle = f; g.fillRect(X(x0), Y(y1), X(x1) - X(x0), Y(y0) - Y(y1))};
  bx(-.27, 1.06, .27, 1.21, '#3d4336');
  bx(-.165, 1.03, .165, 1.37, '#4b523f');
  for (const s of[-1, 1]) {
    g.fillStyle = '#424938';
    g.beginPath();
    g.moveTo(X(s * .155), Y(1.35));
    g.lineTo(X(s * .05), Y(1.35));
    g.lineTo(X(s * .075), Y(1.56));
    g.lineTo(X(s * .145), Y(1.56));
    g.fill()
  }
  for (let y = 1.23; y < 1.37; y += .032) {
    bx(-.15, y, .15, y + .014, '#363c2e');
    for (let x = -.14; x < .15; x += .047) bx(x, y, x + .006, y + .014, '#20241b')
  }
  for (const x of[-.15, -.045, .06]) {
    bx(x, 1.05, x + .09, 1.2, '#2f3528');
    bx(x + .006, 1.055, x + .084, 1.15, '#535b46');
    bx(x, 1.15, x + .09, 1.2, '#434a38');
    bx(x + .036, 1.13, x + .054, 1.175, '#1d2018')
  }
  for (const x of[-.25, .17]) bx(x, 1.075, x + .08, 1.19, '#4b523f');
  speck(g, 256, 256, 2600)
});
const pantsT = () => cv2(256, 256, g => {
  const X = x => (x + .27) / .54 * 256, Y = y => 256 - (y - .1) / .82 * 256,
    bx = (x0, y0, x1, y1, f) => {g.fillStyle = f; g.fillRect(X(x0), Y(y1), X(x1) - X(x0), Y(y0) - Y(y1))};
  bx(-.27, .135, .27, .875, '#5a563f');
  for (const s of[-1, 1]) {
    bx(s * .11 - .065, .4, s * .11 + .065, .55, '#191a16');
    bx(s * .11 - .05, .415, s * .11 + .05, .535, '#32342b');
    for (const y of[.445, .475, .505]) bx(s * .11 - .04, y, s * .11 + .04, y + .008, '#50534505');
    bx(s * .17 - .05, .6, s * .17 + .05, .72, '#454230');
    bx(s * .17 - .05, .69, s * .17 + .05, .72, '#38351f');
    bx(s * .11 - .09, .42, s * .11 + .09, .432, '#191a16');
    bx(s * .11 - .09, .515, s * .11 + .09, .527, '#191a16')
  }
  speck(g, 256, 256, 2200)
});
const SHELL = {};
/* giyilen kabuklar: [kemikler, alt, üst, kalınlık, boya]. Yuvası IT[k].eq; deri olanların boyası model/deri-esyalari.js içinde */
const GIY = {vest: [[1, 2, 3, 6, 10], .98, 1.56, .016, vestT], pants: [[0, 14, 15, 18, 19], .1, .92, .007, pantsT],
  kz1: [[1, 2, 3, 6, 10], .98, 1.56, .013, () => kzT('#9a7a48', .95)], kz3: [[1, 2, 3, 6, 10], .98, 1.56, .021, () => kzT('#2c4a70', .7, 1)],
  kz4: [[1, 2, 3, 6, 10], .98, 1.56, .026, () => kzT('#3a3632', .36, 2)],
  ceket: [[0, 1, 2, 3, 6, 7, 8, 10, 11, 12], .86, 1.6, .017, () => ceketT()], deldiven: [[9, 13], .92, 1.07, .005, () => deldivenT()],
  cizme: [[15, 16, 17, 19, 20, 21], 0, .5, .013, () => cizmeT()]}, GIYK = Object.keys(GIY);
/* öteki seviyeler: yeleğin boyası başka renge döner; n: üstündeki mavi şerit sayısı */
const kzT = (renk, k, n = 0) => {
  const a = vestT();
  return cv2(256, 256, g => {
    g.drawImage(a, 0, 0);
    g.globalCompositeOperation = 'color';
    g.fillStyle = renk;
    g.fillRect(0, 0, 256, 256);
    g.globalCompositeOperation = 'multiply';
    g.fillStyle = `rgb(${k * 255 | 0},${k * 255 | 0},${k * 255 | 0})`;
    g.fillRect(0, 0, 256, 256);
    g.globalCompositeOperation = 'source-over';
    for (let i = 0; i < n; i++) {g.fillStyle = '#3f8fd8'; g.fillRect(0, 84 + i * 14, 256, 6)}
    g.globalCompositeOperation = 'destination-in';
    g.drawImage(a, 0, 0)
  })
};
/* giyilmemiş hâli: iskeletsiz, duruş ölçülerinde */
function giyModel(k) {
  const [b, y0, y1, d, t] = GIY[k], h = shell(CH.player, b, y0, y1, d, t());
  h.m.skinning = false;
  h.g.deleteAttribute('skinIndex');
  h.g.deleteAttribute('skinWeight');
  h.g = h.g.toNonIndexed();
  /* sıkıştırılmış yönler (Int8) taşınıp çevrilince bozulur: ondalığa çevir */
  const n = h.g.attributes.normal, q = new Float32Array(n.count * 3), v = new V3();
  for (let i = 0; i < n.count; i++) v.set(n.getX(i), n.getY(i), n.getZ(i)).normalize().toArray(q, i * 3);
  h.g.setAttribute('normal', new THREE.BufferAttribute(q, 3));
  return h
}
function dress(r, E) {
  if (!r.gear) {
    if (!E || !E.c && !E.l && !E.e && !E.f) return;
    r.gear = {}
  }
  for (const s of GIYK) {
    const on = !!E && E[IT[s].eq] == s;
    if (on && !r.gear[s]) {
      const [bn, y0, y1, d, t] = GIY[s], h = SHELL[s] || (SHELL[s] = shell(r.ch, bn, y0, y1, d, t())), m = new THREE.SkinnedMesh(h.g, h.m);
      m.bindMode = 'detached';
      m.bind(r.sk, new THREE.Matrix4());
      m.frustumCulled = false;
      m.matrixAutoUpdate = false;
      m.castShadow = m.receiveShadow = true;
      r.m.add(m);
      r.gear[s] = m
    }
    if (r.gear[s]) r.gear[s].visible = on
  }
}
/* kask ve bel çantası: iskeletin duruş ölçülerinde modellenir, tek kemiğe bağlanır */
{
  const N1 = 28, N2 = 9, p = [], I = [], ey = 1.715, rim = a => {
    const f = Math.cos(a);
    return f > .35 ? 1.752 + .004 * f: f < -.2 ? 1.648: 1.648 + (1.752 - 1.648) * Math.pow((f + .2) / .55, 2)
  };
  for (let i = 0; i <= N1; i++) {
    const a = i / N1 * 6.28318;
    for (let j = 0; j <= N2 + 1; j++) {
      const y1 = rim(a), e = Math.acos(clamp((y1 - ey) / .128, -1, 1)), t = Math.min(1, j / N2) * e,
        k = j > N2 ? 1.09: 1, s = Math.sin(t) * k;
      p.push(Math.sin(a) * s * .121, ey + Math.cos(t) * .128 - (j > N2 ? .012: 0), .018 + Math.cos(a) * s * .143)
    }
  }
  for (let i = 0; i < N1; i++)
    for (let j = 0; j <= N2; j++) {const a = i * (N2 + 2) + j, b = a + N2 + 2; I.push(a, a + 1, b, b, a + 1, b + 1)}
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(p.length / 3 * 2, 2));
  {
    const u = g.attributes.uv.array;
    for (let i = 0; i <
      p.length / 3; i++) {u[i * 2] = p[i * 3] * 5 + p[i * 3 + 2] * 3; u[i * 2 + 1] = p[i * 3 + 1] * 6}
  }
  g.setIndex(I);
  g.computeVertexNormals();
  LIB.helmet = [geoM(g, MS({map: clothT, color: hx('#66704c'), roughness: .7, side: 2}), {...PROTO})];
  const bx = (w, h, d, x, y, z, ry = 0) =>
    [new THREE.BoxGeometry(w, h, d), new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z)],
    band = arr(20, i => {
    const a = i / 20 * 6.283;
    return bx(.072, .04, .008, Math.sin(a) * .222, .985, .022 + Math.cos(a) * .193,
      Math.atan2(Math.sin(a) * .193, Math.cos(a) * .222))
  });
  LIB.beltg = [geoM(merge(band), MS({map: clothT, color: hx('#2b291f'), roughness: .9}), {...PROTO}),
    geoM(merge([bx(.15, .1, .06, .085, .965, .232, .22), bx(.156, .035, .066, .085, 1.003, .232, .22),
      bx(.055, .09, .1, -.238, .96, .03), bx(.061, .03, .106, -.238, 1, .03)]),
      MS({map: clothT, color: hx('#7d6c49'), roughness: .9}), {...PROTO})]
}
function onBone(k, b, ch) {
  q2.copy(GQ[b]).multiply(q3.copy(ch.rest[b].q).invert());
  a1.copy(ch.rest[b].p).negate().applyQuaternion(q2).add(GP[b]);
  mW.compose(a1, q2, one);
  putM(k, mD.multiplyMatrices(mU, mW))
}
for (const k in LOOK) LOOK[k][1] = hx(LOOK[k][1]);
const wrapA = a => {a %= 6.2832; return a > Math.PI ? a - 6.2832: a < -Math.PI ? a + 6.2832: a},
  damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt)), mU = new THREE.Matrix4(), mW = new THREE.Matrix4(),
  wP = Vn(), wQ = Qn(), wT = Qn(), wO = Vn(), one = new V3(1, 1, 1);
const GAIT = [['walk', 1.4], ['walkf', 2.45], ['run', 3.5], ['sprint', 5.3]];
