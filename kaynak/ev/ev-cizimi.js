/* KONU: Eve özel çizimler: halı, sera, tavuk, yağmur */
/* ---- çizim ---- */
function halici() {
  if (!S.hl) return;
  const v = (x, y) => S.hl[x + ',' + y];
  for (const k in S.hl) {
    const [x, y] = k.split(',').map(Number);
    put('haliO', x + .5, 0, y + .5, 0, 1);
    DIR.forEach(([a, b, r], i) => {
      if (v(x + a, y + b)) return;
      put('haliE', x + .5, i % 2 ? .0015: 0, y + .5, r, 1);
      if (i % 2 == 0) put('haliS', x + .5, 0, y + .5, r, 1)
    })
  }
}
const ASO = [.085, .07, .15, .125], PRO = [.115, .115, .19, .165];
function asili(e, x, z, ht) {
  for (const [q, k, O]of[[e.pr, 'perde', PRO], [e.tb, e.tb && 'tablo' + e.tb.v, ASO]]) if (q) {
    let s = q.s;
    const ax = duvEks(e);
    if (ax != null && s % 2 != ax) s = (s + 1) % 4;
    const [a, b, r] = DIR[s], o = O[e.lv - 1];
    put(k, x + a * o, 0, z + b * o, r, 1, 1, 1, 0, 0, ht)
  }
}
function seraCiz(e, x, z, ht) {
  const s = (a, b) => {const n = at(e.x + a, e.y + b); return !!(n && n.t == 'tarla' && n.sr)};
  put('serC', x, 0, z, 0, 1, 1, 1, 0, 0, ht);
  if (!s(0, 1)) put('serY', x, 0, z, 0, 1, 1, 1, 0, 0, ht);
  if (!s(0, -1)) put('serY', x, 0, z, Math.PI, 1, 1, 1, 0, 0, ht);
  if (!s(1, 0)) put('serU', x, 0, z, 0, 1, 1, 1, 0, 0, ht);
  if (!s(-1, 0)) put('serU', x, 0, z, Math.PI, 1, 1, 1, 0, 0, ht);
  for (const a of[-1, 1]) for (const b of[-1, 1]) {
    if (a < 0 && s(-1, 0) || b < 0 && s(0, -1)) continue;
    if (s(a, 0) && s(0, b) && s(a, b)) continue;
    if (s(a, 0) && s(0, b) || !(s(a, 0) && s(0, b))) put('serD', x + a * .5, 0, z + b * .5, 0, 1, 1, 1, 0, 0, ht)
  }
}
const tavS = new WeakMap();
function tavuklar(e) {
  if (gho || capt || G.wave || build && build.mv == e) return;
  const r = (e.r || 0) * Math.PI / 2, [a, b] = D4[e.r || 0], X = e.x + .5 + a * .5, Z = e.y + .5 + b * .5,
    ox = Math.sin(r), oz = Math.cos(r),
    bos = (x, z) =>
      x > 1 && z > 1 && x < G.w - 1 && z < G.h - 1 && !solid(at(x | 0, z | 0), 'me') &&
        !(at(x | 0, z | 0) || {}).nat &&
        (at(x | 0, z | 0) || {}).t != 'tarla';
  let L = tavS.get(e);
  if (!L) tavS.set(e, L = [0, 1, 2].map(v => {
    let x = X + ox * 1.1 + (v - 1) * .4 * Math.abs(oz), z = Z + oz * 1.1 + (v - 1) * .4 * Math.abs(ox);
    return {v, x, z, a: R() * 6.28, t: R() * 3, m: 0, ph: R() * 6, pk: 0}
  }));
  const dt = clamp(time - (e.tvT ?? time), 0, .05);
  e.tvT = time;
  for (const c of L) {
    c.t -= dt;
    if (c.t <= 0) {
      const k = R();
      if (k < .5) {
        for (let i = 0; i < 6; i++) {
          const g = R() * 6.28, d = .5 + R() * 1.4, x = X + ox * 1.5 + Math.sin(g) * d,
            z = Z + oz * 1.5 + Math.cos(g) * d;
          if (bos(x, z)) {
            c.gx = x;
            c.gz = z;
            c.m = 1;
            break
          }
        }
        c.t = 4
      } else {c.m = k < .85 ? 2: 0; c.t = rnd(1, 3.2)}
    }
    if (c.m == 1) {
      const dx = c.gx - c.x, dz = c.gz - c.z, d = Math.hypot(dx, dz);
      if (d < .06) {c.m = 0; c.t = rnd(.4, 1.6)} else {
        c.a += clamp(wrapA(Math.atan2(dx, dz) - c.a), -6 * dt, 6 * dt);
        const x = c.x + Math.sin(c.a) * .55 * dt, z = c.z + Math.cos(c.a) * .55 * dt;
        if (bos(x, z)) {c.x = x; c.z = z} else {c.m = 0; c.t = .3}
        c.ph += dt * 13
      }
    }
    c.pk += ((c.m == 2 ? .5 + .5 * Math.sin(time * 7 + c.v * 2): 0) - c.pk) * Math.min(1, dt * 14);
    const w = c.m == 1, sn = Math.sin(c.a), cs = Math.cos(c.a), bob = w ? Math.abs(Math.sin(c.ph)) * .008: 0,
      eg = c.pk * .32, ba = w ? Math.sin(c.ph) * .02: 0;
    ao(c.x, c.z, .42);
    put('tavG' + c.v, c.x, bob, c.z, c.a, 1, 1, 1, eg * .5);
    const by = .27 + bob - c.pk * .1, bz = .105 + ba + c.pk * .05;
    put('tavB' + c.v, c.x + sn * bz, by, c.z + cs * bz, c.a, 1, 1, 1, c.pk * 1.75);
    for (const s of[-1, 1]) {
      const l = w ? Math.sin(c.ph + (s > 0 ? Math.PI: 0)) * .6: 0;
      put('tavL', c.x + cs * s * .042, .142 + bob, c.z - sn * s * .042, c.a, 1, 1, 1, l)
    }
    if (EV('gidak', dt / 3, rnd(5, 12))) snd('gidak', {x: c.x * T, y: c.z * T}, .8, rnd(.9, 1.15))
  }
}
function ekMasa(e, x, z, ht) {
  const r = benchR(e);
  if (e.t == 'citkapi') {
    const v = !flink(e.x - 1, e.y) && !flink(e.x + 1, e.y) && (flink(e.x, e.y - 1) || flink(e.x, e.y + 1)) ?
      Math.PI / 2: 0,
      o = !gho && !capt && G.units.some(u => u.hp > 0 && u.side == e.side && dist(u, mid(e)) < 66) ? 1: 0;
    e.o = (e.o || 0) + (o - (e.o || 0)) * .14;
    put('gkd', x, 0, z, v, 1, 1, 1, 0, 0, ht);
    put('gkl', x - Math.cos(v) * .39, 0, z + Math.sin(v) * .39, v + e.o * 1.65, 1, 1, 1, 0, 0, ht)
  } else if (e.t == 'dtelli') {
    const s = (a, b) => {const n = at(e.x + a, e.y + b); return n && (n.t == 'dtelli' || flink(e.x + a, e.y + b))},
      v = !s(-1, 0) && !s(1, 0) && (s(0, 1) || s(0, -1)) ? Math.PI / 2: 0;
    ao(x, z, 1.1);
    put('dtk', x, 0, z, v, 1, 1, 1, 0, 0, ht);
    put('dtt', x, 0, z, v, 1, 1, 1, 0, 0, ht)
  } else if (e.t == 'varil') {
    ao(x, z, 1.1);
    put('varil', x, 0, z, r, 1, 1, 1, 0, 0, ht);
    const s = gho || capt ? 6: e.sb || 0;
    if (s > 0) put('varS', x, .1 + .64 * Math.min(1, s / 12), z, 0, 1, 1, 1, 0, 0, ht)
  } else if (e.t == 'posta') {
    ao(x, z, .6);
    put('posta', x, 0, z, r, 1, 1, 1, 0, 0, ht);
    put('postaB' + (gho || capt || posYeni() ? 1: 0), x, 0, z, r, 1, 1, 1, 0, 0, ht)
  } else if (e.t == 'lamba') {
    const X = x - Math.sin(r) * .18, Z = z - Math.cos(r) * .18;
    ao(X, Z, .8);
    put('lamba' + (e.on && !capt ? 1: 0), X, 0, Z, r, 1, 1, 1, 0, 0, ht)
  } else if (e.t == 'tabak') {
    const X = x - Math.sin(r) * .1, Z = z - Math.cos(r) * .1, h = gho || capt ? 'hazir': erHal(e);
    ao(X, Z, 1.2, .8, r);
    put('tabak', X, 0, Z, r, 1, 1, 1, 0, 0, ht);
    if (h) put('tabakH' + (h == 'is' ? 0: 1), X, 0, Z, r, 1, 1, 1, 0, 0, ht)
  } else if (e.t == 'pres') {
    const X = x - Math.sin(r) * .1, Z = z - Math.cos(r) * .1, h = gho || capt ? '': erHal(e);
    ao(X, Z, 1.3, 1, r);
    put('pres', X, 0, Z, r, 1, 1, 1, 0, 0, ht);
    /* basarken teker döner ve kağıt merdaneden geçer; basılanlar ipe asılır */
    const co = Math.cos(r), si = Math.sin(r), yer = (n, [x, y, z], ...a) => put(n, X + co * x + si * z, y, Z - si * x + co * z, r, 1, 1, 1, ...a),
      vit = gho || capt, bk = vit ? 3: h ? Math.min(3, erBek(e)): 0;
    yer('presT', PRT, h == 'is' ? time * 3 % 6.283: 0, 0, ht);
    if (vit || h == 'is') put('presA', X, 0, Z, r, 1, 1, 1, 0, 0, ht);
    for (let i = 0; i < bk; i++) yer('presK', PRI[i], 0, PRI[i][3], ht)
  } else if (e.t == 'eritme') {
    const [a, b] = D4[e.r || 0], X = x + a * .5, Z = z + b * .5, h = gho || capt ? '': erHal(e);
    ao(X, Z, 1.9, 1.7, r);
    put('eritme', X, 0, Z, r, 1, 1, 1, 0, 0, ht);
    if (h == 'is') put('eritmeA', X, 0, Z, r, 1, 1, 1, 0, 0, tc.setScalar(.85 + Math.sin(time * 11) * .13));
    if (h && erBek(e)) put('i_' + e.oc.k, X + Math.cos(r) * ERK[0] + Math.sin(r) * ERK[2], ERK[1], Z - Math.sin(r) * ERK[0] + Math.cos(r) * ERK[2], r, .3, .3, .3)
  } else if (e.t == 'ocak') {
    const X = x - Math.sin(r) * .1, Z = z - Math.cos(r) * .1, h = gho || capt ? '': ocHal(e);
    ao(X, Z, 1.4, 1.2, r);
    put('ocak', X, 0, Z, r, 1, 1, 1, 0, 0, ht);
    if (h == 'pis') put('ocakA', X, 0, Z, r, 1, 1, 1, 0, 0, tc.setScalar(.85 + Math.sin(time * 13) * .12));
    if (h) {
      put('tava', X, 0, Z, r);
      const k = e.oc.k, s = .13;
      if (k != 'corba' && LIB['i_' + k]) /* suyun modeli yok, yalnız tava görünür */
        put('i_' + k, X + Math.cos(r) * .2 + Math.sin(r) * .05, .758, Z - Math.sin(r) * .2 + Math.cos(r) * .05, r,
          s, s, s)
    }
  } else if (e.t == 'kumes') {
    const [a, b] = D4[e.r || 0], R1 = (e.r || 0) * Math.PI / 2, X = x + a * .5, Z = z + b * .5, sn = Math.sin(R1),
      cs = Math.cos(R1);
    ao(X, Z, 2.3, 1.3, R1);
    put('kumes', X, 0, Z, R1, 1, 1, 1, 0, 0, ht);
    const n = gho ? 0: capt ? 3: yumN(e);
    for (let i = 0; i < Math.min(6, n); i++) {
      const u = .42 + (i % 3) * .17, v = .0 + (i > 2 ? .14: 0) - .02;
      if (i < 3) put('yumS', X + cs * u + sn * v, 0, Z - sn * u + cs * v, i);
      put('yumD', X + cs * u + sn * v, .012, Z - sn * u + cs * v, i * 1.7)
    }
    tavuklar(e)
  }
}
/* çatı ağı yalnızca değişince yeniden örülür; oyuncu altına girince saydamlaşır */
function catiCiz(dt) {
  const ev = G.kind == 'home';
  if (CT.g != G) {
    CT.g = G;
    CT.k = '';
    CT.f = CT.fs = null
  }
  if (!CT.m) {
    CT.m = catiM.map(m => {
      const q = new THREE.Mesh(new THREE.BufferGeometry(), m);
      q.castShadow = q.receiveShadow = true;
      q.frustumCulled = false;
      sc.add(q);
      return q
    })
  }
  const L = ev && S.rf ? Object.keys(S.rf): [], k = CT.v + '|' + L.length + '|' + (G.cv || 0);
  if (k != CT.k) {
    CT.k = k;
    let h = 1;
    for (const e of G.cells) if (e && e.t == 'wall' && !e.nat) h = Math.max(h, e.lv);
    CT.y = [1.22, 1.31, 1.36, 1.38][h - 1];
    const V = new Set(L), gr = [];
    if (L.length) {
      const g = catiGeo(L.map(q => q.split(',').map(Number)));
      CT.m.forEach((m, i) => {m.geometry.dispose(); m.geometry = g[i]})
    }
  }
  const ic = L.length && rfV(P.x / T | 0, P.y / T | 0),
    t = !L.length ? 1: build ? (tool == 'cati' ? .45: .86): ic ? 1: 0;
  CT.ic = ic;
  CT.f = CT.f == null ? t: CT.f + (t - CT.f) * Math.min(1, dt * 7);
  if (Math.abs(CT.f - t) < .01) CT.f = t;
  CT.u.value = CT.f;
  for (const m of CT.m) {
    m.visible = L.length > 0 && CT.f < .97;
    m.position.y = CT.y;
    m.castShadow = CT.f < .5
  }
}
/* ==== yağmur: saate bağlı, oyun kapalıyken de yağar. 15 dakikalık dilimlerin yarısında 3-5 dakika sürer ==== */
const YG = {k: 0},
  YB = 9e5, yagH = (b, q) => {const s = Math.sin(b * 12.9898 + q * 78.233) * 43758.5453; return s - Math.floor(s)},
  yagD = b => {
  if (yagH(b, 1) > .08) return null;
  const s = (180 + yagH(b, 2) * 120) * 1e3, a = b * YB + yagH(b, 3) * (YB - s);
  return [a, a + s]
};
function yagiyor(t = ZMN()) {
  if (S.yz && t < S.yz && t >= S.ya) return true;
  const d = yagD(Math.floor(t / YB));
  return !!d && t >= d[0] && t < d[1]
}
function yagSn(a, b) {
  a = Math.max(a, b - 1728e5);
  let n = 0;
  for (let i = Math.floor(a / YB); i <= b / YB; i++) {
    const d = yagD(i);
    if (d) n += Math.max(0, Math.min(b, d[1]) - Math.max(a, d[0]))
  }
  if (S.yz) n += Math.max(0, Math.min(b, S.yz) - Math.max(a, S.ya));
  return n / 1e3
}
/* varil: 20 saniyelik yağmurda 1 litre, en çok 12; çatı altında dolmaz */
function varDol(e) {
  const t = ZMN();
  if (e.sT == null || t < e.sT) e.sT = t;
  if (e.sb == null) e.sb = 0;
  if (rfV(e.x, e.y) || e.sb >= 12) {e.sT = t; return e.sb}
  const s = yagSn(e.sT, t);
  if (!s) {e.sT = t; return e.sb}
  const n = Math.floor(s / 20 / YUD) * YUD;
  if (n > 0) {e.sb = Math.min(12, +(e.sb + n).toFixed(2)); e.sT = t}
  return e.sb
}
const YGM = (() => {
  const n = phone ? 900: 1900, p = new Float32Array(n * 6), u = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    const x = R() * 26, y = R() * 10, z = R() * 26;
    for (const k of[0, 1]) {p.set([x, y, z], (i * 2 + k) * 3); u[i * 2 + k] = k}
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  g.setAttribute('uc', new THREE.BufferAttribute(u, 1));
  const m = new THREE.ShaderMaterial({transparent: true, depthWrite: false,
    uniforms: {uT: U.uT, uC: {value: new V3()}, uK: {value: 0}, uM: {value: null},
      uB: {value: new THREE.Vector2(48, 42)}, uI: {value: 0}, uY: {value: 1.3}},
    vertexShader: 'attribute float uc;uniform float uT,uK,uI,uY;uniform vec3 uC;uniform sampler2D uM;uniform vec2 uB;varying float vA;void main(){vec3 p=position;float h=fract(p.x*7.31+p.z*3.17);float y=mod(p.y-uT*(9.5+h*3.),10.);p.x=mod(p.x-uC.x,26.)-13.+uC.x;p.z=mod(p.z-uC.z,26.)-13.+uC.z;float r=texture2D(uM,vec2(p.x,p.z)/uB).r;p.y=y+uc*(.3+h*.22);p.x+=p.y*.1;vA=(1.-uc)*.6+.12;if(h>uK||(r>.5&&(uI>.5||y<uY+.2)))vA=0.;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
    fragmentShader: 'varying float vA;void main(){if(vA<=0.)discard;gl_FragColor=vec4(.62,.7,.76,vA*.42);}'});
  const q = new THREE.LineSegments(g, m);
  q.frustumCulled = false;
  q.visible = false;
  q.renderOrder = 5;
  sc.add(q);
  return q
})();
function yagCiz(dt, X, Y) {
  const ev = G.kind == 'home', t = ev && yagiyor() ? 1: 0;
  if (YG.g != G) {
    YG.g = G;
    YG.k = t;
    YG.mk = ''
  }
  YG.k += clamp(t - YG.k, -dt * .25, dt * .25);
  const k = YG.k;
  YGM.visible = k > .01;
  if (!YGM.visible) return;
  const mk = CT.k;
  if (YG.mk != mk || !YGM.material.uniforms.uM.value) {
    YG.mk = mk;
    const d = new Uint8Array(G.w * G.h * 4);
    if (S.rf) for (const q in S.rf) {const [x, y] = q.split(',').map(Number); d[(y * G.w + x) * 4] = 255}
    const o = YGM.material.uniforms.uM;
    o.value && o.value.dispose();
    const x = new THREE.DataTexture(d, G.w, G.h, THREE.RGBAFormat);
    x.needsUpdate = true;
    o.value = x;
    YGM.material.uniforms.uB.value.set(G.w, G.h)
  }
  const u = YGM.material.uniforms;
  u.uC.value.set(X, 0, Y);
  u.uK.value = k;
  u.uI.value = CT.f > .5 ? 1: 0;
  u.uY.value = CT.y;
  sun.intensity *= 1 - .52 * k;
  hemi.intensity *= 1 - .1 * k;
  sc.fog.color.multiplyScalar(1 - .2 * k)
}
/* yere düşen damlaların halkaları */
function yagDam(X, Y) {
  const n = Math.round((phone ? 26: 52) * YG.k);
  for (let i = 0; i < n; i++) {
    const q = time * 2.4 + i * .618, s = Math.floor(q), f = q - s, x = X + (yagH(s + i * 57, 4) - .5) * 20,
      z = Y + (yagH(s + i * 31, 5) - .5) * 20;
    if (rfV(x | 0, z | 0)) continue;
    const c = .2 * (1 - f);
    put('dmla', x, .05, z, 0, .02 + f * .13, 1, .02 + f * .13, 0, 0, tc.setRGB(c * .85, c, c * 1.05))
  }
}
let YSE = null;
function yagSes() {
  const c = AU.c;
  if (!c || c.state != 'running') return;
  const v = G && G.kind == 'home' ? YG.k: 0;
  if (!YSE) {
    if (v <= 0) return;
    const F = c.sampleRate, n = F * 5, b = c.createBuffer(1, n, F), x = b.getChannelData(0);
    let a = 0, l = 0;
    for (let i = 0; i < n; i++) {
      const w = Math.random() * 2 - 1;
      l += (w - l) * .5;
      a = w - l * .55;
      x[i] = a * .2;
      if (Math.random() < .004) {
        const g = .25 + Math.random() * .5;
        for (let j = 0; j < 90 && i + j < n; j++) x[i + j] += (Math.random() * 2 - 1) * g * Math.exp(-j / 18) * .5
      }
    }
    for (let i = 0; i < F * .2; i++) {const q = i / (F * .2); x[i] = x[i] * q + x[n - 1 - i] * (1 - q)}
    const k = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    k.buffer = b;
    k.loop = true;
    f.type = 'lowpass';
    f.frequency.value = 5200;
    g.gain.value = 0;
    k.connect(f);
    f.connect(g);
    g.connect(AU.g);
    k.start();
    YSE = {f, g}
  }
  YSE.g.gain.setTargetAtTime(paused ? 0: v * (CT.ic ? .2: .26), c.currentTime, .4);
  YSE.f.frequency.setTargetAtTime(CT.ic ? 1100: 5200, c.currentTime, .3)
}
