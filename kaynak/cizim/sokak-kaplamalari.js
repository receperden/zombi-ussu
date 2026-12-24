/* KONU: Asfalt, kaldırım, çatı ve cephe resimleri */
/* ---- asfalt, kaldırım, çatı ve cephe dokuları ---- */
const CATI_N = {};
const kalT = dokT(512, (g, n) => {
  const k = n / 4;
  g.fillStyle = '#4a4842';
  g.fillRect(0, 0, n, n);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const v = 150 + R() * 44 | 0;
    g.fillStyle = `rgb(${v},${v-3},${v-11})`;
    g.fillRect(i * k + 2, j * k + 2, k - 4, k - 4);
    if (R() < .2) {
      g.strokeStyle = '#2a282488';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(i * k + R() * k, j * k);
      g.lineTo(i * k + R() * k, j * k + k);
      g.stroke()
    }
  }
  for (let i = 0; i <
    16000; i++) {g.fillStyle = R() < .5 ? '#00000018': '#ffffff14'; g.fillRect(R() * n, R() * n, 2, 2)}
  kir(g, n, 30, .2)
}, .66), sidT = dokT(256, (g, n) => {
  const k = n / 6;
  for (let i = 0; i < 6; i++) {
    const v = 226 + R() * 22 | 0;
    g.fillStyle = `rgb(${v},${v},${v-3})`;
    g.fillRect(0, i * k, n, k);
    g.fillStyle = '#00000055';
    g.fillRect(0, i * k + k - 5, n, 5);
    g.fillStyle = '#ffffff55';
    g.fillRect(0, i * k, n, 3);
    g.fillStyle = '#00000030';
    g.fillRect(R() * n, i * k, 2, k)
  }
  kir(g, n, 18, .16)
}), kirmT = dokT(512, (g, n) => {
  g.fillStyle = '#777';
  g.fillRect(0, 0, n, n);
  const h = n / 10, w = n / 8;
  for (let j = 0; j < 10; j++) for (let i = -1; i < 9; i++) {
    const v = 170 + R() * 75 | 0;
    g.fillStyle = `rgb(${v},${v},${v})`;
    g.fillRect(i * w + (j % 2 ? w / 2: 0) + 1.5, j * h + 1, w - 3, h - 1);
    g.fillStyle = '#00000066';
    g.fillRect(i * w + (j % 2 ? w / 2: 0), j * h + h - 5, w, 5)
  }
  kir(g, n, 26, .2)
}, .5);
/* çizilmiş dokudan kabartı */
const nrmT = (t, k) => {
  const q = t.image, n = q.width, h = q.height, d = q.getContext('2d').getImageData(0, 0, n, h).data,
    L = new Float32Array(n * h);
  for (let i = 0; i < n * h; i++) L[i] = (d[i * 4] + d[i * 4 + 1] + d[i * 4 + 2]) / 765;
  const o = dokT(n, g => {
    const m = g.createImageData(n, h), a = m.data;
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < n; x++, i++) {
      const dx = (L[y * n + (x + n - 1) % n] - L[y * n + (x + 1) % n]) * k,
        dy = (L[((y + 1) % h) * n + x] - L[((y + h - 1) % h) * n + x]) * k, l = 1 / Math.hypot(dx, dy, 1);
      a[i * 4] = 127 + dx * l * 127;
      a[i * 4 + 1] = 127 + dy * l * 127;
      a[i * 4 + 2] = 127 + l * 127;
      a[i * 4 + 3] = 255
    }
    g.putImageData(m, 0, 0)
  });
  o.encoding = THREE.LinearEncoding;
  o.repeat.copy(t.repeat);
  return o
}, /* dört köşe: iki çatlak, bir örümcek çatlak, bir yağ lekesi */ lekeT = dokT(1024, (g, n) => {
  const h = n / 2, cz = (x, y, a, w, k) => {
    for (let i = 0; i < k; i++) {
      const l = rnd(4, 13), nx = x + Math.cos(a) * l, ny = y + Math.sin(a) * l;
      g.strokeStyle = '#0b0b0c';
      g.globalAlpha = .32;
      g.lineWidth = w * 2.6;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(nx, ny);
      g.stroke();
      g.globalAlpha = .85;
      g.lineWidth = w * rnd(.6, 1.3);
      g.stroke();
      x = nx;
      y = ny;
      a += rnd(-.75, .75);
      w *= .975;
      if (w > .9 && R() < .16) cz(x, y, a + (R() < .5 ? 1: -1) * rnd(.5, 1.2), w * .6, k * .45 | 0)
    }
  };
  g.lineCap = 'round';
  for (const [X, Y, m]of[[0, 0, 0], [1, 0, 1], [0, 1, 2]]) {
    g.save();
    g.beginPath();
    g.rect(X * h + 4, Y * h + 4, h - 8, h - 8);
    g.clip();
    const x = X * h, y = Y * h;
    if (m < 2) cz(x + 20, y + h * rnd(.35, .65), 0, 2.6, 60);
      else for (let i = 0; i < 7; i++)
        cz(x + h / 2 + rnd(-12, 12), y + h / 2 + rnd(-12, 12), i * .9 + rnd(-.2, .2), 2, 20);
    g.restore()
  }
  g.globalAlpha = 1;
  for (let i = 0; i < 16; i++) {
    const x = h * 1.5 + rnd(-90, 90), y = h * 1.5 + rnd(-90, 90), r = rnd(30, 120),
      q = g.createRadialGradient(x, y, 0, x, y, r);
    q.addColorStop(0, '#0a0908' + (i % 3 ? '30': '60'));
    q.addColorStop(.7, '#0a090818');
    q.addColorStop(1, '#0a090800');
    g.fillStyle = q;
    g.fillRect(x - r, y - r, 2 * r, 2 * r)
  }
}), /* bordür dibi: toz, çamur, yaprak; iki yana doğru silinir */ olukT = dokT(512, (g, n) => {
  const c = n / 2;
  for (let i = 0; i < 150; i++) {
    const x = R() * n, y = c + (R() + R() - 1) * c * .55, r = rnd(24, 80),
      q = g.createRadialGradient(x, y, 0, x, y, r);
    q.addColorStop(0, '#241d1448');
    q.addColorStop(1, '#241d1400');
    g.fillStyle = q;
    for (const o of[-n, 0, n]) g.setTransform(1, 0, 0, 1, o, 0), g.fillRect(x - r, y - r, 2 * r, 2 * r)
  }
  g.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 900; i++) {
    const y = c + (R() + R() + R() - 1.5) * c * .62;
    g.fillStyle = ['#5a5144', '#7a6f5e', '#2a241c', '#8c8474'][R() * 4 | 0];
    g.globalAlpha = rnd(.35, .9);
    const w = rnd(1, 4);
    g.fillRect(R() * n, y, w, w)
  }
  for (let i = 0; i < 70; i++) {
    const x = rnd(12, n - 12), y = c + (R() + R() - 1) * c * .5;
    g.save();
    g.translate(x, y);
    g.rotate(R() * 6.3);
    g.globalAlpha = .9;
    g.fillStyle = ['#6b4a24', '#7d5a2a', '#4d3a1e', '#8a6a35'][R() * 4 | 0];
    g.beginPath();
    g.ellipse(0, 0, rnd(5, 10), rnd(2.5, 4.5), 0, 0, 7);
    g.fill();
    g.restore()
  }
});
Object.assign(CM,
  {asf: MS({map: tAsph.map, normalMap: tAsph.normalMap, roughness: .93, color: new THREE.Color(.68, .69, .71)}),
    leke: MS({map: lekeT, transparent: true, depthWrite: false, roughness: .95}),
    oluk: MS({map: olukT, transparent: true, depthWrite: false, roughness: 1}),
    pave: MS({map: kalT, normalMap: nrmT(kalT, 2.2), roughness: .9, color: new THREE.Color(.62, .61, .59)}),
    yol: cm(mConc, [.8, .79, .76]), czy: flat3('#b8954a', {roughness: .9})});
for (const [k, f]of[['asf', -1], ['leke', -2], ['oluk', -2], ['pave', -2], ['yol', -3], ['czy', -4]]) {
  CM[k].polygonOffset = true;
  CM[k].polygonOffsetFactor = f;
  MATS.add(CM[k])
}
{
  const a = nrmT(sidT, 2.4), b = nrmT(kirmT, 2.6);
  CATI_N.s = a;
  CATI_N.k = b
}
/* yol gölgelendiricisi: iki ölçekte gerçek asfalt, geniş kir, ıslaklık ve su birikintisi. Çizgiler aynı gürültüyle aşınır */
{
  const NZ = `varying vec2 vW;float hh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return nn(p)*.52+nn(p*2.1+7.)*.28+nn(p*4.3+3.)*.2;}\n`,
    dny = (m, k, F) => {
    m.onBeforeCompile = s => {
      s.vertexShader = 'varying vec2 vW;\n' +
        s.vertexShader.replace('#include <begin_vertex>',
          '#include <begin_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xz;');
      s.fragmentShader = F(NZ + s.fragmentShader)
    };
    m.customProgramCacheKey = () => 'yol' + k
  };
  dny(CM.asf, 'a',
    f =>
      f.replace('#include <map_fragment>',
        `float su0=fb(vW*.19+31.),isl=smoothstep(.52,.66,su0),su=smoothstep(.645,.67,su0+(nn(vW*3.)-.5)*.03);float kr1=fb(vW*.13),kr2=fb(vW*.75+9.),mx=smoothstep(.44,.56,kr1);vec2 ua=vW*.33,ub=mat2(.6,.8,-.8,.6)*vW*.27+.37;
  vec3 tc=mix(mapTexelToLinear(texture2D(map,ua)).rgb,mapTexelToLinear(texture2D(map,ub)).rgb,mx);tc=max(tc,vec3(.058,.057,.053)+.35*tc);tc*=mix(.66,1.2,kr2)*mix(.8,1.12,kr1);tc=mix(tc,vec3(.115,.1,.08),.34*smoothstep(.55,.78,fb(vW*.4+57.)));tc*=mix(1.,.6,isl)*mix(1.,.55,su);diffuseColor.rgb*=tc;`).replace('#include <roughnessmap_fragment>',
        'float roughnessFactor=mix(.95,.1,step(.5,su));').replace('#include <normal_fragment_maps>',
        `vec3 mN=mix(texture2D(normalMap,ua).xyz,texture2D(normalMap,ub).xyz,mx)*2.-1.;mN.xy*=.95*(1.-su);normal=normalize((viewMatrix*vec4(mN.x,mN.z,-mN.y,0.)).xyz);`).replace('#include <emissivemap_fragment>',
        'totalEmissiveRadiance+=su*vec3(.013,.016,.019)*(.6+.8*nn(vW*.5));'));
  for (const k of['cz', 'czy']) {
    CM[k].transparent = true;
    dny(CM[k], 'z',
      f =>
        f.replace('#include <map_fragment>',
          'float as=fb(vW*1.1+4.)*.6+nn(vW*9.)*.25+hh(floor(vW*46.))*.15;diffuseColor.a*=mix(.9,.06,smoothstep(.47,.66,as));diffuseColor.rgb*=mix(.62,1.,nn(vW*2.3));'))
  }
  dny(CM.pave, 'k',
    f =>
      f.replace('#include <map_fragment>',
        '#include <map_fragment>\ndiffuseColor.rgb*=mix(.6,1.18,fb(vW*.55))*mix(.86,1.08,nn(vW*5.));diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.66,.5),.7*smoothstep(.56,.76,fb(vW*.3+80.)));'))
}
