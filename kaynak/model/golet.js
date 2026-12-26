/* KONU: Gölet: dalgalı su, çamurlu kıyı, gerçek kaya ve ot modelleri */
/* Su ve çamur tek düz örgüdür; derinlik, dalga, yosun ve kıyı çizgisi ekran kartında hesaplanır.
   Kaya ve otlar tek örgüde toplanır: gölet toplam dört çizim emri kadar yük bindirir. */
{
  const [A, B] = GOLR, PI = Math.PI,
    /* kıyının girintisi; aynı formül aşağıda GLSL olarak da var */
    kiyi = a => 1 + .055 * Math.sin(3 * a + 1) + .04 * Math.sin(5 * a + 2.3) + .022 * Math.sin(9 * a + .7);
  /* dalga dokusu: yan yana dizilince ek yeri belli olmayan küçük eğim resmi */
  const N = 128, D = new Uint8Array(N * N * 4), rn = TOH(907), W = [];
  for (let i = 0; i < 26; i++) {
    const a = rn() * 6.283, f = 2 + rn() * 9;
    W.push([Math.round(Math.cos(a) * f), Math.round(Math.sin(a) * f), rn() * 6.283, 1 / (1.5 + f * .55)])
  }
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    let u = 0, v = 0;
    for (const [a, b, p, g]of W) {
      const c = Math.cos((a * x + b * y) / N * 2 * PI + p) * g;
      u += a * c * .1;
      v += b * c * .1
    }
    const i = (y * N + x) * 4;
    D[i] = clamp(128 + u * 90, 0, 255);
    D[i + 1] = clamp(128 + v * 90, 0, 255);
    D[i + 2] = D[i + 3] = 255
  }
  const dt = new THREE.DataTexture(D, N, N, THREE.RGBAFormat);
  dt.wrapS = dt.wrapT = THREE.RepeatWrapping;
  dt.magFilter = THREE.LinearFilter;
  dt.minFilter = THREE.LinearMipmapLinearFilter;
  dt.generateMipmaps = true;
  dt.needsUpdate = true;
  const su = MS({color: hx('#ffffff'), roughness: .9, transparent: true, depthWrite: false, polygonOffset: true,
    polygonOffsetFactor: -3});
  su.onBeforeCompile = s => {
    Object.assign(s.uniforms, {uT: U.uT, gN: {value: dt}, gC: {value: tMud.map}, gD: {value: tMud.normalMap}});
    s.vertexShader = 'varying vec2 vG;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvG=position.xz;');
    const yer = (a, b) => {
      if (!s.fragmentShader.includes(a)) throw Error('golet parcasi: ' + a);
      s.fragmentShader = s.fragmentShader.replace(a, b)
    };
    s.fragmentShader = 'uniform float uT;uniform sampler2D gN,gC,gD;varying vec2 vG;float gS,gI;vec2 gW;\n' + s.fragmentShader;
    yer('#include <map_fragment>', `
 {float a=atan(vG.y/${B.toFixed(2)},vG.x/${A.toFixed(2)}),r=length(vG/vec2(${A.toFixed(2)},${B.toFixed(2)}));
 vec3 cA=texture2D(gC,vG*.31).rgb;
 /* e: kıyıya uzaklık, metre; suyun içi artı */
 float e=(1.+.055*sin(3.*a+1.)+.04*sin(5.*a+2.3)+.022*sin(9.*a+.7)-r)*2.5+(cA.g-.3)*.35;
 gS=smoothstep(-.015,.03,e);gI=smoothstep(-.32,-.02,e);
 gW=(texture2D(gN,vG*.21+vec2(uT*.011,uT*.007)).xy+texture2D(gN,vG.yx*.47+vec2(-uT*.017,uT*.013)).xy)-1.;
 gW*=smoothstep(0.,.5,e)*.75+.25;
 vec3 cB=texture2D(gC,vG*.31+gW*.05*gS).rgb;cB*=cB;
 float d=1.-exp(-max(e,0.)*1.75);
 vec3 dip=cB*mix(vec3(.62,.66,.44),vec3(.2,.34,.24),smoothstep(0.,.8,e));
 vec3 suR=mix(dip,vec3(.009,.021,.012)+vec3(.006,.013,.007)*(gW.x+gW.y),d);
 /* kıyıya yakın yer yer yosun örtüsü */
 float yo=smoothstep(.40,.58,texture2D(gC,vG*.11+.37).g*1.15+.1*sin(vG.x*1.7+sin(vG.y*1.3))+.07)*(1.-smoothstep(.25,1.15,e))*smoothstep(.02,.14,e);
 float yt=smoothstep(.25,.6,texture2D(gC,vG*1.3+gW*.012).g);
 suR=mix(suR,mix(vec3(.035,.06,.012),vec3(.07,.11,.028),yt),yo*.8);
 /* suyun kıyıya değdiği ince parlak çizgi */
 float ck=smoothstep(.0,.02,e)*(1.-smoothstep(.02,.07+.03*sin(uT*1.1+a*7.),e));
 suR+=vec3(.006,.007,.005)*ck;
 vec3 ka=mix(vec3(dot(cB,vec3(.3,.6,.1))),cB,.45)*mix(vec3(.6,.56,.46),vec3(.2,.18,.14),gI);
 diffuseColor.rgb=mix(ka,suR,gS);
 diffuseColor.a=smoothstep(-.95,-.3,e+(cA.r-.35)*1.3);if(diffuseColor.a<.01)discard;gS*=1.-yo*.75;}`);
    yer('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(mix(.95,.42,gI),.12,gS);');
    yer('#include <normal_fragment_maps>',
      'vec2 gQ=mix((texture2D(gD,vG*.31).xy*2.-1.)*.9,gW*.27,gS);normal=normalize(mat3(viewMatrix)*vec3(-gQ.x,1.,-gQ.y));');
    /* gökyüzü suda daha belirgin yansısın */
    yer('#include <lights_physical_fragment>',
      '#include <lights_physical_fragment>\nmaterial.specularColor=mix(material.specularColor,vec3(.032,.038,.030),gS);')
  };
  su.customProgramCacheKey = () => 'goletSu';
  MATS.add(su);
  const L = [geoM(new THREE.CircleGeometry(1, 40).rotateX(-PI / 2).scale(A * 1.12 + 1, 1, B * 1.12 + 1).translate(0, BLY, 0), su,
    {cast: 0, ro: 1})];
  /* oyundaki gerçek kaya ve ot modelleri kıyıya dizilir; malzemesi aynı olan tek örgü olur */
  /* kıyı taşları ıslak: aynı kaya kaplaması, daha koyu */
  const islak = LIB.kaya1[0].m.clone();
  islak.onBeforeCompile = LIB.kaya1[0].m._obc;
  islak.customProgramCacheKey = LIB.kaya1[0].m.customProgramCacheKey;
  islak.color.set('#8f8c80').convertSRGBToLinear();
  const gr = new Map(), r2 = TOH(5150), koy = (k, a, u, s, sy, y, eg = 0) => {
    const R = kiyi(a), x = Math.cos(a) * (A * R + u), z = Math.sin(a) * (B * R + u),
      m = new THREE.Matrix4().compose(new V3(x, y, z),
        new THREE.Quaternion().setFromEuler(new THREE.Euler((r2() - .5) * eg, r2() * 6.283, (r2() - .5) * eg)), new V3(s, s * sy, s));
    for (const p of LIB[k]) {
      const q = /^kaya/.test(k) ? islak: p.m;
      if (!gr.has(q)) gr.set(q, []);
      gr.get(q).push([p.g, m])
    }
  };
  for (const [a, n]of[[.3, 2], [1.35, 1], [2.35, 3], [3.55, 2], [4.7, 1], [5.6, 2]]) for (let i = 0; i < n; i++) {
    const b = !i, s = b ? .72 + r2() * .3: .26 + r2() * .22;
    koy('kaya' + (1 + (r2() * 6 | 0)), a + (i ? (r2() - .5) * .75: 0), (r2() - .35) * .42, s, .8, -.05 * s, .5)
  }
  for (const [a, n]of[[.75, 6], [2.8, 7], [4.1, 5], [5.15, 6]]) for (let i = 0; i < n; i++)
    koy(['grassAh', 'grassBh', 'grassAh', 'weedh'][i % 4], a + (r2() - .5) * .5, (r2() - .6) * .4, .8 + r2() * .5,
      i % 4 == 3 ? 1.1: 1.7 + r2() * .7, 0, .16);
  for (const [m, l]of gr) L.push(geoM(merge(l), m));
  LIB.golet = L
}
