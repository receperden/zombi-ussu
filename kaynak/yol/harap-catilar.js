/* KONU: Çökük çatılar, ilk silah, yolun bitişi */
function silAl(e) {
  snd('kusan1');
  rem(e.box, 'crowbar', 1);
  e.l = 0;
  if (!S.eq.m) {setGear('m', 'crowbar')} else if (!add(S.bag, 'crowbar', 1)) add(S.store, 'crowbar', 1);
  useGun = 0;
  say('Levye artık elinde.', 2.4);
  hud();
  save()
}
/* benzinlik sundurması: kırmızı alınlık, sökülmüş tavan levhaları */
function sundurma() {
  const b = KAN, X = b.x, Y = b.y, W0 = b.w, D = b.h, L = [], rn = TOH(515),
    k = (w, h, d, x, y, z, c, ry = 0, rx = 0, rz = 0) =>
      L.push([new THREE.BoxGeometry(w, h, d),
        new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')).setPosition(x, y, z), hx(c)]),
    H = 3.62, cx = X + W0 / 2, cz = Y + D / 2;
  for (let i = 0; i < 5; i++) k(.12, .2, D - .2, X + .3 + i * (W0 - .6) / 4, H - .02, cz, '#5d6160');
  for (let j = 0; j < 7; j++) k(W0 - .2, .14, .1, cx, H + .1, Y + .3 + j * (D - .6) / 6, '#6b6f6d');
  const nx = 9, nz = 8;
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
    const q = Math.hypot(i - 6.6, j - 5.6) < 1.5 || rn() < .045;
    if (q) continue;
    const c = hx(['#a29c8c', '#978f7e', '#aaa494', '#8c8373'][rn() * 4 | 0]);
    L.push([new THREE.BoxGeometry(W0 / nx - .015, .06, D / nz - .015),
      new THREE.Matrix4().makeRotationZ(rn() < .06 ? .07: 0).setPosition(X + (i + .5) * W0 / nx,
        H + .24 + rn() * .015, Y + (j + .5) * D / nz),
      c])
  }
  /* alınlık: üstte kırmızı, altta krem şerit; bir parçası sarkmış, biri düşmüş */
  const al = (x, z, n, ry, len) => {
    const s = len / n;
    for (let i = 0; i < n; i++) {
      const t = -len / 2 + (i + .5) * s, px = x + (ry ? 0: t), pz = z + (ry ? -t: 0),
        sar = ry && i == 1 || !ry && z > cz && i == 4, yok = !ry && z > cz && i == 2;
      if (yok) {k(s, .05, .05, px, H + .3, pz, '#4a4f50', ry); continue}
      const rz = sar ? -.16: 0, dy = sar ? -.14: 0, c = ['#99302a', '#8f2c25', '#a03a30'][rn() * 3 | 0];
      k(s - .02, .42, .1, px, H + .14 + dy, pz, c, ry, 0, rz);
      k(s - .02, .16, .11, px, H - .14 + dy, pz, '#cdc6b2', ry, 0, rz);
      k(s, .05, .16, px, H + .37 + dy, pz, '#6e211b', ry, 0, rz);
      for (let j = 0; j < 3; j++)
        k(.03 + rn() * .1, .1 + rn() * .3, .012, px + (ry ? .056 * (x > cx ? 1: -1): (rn() - .5) * s * .8),
          H + .12 + dy + rn() * .1 - .05, pz + (ry ? (rn() - .5) * s * .8: .056), ['#6a3a26', '#54301f'][j % 2], ry)
    }
  };
  al(cx, Y + D, 6, 0, W0);
  al(cx, Y, 6, 0, W0);
  al(X + W0, cz, 8, 1.5708, D);
  al(X, cz, 8, 1.5708, D);
  for (const [i, j]of[[.25, .2], [.75, .2], [.25, .5], [.75, .8], [.25, .8]]) {
    k(1.1, .08, .5, X + W0 * i, H - .12, Y + D * j, '#3a3e3f');
    k(.95, .03, .36, X + W0 * i, H - .17, Y + D * j, '#b9bdb4')
  }
  let m = VSK.get('kan');
  if (!m) {
    m = [mBoya.clone()];
    VSK.set('kan', m);
    MATS.add(m[0])
  }
  const gr = new THREE.Group(), o = new THREE.Mesh(birles(L), m[0]);
  o.castShadow = o.receiveShadow = true;
  gr.add(o);
  sc.add(gr);
  skins.push({b, gr, o: 1, M: m})
}
/* kir dokusu: saçaktan akan is, dipte çamur, küf ve sarmaşık */
let kirV = null;
function kirD() {
  if (kirV) return kirV;
  const n = 1024, h = 352;
  kirV = [0, 1].map(v => {
    const rn = TOH(9001 + v * 77), r = (a, b) => a + rn() * (b - a), t = ctex(cv2(n, h, g => {
      g.clearRect(0, 0, n, h);
      const le = (x, y, q, c, a) => {
        const G2 = g.createRadialGradient(x, y, 0, x, y, q);
        G2.addColorStop(0, `rgba(${c},${a})`);
        G2.addColorStop(1, `rgba(${c},0)`);
        g.fillStyle = G2;
        g.fillRect(x - q, y - q, q * 2, q * 2)
      };
      for (let i = 0; i < 150; i++) le(r(0, n), r(h * .8, h * 1.05), r(30, 90), '52,42,28', r(.1, .26));
      for (let i = 0; i < 60; i++) le(r(0, n), r(-20, h * .2), r(24, 80), '26,23,19', r(.1, .26));
      for (let i = 0; i < 46; i++)
        le(r(0, n), r(0, h), r(20, 90), pick1(['58,64,38', '40,36,28', '190,184,166']), r(.06, .2));
      for (let i = 0; i < 120; i++) {
        const x = r(0, n), L = r(40, h * .85), w = r(2, 9), q = g.createLinearGradient(0, 0, 0, L);
        q.addColorStop(0, `rgba(28,23,18,${r(.12,.42)})`);
        q.addColorStop(1, 'rgba(28,23,18,0)');
        g.fillStyle = q;
        g.fillRect(x, 0, w, L)
      }
      /* dökülen boya */
      for (let i = 0; i < 70; i++) {
        const x = r(0, n), y = r(h * .1, h);
        g.fillStyle = pick1(['#8d8371a0', '#6e6250b0', '#a39a86a0']);
        for (let j = 0; j < 7; j++) g.fillRect(x + r(-16, 16), y + r(-5, 5) * 1.4 | 0, r(5, 26), r(2, 5))
      }
      /* sarmaşık */
      for (let s = 0; s < 3; s++) {
        const X = r(.08, .95) * n, yk = r(.45, 1.02) * h;
        for (let d = 0; d < 9; d++) {
          let x = X + r(-50, 50), y = h, a = r(-.5, .5);
          while (y > h - yk * r(.65, 1) && y > -5) {
            a += r(-.45, .45);
            a *= .9;
            x += Math.sin(a) * 8;
            y -= 6;
            for (let j = 0; j < 4; j++) {
              const px = x + r(-15, 15), py = y + r(-9, 9), q = r(3.5, 7.5);
              g.fillStyle = pick1(['#3f4a26', '#53602f', '#6a6a30', '#7d5a2c', '#2f3a20', '#8a4a2a']);
              g.beginPath();
              g.ellipse(px, py, q, q * .66, r(0, 3), 0, 6.3);
              g.fill()
            }
          }
        }
      }
    }));
    t.wrapS = THREE.RepeatWrapping;
    t.anisotropy = 4;
    return t
  });
  return kirV
}
/* harap çatı: yüzleri levhalara böler, delik açar, altından mertekler görünür */
function harapCati(O, B, b, rn, y0) {
  const R3 = (p, q, t) => p.map((a, i) => a + (q[i] - a) * t), out = [], kiris = (p, q, w, c) => {
    const a = new V3(...p), d = new V3(...q).sub(a), L = d.length();
    if (L < .2) return;
    B.push([new THREE.BoxGeometry(w, w * 1.5, L),
      new THREE.Matrix4().compose(a.clone().addScaledVector(d, .5),
        new THREE.Quaternion().setFromUnitVectors(new V3(0, 0, 1), d.normalize()), new V3(1, 1, 1)),
      hx(c)])
  };
  for (const [Q]of O) {
    if (Q.length < 4) {out.push([Q]); continue}
    const [a, p, q, d] = Q, N = (x, y) => Math.hypot(...x.map((v, i) => v - y[i])),
      nu = Math.max(4, Math.round(N(a, p) / .62)), nv = Math.max(3, Math.round(N(a, d) / .62)), del = [];
    for (let i = 0, n = 1 + (rn() * 2.4 | 0); i < n; i++)
      del.push([.18 + rn() * .64, .25 + rn() * .6, .95 + rn() * .95]);
    const P0 = (u, v) => R3(R3(a, p, u), R3(d, q, u), v), en = N(a, p), boy = N(a, d);
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      const u = (i + .5) / nu, v = (j + .5) / nv;
      if (del.some(([x, y, r]) => Math.hypot((u - x) * en, (v - y) * boy * 1.15) < r * (.8 + rn() * .42))) continue;
      out.push([[P0(i / nu, j / nv), P0((i + 1) / nu, j / nv), P0((i + 1) / nu, (j + 1) / nv),
        P0(i / nu, (j + 1) / nv)]])
    }
    const al = ([x, y, z]) => [x, y - .09, z];
    for (const [x, y, r]of del) {
      const m = Math.ceil(r / .62) + 1;
      for (let i = -m; i <= m; i++) {
        const u = x + i * .62 / en;
        if (u < .02 || u > .98) continue;
        const k = rn();
        kiris(al(P0(u, Math.max(0, y - (r + .5) / boy))), al(P0(u, k < .25 ? y: Math.min(1, y + (r + .5) / boy))),
          .075, ['#5d4630', '#6d5239', '#4d3a28'][rn() * 3 | 0])
      }
      for (const j of[-.55, .35])
        kiris(al(P0(Math.max(0, x - (r + .3) / en), y + j * r / boy)),
          al(P0(Math.min(1, x + (r + .3) / en), y + j * r / boy)), .05, '#7a5f42')
    }
  }
  for (let i = 0; i < 14; i++)
    B.push([new THREE.BoxGeometry(.4 + rn() * .9, .05, .14),
      new THREE.Matrix4().makeRotationY(rn() * 3).setPosition(b.x + 1 + rn() * (b.w - 2), b.H + .1,
        b.y + 1 + rn() * (b.h - 2)),
      hx(['#5d4630', '#45382c', '#6a4c40'][i % 3])]);
  B.push([new THREE.BoxGeometry(b.w - .2, .04, b.h - .2),
    new THREE.Matrix4().makeTranslation(b.x + b.w / 2, b.H + .03, b.y + b.h / 2), hx('#241e18')]);
  return out
}
function harapKir(b, gr, M) {
  const t = kirD(), X = b.x, Y = b.y, W0 = b.w, D = b.h, H = b.H;
  let m = VSK.get(b.id + 'k');
  if (!m) {
    m = [0, 1].map(i => {
      const q = MS({map: t[i], transparent: true, roughness: .95, depthWrite: false, polygonOffset: true,
        polygonOffsetFactor: -2});
      q.tr = 1;
      return q
    });
    VSK.set(b.id + 'k', m);
    for (const q of m) MATS.add(q)
  }
  M.push(...m);
  [[W0, X + W0 / 2, Y + D + .012, 0], [D, X + W0 + .012, Y + D / 2, Math.PI / 2]].forEach(([l, x, z, r], i) => {
    const g = new THREE.PlaneGeometry(l, H), u = g.attributes.uv;
    for (let j = 0; j < 4; j++) u.setX(j, u.getX(j) * l / 8 + b.y * .13);
    const o = new THREE.Mesh(g.rotateY(r).translate(x, H / 2, z), m[i]);
    o.receiveShadow = true;
    o.renderOrder = 2;
    gr.add(o)
  })
}
async function yolBit() {
  if (PER) return;
  $('panel').hidden = true;
  await perdeyle('Arsana yerleşiyorsun…', async() => {
    S.yb = 1;
    delete S.yol;
    paused = false;
    yolAd();
    home();
    yolYaz();
    hud()
  })
}
function yolBasla() {
  document.body.classList.remove('sin');
  scene('yol');
  yolYaz();
  save()
}
{
  const st = document.createElement('style');
  st.textContent = `#gor{position:fixed;right:12px;top:52px;width:232px;z-index:2;pointer-events:none;background:#12130fd9;border-radius:4px;overflow:hidden;font-size:16px;line-height:1.2;color:#e9e4d2;padding-bottom:7px}#gor h3{margin:0 0 6px;padding:5px 11px;font-size:18px;background:#1f2118;color:var(--hot)}#gor div{display:flex;gap:8px;padding:3px 11px}#gor i{flex:none;width:13px;height:13px;margin-top:2px;border:2px solid #a8a48f;border-radius:2px}#gor .ok{color:#9d9a88}#gor .ok i{background:var(--hot);border-color:var(--hot)}#gor .si{font-weight:700}#gor.ev .ok{display:flex}#gor small{display:block;font-size:14px;font-weight:400;color:#c9c5b0;margin-top:1px}.inv-on #gor{display:none}body.sin #gor,body.sin #top,body.sin #act,body.sin #stick,body.sin #belt,body.sin #msg{opacity:0;pointer-events:none;transition:opacity .4s}body.sin::before,body.sin::after{content:'';position:fixed;left:0;right:0;height:8vh;background:#000;z-index:3;pointer-events:none}body.sin::before{top:0}body.sin::after{bottom:0}
@media(max-height:480px){#gor{width:206px;font-size:14px;top:46px;padding-bottom:5px}#gor h3{font-size:15px;padding:3px 10px;margin-bottom:3px}#gor div{padding:1px 10px}#gor small{font-size:13px}}@media(max-width:760px) and (orientation:portrait){#gor{top:126px;width:206px;font-size:15px}#gor.ev{top:188px}#gor .ok{display:none}}`;
  document.head.append(st)
}
function ilkYol() {
  Object.assign(S.mt, {gir: 1, bas: 9, mak: 1, lok: 1, rev: 1, ilk: 1});
  if (!S.eq.a) {basTabanca(); add(S.bag, 'ammo', 32)}
  add(S.bag, 'food', 2);
  add(S.bag, 'water', 2, 1);
  add(S.bag, 'band', 3);
  delete S.yb;
  delete S.yol;
  perdeyle('Yukarı çıkılıyor…', async() => yolBasla())
}
