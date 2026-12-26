/* KONU: Aynı boyalı malzemeyi kullanan yüzlerce modeli tek emirle çizer (AVM'de telefonu en çok rahatlatan parça) */
/* Modeller ortak sayfalara (büyük ağlara) kopyalanır, her örneğin yeri küçük bir resimden okunur.
   Ekran kartı desteklemezse hiçbir şey değişmez, eski yol kullanılır. */
const TOP = {on: 0, s: [], yer: new Map(), G: null, golge: 0, W: 256, H: 128, NV: 131072, NI: 361227};
function topBasla() {
  TOP.on = -1;
  const x = gl.getContext(), e = x.getExtension && x.getExtension('WEBGL_multi_draw');
  if (!e || !gl.capabilities.isWebGL2 || /[?&]toplusuz/.test(location.search)) return;
  /* küçük deneme: telefon bu komutu gerçekten derleyebiliyor mu */
  const p = x.createProgram(), kur = (t, s) => {
    const q = x.createShader(t);
    x.shaderSource(q, s);
    x.compileShader(q);
    x.attachShader(p, q);
    x.deleteShader(q)
  };
  kur(x.VERTEX_SHADER, '#version 300 es\n#extension GL_ANGLE_multi_draw : require\nuniform highp sampler2D t;void main(){gl_Position=texelFetch(t,ivec2(gl_DrawID,gl_InstanceID),0);}');
  kur(x.FRAGMENT_SHADER, '#version 300 es\nprecision mediump float;out vec4 c;void main(){c=vec4(1.);}');
  x.linkProgram(p);
  const ok = x.getProgramParameter(p, x.LINK_STATUS);
  x.deleteProgram(p);
  if (!ok) return;
  const {W, H} = TOP, D = new Float32Array(W * H * 4), t = new THREE.DataTexture(D, W, H, THREE.RGBAFormat, THREE.FloatType);
  t.magFilter = t.minFilter = THREE.NearestFilter;
  t.generateMipmaps = false;
  t.needsUpdate = true;
  Object.assign(TOP, {on: 1, e, t, D, eski: new Float32Array(D.length)});
  const U = {value: t}, bas = `/*TOPLU*/
#define USE_INSTANCING
#define USE_INSTANCING_COLOR
uniform highp sampler2D tpT;
attribute vec4 tpS;
mat4 instanceMatrix;vec3 instanceColor;
vec4 tpO(int i){return texelFetch(tpT,ivec2(i%${W},i/${W}),0);}
`, oku = `int tpI=${16*W}+4*(int(tpO(int(tpS.x+.5)*${W}+gl_DrawID).x+.5)+gl_InstanceID);
vec4 tpA=tpO(tpI),tpB=tpO(tpI+1),tpC=tpO(tpI+2);
instanceMatrix=mat4(tpA.x,tpB.x,tpC.x,0.,tpA.y,tpB.y,tpC.y,0.,tpA.z,tpB.z,tpC.z,0.,tpA.w,tpB.w,tpC.w,1.);instanceColor=tpO(tpI+3).rgb;
#include <uv_vertex>`, yama = s => {
    s.uniforms.tpT = U;
    if (!s.vertexShader.includes('#include <uv_vertex>')) throw Error('toplu parca');
    s.vertexShader = bas + s.vertexShader.replace('#include <uv_vertex>', oku)
  };
  const o = mBoya._obc;
  TOP.m = mBoya.clone();
  TOP.m.onBeforeCompile = function topluB(s, r) {o && o.call(mBoya, s, r); yama(s)};
  MATS.add(TOP.m);
  envK = -1;
  TOP.dm = new THREE.MeshDepthMaterial({depthPacking: THREE.RGBADepthPacking});
  TOP.dm.onBeforeCompile = s => yama(s);
  TOP.dm.customProgramCacheKey = () => 'topluG';
  /* uzantı satırı programın en başında olmalı */
  const ss = x.shaderSource.bind(x);
  x.shaderSource = (s, k) =>
    ss(s, k.includes('/*TOPLU*/') ? k.replace('#version 300 es', '#version 300 es\n#extension GL_ANGLE_multi_draw : require'): k);
  const de = x.drawElements.bind(x);
  x.drawElements = (md, n, ty, of) => {
    const q = TOP.s[(n - TOP.NI) / 3];
    if (!q) return de(md, n, ty, of);
    const a = TOP.golge ? q.nG: q.n;
    if (a) TOP.e.multiDrawElementsInstancedWEBGL(md, q.C, 0, x.UNSIGNED_INT, q.O, 0, q.I, 0, a)
  };
  topGolge();
  /* ekran kartı görüntüyü bırakıp geri alırsa eklenti yeniden istenir, sayfalar baştan kurulur; yoksa raflar görünmez kalır */
  gl.domElement.addEventListener('webglcontextrestored', () => {
    TOP.e = x.getExtension('WEBGL_multi_draw');
    TOP.G = null;
    t.needsUpdate = true;
    topGolge()
  })
}
/* gölge çizilirken yalnız gölge düşürenler sayılır */
function topGolge() {
  const g = gl.shadowMap.render;
  if (g.top) return;
  gl.shadowMap.render = function() {
    TOP.golge = 1;
    try {return g.apply(this, arguments)} finally {TOP.golge = 0}
  };
  gl.shadowMap.render.top = 1
}
function topSayfa() {
  const i = TOP.s.length;
  if (i > 15) return null;
  const {NV} = TOP, NI = TOP.NI + i * 3, g = new THREE.BufferGeometry(), A = {
    position: new THREE.BufferAttribute(new Float32Array(NV * 3), 3),
    normal: new THREE.BufferAttribute(new Int8Array(NV * 4), 4, true),
    uv: new THREE.BufferAttribute(new Float32Array(NV * 2), 2),
    color: new THREE.BufferAttribute(new Uint16Array(NV * 4), 4, true),
    tpS: new THREE.BufferAttribute(new Uint8Array(NV * 4).fill(i), 4)
  };
  for (const k in A) g.setAttribute(k, A[k]);
  g.setIndex(new THREE.BufferAttribute(new Uint32Array(NI), 1));
  /* zemin yüksekliği taraması bu ağa bakmasın */
  g.boundingBox = new THREE.Box3(new V3(0, 90, 0), new V3(1, 91, 1));
  g.boundingSphere = new THREE.Sphere(new V3(), 1e4);
  const m = new THREE.Mesh(g, TOP.m);
  m.customDepthMaterial = TOP.dm;
  m.frustumCulled = false;
  m.matrixAutoUpdate = false;
  m.castShadow = m.receiveShadow = true;
  sc.add(m);
  const s = {i, m, g, A, v: 0, x: 0, n: 0, nG: 0, C: new Int32Array(256), O: new Int32Array(256), I: new Int32Array(256)};
  TOP.s.push(s);
  return s
}
/* modeli bir sayfaya kopyalar; sığmayan ya da yapısı farklı olan eski yoldan çizilir */
function topKoy(q) {
  const g = q.g, a = g.attributes, ix = g.index, nv = a.position.count, ni = ix && ix.count;
  let c = null;
  TOP.yer.set(g, null);
  if (!ix || !a.normal || !a.uv || !a.color || a.color.itemSize != 3 || nv > TOP.NV) return null;
  const R0 = a.color.array;
  for (let i = 0; i < R0.length; i++) if (R0[i] > 1.001) return null;
  let s = TOP.s.find(s => s.v + nv <= TOP.NV && s.x + ni <= TOP.NI) || topSayfa();
  if (!s) return null;
  const v = s.v, x = s.x, A = s.A, N = A.normal.array, n = a.normal.array, K = A.color.array, I = s.g.index.array,
    J = ix.array;
  A.position.array.set(a.position.array, v * 3);
  A.uv.array.set(a.uv.array, v * 2);
  for (let i = 0; i < nv; i++) for (let k = 0; k < 3; k++) {
    N[(v + i) * 4 + k] = Math.round(clamp(n[i * 3 + k], -1, 1) * 127);
    K[(v + i) * 4 + k] = Math.round(clamp(R0[i * 3 + k], 0, 1) * 65535)
  }
  for (let i = v; i < v + nv; i++) K[i * 4 + 3] = 65535;
  for (let i = 0; i < ni; i++) I[x + i] = J[i] + v;
  const isle = (b, o, k) => {
    const r = b.updateRange;
    /* three gönderince count -1 olur: gönderilmemiş parça varsa (o kare çizilememişse) üstüne yazma, genişlet */
    if (r.count >= 0) r.count = o + k - r.offset; else if (b.bek) {r.offset = o; r.count = k}
    b.bek = 1
    b.needsUpdate = true
  };
  for (const k of['position', 'normal', 'uv', 'color']) isle(A[k], v * A[k].itemSize, nv * A[k].itemSize);
  isle(s.g.index, x, ni);
  s.v += nv;
  s.x += ni;
  c = {s, x, ni};
  TOP.yer.set(g, c);
  return c
}
/* her karenin sonunda: çizilecek örnekleri sayfalara dağıtır; toplu çizilen parça tek başına çizilmez */
function topDagit() {
  if (!TOP.on) topBasla();
  if (TOP.on < 0) return;
  if (TOP.G != G) {
    TOP.G = G;
    for (const s of TOP.s) {sc.remove(s.m); s.g.dispose()}
    TOP.s = [];
    TOP.yer.clear()
  }
  const D = TOP.D, W4 = TOP.W * 4, B = 16 * W4;
  let n = 0;
  const mx = (TOP.H - 16) * TOP.W / 4;
  for (const s of TOP.s) s.n = s.nG = 0;
  for (const gl0 of[1, 0]) for (const k in M) {
    const m = M[k];
    if (!m.n) continue;
    for (const p of m.parts) {
      if (p.material !== mBoya || p.castShadow != !!gl0 || !p.receiveShadow || p.renderOrder) continue;
      let y = TOP.yer.get(p.geometry);
      if (y === undefined) y = topKoy({g: p.geometry});
      if (!y || n + m.n > mx || y.s.n > 255) continue;
      const s = y.s, d = s.n++, a = m.mx.array, c = p.instanceColor.array;
      s.C[d] = y.ni;
      s.O[d] = y.x * 4;
      s.I[d] = m.n;
      if (gl0) s.nG = s.n;
      D[s.i * W4 + d * 4] = n;
      for (let i = 0; i < m.n; i++) {
        const o = B + (n + i) * 16, u = i * 16;
        D[o] = a[u];
        D[o + 1] = a[u + 4];
        D[o + 2] = a[u + 8];
        D[o + 3] = a[u + 12];
        D[o + 4] = a[u + 1];
        D[o + 5] = a[u + 5];
        D[o + 6] = a[u + 9];
        D[o + 7] = a[u + 13];
        D[o + 8] = a[u + 2];
        D[o + 9] = a[u + 6];
        D[o + 10] = a[u + 10];
        D[o + 11] = a[u + 14];
        D[o + 12] = c[i * 3];
        D[o + 13] = c[i * 3 + 1];
        D[o + 14] = c[i * 3 + 2]
      }
      n += m.n;
      p.visible = false
    }
  }
  for (const s of TOP.s) s.m.visible = s.n > 0;
  /* yalnız değişen satırlar gönderilir */
  const E = TOP.eski, son = 16 + Math.ceil(n * 4 / TOP.W), q = gl.properties.get(TOP.t);
  if (!q.__webglTexture) {TOP.t.needsUpdate = true; E.set(D); return }
  let a0 = -1, a1 = -1;
  const x = gl.getContext();
  for (let r = 0; r < son; r++) {
    if (r < 16 && !(TOP.s[r] && TOP.s[r].n)) continue;
    const o = r * W4, b = r < 16 ? o + TOP.s[r].n * 4: o + W4;
    let i = o;
    while (i < b && D[i] === E[i]) i++;
    if (i == b) continue;
    E.set(D.subarray(o, o + W4), o);
    if (a0 < 0) {
      gl.state.bindTexture(x.TEXTURE_2D, q.__webglTexture);
      x.pixelStorei(x.UNPACK_FLIP_Y_WEBGL, false);
      x.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      x.pixelStorei(x.UNPACK_ALIGNMENT, 4);
      a0 = r
    } else if (r != a1 + 1) {
      x.texSubImage2D(x.TEXTURE_2D, 0, 0, a0, TOP.W, a1 - a0 + 1, x.RGBA, x.FLOAT, D, a0 * W4);
      a0 = r
    }
    a1 = r
  }
  if (a0 >= 0) x.texSubImage2D(x.TEXTURE_2D, 0, 0, a0, TOP.W, a1 - a0 + 1, x.RGBA, x.FLOAT, D, a0 * W4)
}
