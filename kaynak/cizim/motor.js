/* KONU: 3B motoru ve dosya yükleme */
const CALR = ['#8f9a68', '#7f8c5c', '#a09a6a'].map(c => new THREE.Color(c)), V3 = THREE.Vector3, YAW = .62,
  PITCH = .77, HU = .74, hx = h => new THREE.Color(h).convertSRGBToLinear(), lerp = (a, b, k) => a + (b - a) * k,
  arr = (n, f) => Array.from({length: n}, (_, i) => f(i));
const phone = matchMedia('(pointer:coarse)').matches;
/* hız raporu bütün dosyaları sayabilsin */
performance.setResourceTimingBufferSize && performance.setResourceTimingBufferSize(1500);
const gl = new THREE.WebGLRenderer({canvas: $('gl'), antialias: false, powerPreference: 'high-performance'});
gl.shadowMap.enabled = true;
gl.shadowMap.type = THREE.PCFSoftShadowMap;
const sc = new THREE.Scene(), eye = new THREE.PerspectiveCamera(24, 1, 4, 120);
sc.fog = new THREE.Fog(0, 20, 50);
sc.background = sc.fog.color;
/* yükleme */
const got = {}, prog = () => {
  const n = Object.values(got).reduce((a, b) => a + b, 0);
  $('lb').style.width = Math.min(100, n / 1.26e5) + '%';
  $('lt').textContent = `Modeller yükleniyor: ${(n/1e6).toFixed(1)} MB`
};
/* inmeyen dosya üç kez daha istenir */
const again = async(f, n = 3) => {
  for (; ;) try {return await f()} catch(e) {
    if (n-- < 1) throw e;
    await new Promise(k => setTimeout(k, 400 * (3 - n)))
  }
}, get = f => again(async() => {
  const r = await fetch('assets/' + f);
  if (!r.ok) throw Error(f + ' ' + r.status);
  return r
});
async function glb(f0) {
  const ad = f0.replace('.glb', ''), tanim = get(ad + '.gltf').then(r => r.json());
  tanim.catch(() => {});
  const f = ad + '.bin', r = await get(f);
  if (!r.ok) throw Error(f + ' ' + r.status);
  let buf;
  if (r.body) {
    const rd = r.body.getReader(), q = [];
    let n = 0;
    for (; ;) {
      const {done, value} = await rd.read();
      if (done) break;
      q.push(value);
      n += value.length;
      got[f] = n;
      prog()
    }
    const o = new Uint8Array(n);
    let p = 0;
    for (const x of q) {o.set(x, p); p += x.length}
    buf = o.buffer
  } else buf = await r.arrayBuffer();
  const mg = new THREE.LoadingManager();
  mg.addHandler(/webp$/, {load(u, ok, _, no) {dokuAl(u).then(ok, no)}});
  const J = await tanim;
  delete J.buffers[0].uri;
  let t = new TextEncoder().encode(JSON.stringify(J));
  const n = t.length + 3 & ~3, B = buf.byteLength + 3 & ~3, o = new Uint8Array(28 + n + B),
    d = new DataView(o.buffer);
  o.fill(32, 20, 20 + n);
  [0x46546C67, 2, o.length, n, 0x4E4F534A].forEach((x, i) => d.setUint32(i * 4, x, true));
  o.set(t, 20);
  d.setUint32(20 + n, B, true);
  d.setUint32(24 + n, 0x004E4942, true);
  o.set(new Uint8Array(buf), 28 + n);
  return new Promise((ok, no) => new THREE.GLTFLoader(mg).parse(o.buffer, '', ok, no))
}
/* model resimleri birkaç büyük sayfada durur, oradan kesilir; saydam olanlar ayrı dosyadır */
const resim = f => again(async() => {
  const b = await(await get(f)).blob(), i = new Image(), u = URL.createObjectURL(b);
  await new Promise((ok, no) => {
    i.onload = ok;
    i.onerror = () => no(Error(f));
    i.src = u
  });
  return i
}), dokuY = get('doku.json').then(r => r.json()), dokuS = {}, dokuR = f => dokuS[f] || (dokuS[f] = resim(f));
async function dokuAl(u) {
  const k = u.replace('.webp', ''), q = (await dokuY)[k];
  if (!q) {
    const t = new THREE.Texture(await dokuR('doku_' + k + '.webp'));
    t.needsUpdate = true;
    return t
  }
  const [p, x, y, w, h] = q, i = await dokuR('doku' + p + '.webp'), c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  c.getContext('2d').drawImage(i, x, y, w, h, 0, 0, w, h);
  return new THREE.CanvasTexture(c)
}
const bin = f => again(async() => (await get(f)).arrayBuffer());
const tl = new THREE.TextureLoader(), aniso = Math.min(8, gl.capabilities.getMaxAnisotropy());
const tex = (f, srgb = 1, rep = 1) => again(() => new Promise((ok, no) => tl.load('assets/' + f, t => {
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rep, rep);
  t.anisotropy = aniso;
  if (srgb) t.encoding = THREE.sRGBEncoding;
  ok(t)
}, undefined, () => no(Error(f)))));
const pbr = async(n, rep, o = {}) => {
  const [a, b] = await Promise.all([tex(n + '_d.jpg', 1, rep), tex(n + '_n.jpg', 0, rep)]);
  return new THREE.MeshStandardMaterial({map: a, normalMap: b, roughness: .9, ...o})
};
const sehirG = [glb('cephe.glb'), glb('esya.glb')], otoG = glb('otomat.glb'), degG = glb('degis3.glb'), firG = glb('firin.glb'), kazG = glb('kazma.glb'), madG = glb('maden.glb');
otoG.catch(() => {});
degG.catch(() => {});
firG.catch(() => {});
kazG.catch(() => {});
madG.catch(() => {});
const [gKit, gProp, mWall, mCorr, mPlank, mFloor, mBark, mRust, mConc, mTile, tLeaf, tMud, tAsph, tFir, gGun,
  binAnim,
  ...binChars] = await Promise.all([glb('kit.glb'), glb('prop.glb'), pbr('damaged_plaster', .75),
    pbr('rusty_corrugated_iron', 1.1, {metalness: .35, roughness: .62, side: 2}), pbr('weathered_planks', 1.35),
    pbr('wood_planks_dirt', .5), pbr('pine_bark', 1), pbr('rusty_metal_02', 1, {metalness: .35, roughness: .55}),
    pbr('concrete_wall_008', .8), pbr('dirty_tiles', .42), pbr('forest_leaves_03', 1), pbr('brown_mud_leaves_01', 1),
    pbr('asphalt_02', 1), tex('fir.webp'), glb('guns.glb'), bin('anim.bin'),
    ...['player', 'raider', 'guard', 'zomb1', 'zomb2'].map(async k =>
      [k, ...await Promise.all([bin(k + '.bin'), tex(k + '.webp'), tex(k + '_n.webp', 0)])])]);
/* oyuncunun önünü kapatan parçalar delinir, bitkiler rüzgârda sallanır */
const U = {uT: {value: 0}, uP: {value: new THREE.Vector4(0, 0, 20, 1)}, uRes: {value: new THREE.Vector2(1, 1)}};
