/* KONU: Işık haritası, fener gölgesi, bakılan yerin açılması */
/* ---- 3B çizim: gerçek dokulu modeller ---- */
/* ==== İSTASYON IŞIĞI ====
   Onlarca lamba tek tek hesaplanmaz: hepsinin yere ve duvara düşen ışığı bir kez, gölgeleriyle birlikte resme işlenir;
   bütün malzemeler bu resimden ışık alır. miA: renk (karekök) + ateş payı, miB: ışığın geldiği yön. */
/* fener duvarı geçemesin: oyuncunun çevresindeki 512 yönde duvarın arka yüzüne kadar uzaklık. miF: xy oyuncu, z açık mı, w namlu parlaması bizim mi */
const FN = 512,
  FNM = 17, fnB = new Uint8Array(FN * 4), fnG = new Float32Array(FN),
  fnT = new THREE.DataTexture(fnB, FN, 1, THREE.RGBAFormat);
fnT.magFilter = fnT.minFilter = THREE.LinearFilter;
fnT.wrapS = THREE.RepeatWrapping;
fnT.needsUpdate = true;
const FNU = {T: {value: fnT}, F: {value: new THREE.Vector4(0, 0, 0, 0)}},
  FNK = `float fenV(vec2 q){float d=length(q),m=texture2D(miR,vec2(atan(q.x,q.y)*.15915494+.5,.5)).r*${FNM}.;return 1.-smoothstep(m,m+.14,d);}float fenH(vec2 q){float m=texture2D(miR,vec2(atan(q.x,q.y)*.15915494+.5,.5)).g*${FNM}.;return 1.-smoothstep(m-.1,m+.12,length(q));}`;
const BKU = {value: new THREE.Vector4(0, 0, 1, 0)}, BKV = {v: 0, a: 0},
  BKF = `#include <clipping_planes_fragment>
 if(bkU.w>.01){vec3 bW=cameraPosition-vViewPosition*mat3(viewMatrix);if(bW.y>1.){vec3 bD=bW-cameraPosition;float bG=0.;
 for(int i=0;i<2;i++){vec2 q=bW.xz+bD.xz*((i==0?.15:.9)-bW.y)/bD.y-miF.xy;float L=length(q),m=texture2D(miR,vec2(atan(q.x,q.y)*.15915494+.5,.5)).g*${FNM}.;
 bG=max(bG,(1.-smoothstep(m-.18,m-.02,L))*(1.-smoothstep(13.5,16.5,L))*max(1.-smoothstep(1.,1.5,L),smoothstep(bkU.z-.1,bkU.z,dot(q,bkU.xy)/max(L,.01))));}
 bG*=bkU.w*smoothstep(1.,1.2,bW.y);if(bG*.86>fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))))discard;}}`,
  bakM = m => {
  if (m._bk) return m;
  m._bk = 1;
  const f = m._obc, k = m.customProgramCacheKey;
  m.onBeforeCompile = s => {
    f && f(s);
    s.uniforms.bkU = BKU;
    if (!s.fragmentShader.includes('#include <clipping_planes_fragment>')) throw Error('bakis parcasi');
    s.fragmentShader = s.fragmentShader.replace('#include <lights_pars_begin>',
      '#include <lights_pars_begin>\nuniform vec4 bkU;').replace('#include <clipping_planes_fragment>',
      BKF)
  };
  m.customProgramCacheKey = function() {return 'bk' + k.call(m)};
  return m
};
const MI = {A: {value: null}, B: {value: null}, K: {value: new THREE.Vector4(0, 1, 1, 1)},
  O: {value: new THREE.Vector4(0, 0, 0, .05)}},
  MIR = 6, MIM = 2, MIX = 7;
{
  const P0 = THREE.MeshStandardMaterial.prototype, C = THREE.ShaderChunk;
  Object.defineProperty(P0, 'onBeforeCompile', {configurable: true, get() {
    const m = this;
    if (!m._obw) {
      m._obw = function(s, r) {
        m._obc && m._obc(s, r);
        s.uniforms.miA = MI.A;
        s.uniforms.miB = MI.B;
        s.uniforms.miK = MI.K;
        s.uniforms.miO = MI.O;
        s.uniforms.miR = FNU.T;
        s.uniforms.miF = FNU.F
      };
      m._obw.toString = () => (m._obc || '').toString()
    }
    return m._obw
  }, set(f) {this._obc = f}});
  P0.customProgramCacheKey = function() {return (this._obc || '').toString()};
  C.lights_pars_begin += '\n#ifdef STANDARD\nuniform sampler2D miA,miB,miR;uniform vec4 miK,miO,miF;\n' + FNK +
    '\n#endif\n';
  const yer = (k, a, b) => {
    if (!C[k].includes(a)) throw Error('isik parcasi: ' + a);
    C[k] = C[k].replace(a, b)
  };
  {
    yer('lights_fragment_begin', 'geometry.normal = normal;',
      `geometry.normal = normal;
float miD=1.,miV=1.;
#ifdef STANDARD
if(miF.z>0.){vec3 mW=cameraPosition-vViewPosition*mat3(viewMatrix);miV=fenV(mW.xz-miF.xy);}
if(miO.z>0.){vec3 mQ=cameraPosition-vViewPosition*mat3(viewMatrix)+normal*mat3(viewMatrix)*.3;miD=mix(miO.w,1.,texture2D(miB,(mQ.xz-miO.xy+${MIM}.)*miK.yz).a);}
#endif`);
    yer('lights_fragment_begin', 'getDirectionalDirectLightIrradiance( directionalLight, geometry, directLight );',
      'getDirectionalDirectLightIrradiance( directionalLight, geometry, directLight );directLight.color*=miD;');
    yer('lights_fragment_begin', 'getSpotDirectLightIrradiance( spotLight, geometry, directLight );',
      'getSpotDirectLightIrradiance( spotLight, geometry, directLight );directLight.color*=miV;');
    yer('lights_fragment_begin', 'getPointDirectLightIrradiance( pointLight, geometry, directLight );',
      'getPointDirectLightIrradiance( pointLight, geometry, directLight );\n#if UNROLLED_LOOP_INDEX == 0\ndirectLight.color*=miV;\n#elif UNROLLED_LOOP_INDEX == 2\ndirectLight.color*=mix(1.,miV,miF.w);\n#endif\n');
    C.lights_fragment_maps += '\n#if defined( STANDARD ) && defined( RE_IndirectSpecular )\nradiance*=miD;iblIrradiance*=miD;\n#endif\n'
  }
  /* sönük, menzil dışı ya da gölgede kalan ışığın parlaklık hesabı atlanır; görüntü aynı kalır (telefonda ekran kartını rahatlatır) */
  if (C.lights_fragment_begin.split('RE_Direct( directLight, geometry, material, reflectedLight );').length != 4)
    throw Error('isik parcasi: RE_Direct');
  C.lights_fragment_begin = C.lights_fragment_begin.replaceAll('RE_Direct( directLight, geometry, material, reflectedLight );',
    'if(directLight.color!=vec3(0.)){RE_Direct( directLight, geometry, material, reflectedLight );}');
  /* telefonda Düşük ayar (gölge türü BASIC): gölge kenarı 16 yerine 4 örnekle, mat yüzeyin yansıması ayrı okuma yapmadan */
  yer('shadowmap_pars_fragment', 'shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );',
    `vec2 sP=shadowCoord.xy*shadowMapSize-.5,sF=fract(sP);sP=(floor(sP)+.5)/shadowMapSize;vec2 sT=1./shadowMapSize;
shadow=mix(mix(texture2DCompare(shadowMap,sP,shadowCoord.z),texture2DCompare(shadowMap,sP+vec2(sT.x,0.),shadowCoord.z),sF.x),
mix(texture2DCompare(shadowMap,sP+vec2(0.,sT.y),shadowCoord.z),texture2DCompare(shadowMap,sP+sT,shadowCoord.z),sF.x),sF.y);`);
  yer('lights_fragment_maps',
    'radiance += getLightProbeIndirectRadiance( geometry.viewDir, geometry.normal, material.specularRoughness, maxMipLevel );',
    `
#if defined( USE_SHADOWMAP ) && defined( SHADOWMAP_TYPE_BASIC ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
if(material.specularRoughness>.35)radiance+=iblIrradiance*.31831;else
#endif
radiance += getLightProbeIndirectRadiance( geometry.viewDir, geometry.normal, material.specularRoughness, maxMipLevel );`);
  C.lights_fragment_begin += `
#if defined( STANDARD ) && defined( RE_IndirectDiffuse )
irradiance*=miD;
if(miK.x>0.){vec3 mP=cameraPosition-vViewPosition*mat3(viewMatrix);vec2 mU=(mP.xz-miO.xy+${MIM}.)*miK.yz;vec4 mA=texture2D(miA,mU),mB=texture2D(miB,mU);
 vec3 mE=mA.rgb*mA.rgb*miK.x*mix(1.,miK.w,mA.a),mN=geometry.normal*mat3(viewMatrix),mL=normalize(vec3(mB.r*2.-1.,mB.b*1.1+.12-max(0.,mP.y-1.5)*.35,mB.g*2.-1.));
 irradiance+=mE*2.*max(.12,.4+.68*dot(mN,mL));
 vec3 mH=normalize(normalize(vViewPosition)*mat3(viewMatrix)+mL);float mS=1.-material.specularRoughness;reflectedLight.directSpecular+=mE*pow(max(dot(mN,mH),0.),mix(5.,80.,mS))*mS*mS*(.35+material.specularColor*2.);}
#endif
`
}
/* L: [x, z, yükseklik, r, g, b, menzil, ateş mi] ; dolu(x,z): ışığı kesen kare */
function miIsle(L, W, H, dolu, kr) {
  const w = (W + MIM * 2) * MIR, h = (H + MIM * 2) * MIR, n = w * h, E = new Float32Array(n * 3),
    D = new Float32Array(n * 3), F = new Float32Array(n), J = [[0, 0], [.22, .12], [-.14, .2], [-.1, -.22]];
  const kap = new Uint8Array((W + 4) * (H + 4));
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (dolu(x, y)) kap[(y + 2) * (W + 4) + x + 2] = 1;
  const K = (x, z) => kap[(Math.floor(z) + 2) * (W + 4) + Math.floor(x) + 2];
  for (const [lx, lz, ly, r, g, b, rg, fl]of L) {
    const x0 = Math.max(0, (lx - rg + MIM) * MIR | 0), x1 = Math.min(w - 1, (lx + rg + MIM) * MIR | 0),
      z0 = Math.max(0, (lz - rg + MIM) * MIR | 0), z1 = Math.min(h - 1, (lz + rg + MIM) * MIR | 0);
    for (let j = z0; j <= z1; j++) for (let i = x0; i <= x1; i++) {
      const x = (i + .5) / MIR - MIM, z = (j + .5) / MIR - MIM, dx = lx - x, dz = lz - z, d2 = dx * dx + dz * dz,
        d = Math.sqrt(d2);
      if (d >= rg) continue;
      let v = 0;
      for (const [a, c]of J) {
        const X = lx + a - x, Z = lz + c - z, q = Math.hypot(X, Z), m = Math.ceil(q * 3.5);
        let ok = 1;
        for (let s = 1; s < m; s++) {
          const t = s / m;
          if (t * q < .95 && K(x, z)) continue;
          if ((1 - t) * q < .5) break;
          if (K(x + X * t, z + Z * t)) {ok = 0; break}
        }
        v += ok
      }
      if (!v) continue;
      const f = 1 - d2 / (rg * rg), e = v / J.length * f * f / (d2 * .55 + ly * ly * .32 + .3), o = j * w + i,
        lu = e * (r * .35 + g * .5 + b * .15), q = Math.hypot(d, ly);
      E[o * 3] += e * r;
      E[o * 3 + 1] += e * g;
      E[o * 3 + 2] += e * b;
      D[o * 3] += dx / q * lu;
      D[o * 3 + 1] += ly / q * lu;
      D[o * 3 + 2] += dz / q * lu;
      if (fl) F[o] += lu
    }
  }
  const A = new Uint8Array(n * 4), B = new Uint8Array(n * 4), c8 = v => v < 0 ? 0: v > 1 ? 255: v * 255 + .5 | 0;
  for (let o = 0; o < n; o++) {
    const r = E[o * 3], g = E[o * 3 + 1], b = E[o * 3 + 2], lu = r * .35 + g * .5 + b * .15 + 1e-5,
      X = D[o * 3] / lu, Y = D[o * 3 + 1] / lu, Z = D[o * 3 + 2] / lu;
    A[o * 4] = c8(Math.sqrt(r / MIX));
    A[o * 4 + 1] = c8(Math.sqrt(g / MIX));
    A[o * 4 + 2] = c8(Math.sqrt(b / MIX));
    A[o * 4 + 3] = c8(F[o] / lu);
    B[o * 4] = c8(X * .5 + .5);
    B[o * 4 + 1] = c8(Z * .5 + .5);
    B[o * 4 + 2] = c8(Y);
    B[o * 4 + 3] = kr ? 255 * (1 - kr((o % w + .5) / MIR - MIM, ((o / w | 0) + .5) / MIR - MIM)) + .5 | 0: 255
  }
  const tx = d => {
    const t = new THREE.DataTexture(d, w, h, THREE.RGBAFormat);
    t.magFilter = t.minFilter = THREE.LinearFilter;
    t.needsUpdate = true;
    return t
  };
  return {A: tx(A), B: tx(B), w: 1 / (W + MIM * 2), h: 1 / (H + MIM * 2)}
}
