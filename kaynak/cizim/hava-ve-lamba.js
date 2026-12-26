/* KONU: Gündüz, gece, sis, ateş, duman, toz */
const DIR = [[0, 1, 0], [1, 0, Math.PI / 2], [0, -1, Math.PI], [-1, 0, -Math.PI / 2]],
  HIT = new THREE.Color(3.2, 2.4, 2.2),
  tints = arr(12,
    i => new THREE.Color().setRGB(.95 + (i % 3) * .06, 1, .84 + (i % 4) * .05).multiplyScalar(.68 + i * .04)),
  PAINT = ['#8d4b3c', '#8f9a86', '#5f8292', '#b59d62', '#7a6a55', '#6d7466'].map(hx),
  CARS = ['sedan', 'hatch', 'van'];
/* ışık */
const hemi = new THREE.HemisphereLight(0xffffff, 0, 1), sun = new THREE.DirectionalLight(0xffffff, 1);
sun.castShadow = true;
sun.shadow.mapSize.setScalar(phone ? 2048: 4096);
Object.assign(sun.shadow.camera, {left: -20, right: 20, top: 20, bottom: -20, near: 1, far: 70});
sun.shadow.bias = -.0004;
sun.shadow.normalBias = .03;
sun.shadow.radius = 2;
const torch = new THREE.SpotLight(0xfff0d0, 0, 15, .52, .55, 1.1);
torch.castShadow = true;
torch.shadow.mapSize.setScalar(phone ? 512: 1024);
torch.shadow.camera.near = .3;
torch.shadow.camera.far = 16;
torch.shadow.bias = -.002;
torch.shadow.normalBias = .03;
const lamp = new THREE.PointLight(0xc8d4ff, 0, 7, 1.3), bulb = new THREE.PointLight(0xffc37a, 0, 9, 1.4),
  flash = new THREE.PointLight(0xff9a3c, 0, 6, 1.5), fire = new THREE.PointLight(0xff7a2a, 0, 9, 1.6);
sc.add(hemi, sun, sun.target, torch, torch.target, lamp, bulb, flash, fire);
const cone = new THREE.Mesh(new THREE.ConeGeometry(2.2, 5.5, 28, 1, true).translate(0, -2.75, 0).rotateX(-Math.PI /
  2),
  new THREE.ShaderMaterial({uniforms: {a: {value: 0}, miR: FNU.T, miF: FNU.F},
    vertexShader: 'varying float d;varying vec2 q;varying vec3 n,v;void main(){d=position.z/5.5;q=(modelMatrix*vec4(position,1.)).xz;vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*p;}',
    fragmentShader: 'uniform float a;uniform sampler2D miR;uniform vec4 miF;varying float d;varying vec2 q;varying vec3 n,v;' +
      FNK +
      'void main(){float f=pow(abs(dot(n,v)),1.6)*fenH(q-miF.xy);gl_FragColor=vec4(vec3(1.,.93,.78)*a*f*pow(1.-clamp(d,0.,1.),1.6),1.);}',
    blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, side: 2}));
sc.add(cone);
/* gökyüzü yansıması; ekran kartı görüntüyü bırakıp geri alınca silinir, yeniden hazırlanır */
function gokYansi() {
  const pm = new THREE.PMREMGenerator(gl), s = new THREE.Scene();
  s.add(new THREE.Mesh(new THREE.SphereGeometry(20, 24, 12),
    new THREE.ShaderMaterial({side: 1,
      vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'varying vec3 p;void main(){vec3 d=normalize(p);float h=d.y;vec3 c=mix(vec3(.10,.095,.07),vec3(.75,.82,.85),smoothstep(-.15,.55,h));c+=vec3(1.,.8,.55)*pow(max(dot(d,normalize(vec3(-.6,.35,-.5))),0.),12.);gl_FragColor=vec4(c,1.);\n#include <encodings_fragment>\n}'})));
  sc.environment = pm.fromScene(s, .02).texture
}
gokYansi();
gl.domElement.addEventListener('webglcontextrestored', () => {try {gokYansi()} catch(e) {console.warn('yansıma', e)}});
const DAY = {sun: '#ffe6bd', si: 2.4, sky: '#b4c4cc', gr: '#4c4530', hi: .62, env: .4, fog: '#66705f', f: [6, 40],
  mist: .12, ex: 1, tint: [.99, 1.01, .95], torch: 0, fire: 2.4, bulb: .8, lamp: 0, cone: 0, sat: .86},
  DUSK = {...DAY, sun: '#ffcf9e', si: 2.3, sky: '#9aabb8', hi: .62, env: .3, fog: '#4d5454', mist: .18, ex: 1.05,
    tint: [1.02, 1, .97], fire: 3, bulb: 1.6},
  KASVET = {...DAY, sun: '#c9c8c4', si: 1.6, sky: '#8d9aa6', gr: '#34342f', hi: .62, env: .3, fog: '#333a3d',
    f: [4, 36], mist: .2, ex: 1.08, tint: [.97, 1, 1.01], torch: 0, fire: 3.4, bulb: 1.8, lamp: .3, sat: .76},
  NIGHT = {sun: '#8fb0e6', si: .8, sky: '#4a6688', gr: '#1a1c22', hi: .32, env: .09, fog: '#0a0f15', f: [2, 30],
    mist: .08, ex: 1.25, tint: [.93, 1.02, 1.06], torch: 4.2, fire: 4, bulb: 2.4, lamp: .75, cone: .11, sat: .82};
const ALTIN = {...DAY, sun: '#ffe4c2', si: 2.45, sky: '#b8bcb8', gr: '#5a4e3c', hi: .8, fog: '#8a8068', f: [8, 44],
  mist: .1, ex: 1.06, tint: [1.02, 1, .97], sat: .84};
const YERALTI = {...KASVET, sun: '#a9b4c4', si: .26, sky: '#7d8896', gr: '#2a221a', hi: .2, env: .07,
  fog: '#0c0d0d', f: [3, 38], mist: .05, ex: 1.3, tint: [1.03, 1, .95], fire: 2.2, bulb: 0, lamp: .12, sat: .92};
const KARAN = {...YERALTI, sun: '#7d8aa0', si: 0, sky: '#5d6a80', gr: '#15120e', hi: .075, env: .014,
  fog: '#020203', f: [6, 40], mist: 0, ex: 1.35, tint: [1.02, 1, .97], fire: 0, bulb: 0, lamp: .13, sat: .95};
for (const m of[DAY, DUSK, KASVET, NIGHT, YERALTI, ALTIN, KARAN])
  for (const k of['sun', 'sky', 'gr', 'fog']) m[k] = hx(m[k]);
/* duman, alev, sis */
const puffT = ctex(cv2(128, 128, g => {
  for (let i = 0; i < 26; i++) {
    const x = 64 + rnd(-26, 26), y = 64 + rnd(-26, 26), r = rnd(12, 34), q = g.createRadialGradient(x, y, 0, x, y, r);
    q.addColorStop(0, 'rgba(255,255,255,.16)');
    q.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = q;
    g.fillRect(0, 0, 128, 128)
  }
}), 0), spr = o => {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({map: puffT, depthWrite: false, transparent: true, ...o}));
  s.userData.l = R();
  sc.add(s);
  return s
};
const parS = spr({blending: THREE.AdditiveBlending, color: 0xffa03c, fog: false});
parS.visible = false;
const dumS = arr(phone ? 16: 40, () => {
  const q = spr({});
  q.visible = false;
  return q
});
function dumCiz(dt) {
  for (const u of G.units) {
    if (!u.mz || u.mzf != frameN) continue;
    const m = u.mz, a = u.ra || 0, s = Math.sin(a), c = Math.cos(a);
    if (u.dmn) {
      const n = u.dmn.n;
      if (time - u.dmn.t < .25)
        for (let i = 0; i < Math.ceil(n); i++)
          dumAt(m.x + s * .05 * i, m.y, m.z + c * .05 * i, s * rnd(.5, 1.5) * n * .5 + rnd(-.15, .15), rnd(.1, .35),
            c * rnd(.5, 1.5) * n * .5 + rnd(-.15, .15), rnd(.07, .11) * (.7 + n * .25), rnd(.55, 1), '#d6d4cd', .5,
            2.1);
      u.dmn = null
    }
    /* üst üste ateşten sonra namlu bir süre tüter */
    if (u.isi > 1.5 && time - u.ist > .16 && time - u.ist < .5 + u.isi * .22 && time > (u.tut || 0)) {
      u.tut = time + .075;
      dumAt(m.x, m.y + .01, m.z, rnd(-.04, .04), rnd(.28, .42), rnd(-.04, .04), .05, rnd(.9, 1.4), '#d6d4cd', .42,
        2.1)
    }
  }
  for (let i = DUM.length; i--;) {
    const q = DUM[i];
    if ((q.l -= dt) <= 0) {DUM.splice(i, 1); continue}
    const f = Math.exp(-3.2 * dt);
    q.x += q.vx * dt;
    q.y += q.vy * dt;
    q.z += q.vz * dt;
    q.vx *= f;
    q.vz *= f;
    q.vy = q.vy * f + .12 * dt
  }
  const pr = clamp(cur.si * .15 + cur.hi * .18, .1, .42);
  dumS.forEach((s, i) => {
    const q = DUM[i];
    s.visible = !!q && gozG(q.x * T, q.z * T);
    if (!s.visible) return;
    const k = 1 - q.l / q.L;
    s.position.set(q.x, q.y, q.z);
    s.scale.setScalar(q.r * (1 + k * 3.2) * 1.7);
    s.material.rotation = q.a + k * .7;
    s.material.color.copy(q.c).multiplyScalar(pr);
    s.material.opacity = Math.min(1, q.o * Math.pow(1 - k, 1.25) * 1.9)
  })
}
const flames = arr(12, () => spr({blending: THREE.AdditiveBlending})), smoke = arr(phone ? 6: 9, i => {
  const s = spr({});
  s.userData.l = i / (phone ? 6: 9);
  return s
}), mist = arr(phone ? 7: 12, () => {
  const s = spr({});
  s.position.set(rnd(-14, 14), rnd(.5, 1.3), rnd(-14, 14));
  s.scale.set(rnd(7, 13), rnd(3, 5.5), 1);
  s.userData.v = rnd(.1, .3);
  return s
});
/* zemin */
const [evTop, evTopN,
  evSert] = await Promise.all([tex('kurutoprak_d.jpg'), tex('kurutoprak_n.jpg', 0), tex('cim_d.jpg')]),
  zU = {tB: {value: tMud.map}, nB: {value: tMud.normalMap}, tF: {value: evSert}, uEv: {value: new THREE.Vector3()}};
const maskU = {value: null}, maskO = {value: new THREE.Vector4(0, 0, 1, 1)},
  gmesh = new THREE.Mesh(new THREE.PlaneGeometry(130, 130).rotateX(-Math.PI / 2),
    MS({map: tLeaf.map, normalMap: tLeaf.normalMap, roughness: .95}));
gmesh.receiveShadow = true;
MATS.add(gmesh.material);
sc.add(gmesh);
gmesh.material.onBeforeCompile = s => {
  Object.assign(s.uniforms, zU, {tC: {value: tAsph.map}, nC: {value: tAsph.normalMap}, tM: maskU, uO: maskO});
  s.vertexShader = 'varying vec2 vW;\n' +
    s.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xz;');
  s.fragmentShader = 'uniform sampler2D tB,tC,nB,nC,tM,tF;uniform vec4 uO;uniform vec3 uEv;varying vec2 vW;vec3 gM;float gE=0.;\n' +
    s.fragmentShader.replace('#include <map_fragment>',
      `gM=texture2D(tM,(vW-uO.xy)/uO.zw).rgb;vec4 a=texture2D(map,vW*.5),b=texture2D(tB,vW*.38),d=texture2D(tC,vW*.26);vec4 a2=texture2D(map,vW.yx*.13+.3);a.rgb*=mix(.75,1.5,a2.g*1.6);
  float hb=smoothstep(.25,.75,gM.r+(b.r-.3)*.5),hc=smoothstep(.35,.65,gM.g+(d.r-.4)*.6+(a2.g-.35)*.5);vec4 b1=b*vec4(.8,.78,.72,1.);
  if(uEv.z>0.){/* ev arazisi: çitin içi kuru toprak, yer yer sert ve yeşilimsi */vec2 k=min(vW,uEv.xy-vW);float n1=sin(vW.x*.31+1.7)*cos(vW.y*.27+.4)+sin(vW.x*.13-vW.y*.19+2.)*.8,n2=a2.g*2.2-.75;gE=smoothstep(-.35,.45,min(k.x,k.y)+n2*.7);
   vec4 o=texture2D(tF,vW*.36),o2=texture2D(tF,vW.yx*.083+.37);/* basık yeşil çayır, arada toprak */
   float yk=clamp((o.g-o.r)*4.+.7,.3,1.2),obk=sin(vW.x*1.15+vW.y*.5+sin(vW.y*.9)*1.3)*sin(vW.y*1.05-vW.x*.35+sin(vW.x*.8)*1.2);
   vec3 cy=o.rgb*mix(vec3(.56,.62,.34),vec3(.53,.83,.32),yk)*(.5+o2.g*1.1+(o.g-.36)*.9);cy=mix(cy,cy*vec3(1.22,1.1,.95),smoothstep(-.1,.9,obk+n2*.5));cy=mix(cy,cy*vec3(.62,.74,.62),smoothstep(.0,1.,-obk+n2*.4));
   hb=mix(hb,smoothstep(.35,1.1,gM.r+(b.r-.3)*.6-n1*.12-(o.g-.36)*2.2-n2*.3),gE);
   float cm=smoothstep(-1.45,-.75,n1+(o2.g-o2.r)*5.+n2*.5+(o.g-b.g)*.9);vec4 e=vec4(mix(b.rgb*vec3(.42,.46,.48),cy,cm),1.);e.rgb*=.93+.1*sin(vW.x*.23+vW.y*.17);a=mix(a,e,gE);b1=mix(b1,b*vec4(.52,.57,.6,1.),gE);}
  vec4 tc=mix(mix(a,b1,hb),d*vec4(.8,.8,.76,1.),hc);tc.rgb*=1.-gM.b*.5*(1.-hc);diffuseColor*=mapTexelToLinear(tc);`).replace('#include <roughnessmap_fragment>',
      'float roughnessFactor=mix(roughness,.8,smoothstep(.35,.8,gM.b)*(1.-hc));roughnessFactor=mix(roughnessFactor,.72,hc);').replace('#include <normal_fragment_maps>',
      THREE.ShaderChunk.normal_fragment_maps.replace('texture2D( normalMap, vUv ).xyz * 2.0 - 1.0',
        'mix(mix(texture2D(normalMap,vW*.5),mix(texture2D(nB,vW*.38),vec4(.5,.5,1.,1.),smoothstep(.35,.8,gM.b)),max(hb,gE)),texture2D(nC,vW*.26),hc).xyz*2.-1.'))
};
const floorMats = {wood: mFloor, tile: mTile};
for (const m of[mFloor, mTile]) {
  m.polygonOffset = true;
  m.polygonOffsetFactor = -1;
  MATS.add(m)
}
mTile.color = hx('#d8d2c4');
