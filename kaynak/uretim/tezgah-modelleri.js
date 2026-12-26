/* KONU: Tezgâh ekranındaki 3B modeller */
/* ---- tezgâhtaki gerçekçi modeller: çanta resimleriyle aynı modelden, gerektikçe yüklenir ---- */
const MH = {}, MB = {t: null, liste: null, yeni: 0};
function masaListe() {
  return MB.t ||
    (MB.t = Promise.all([get('masa.json').then(r => r.json()), get('masa.bin').then(r => r.arrayBuffer())]).then(([j,
      b]) => {
    MB.liste = j;
    MB.b = b;
    MB.yeni = 1
  }).catch(e => {
    console.warn('masa', e);
    MB.liste = {};
    MB.yeni = 1
  }))
}
function masaAl(k) {
  if (MH[k]) return MH[k];
  const h = MH[k] = {};
  masaListe().then(async() => {
    const q = MB.liste[k];
    if (!q) {
      h.yok = 1;
      MB.yeni = 1;
      return
    }
    try {
      const [o, nv, ni, B] = q, [c, n] = await Promise.all([resim(`masa_${k}.webp`), resim(`masa_${k}_n.webp`)]),
        g = new THREE.BufferGeometry(), P = new Uint16Array(MB.b, o, nv * 3),
        U = new Uint16Array(MB.b, o + nv * 6, nv * 2), I = new Uint16Array(MB.b, o + nv * 10, ni),
        N = new Int8Array(MB.b, o + nv * 10 + ni * 2, nv * 3), p = new Float32Array(nv * 3);
      for (let i = 0; i < nv * 3; i++) p[i] = B[i % 3] + P[i] / 65535 * (B[i % 3 + 3] - B[i % 3]);
      g.setAttribute('position', new THREE.BufferAttribute(p, 3));
      g.setAttribute('uv', new THREE.BufferAttribute(U, 2, true));
      g.setAttribute('normal', new THREE.BufferAttribute(N, 3, true));
      g.setIndex(new THREE.BufferAttribute(I, 1));
      const yar = i => ctex(cv2(n.height, n.height, x => x.drawImage(n, -i * n.height, 0))),
        t = new THREE.Texture(c), nm = yar(0), rm = yar(1);
      t.encoding = THREE.sRGBEncoding;
      t.needsUpdate = true;
      t.anisotropy = aniso;
      nm.encoding = rm.encoding = THREE.LinearEncoding;
      h.g = g;
      h.T = [t, nm, rm];
      h.m = MS({map: t, normalMap: nm, roughnessMap: rm, metalnessMap: rm, roughness: 1,
        metalness: MTON[k] ? MTON[k][1]: .85});
      h.m.color.setScalar(MTON[k] ? MTON[k][0]: 1.15)
    } catch(e) {console.warn('masa ' + k, e); h.yok = 1}
    MB.yeni = k
  });
  return h
}
const masaHazir = k => {const h = masaAl(k); return h.g ? h: h.yok ? null: undefined};
/* masa ışığına göre ton: [parlaklık, metallik] */
const MTON = {ammo: [1.15, .4], tufek: [1.15, .4],
  sacma: [1.05, .4], band: [.68, 0], cloth: [.72, 0], stone: [.75, 0], kalas: [.8, 0], wood: [1.1, 0]};
for (const k of['susturucu', 'agizlik', 'uzsarjor', 'nokta', 'durbun', 'tutamak', 'lazer', 'pan', 'sledge'])
  MTON[k] = [1.9, .45];
MTON.sledge = [1.15, .7];
MTON.susturucu = MTON.agizlik = [1.15, .6];
/* uzun şarjör takılınca silahın kendi şarjörü çizilmez */
const SARJ = {smg: [.07, .024], rifle: [.08, .001]};
function sarjsiz(k, h) {
  if (h.g2) return h.g2;
  const [z0, y0] = SARJ[k], p = h.g.attributes.position.array, I = h.g.index.array, o = [];
  for (let i = 0; i < I.length; i += 3) {
    let n = 0;
    for (let j = 0; j < 3; j++) {
      const v = I[i + j] * 3;
      if (p[v + 1] < y0 && p[v + 2] > z0) n++
    }
    if (n < 2) o.push(I[i], I[i + 1], I[i + 2])
  }
  const g = h.g.clone();
  g.setIndex(o);
  return h.g2 = g
}
/* tezgâhta eklenti yerleri, yeni modellere göre */
const MNTB = {pistol: {n: [0, .057, .16], s: [0, -.044, -.008], o: [0, .066, .0], t: [0, .037, .083]},
  sniper: {n: [0, .097, .912], s: [0, .014, .085], t: [0, .055, .27]},
  smg: {n: [0, .082, .752], s: [0, .066, .125], o: [0, .107, .06], t: [0, .043, .3]},
  rifle: {n: [0, .088, .8], s: [0, .052, .126], o: [0, .121, .07], t: [0, .055, .34]},
  shotgun: {n: [0, .088, .83], s: [0, .052, .75], o: [0, .107, .11], t: [0, .03, .385]}};
function buildBench() {
  const bs = new THREE.Scene(), be = new THREE.PerspectiveCamera(30, 1, .1, 20);
  bs.environment = sc.environment;
  bs.background = hx('#0d0b09');
  const uvs = (g, k) => {
    const u = g.attributes.uv;
    for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * k, u.getY(i) * k);
    return g
  };
  const rbox = (w, h, d, r = .012, b = .004) => {
    const s = new THREE.Shape(), x = w / 2 - b, y = d / 2 - b;
    r = Math.min(r, x, y);
    s.moveTo(-x + r, -y);
    s.lineTo(x - r, -y);
    s.quadraticCurveTo(x, -y, x, -y + r);
    s.lineTo(x, y - r);
    s.quadraticCurveTo(x, y, x - r, y);
    s.lineTo(-x + r, y);
    s.quadraticCurveTo(-x, y, -x, y - r);
    s.lineTo(-x, -y + r);
    s.quadraticCurveTo(-x, -y, -x + r, -y);
    return uvs(new THREE.ExtrudeGeometry(s,
      {depth: Math.max(.0005, h - 2 * b), bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 2,
        curveSegments: 4}).rotateX(-Math.PI /
      2).translate(0,
      b, 0),
      2.2)
  };
  const cyl = (r, h, r2 = r, n = 20) => new THREE.CylinderGeometry(r2, r, h, n).translate(0, h / 2, 0),
    lay = g => g.rotateZ(-Math.PI / 2);
  const A = (p, g, m, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) => {
    const o = new THREE.Mesh(g, m);
    o.position.set(x, y, z);
    o.rotation.set(rx, ry, rz, 'YXZ');
    o.castShadow = o.receiveShadow = true;
    for (const q of[].concat(m)) if (!MATS.has(q)) q.envMapIntensity = .45;
    p.add(o);
    return o
  }, Gp = (x, z, ry = 0, y = 0, p = bs) => {
    const o = new THREE.Group();
    o.position.set(x, y, z);
    o.rotation.y = ry;
    p.add(o);
    return o
  };
  const rep = (t, k) => {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(k, k);
    return t
  }, plain = rep(ctex(cv2(256, 256, g => {
    g.fillStyle = '#dcdcdc';
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 5200; i++) {
      g.fillStyle = R() < .5 ? '#00000014': '#ffffff16';
      g.fillRect(R() * 256, R() * 256, rnd(1, 4), 1)
    }
    for (let i = 0; i < 34; i++) {
      g.strokeStyle = R() < .6 ? '#2a1c1266': '#ffffff55';
      g.lineWidth = rnd(.5, 1.6);
      const x = R() * 256, y = R() * 256, a = R() * 6.28, l = rnd(6, 46);
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
      g.stroke()
    }
    for (let i = 0; i < 26; i++) {
      g.fillStyle = '#4a2a16aa';
      g.beginPath();
      g.ellipse(R() * 256, R() * 256, rnd(1, 4), rnd(1, 3), R() * 3, 0, 7);
      g.fill()
    }
  })), 1);
  const wear = paintM.map.clone();
  wear.needsUpdate = true;
  wear.repeat.set(1, 1);
  const pm = (c, o = {}) =>
    MS({map: plain, normalMap: mRust.normalMap, normalScale: new THREE.Vector2(.35, .35), color: hx(c),
      roughness: .55, metalness: .25, ...o});
  const red = pm('#a8321f'), olive = pm('#5f6b40'),
    steel = MS({color: hx('#a7aaa8'), roughness: .38, metalness: .75}),
    dark = MS({color: hx('#24241f'), roughness: .6, metalness: .2}),
    rust = pm('#a08a72', {metalness: .45, map: wear}), rub = MS({color: hx('#1b1b19'), roughness: .85}),
    wood = MS({map: plain, color: hx('#a8794a'), roughness: .7}),
    brass = MS({color: hx('#d9a84a'), roughness: .3, metalness: .75}),
    lead = MS({color: hx('#a5643e'), roughness: .35, metalness: .7}),
    white = MS({map: plain, color: hx('#e6e0d0'), roughness: .95}),
    rockM = MS({map: mConc.map, color: hx('#a7a49c'), roughness: .95}),
    cl1 = MS({map: plain, color: hx('#a84636'), roughness: .95}),
    cl2 = MS({map: plain, color: hx('#b5a377'), roughness: .95}),
    cl3 = MS({map: plain, color: hx('#5e6f64'), roughness: .95});
  /* tabla ve arka duvar */
  const top = new THREE.PlaneGeometry(7, 4.4).rotateX(-Math.PI / 2);
  {
    const u = top.attributes.uv;
    for (let i = 0; i < u.count; i++) u.setXY(i, u.getY(i) * 2.3, u.getX(i) * 3.7)
  }
  const tm = mPlank.clone();
  tm.color = hx('#d9c3a2');
  A(bs, top, tm, 0, 0, 1.38);
  A(bs, rbox(7, .05, .05), tm, 0, 0, -.85);
  const wall = new THREE.PlaneGeometry(7, 3);
  uvs(wall, 3);
  A(bs, wall, mConc, 0, 1.5, -.88);
  /* boya ve yağ lekeleri */
  const spot0 = ctex(cv2(256, 256, g => {
    for (let i = 0; i < 60; i++) {
      const a = R() * 6.28, r = Math.pow(R(), 1.4) * 100;
      g.globalAlpha = rnd(.1, .5);
      g.fillStyle = '#120d08';
      g.beginPath();
      g.ellipse(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, rnd(3, 30) * (1 - r / 130),
        rnd(3, 24) * (1 - r / 130), a, 0, 7);
      g.fill()
    }
  }));
  const paint0 = ctex(cv2(256, 256, g => {
    for (let j = 0; j < 16; j++) {
      const x = rnd(40, 216), y = rnd(40, 216), w = rnd(14, 40), h = rnd(4, 12);
      for (let i = 0; i < 70; i++) {
        const a = R() * 6.28, r = Math.sqrt(R());
        g.globalAlpha = rnd(.3, .95);
        g.fillStyle = ['#4f7a75', '#5b857e', '#426863'][i % 3];
        g.beginPath();
        g.ellipse(x + Math.cos(a) * r * w, y + Math.sin(a) * r * h, rnd(1, 7), rnd(.6, 2.6), rnd(-.25, .25), 0, 7);
        g.fill()
      }
    }
  }));
  for (const [t, x, z, w, h, a, o]of[[spot0, -.86, .34, .5, .5, 1, .8], [spot0, .93, .05, .42, .36, 2, .65],
    [spot0, .1, .72, .7, .4, .4, .5], [paint0, -1.15, .62, .9, .5, 0, .5], [paint0, 1.2, .5, .8, .5, 0, .45],
    [paint0, -.3, -.62, .9, .3, 0, .4], [paint0, 0, 1.2, 1.4, .5, 0, .4]]) {
    const q = A(bs, flatG,
      MS({map: t, transparent: true, opacity: o, roughness: .8, depthWrite: false, polygonOffset: true,
        polygonOffsetFactor: -2}),
      x, .001, z, a);
    q.scale.set(w, 1, h);
    q.castShadow = false
  }
  /* kesim altlığı */
  const matT = ctex(cv2(1200, 800, g => {
    g.fillStyle = '#1d5347';
    g.fillRect(0, 0, 1200, 800);
    for (let i = 0; i < 5000; i++) {
      g.fillStyle = R() < .5 ? '#00000016': '#ffffff0c';
      g.fillRect(R() * 1200, R() * 800, rnd(1, 5), rnd(1, 3))
    }
    const L = (x0, y0, x1, y1, w, c) => {
      g.strokeStyle = c;
      g.lineWidth = w;
      g.beginPath();
      g.moveTo(x0, y0);
      g.lineTo(x1, y1);
      g.stroke()
    };
    for (let i = 0; i <= 22; i++)
      L(50 + i * 50, 50, 50 + i * 50, 750, i % 2 ? 1: 2.4, i % 2 ? '#d8cf8a3a': '#d8cf8a80');
    for (let i = 0; i <= 14; i++)
      L(50, 50 + i * 50, 1150, 50 + i * 50, i % 2 ? 1: 2.4, i % 2 ? '#d8cf8a3a': '#d8cf8a80');
    L(50, 750, 750, 50, 2, '#d8cf8a66');
    L(450, 750, 1150, 50, 2, '#d8cf8a44');
    g.fillStyle = '#d8cf8acc';
    g.font = '600 21px "Barlow Condensed",sans-serif';
    g.textAlign = 'center';
    for (let i = 0; i <= 11; i++) {g.fillText(i * 5, 50 + i * 100, 38); g.fillText(i * 5, 50 + i * 100, 779)}
    for (let i = 0; i < 46; i++) {
      const x = R() * 1200, y = R() * 800, a = R() * 3.1, l = rnd(30, 210);
      L(x, y, x + Math.cos(a) * l, y + Math.sin(a) * l, rnd(.6, 2), R() < .6 ? '#0a2620aa': '#7fae9e55')
    }
    for (let i = 0; i < 9; i++) {
      const x = R() * 1200, y = R() * 800, r = rnd(30, 120), q = g.createRadialGradient(x, y, 0, x, y, r);
      q.addColorStop(0, '#1a120a55');
      q.addColorStop(1, '#1a120a00');
      g.fillStyle = q;
      g.fillRect(x - r, y - r, 2 * r, 2 * r)
    }
  }));
  matT.anisotropy = aniso;
  A(bs, rbox(1.08, .008, .72, .03, .002), MS({color: hx('#143d34'), roughness: .8}));
  {
    const q = A(bs, flatG, MS({map: matT, roughness: .72}), 0, .0085, 0);
    q.scale.set(1.066, 1, .706);
    q.castShadow = false
  }
  /* takım çantası */
  {
    const g = Gp(-.98, -.42, .22);
    A(g, rbox(.56, .2, .27), red);
    A(g, rbox(.575, .075, .285, .02, .01), red, 0, .203);
    A(g, rbox(.5, .012, .03), dark, 0, .2, .135);
    for (const x of[-.17, .17]) {
      A(g, rbox(.045, .07, .012), steel, x, .165, .143);
      A(g, rbox(.03, .02, .02), dark, x, .225, .146)
    }
    A(g, new THREE.TorusGeometry(.085, .011, 8, 20, Math.PI), steel, 0, .285, 0);
    A(g, rbox(.05, .014, .05), steel, -.085, .276);
    A(g, rbox(.05, .014, .05), steel, .085, .276)
  }
  /* mermi kutusu */
  {
    const g = Gp(.72, -.52, -.32);
    A(g, rbox(.36, .2, .17), olive);
    A(g, rbox(.375, .035, .185, .012, .006), olive, 0, .2);
    A(g, new THREE.TorusGeometry(.05, .007, 6, 16, Math.PI), steel, 0, .232, 0);
    A(g, rbox(.05, .1, .014), olive, .0, .12, .088);
    A(g, rbox(.03, .05, .02), steel, 0, .15, .092);
    const t = ctex(cv2(256, 96, q => {
      q.fillStyle = '#e8d98acc';
      q.font = '700 50px "Barlow Condensed",sans-serif';
      q.fillText('MERMİ', 12, 52);
      q.font = '600 26px "Barlow Condensed",sans-serif';
      q.fillText('9 MM   200', 12, 84)
    }));
    const q = A(g, new THREE.PlaneGeometry(.13, .05), MS({map: t, transparent: true, roughness: .7}), -.1, .075,
      .0865);
    q.castShadow = false
  }
  /* çekiç: üretirken vurur */
  const ham = Gp(.68, .1, -1.15, .02);
  {
    A(ham, lay(cyl(.011, .3, .0145, 12)), wood, 0, 0, 0);
    A(ham, lay(cyl(.0165, .12, .0155, 12)), rub, -.005, 0, 0);
    A(ham, cyl(.017, .05, .017, 14), steel, .295, 0, .012, 0, 1.57);
    A(ham, rbox(.03, .03, .05), steel, .295, -.015, -.005);
    for (const x of[-.009, .009]) A(ham, rbox(.01, .008, .065), steel, .295 + x, .0, -.055, x * 8, -.25)
  }
  /* anahtar, tornavida, bıçak, cetvel, kalem, bant */
  {
    const g = Gp(-.74, .2, .95, .003);
    A(g, rbox(.22, .009, .024, .008), steel);
    A(g, new THREE.TorusGeometry(.02, .0075, 8, 18), steel, -.125, .0075, 0, 0, 1.57);
    for (const s of[-1, 1]) A(g, rbox(.045, .011, .013, .006), steel, .125, 0, s * .018, -s * .28);
    A(g, rbox(.03, .011, .045, .01), steel, .1)
  }
  {
    const g = Gp(-.69, .44, .5, .017);
    A(g, lay(cyl(.017, .1, .013, 8)), MS({color: hx('#c2782c'), roughness: .4}));
    A(g, lay(cyl(.0045, .13)), steel, .1);
    A(g, rbox(.014, .003, .011), steel, .232, -.001)
  }
  {
    const g = Gp(.74, -.18, .75);
    A(g, rbox(.17, .016, .028, .012, .005), MS({color: hx('#b9502a'), roughness: .45}));
    A(g, rbox(.05, .018, .012, .004), dark, .03);
    A(g, rbox(.075, .002, .016, .002, .0005), steel, .11, .007)
  }
  {
    const t = ctex(cv2(1024, 72, g => {
      g.fillStyle = '#b9bbb8';
      g.fillRect(0, 0, 1024, 72);
      g.fillStyle = '#22221f';
      for (let i = 0; i <= 100; i++) g.fillRect(12 + i * 10, 0, i % 10 ? 1.5: 2.5, i % 10 ? i % 5 ? 13: 20: 30);
      g.font = '600 22px "Barlow Condensed",sans-serif';
      for (let i = 0; i < 10; i++) g.fillText(i * 5, 17 + i * 100, 50);
      for (let i = 0; i < 300; i++) {g.fillStyle = '#6e4a2c33'; g.fillRect(R() * 1024, R() * 72, rnd(1, 18), 1)}
    }));
    const q = A(bs, new THREE.BoxGeometry(.62, .003, .044), MS({map: t, roughness: .4, metalness: .45}), -.02,
      .0105, -.31, .03)
  }
  {
    const g = Gp(.6, .42, 2.5, .005);
    A(g, lay(cyl(.0055, .16, .0055, 6)), MS({color: hx('#c99a35'), roughness: .55}));
    A(g, lay(cyl(.0055, .018, .001, 6)), wood, .16)
  }
  {
    const g = Gp(-.67, -.13);
    const o = new THREE.LatheGeometry([[.033, 0], [.056, 0], [.056, .042], [.033, .042], [.033, 0]].map(p =>
      new THREE.Vector2(...p)),
      28);
    A(g, o, MS({color: hx('#777b78'), roughness: .45, side: 2}))
  }
  /* sprey, konserve, bidon, dağınık vidalar, buruşuk plan */
  {
    const g = Gp(-1.08, .12);
    A(g, cyl(.045, .19, .045, 24), pm('#33597d'));
    A(g, cyl(.046, .02, .034, 24), steel, 0, .19);
    A(g, cyl(.026, .045, .024, 18), white, 0, .21);
    const h = Gp(1.02, .3, 1);
    A(h, cyl(.04, .1, .04, 22), rust);
    A(h, cyl(.034, .002), dark, 0, .1);
    for (let i = 0; i < 5; i++)
      A(h, cyl(.004, .15 + i * .012, .004, 6), i % 2 ? steel: wood, Math.cos(i * 2) * .018, .01,
        Math.sin(i * 2) * .018, i, .16, .1)
  }
  const from = (k, x, z, ry, s) => {
    const g = Gp(x, z, ry);
    for (const q of LIB[k]) A(g, q.g, q.m);
    g.scale.setScalar(s);
    return g
  };
  from('jerry', 1.24, -.45, -.5, .95);
  from('can', 1.03, -.13, .4, .9);
  from('box', -1.5, .05, .3, .9);
  from('boxT', 1.6, .1, .3, .9);
  from('crateP', -.36, -.68, 1.6, .42);
  {
    const l = arr(phone ? 16: 30, i => {
      const a = R() * 6.28;
      return [cyl(.0028, .026, .0028, 6),
        new THREE.Matrix4().makeRotationY(a).multiply(new THREE.Matrix4().makeRotationZ(1.57)).setPosition(rnd(.56,
          .92),
          .004, rnd(.2, .62))]
    });
    A(bs, merge(l), steel);
    const nut = arr(9,
      i =>
        [new THREE.CylinderGeometry(.009, .009, .007, 6),
          new THREE.Matrix4().makeTranslation(rnd(-.95, -.6), .0045, rnd(.5, .7))]);
    A(bs, merge(nut), brass)
  }
  {
    const pt = ctex(cv2(360, 256, g => {
      g.fillStyle = '#c9b88f';
      g.fillRect(0, 0, 360, 256);
      for (let i = 0; i < 900; i++) {
        g.fillStyle = R() < .5 ? '#5a401c14': '#fff4d014';
        g.fillRect(R() * 360, R() * 256, rnd(2, 30), rnd(1, 8))
      }
      g.strokeStyle = '#4b3a22bb';
      g.lineWidth = 2;
      g.strokeRect(24, 24, 312, 208);
      g.beginPath();
      g.arc(120, 120, 52, 0, 7);
      g.moveTo(68, 120);
      g.lineTo(290, 120);
      g.moveTo(120, 60);
      g.lineTo(120, 190);
      g.rect(200, 90, 96, 60);
      g.stroke();
      for (let i = 0; i < 5; i++) g.fillRect(204, 170 + i * 10, 60 + R() * 40, 2)
    }));
    const pg = new THREE.PlaneGeometry(.34, .24, 14, 10).rotateX(-Math.PI / 2), q = pg.attributes.position;
    for (let i = 0; i < q.count; i++)
      q.setY(i,
        .004 + Math.abs(Math.sin(q.getX(i) * 31 + q.getZ(i) * 17) * .007) +
          Math.pow(Math.max(0, Math.abs(q.getX(i)) - .11) * 4, 2) * .12);
    pg.computeVertexNormals();
    A(bs, pg, MS({map: pt, roughness: .95, side: 2}), .3, .0, -.62, .25)
  }
  /* ışıklar: soldan sıcak lamba, sağdan serin dolgu */
  bs.add(new THREE.HemisphereLight(0xbfcad2, 0x4a3a28, .38));
  const key = new THREE.SpotLight(0xffd9a2, 1.75, 9, .82, .75, 1);
  key.position.set(-1.05, 2.1, -.15);
  key.target.position.set(.08, 0, .12);
  key.castShadow = true;
  key.shadow.mapSize.setScalar(phone ? 1024: 2048);
  key.shadow.camera.near = .6;
  key.shadow.camera.far = 5;
  key.shadow.bias = -.0006;
  key.shadow.normalBias = .006;
  key.shadow.radius = 4;
  bs.add(key, key.target);
  const fill = new THREE.PointLight(0x9fc0e0, .3, 5, 1);
  fill.position.set(1.5, 1.2, 1);
  bs.add(fill);
  /* masadaki eşya */
  const PI = Math.PI, cache = {}, heap = {};
  const lib0 = (p, k) => {
    for (const q of LIB[k] || LIB['i_' + k] || []) A(p, q.g, q.m)
  };
  const POSE = {kz1: [-PI / 2, 0, 0, .36], kz3: [-PI / 2, 0, 0, .42], kz4: [-PI / 2, 0, 0, .44], ceket: [-PI / 2, 0, 0, .46], deldiven: [-PI / 2, 0, 0, .26], cizme: [0, .5, 0, .26],
    packd: [-PI / 2, PI, 0, .5, .38], olta: [-PI / 2, PI / 2, 0, .8], shotgun: [-PI / 2, PI / 2, 0, .7], sniper: [-PI / 2, PI / 2, 0, .74],
    rifle: [-PI / 2, PI / 2, 0, .68], knife: [-PI / 2, PI / 2, 0, .34], machete: [-PI / 2, PI / 2, 0, .56],
    bbat: [-PI / 2, PI / 2, 0, .62], crowbar: [-PI / 2, PI / 2, 0, .58], sledge: [-PI / 2, PI / 2, 0, .56],
    pan: [0, PI / 2, 0, .5], axe: [-PI / 2, PI / 2, 0, .56], pickaxe: [-PI / 2, PI / 2, 0, .41, .36], bkazma: [-PI / 2, PI / 2, 0, .41, .36], dkazma: [-PI / 2, PI / 2, 0, .41, .36], gkazma: [-PI / 2, PI / 2, 0, .41, .36], akazma: [-PI / 2, PI / 2, 0, .41, .36],
    bat: [-PI / 2, PI / 2, 0, .62], pistol: [-PI / 2, PI / 2, 0, .36], susturucu: [-PI / 2, PI / 2, 0, .3],
    agizlik: [-PI / 2, PI / 2, 0, .2], uzsarjor: [-PI / 2, PI / 2, 0, .3], nokta: [0, 2.2, 0, .22],
    durbun: [-PI / 2, PI / 2, 0, .36], tutamak: [-PI / 2, PI / 2, 0, .24, .24], lazer: [0, 2.2, 0, .22],
    smg: [-PI / 2, PI / 2, 0, .66], pack0: [-PI / 2, PI, 0, .5, .28], pack1: [-PI / 2, PI, 0, .5, .34],
    pack2: [-PI / 2, PI, 0, .5, .41], helmet: [0, .5, 0, .27], belt: [0, .35, 0, .42], vest: [-PI / 2, 0, 0, .4],
    pants: [-PI / 2, 0, 0, .4, .42]};
  /* masadaki küçük parçalar */
  const bz = (c, o) => MS({map: plain, color: hx(c), roughness: .9, ...o}),
    tor = (p, m, R, r, n, y0 = 0, x = 0, z = 0) => {
    for (let i = 0; i < n; i++)
      A(p, new THREE.TorusGeometry(R - (i % 2) * r * .5, r, 7, 34), m, x + Math.sin(i * 2) * r * .4,
        y0 + r + i * r * 1.5, z + Math.cos(i * 3) * r * .4, 0, PI / 2)
  },
    ucu = (p, m, r, q) =>
      A(p, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(q.map(v => new V3(...v))), 24, r, 6), m),
    yaz2 = (s, b, f) => MS({map: ctex(cv2(256, 128, g => {
    g.fillStyle = b;
    g.fillRect(0, 0, 256, 128);
    g.fillStyle = f;
    g.font = '700 58px "Barlow Condensed",sans-serif';
    g.textAlign = 'center';
    g.fillText(s, 128, 82);
    for (let i = 0; i < 60; i++) {g.fillStyle = '#0002'; g.fillRect(R() * 256, R() * 128, rnd(1, 14), 1)}
  })), roughness: .7}), dizi = (p, g, m, n, s) => {
    for (let i = 0; i < n; i++) A(p, g, m, rnd(-s, s), .004 + (i % 4) * .003, rnd(-s * .7, s * .7), R() * 6.28)
  };
  const kucuk = {kalas: p => {
    for (let i = 0; i < 3; i++)
      A(p, rbox(.24 - i * .012, .017, .052, .003, .002), tm, rnd(-.006, .006), i > 1 ? .018: 0,
        i > 1 ? 0: (i - .5) * .058, rnd(-.04, .04))
  }, ip: p => {
    tor(p, bz('#d5cfbe'), .042, .0065, 5);
    ucu(p, bz('#d5cfbe'), .0055, [[.04, .03, .01], [.07, .02, .03], [.1, .006, .02], [.115, .006, .045]])
  }, hip: p => {
    tor(p, bz('#c4a35c'), .045, .0075, 4);
    ucu(p, bz('#c4a35c'), .006, [[.042, .03, 0], [.08, .02, .02], [.11, .007, .05]])
  }, halat: p => {
    tor(p, bz('#9c7c4a'), .06, .014, 4);
    ucu(p, bz('#9c7c4a'), .012, [[.055, .05, .02], [.1, .03, .04], [.13, .013, .0]])
  }, tel: p => {
    tor(p, steel, .045, .0032, 8);
    ucu(p, steel, .0022, [[.045, .02, 0], [.08, .03, .02], [.11, .01, .0]])
  }, dtel: p => {
    tor(p, rust, .055, .0035, 4);
    tor(p, steel, .034, .003, 3);
    for (let i = 0; i < 14; i++) {
      const a = i * .449;
      A(p, cyl(.0016, .036, .0016, 5), steel, Math.cos(a) * .055, .012, Math.sin(a) * .055, a, i % 2 ? 1.2: .5, i % 3)
    }
  }, iplik: p => {
    A(p, cyl(.03, .008, .03, 20), wood);
    A(p, cyl(.023, .055, .023, 20), cl1, 0, .008);
    A(p, cyl(.03, .008, .03, 20), wood, 0, .063);
    for (let i = 0; i < 6; i++)
      A(p, new THREE.TorusGeometry(.0232, .0016, 5, 24), cl1, 0, .014 + i * .0085, 0, 0, PI / 2);
    ucu(p, cl1, .0014, [[.022, .02, 0], [.05, .002, .02], [.08, .002, -.01], [.1, .002, .02]])
  },
    civi: p =>
      dizi(p,
        merge([[new THREE.CylinderGeometry(.0024, .0024, .06, 6), new THREE.Matrix4().makeRotationZ(PI / 2)],
          [new THREE.CylinderGeometry(.006, .006, .002, 10),
            new THREE.Matrix4().makeRotationZ(PI / 2).setPosition(.03, 0, 0)]]),
        steel, 14, .05),
    vida: p =>
      dizi(p,
        merge([[new THREE.CylinderGeometry(.0034, .0014, .042, 7), new THREE.Matrix4().makeRotationZ(-PI / 2)],
          [new THREE.CylinderGeometry(.007, .004, .004, 12),
            new THREE.Matrix4().makeRotationZ(-PI / 2).setPosition(.021, 0, 0)],
          ...[0, 1, 2, 3, 4].map(i =>
            [new THREE.TorusGeometry(.0034, .0009, 4, 10),
              new THREE.Matrix4().makeRotationY(PI / 2).setPosition(.012 - i * .006, 0, 0)])]),
        brass, 14, .05),
    hurda: p => {
    A(p, rbox(.13, .005, .08, .004, .0015), rust, -.02, 0, .01, .4);
    A(p, rbox(.09, .005, .07, .004, .0015), steel, .03, .012, -.02, -.7, .25);
    A(p, new THREE.TorusGeometry(.024, .007, 8, 16), rust, .045, .02, .035, 0, 1.2);
    A(p, lay(cyl(.008, .13, .008, 10)), dark, -.07, .018, -.01, .9)
  }, metal: p => p.add(pile('metal')), cloth: p => p.add(pile('cloth')),
    bant: p =>
      A(p,
        new THREE.LatheGeometry([[.026, 0], [.048, 0], [.048, .024], [.026, .024], [.026, 0]].map(q =>
          new THREE.Vector2(...q)),
          30),
        rub),
    koli: p =>
      A(p,
        new THREE.LatheGeometry([[.033, 0], [.056, 0], [.056, .045], [.033, .045], [.033, 0]].map(q =>
          new THREE.Vector2(...q)),
          30),
        MS({color: hx('#b98a4c'), roughness: .35, side: 2})),
    tutkal: p => {
    A(p, cyl(.036, .1, .034, 22), bz('#e4dabf'));
    A(p, cyl(.0365, .045, .0365, 22), bz('#a5682f'), 0, .02);
    A(p, cyl(.014, .03, .008, 14), red, 0, .1)
  }, yapis: p => {
    A(p, rbox(.1, .016, .034, .008, .005), bz('#e6c23a'), 0, 0, 0, .3);
    A(p, lay(cyl(.007, .03, .003, 10)), red, .05, .008, -.015, .3)
  }, barut: p => {
    A(p,
      new THREE.LatheGeometry([[0, 0], [.045, .004], [.052, .03], [.04, .065], [.02, .078], [.03, .095]].map(q =>
        new THREE.Vector2(...q)),
        20),
      bz('#9a7b4c', {side: 2}));
    A(p, new THREE.TorusGeometry(.022, .004, 6, 16), wood, 0, .078, 0, 0, PI / 2);
    const h = new THREE.ConeGeometry(.032, .014, 16);
    A(p, h, dark, .085, .007, .02)
  }, deri: p => {
    const s = new THREE.Shape();
    for (let i = 0; i <= 26; i++) {
      const a = i / 26 * 6.283, r = .085 * (1 + .16 * Math.sin(a * 4 + .6) + .06 * Math.sin(a * 7));
      s[i ? 'lineTo': 'moveTo'](Math.cos(a) * r * 1.2, Math.sin(a) * r)
    }
    A(p,
      uvs(new THREE.ExtrudeGeometry(s,
        {depth: .004, bevelEnabled: true, bevelThickness: .0015, bevelSize: .002, bevelSegments: 1}).rotateX(-PI /
        2),
        2),
      bz('#7a4622'))
  }, silahp: p => {
    A(p, rbox(.12, .022, .028, .004, .002), steel, 0, 0, -.03, .1);
    A(p, rbox(.05, .012, .02, .004, .002), dark, .03, .02, -.03, .1);
    A(p, new THREE.TorusGeometry(.02, .006, 6, 10), rust, -.04, .006, .03, 0, PI / 2);
    const L = [];
    for (let i = 0; i <= 60; i++)
      L.push([i / 60 * .07 - .005, .008 + Math.sin(i * .8) * .007, .035 + Math.cos(i * .8) * .007]);
    ucu(p, steel, .0013, L)
  }, elek: p => {
    A(p, rbox(.12, .004, .08, .003, .0008), MS({color: hx('#2b6a43'), roughness: .5}));
    A(p, rbox(.034, .008, .034, .002, .001), dark, -.015, .004, 0);
    for (let i = 0; i < 4; i++) {
      A(p, cyl(.005, .014, .005, 12), i % 2 ? steel: brass, .03 + (i % 2) * .016, .004, -.02 + (i >> 1) * .03);
      A(p, rbox(.012, .004, .006, .001, .0005), lead, -.048, .004, -.024 + i * .016)
    }
  }, carsaf: p => {
    for (let i = 0; i < 4; i++) A(p, rbox(.17 - i * .004, .014, .12 - i * .004, .012, .006), white, 0, i * .0135)
  }, dal: p => {
    for (let i = 0; i < 5; i++)
      A(p, lay(cyl(.0065, .2 - i * .014, .004, 7)), mBark, -.1 + i * .004, .007 + (i > 2 ? .011: 0),
        (i - 2) * .015 + (i > 2 ? -.045: 0), (i - 2) * .12)
  }, benzin: p => lib0(p, 'jerry'), agri: p => {
    A(p, cyl(.026, .06, .026, 22), bz('#d98032', {roughness: .35}));
    A(p, cyl(.0275, .02, .0275, 22), white, 0, .06);
    for (let i = 0; i < 4; i++) A(p, cyl(.007, .004, .007, 14), white, .05 + i % 2 * .018, 0, -.01 + (i >> 1) * .022)
  }, ilkyardim: p => {
    A(p, rbox(.24, .075, .15, .018, .006), bz('#1f5a3a', {roughness: .45, metalness: .3}));
    const s = A(p, flatG, yaz2('+', '#1f5a3a', '#f3efe2'), 0, .0765, 0);
    s.scale.set(.11, 1, .08);
    A(p, new THREE.TorusGeometry(.03, .006, 7, 16, PI), dark, 0, .04, .076, 0, .6);
    for (const x of[-.08, .08]) A(p, rbox(.022, .03, .01), steel, x, .03, .075)
  }};
  {
    const lz = (p, m) => [new THREE.LatheGeometry(p.map(q => new THREE.Vector2(...q)), 18), m],
      kr = MS({color: hx('#a8241a'), roughness: .55}), D = (p, L, n, r, s) => {
      for (let j = 0; j < n; j++) {
        const g = new THREE.Group();
        if (j < n - 2) g.position.set((j % 4 - 1.5) * s + (j > 3 ? s / 2: 0), 0, j > 3 ? s * .55: -s * .45); else {
          g.position.set(s * 2.8 + (j - n + 2) * s * .9, r, .03 - (j - n + 2) * s);
          g.rotation.set(0, j * .7, -PI / 2)
        }
        for (const [q, m]of L) A(g, q, m);
        p.add(g)
      }
    };
    kucuk.sacma = p =>
      D(p,
        [lz([[0, 0], [.0165, 0], [.0165, .004], [.0145, .005], [.0145, .022], [0, .022]], brass),
          lz([[.0142, .02], [.0142, .068], [.011, .072], [0, .07]], kr)],
        8, .0165, .042);
    kucuk.tufek = p =>
      D(p,
        [lz([[0, 0], [.0105, 0], [.0105, .003], [.0088, .005], [.0098, .008], [.0092, .064], [.0062, .073],
          [.0062, .084]],
          brass),
          lz([[.006, .083], [.0058, .094], [.0035, .108], [0, .114]], lead)],
        9, .0105, .032)
  }
  function model(k) {
    if (cache[k]) return cache[k];
    const o = new THREE.Group(), r = new THREE.Group(), i = new THREE.Group();
    r.add(i);
    o.add(r);
    const H = masaHazir(k);
    if (H === undefined) return o;
    if (H) A(i, H.g, H.m); else if (k == 'ammo') {
      const c = new THREE.LatheGeometry([[0, 0], [.0125, 0], [.0125, .003], [.0105, .005], [.0115, .007],
        [.0115, .05], [.009, .056]].map(p =>
        new THREE.Vector2(...p)),
        16),
        b = new THREE.LatheGeometry([[.009, .054], [.0088, .066], [.006, .077], [0, .083]].map(p =>
          new THREE.Vector2(...p)),
          16);
      for (let n = 0; n < 10; n++) {
        const g = new THREE.Group();
        if (n < 7) g.position.set((n % 4 - 1.5) * .036 + (n > 3 ? .018: 0), 0, n > 3 ? .02: -.016); else {
          g.position.set(.1 + (n - 7) * .03, .0125, .03 - (n - 7) * .035);
          g.rotation.set(0, n * .7, -PI / 2)
        }
        A(g, c, brass);
        A(g, b, lead);
        i.add(g)
      }
    } else if (k == 'band') {
      const roll = ctex(cv2(128, 128, g => {
        g.fillStyle = '#e6e0d0';
        g.fillRect(0, 0, 128, 128);
        g.strokeStyle = '#8d856f';
        g.lineWidth = 1.6;
        g.beginPath();
        for (let a = 0; a < 56; a += .15) g.lineTo(64 + Math.cos(a) * a * 1.08, 64 + Math.sin(a) * a * 1.08);
        g.stroke()
      })), cap = MS({map: roll, roughness: .95}), cr = MS({color: hx('#3f8f4f'), roughness: .9});
      A(i, new THREE.CylinderGeometry(.05, .05, .07, 28), [white, cap, cap], -.055, .035, 0);
      const s = A(i, new THREE.CylinderGeometry(.042, .042, .075, 28), [white, cap, cap], .06, .042, .03, .5, PI / 2);
      A(i, rbox(.17, .003, .07, .004, .001), white, .13, 0, -.05, .25);
      A(i, rbox(.034, .0015, .011, .001, .0004), cr, .15, .003, -.055, .25);
      A(i, rbox(.011, .0015, .034, .001, .0004), cr, .15, .003, -.055, .25)
    } else if (k == 'pick') {
      for (let n = 0; n < 4; n++) {
        const g = Gp((n - 1.5) * .034, 0, PI / 2 + (n - 1.5) * .13, 0, i);
        A(g, rbox(.075, .005, .013, .006, .0015), n % 2 ? dark: rust, -.05);
        A(g, rbox(.11, .0025, .0045, .002, .0008), steel, .035);
        A(g, rbox(.014, .0025, .004, .002, .0008), steel, .09, 0, n % 2 ? .004: -.004, n % 2 ? -.9: .9)
      }
    } else if (k == 'vest' || k == 'pants') {
      const q = k == 'vest' ? giyModel('vest'):
        giyModel('pants');
      A(i, q.g, q.m);
      i.scale.z = k == 'vest' ? .6: .55
    }
      else if (kucuk[k]) kucuk[k](i);
        else lib0(i, {belt: 'beltg', pack0: 'bpack', pack1: 'bpack', pack2: 'bpack'}[k] || k);
    const p = POSE[k];
    if (p) r.rotation.set(p[0], p[1], p[2]);
    const w = p ? p[3]:
      H && {ammo: .17, sacma: .18, tufek: .14, band: .26, ilkyardim: .3, kalas: .42, wood: .3, cloth: .27}[k] ||
        (k == 'ammo' ? .26: k == 'band' ? .32: .24);
    if (H && (k == 'nokta' || k == 'lazer')) r.rotation.y = .75;
    o.updateMatrixWorld(true);
    const b = new THREE.Box3().setFromObject(r), z = b.getSize(new V3()), q = b.getCenter(new V3()),
      f = Math.min(w / z.x, (p && p[4] || .4) / z.z);
    r.scale.setScalar(f);
    r.position.set(-q.x * f, -b.min.y * f, -q.z * f);
    o.userData.h = z.y * f;
    o.userData.w = z.x * f;
    o.userData.z = z.z * f;
    return cache[k] = o
  }
  function pile(k) {
    const g = new THREE.Group(), H = masaHazir(k);
    if (H === undefined) {g.userData.bos = 1; return g}
    if (H) {
      const q = model(k).clone();
      q.scale.setScalar(.8);
      g.add(q);
      return g
    }
    if (k == 'wood') {
      const end = MS({color: hx('#c79a63'), roughness: .8}), c = new THREE.CylinderGeometry(.019, .019, .2, 14);
      uvs(c, .5);
      [[0, -.04], [0, 0], [0, .04], [1, -.02], [1, .02]].forEach(([h, z], i) => {
        const o = A(g, c, [mBark, end, end], rnd(-.012, .012), .019 + h * .033, z, rnd(-.05, .05), 0, PI / 2);
        o.rotation.x = 0
      })
    }
    if (k == 'stone') for (let i = 0; i < 5; i++) {
      const q = new THREE.IcosahedronGeometry(.036, 1), v = q.attributes.position;
      for (let j = 0; j < v.count; j++) {
        tv.fromBufferAttribute(v, j);
        const n = .84 + .2 * Math.sin(tv.x * 97 + i * 2 + tv.y * 61) * Math.cos(tv.z * 83 + i);
        v.setXYZ(j, tv.x * n * 1.25, tv.y * n * .85, tv.z * n)
      }
      q.computeVertexNormals();
      const o = new THREE.Group();
      A(o, uvs(q, .6), rockM, 0, .026, 0);
      o.position.set([-.05, .04, 0, .07, -.02][i], i == 4 ? .03: 0, [0, -.03, .05, .04, 0][i]);
      o.rotation.y = i * 2;
      g.add(o)
    }
    if (k == 'metal') {
      for (let i = 0; i < 4; i++)
        A(g, rbox(.17 - i * .012, .006, .11, .004, .0015), i % 2 ? rust: steel, rnd(-.01, .01), i * .0065,
          rnd(-.01, .01), (i - 1.5) * .16);
      A(g, lay(cyl(.009, .15, .009, 14)), steel, -.07, .035, .01, .5)
    }
    if (k == 'cloth')
      [cl1, cl2, cl3].forEach((m, i) =>
        A(g, rbox(.17 - i * .015, .022, .115 - i * .008, .014, .009), m, 0, i * .021, 0, (i - 1) * .12));
    if (!g.children.length) {
      const q = model(k).clone();
      q.scale.setScalar(.72);
      g.add(q)
    }
    return g
  }
  const spotI = Gp(0, -.075, 0, .009), M2 = [.12, -.1, .08, -.06, .1].map(a => Gp(-.33, 0, a, .009));
  const chips = A(bs,
    merge(arr(16,
      i =>
        [new THREE.BoxGeometry(.008, .004, .006),
          new THREE.Matrix4().makeTranslation(Math.cos(i * 2.4) * (.05 + i * .009), 0,
            Math.sin(i * 2.4) * (.05 + i * .009))])),
    wood);
  chips.visible = false;
  B3 = {bs, be, ham, h0: [ham.position.clone(), ham.rotation.clone()], spotI, M2, model, pile: k => {
    if (heap[k]) return heap[k];
    const g = pile(k);
    if (!g.userData.bos) heap[k] = g;
    return g
  }, chips, key}
}
