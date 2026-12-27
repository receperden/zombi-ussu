/* KONU: Renk, parlama, görüş karartması, ekran boyutu */
const RT = gl.capabilities.isWebGL2 ?
  new THREE.WebGLMultisampleRenderTarget(4, 4, {format: THREE.RGBAFormat, type: THREE.HalfFloatType}):
  new THREE.WebGLRenderTarget(4, 4, {type: THREE.HalfFloatType});
if (RT.isWebGLMultisampleRenderTarget) RT.samples = phone ? 2: 4;
const comp = new THREE.EffectComposer(gl, RT);
comp.addPass(new THREE.RenderPass(sc, eye));
const bloom = new THREE.UnrealBloomPass(new THREE.Vector2(256, 256), .4, .7, .95);
comp.addPass(bloom);
const grade = new THREE.ShaderPass({uniforms: {tDiffuse: {value: null}, px: {value: new THREE.Vector2()},
  t: {value: 0}, ex: {value: 1}, tint: {value: new V3(1, 1, 1)}, sat: {value: .9}, vm: {value: null}, vk: {value: 0},
  pf: {value: new THREE.Vector4(0, 0, 1, 0)}, yu: {value: 0}},
  vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader: `uniform sampler2D tDiffuse;uniform vec2 px;uniform sampler2D vm;uniform float vk;uniform vec4 pf;uniform float t,ex,sat,yu;uniform vec3 tint;varying vec2 u;
 float lm(vec3 c){float l=dot(c,vec3(.3,.59,.11))*ex*1.6;return sqrt(l/(1.+l));}
 vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
 void main(){vec3 c=texture2D(tDiffuse,u).rgb;vec3 b=(texture2D(tDiffuse,u+vec2(px.x,0.)).rgb+texture2D(tDiffuse,u-vec2(px.x,0.)).rgb+texture2D(tDiffuse,u+vec2(0.,px.y)).rgb+texture2D(tDiffuse,u-vec2(0.,px.y)).rgb)*.25;
 /* telefonda Orta: kenar yumuşatma burada, tek geçişte ucuza yapılır */
 if(yu>.5){float a0=lm(texture2D(tDiffuse,u-px*.5).rgb),a1=lm(texture2D(tDiffuse,u+vec2(px.x,-px.y)*.5).rgb),a2=lm(texture2D(tDiffuse,u+vec2(-px.x,px.y)*.5).rgb),a3=lm(texture2D(tDiffuse,u+px*.5).rgb),m=lm(c),
 n=min(m,min(min(a0,a1),min(a2,a3))),x=max(m,max(max(a0,a1),max(a2,a3)));
 if(x-n>max(.03,x*.1)){vec2 d=vec2(a2+a3-a0-a1,a0+a2-a1-a3);d=clamp(d/(min(abs(d.x),abs(d.y))+max((a0+a1+a2+a3)*.03,.008)),-6.,6.)*px;
 vec3 A=.5*(texture2D(tDiffuse,u-d/6.).rgb+texture2D(tDiffuse,u+d/6.).rgb),B=A*.5+.25*(texture2D(tDiffuse,u-d*.5).rgb+texture2D(tDiffuse,u+d*.5).rgb);float q=lm(B);c=q<n||q>x?A:B;}
 else c=max(c+(c-b)*.3,0.);}
 else c=max(c+(c-b)*.35,0.);
 c=aces(c*ex*1.25);c=pow(c,vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);c*=mix(tint*vec3(.94,1.02,1.04),vec3(1.03,1.,.95),smoothstep(.1,.65,l));c=mix(c,c*c*(3.-2.*c),.32);
 float vs=mix(1.,texture2D(vm,u).r,vk);float pg=0.;if(pf.w>0.){vec2 pq=(u-pf.xy)*vec2(px.y/px.x,1.)/pf.z;pg=pf.w*exp(-dot(pq,pq)*2.2);vs=max(vs,min(1.,vs+pg*.75));}c=mix(mix(vec3(dot(c,vec3(.3,.59,.11)))*vec3(.92,.97,1.08),c,.4)*.34,c,vs);c*=mix(vec3(1.),vec3(1.42,1.08,.66),pg);vec2 q=u-.5;c*=1.-dot(q,q)*.8;c+=(fract(sin(dot(u*vec2(812.,437.)+t,vec2(12.9898,78.233)))*43758.5453)-.5)*.025;gl_FragColor=vec4(c,1.);}`});
grade.renderToScreen = true;
comp.addPass(grade);
/* görüş haritası: küçük tuvale ışın yelpazesi çizilir, son renklendirmede karartma olur */
const vmc = document.createElement('canvas'), vmx = vmc.getContext('2d'), vmt = new THREE.CanvasTexture(vmc);
vmt.generateMipmaps = false;
vmt.minFilter = THREE.LinearFilter;
grade.uniforms.vm.value = vmt;
const shown = u => u == P || u.side == 'me' || build || P.hp <= 0 || P.down > 0 || time - (u.vt ?? -9) < .22;
function sight(dt) {
  const vk = grade.uniforms.vk,
    on = build || P.hp <= 0 || P.down > 0 || G.kind == 'sergi' ? 0:
      G.kind == 'yol' ? .42:
        G.met || G.sg || G.kind == 'depo' ? .34: G.kind == 'home' && !G.wave ? .6: G.kind == 'raid' ? .86: lerp(lerp(1, .5, karK), .34, karD);
  vk.value = damp(vk.value, on, 7, dt);
  if (vk.value < .01) return;
  const w = Math.ceil(W / 5), h = Math.ceil(H / 5);
  if (vmc.width != w || vmc.height != h) {
    vmc.width = w;
    vmc.height = h;
    vmt.dispose()
  }
  const g = vmx, s = w / W, o = proj(P.x, .35 + (G.mrd ? MRK.v: 0), P.y), N1 = 96, mx = BAK + .17, pt = [];
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalCompositeOperation = 'source-over';
  g.fillStyle = '#000';
  g.fillRect(0, 0, w, h);
  for (let i = 0; i <= N1; i++) {
    const a = (P.va || 0) - mx + 2 * mx * i / N1, x = Math.sin(a), y = Math.cos(a);
    let d = 0, top = 0, kut = 0;
    while (d < 19 * T) {
      d += 9;
      if (gorP(P.x + x * d, P.y + y * d)) {
        for (d -= 8; !gorP(P.x + x * d, P.y + y * d);) d++;
        const hx2 = P.x + x * d, hy = P.y + y * d, K = kutAt(hx2, hy), B = K && kutVar(K, hx2 / T, hy / T, KGOR);
        /* araç ve büyük eşya: gövdesi bütün görünür, karanlık arkasında başlar */
        if (B) {
          const d0 = d;
          while (d < d0 + 10 * T && gorP(P.x + x * (d + 5), P.y + y * (d + 5))) d += 5;
          top = B.h;
          kut = 1;
          break
        }
        if (G.big || G.sg || G.kind == 'yol') {
          const e = at(hx2 / T | 0, hy / T | 0), k = skins.find(k => inR(k.b, hx2 / T, hy / T));
          top = e && e.yk ? 2.8: k ? k.o > .5 ? k.b.H + .5: icBoy(k.b, hx2 / T, hy / T): e && e.sk ? 2.35: 1.35
        }
        else if (G.kind == 'home') top = 1.38;
        d += T * .7;
        break
      }
    }
    let q = proj(P.x + x * d, .35, P.y + y * d);
    if (top) {
      const q2 = proj(P.x + x * (d - (kut ? 0: T * .6)), top, P.y + y * (d - (kut ? 0: T * .6)));
      if (Math.hypot(q2.x - o.x, q2.y - o.y) > Math.hypot(q.x - o.x, q.y - o.y)) q = q2
    }
    pt.push([q.x * s, q.y * s])
  }
  const u = Math.hypot(proj(P.x + Math.cos(YAW) * T, .35, P.y - Math.sin(YAW) * T).x - o.x, 0) * s;
  g.globalCompositeOperation = 'lighter';
  g.fillStyle = '#2b2b2b';
  for (let k = 0; k < 6; k++) {
    const c = Math.round(k * .034 / (2 * mx) * N1 * 1.6);
    g.beginPath();
    g.moveTo(o.x * s, o.y * s);
    for (let i = c; i <= N1 - c; i++) g.lineTo(pt[i][0], pt[i][1]);
    g.fill()
  }
  g.translate(o.x * s, o.y * s - u * .35);
  g.scale(1, .86);
  const r = u * 1.75, q = g.createRadialGradient(0, 0, u * .95, 0, 0, r);
  q.addColorStop(0, '#fff');
  q.addColorStop(1, '#000');
  g.fillStyle = q;
  g.beginPath();
  g.arc(0, 0, r, 0, 7);
  g.fill();
  vmt.needsUpdate = true
}
/* telefonda gölge ve yansıma her ayarda ucuz yoldan, parlama küçük resimde. Düşük'te parlama ve kenar yumuşatma kapalı; Orta ve Yüksek'te ucuz kenar yumuşatma; Yüksek'te en net görüntü */
const hafif = () => phone;
function hafifUyg() {
  const h = hafif(), t = phone ? THREE.BasicShadowMap: THREE.PCFSoftShadowMap;
  bloom.enabled = !h || qual < 2;
  grade.uniforms.yu.value = h && qual < 2 ? 1: 0;
  comp.reset(h ? new THREE.WebGLRenderTarget(4, 4, {type: THREE.HalfFloatType}): RT.clone());
  W = 0;
  if (gl.shadowMap.type == t) return;
  gl.shadowMap.type = t;
  const f = m => {if (m) m.needsUpdate = true};
  for (const m of MATS) f(m);
  for (const k in LIB) if (Array.isArray(LIB[k])) for (const q of LIB[k]) f(q.m);
  sc.traverse(o => {for (const m of[].concat(o.material || [])) f(m)})
}
function resize() {
  W = innerWidth;
  H = innerHeight;
  const h = hafif(), d = Math.min(devicePixelRatio || 1, phone ? 1.5: 2) * (phone ? [1.17, .9, .62]: [1, .8, .62])[qual] * (TST.k == 'yari' ? .5: 1);
  cv.dpr = Math.min(h && qual > 1 ? 1.5: 2, devicePixelRatio || 1);
  cv.width = W * cv.dpr;
  cv.height = H * cv.dpr;
  gl.setPixelRatio(d);
  gl.setSize(W, H, false);
  comp.setPixelRatio(d);
  comp.setSize(W, H);
  bloom.setSize(W * d / (phone ? 4: 2), H * d / (phone ? 4: 2));
  U.uRes.value.set(W * d, H * d);
  grade.uniforms.px.value.set(1 / (W * d), 1 / (H * d));
  eye.aspect = W / H
}
const cur = {sun: new THREE.Color(), sky: new THREE.Color(), gr: new THREE.Color(), fog: new THREE.Color()};
let nF = 0, lastT = 0;
/* ==== İSTASYON HALKI ==== */
Object.assign(LOOK, {halk: ['player', hx('#ffffff'), 1], nobetci: ['asker', hx('#ffffff'), 1]});
Object.assign(UNIT, {halk: {hp: 100, sp: 62, d: 0, r: 13}, nobetci: {hp: 200, sp: 66, d: 9, r: 14}});
Object.assign(SENSE, {halk: {...SENSE.guard, t: 5}, nobetci: {...SENSE.guard, t: 5}});
