/* KONU: Yoldaki ilerleme, çizim ve yazılar */
/* yerdekini yiyen zombi: yaklaşınca başını kaldırır, sonra üstüne gelir */
function yemTik(u, dt) {
  /* AVM'de ses duyan yemeyi bırakır; duvarın ardındaki ya da arkadan çömelerek gelen geç fark edilir */
  if (G.avm && u.fark == null && (u.awake || u.md != 'roam')) {u.yem = u.cr = 0; return }
  u.vx = u.vy = 0;
  const d = dist(u, P), gor = !G.avm || los(u, P);
  if (u.fark != null) {
    u.ang = angTo(u, P);
    if ((u.fark -= dt) < .55) u.cr = 0;
    if (u.fark <= 0) {
      u.yem = 0;
      u.cr = 0;
      u.awake = 1;
      u.aw = 1;
      u.lk = {x: P.x, y: P.y, vx: 0, vy: 0, t: time, u: P};
      combAt(u, P.x, P.y, 4, 22, .1)
    }
    return
  }
  u.ang = u.yan ?? -2.2;
  if ((u.yt = (u.yt || 0) - dt) <= 0) {
    u.yt = rnd(.7, 1.4);
    if (d < 9 * T && gor) snd('et', u, .45, .7)
  }
  if (P.hp > 0 && (gor && d < (G.avm && P.cr ? 1.5: 4.7) * T || u.hp < u.max)) {u.fark = u.hp < u.max ? .6: 1.25; snd('zgor', u)}
}
/* zemin: asfalt, kumlu kenar, sonda toprak patika */
function yolBoya(k, b, MU, WE) {
  k.fillStyle = 'rgb(0,255,0)';
  k.fillRect(YX - 3.9, 30, 7.8, G.h);
  k.fillRect(13.6, 62.4, YX - 17, 25.4);
  for (let i = 0; i < 70; i++) b(YX + rnd(-3.9, 3.9), 30 + rnd(-1.6, 1), rnd(.5, 1.4), '0,255,0', .6);
  for (let y = 29; y < G.h + 5; y += .35)
    for (const s of[-1, 1])
      if (s > 0 || y < 61 || y > 89)
        b(YX + s * (5 + Math.sin(y * .5 + s) * .25) + rnd(-.3, .3), y, rnd(.7, 1.35), MU, .42);
  for (let y = 9; y <
    32; y += .3) {const q = YX + .3 + Math.sin(y * .5) * .3; b(q + rnd(-.5, .5), y, rnd(.8, 1.5), MU, .42)}
  for (const {x, y, w: W, h: H, yol}of HARAP) {
    for (let i = 0; i < 110; i++) {
      const s = R() * 4 | 0, a = R();
      b(s < 2 ? x + a * W: s == 2 ? x - .4: x + W + .4, s < 2 ? (s ? y - .4: y + H + .5): y + a * H, rnd(.7, 1.6),
        MU, .38)
    }
    for (const [a, c, W2, H2]of yol)
      for (let i = 0; i < (W2 + H2) * 5; i++) b(a + R() * W2, c + R() * H2, rnd(.5, 1.1), MU, .34)
  }
  for (let i = 0; i < 90; i++) b(21.5 + rnd(-3.6, 3.6), 108.6 + rnd(-3.2, 3.2), rnd(.7, 1.6), MU, .32);
  for (let y = 113; y < 132; y += 1.6)
    for (let x = 4; x < 18; x += .5) b(x + rnd(-.2, .2), y + Math.sin(x * .4) * .2, .55, MU, .5);
  for (const f of G.floors2) G.floors.push(f)
}
/* benzinlik betonu: derzler, çatlak plakalar, pompa önünde yağ */
function benZemin(g, U) {
  const X = 13.6, Y = 62.4, W = YX - 3.9 - X, H = 25.4;
  g.save();
  g.beginPath();
  g.rect(X * U, Y * U, W * U, H * U);
  g.clip();
  g.fillStyle = '#8d877a';
  g.globalAlpha = .86;
  g.fillRect(X * U, Y * U, W * U, H * U);
  g.globalAlpha = 1;
  for (let x = X; x < X + W; x += 3.2) for (let y = Y; y < Y + H; y += 3.2) {
    g.fillStyle = pick1(['#00000014', '#ffffff12', '#5a4a3418', '#00000022', '#00000000']);
    g.fillRect(x * U, y * U, 3.2 * U, 3.2 * U)
  }
  for (let i = 0; i < 260; i++) {
    const x = rnd(X, X + W) * U, y = rnd(Y, Y + H) * U, r = rnd(20, 110),
      q = g.createRadialGradient(x, y, 0, x, y, r);
    q.addColorStop(0, pick1(['rgba(40,34,26,.16)', 'rgba(190,180,158,.13)', 'rgba(84,68,46,.15)']));
    q.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = q;
    g.fillRect(x - r, y - r, 2 * r, 2 * r)
  }
  g.strokeStyle = '#2b2720cc';
  g.lineWidth = 3;
  g.beginPath();
  for (let x = X + 3.2; x < X + W; x += 3.2) {g.moveTo(x * U, Y * U); g.lineTo(x * U, (Y + H) * U)}
  for (let y = Y + 3.2; y < Y + H; y += 3.2) {g.moveTo(X * U, y * U); g.lineTo((X + W) * U, y * U)}
  g.stroke();
  for (const [x, y, r]of[[18.7, 68.6, 1.5], [22.4, 71.4, 1.7], [22.6, 68, 1.2], [18.4, 72.6, 1.3], [24, 78, 1.4],
    [17, 81, 1]])
    for (let i = 0; i < 6; i++) {
    const a = (x + rnd(-.7, .7)) * U, b = (y + rnd(-.7, .7)) * U,
      q = g.createRadialGradient(a, b, 0, a, b, r * U * rnd(.4, .8));
    q.addColorStop(0, 'rgba(12,11,12,.42)');
    q.addColorStop(.6, 'rgba(16,14,14,.2)');
    q.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = q;
    g.fillRect(a - 90, b - 90, 180, 180)
  }
  /* yer okları ve park çizgileri */
  g.fillStyle = '#cfc8b0a0';
  for (const [x, y, s]of[[18, 63.9, 1], [23, 76.6, -1]]) {
    g.fillRect((x - .12) * U, (y - .8) * U, .24 * U, 1.4 * U);
    g.beginPath();
    g.moveTo((x - .42) * U, (y + s * .5) * U);
    g.lineTo((x + .42) * U, (y + s * .5) * U);
    g.lineTo(x * U, (y + s * 1.2) * U);
    g.fill()
  }
  for (let y = 78; y < 87; y += 2.6) g.fillRect(17.2 * U, y * U, 3.6 * U, .11 * U);
  g.strokeStyle = '#15130fb0';
  for (let i = 0; i < 26; i++) {
    let x = rnd(X, X + W) * U, y = rnd(Y, Y + H) * U, a = R() * 6.3;
    g.lineWidth = rnd(1, 2.6);
    g.beginPath();
    g.moveTo(x, y);
    for (let j = 0; j < 10; j++) {
      a += rnd(-.8, .8);
      x += Math.sin(a) * 15;
      y += Math.cos(a) * 15;
      g.lineTo(x, y)
    }
    g.stroke()
  }
  g.restore()
}
function yolCizgi() {
  const g = gc, U = T;
  /* koyu asfalt */
  {
    const q = g.createLinearGradient((YX - 4) * U, 0, (YX + 4) * U, 0);
    q.addColorStop(0, 'rgba(38,36,38,0)');
    q.addColorStop(.05, 'rgba(38,36,38,.62)');
    q.addColorStop(.95, 'rgba(38,36,38,.62)');
    q.addColorStop(1, 'rgba(38,36,38,0)');
    g.fillStyle = q;
    g.fillRect((YX - 4) * U, 31.4 * U, 8 * U, G.h * U)
  }
  g.fillStyle = '#d9d4c0d0';
  for (const s of[-1, 1]) g.fillRect((YX + s * 3.45 - .07) * U, 30.5 * U, .14 * U, G.h * U);
  for (let y = 31; y < G.h; y += 3.4) g.fillRect((YX - .07) * U, y * U, .14 * U, 1.7 * U);
  g.globalCompositeOperation = 'source-over';
  g.fillStyle = '#3b393a';
  for (let i = 0; i < 2600; i++) {
    g.globalAlpha = R() * .8;
    g.fillRect((YX + pick1([-3.45, 0, 3.45]) + rnd(-.12, .1)) * U, rnd(30, G.h) * U, rnd(1, 5), rnd(1, 9))
  }
  g.globalAlpha = 1;
  g.globalCompositeOperation = 'source-over';
  benZemin(g, U); /* yağ ve ıslak lekeler, çatlaklar */
  for (let i = 0; i < 90; i++) {
    const x = (YX + rnd(-3.4, 3.4)) * U, y = rnd(32, G.h) * U, r = rnd(10, 46),
      q = g.createRadialGradient(x, y, r * .35, x, y, r);
    q.addColorStop(0, 'rgba(14,13,12,.34)');
    q.addColorStop(1, 'rgba(14,13,12,0)');
    g.fillStyle = q;
    g.fillRect(x - r, y - r, 2 * r, 2 * r)
  }
  /* fren izleri */
  g.strokeStyle = '#0e0d0c70';
  g.lineWidth = 9;
  for (const [x, y, a, n]of[[27, 122, .05, 9], [32, 96, -.1, 8], [30, 145, -.12, 10], [29, 62, .12, 9]])
    for (const o of[-.62, .62]) {
    g.beginPath();
    g.moveTo((x + o) * U, y * U);
    g.quadraticCurveTo((x + o + a * 3) * U, (y - n / 2) * U, (x + o + a * n) * U, (y - n) * U);
    g.stroke()
  }
  g.strokeStyle = '#12110f88';
  for (let i = 0; i < 46; i++) {
    let x = (YX + rnd(-3.4, 3.4)) * U, y = rnd(32, G.h) * U, a = R() * 6.3;
    g.lineWidth = rnd(1, 2.4);
    g.beginPath();
    g.moveTo(x, y);
    for (let j = 0; j < 9; j++) {
      a += rnd(-.7, .7);
      x = clamp(x + Math.sin(a) * 13, (YX - 3.7) * U, (YX + 3.7) * U);
      y += Math.cos(a) * 13;
      g.lineTo(x, y)
    }
    g.stroke()
  }
}
/* otlar sonbahar renginde, yol kenarında çakıl ve döküntü */
function yolSus(add, lit, mv, add0) {
  const M = (l, m) => {
    if (l.length) add0(merge(l), m, 0)
  };
  bahce3(add0, M, add, HARAP);
  for (const b of YBN) {b.vil ? villaSkin(b): binaSkin(b); icDuvar(b, skins[skins.length - 1])}
  sundurma();
  for (const [k, x, y, r]of G.dk) add(k, x, y, 1, r);
  for (const [x, z, r]of G.cars2) add('ar_sedan1', x, z, 1, r, {ters: 1, big: 1});
  const ren = ['#d8b878', '#cda768', '#e2c88e', '#c08a55', '#b86a42', '#a9584a'].map(c => hx(c).multiplyScalar(.95)),
    cic = ['#f4f1e2', '#eee7c8'].map(c => hx(c));
  for (let i = 0; i < G.w * G.h * (phone ? 1.9: 2.8); i++) {
    const x = rnd(-4, G.w + 4), z = rnd(YCIT + 1.2, G.h + 4), u = Math.abs(x - YX);
    if (z > 30 && u < 4.5 || z <= 31 && u < 1.9) continue;
    if (x < 19 && z > 113 && z < 131 && R() < .45) continue;
    if (Math.hypot(x - 22.6, z - 109.4) < 1.5) continue;
    if (G.ev.some(([a, b, W, H]) => x > a - .2 && x < a + W + .2 && z > b - .2 && z < b + H + .2)) continue;
    if (mv(clamp(x, -4.9, G.w + 4.9), clamp(z, -4.9, G.h + 4.9))[0] > .55 && R() < .86) continue;
    const n = Math.sin(x * .42 + 1.3) * Math.cos(z * .23) + Math.sin(x * .2 - z * .31) * .7,
      t = ren[n > .55 ? 4 + (R() * 2 | 0): R() * 4 | 0];
    add('grassS' + (R() * 3 | 0), x, z, rnd(.95, 1.6), R() * 6.3, {t});
    if (R() < .06) add(pick1(['grassC', 'weed', 'fernA']), x, z, rnd(.9, 1.3));
    if (R() < .05) add('grassCi' + (R() * 2 | 0), x, z, rnd(1, 1.5), R() * 6.3, {t: cic[R() * 2 | 0]})
  }
  for (let i = 0; i < 620; i++) {
    const s = R() < .5 ? -1: 1;
    add('rock' + (1 + R() * 6 | 0), YX + s * rnd(4, 6.4), rnd(31, G.h), rnd(.05, .17), R() * 6, {nao: 1})
  }
  for (const [x, z, r]of[[34, 125.6, 1.8], [25.4, 98, 2], [39.5, 88, 2], [17.5, 89.5, 2.4], [26, 52, 2],
    [36.8, 60, 2], [36.6, 34, 2], [25, 136, 1.6]])
    for (let i = 0; i < 13; i++) {
    const a = R() * 6.3, d = Math.sqrt(R()) * r;
    add(pick1(['trash', 'box', 'boxT', 'crateP', 'tire', 'paper', 'paper', 'can', 'bottle', 'stick']),
      x + Math.sin(a) * d, z + Math.cos(a) * d, rnd(.85, 1.2))
  }
  for (const {x, y, w: W, h: H, lot: [lx, ly, lw, lh]}of HARAP) {
    for (let i = 0; i < 5; i++)
      add('kirikT', ...(R() < .6 ? [x + rnd(0, W), y + H + rnd(.7, 2.2)]: [x + W + rnd(.7, 1.6), y + rnd(0, H)]),
        rnd(.7, 1.1));
    for (let i = 0; i < 5; i++) add('rubble', x + W + rnd(.3, 1.2), y + rnd(1, H), rnd(.35, .7));
    lit(12, ['trash', 'box', 'tire', 'crateP', 'bottle', 'can', 'stick', 'yerOyuncak1', 'yerKutu'], () => {
      const a = lx + rnd(1, lw - 1), c = ly + rnd(1, lh - 1);
      return a > x - 1 && a < x + W + 1 && c > y - 1 && c < y + H + 1 ? [lx + rnd(1, lw - 1), y + H + rnd(3, 4.5)]:
        [a, c]
    });
    /* duvar diplerini ot basmış */
    for (let i = 0; i < (W + H) * 5; i++) {
      const q = R() < W / (W + H);
      add('grassS' + (R() * 3 | 0), q ? x + rnd(-.3, W + .3): x + W + rnd(.1, .7),
        q ? y + H + rnd(.1, .7): y + rnd(-.3, H + .3), rnd(1.1, 1.9), R() * 6.3, {t: ren[R() * 3 | 0]})
    }
    for (let i = 0; i < 9; i++)
      add(pick1(['weed', 'shrub', 'fernA']), x + rnd(0, W), y + H + rnd(.3, 1), rnd(.8, 1.2))
  }
  /* betonun çatlaklarından çıkan otlar */
  for (let i = 0; i < 230; i++) {
    const q = R() < .55, x = q ? 13.6 + 3.2 * (R() * 4 | 0) + rnd(-.1, .1): rnd(13.7, 26.9),
      z = q ? rnd(62.5, 87.6): 62.4 + 3.2 * (R() * 8 | 0) + rnd(-.1, .1);
    if (x > 16.5 && x < 24.5 && z > 65 && z < 75 && R() < .8) continue;
    add('grassS' + (R() * 3 | 0), x, z, rnd(.5, 1.05), R() * 6.3, {t: ren[R() * 4 | 0]})
  }
  lit(26, ['paper', 'paper', 'can', 'bottle', 'stick'], () => [rnd(14, 26), rnd(63, 87)]);
  lit(46, ['paper', 'paper', 'can', 'bottle', 'stick'], () => [YX + rnd(-3.4, 3.4), rnd(33, G.h - 6)]);
  for (let y = 128, i = 0; y > 34; y -= 19, i++) add('pole', YX + (i % 2 ? -4.9: 4.9), y, 1.25, i % 2 ? 1.57: -1.57);
  for (const [k, x, z, r, o]of G.sk) add(k, x, z, 1, r, {t: WHITE, ...o});
  /* ot ve çakıl yerinden oynamaz: konumu bir kez hesaplanır */
  for (const o of G.deco) if (/^(grass|rock)/.test(o.k) && !o.big) {
    const q = at(o.x | 0, o.z | 0);
    if (q && o.x > 0 && o.z > 0 && o.x < G.w && q.t != 'tree' && !q.ince) {o.yok = 1; continue}
    o.mx = mat(new THREE.Matrix4(), o.x, 0, o.z, o.ry, o.s);
    if (o.k[0] == 'r') o.t = WHITE
  }
  G.deco = G.deco.filter(o => !o.yok)
}
const yolHedef = () => {
  const g = yolSira();
  if (!g || G.kind != 'yol') return null;
  const k = g[0];
  if (k == 'yemek' && G.yk) return [G.yk.x + .5, G.yk.y + .5];
  if (k == 'silah' && G.sil) return [G.sil.x / T, G.sil.y / T];
  if (k == 'atla') return [YX, YENG + 1.6];
  if (k == 'vur') {
    let b = null, m = 1e9;
    for (const u of G.units) if (u.side == 'zed' && u.hp > 0) {
      const d = dist(u, P);
      if (d < m) {m = d; b = u}
    }
    return b ? [b.x / T, b.y / T]: null
  }
  if (k == 'arsa') return [YX, YCIT + 1.4];
  return [YX, Math.max(YENG + 4, P.y / T - 7)]
};
function yolOk(k) {
  if (yolVar(k)) return;
  S.yol.d[k] = 1;
  snd('iyi');
  yolYaz();
  save()
}
/* ev görevleri: [ad, başlık, ipucu, tamam mı]. S.eg: bitenler */
const egEksik = c => {
  const e = {};
  if (!can(c)) for (const k in c) if (total(k) < c[k]) e[k] = c[k] - total(k);
  return Object.keys(e).length ?
    `Eksik: ${cost(e)}${e.wood&&hasTool('axe')?'. Ağaç kes':e.wood||e.stone?'. Yerden topla':''}`: ''
}, egKur = t => egEksik(DEF[t].cost[0]) || (phone ? 'İnşa et\'e dokun': 'İnşa et\'e tıkla') + ', Tezgahlar\'dan seç',
  egOgren = k => {
  const n = AGN[k].c.akagit, v = total('akagit');
  return S.kgt && v < n ? `Eksik: ${n-v} araştırma kağıdı. Şehirde ara`:
    `Araştırma masasını kullan, ${n} araştırma kağıdı ister`
};
const EGR = [['arma', 'Araştırma masasını kur', () => egKur('arma'), () => egVar('arma')],
  ['ogren', 'Çalışma masasını öğren', () => egOgren('bench'), () => S.dk || agAcik('bench')],
  ['bench', 'Çalışma masasını kur', () => egKur('bench'), () => egVar('bench')],
  ['balta', 'Baltayı öğren', () => egOgren('axe'), () => S.dk || agAcik('axe')],
  ['baltay', 'Balta yap', () => egEksik(REC.find(r => r.k == 'axe').c) || 'Çalışma masasını kullan, Balta\'yı seç',
    () => total('axe') > 0 || S.eq.m == 'axe'],
  ['mogren', 'Malzeme tezgahını öğren', () => egOgren('malz'), () => S.dk || agAcik('malz')],
  ['malz', 'Malzeme tezgahını kur', () => egKur('malz'), () => egVar('malz')]];
const egVar = t => G.cells.some(e => e && e.t == t && !e.nat);
let egT = 0;
const egAcik = () => G && G.kind == 'home' && S.yb && (egT > 0 || EGR.some(g => !(S.eg && S.eg[g[0]])));
function evGor(dt) {
  if (!S.yb) return;
  if ((G.egk = (G.egk || 0) - dt) < 0) {
    G.egk = .3;
    const o = S.eg || (S.eg = {});
    for (const g of EGR) if (!o[g[0]] && g[3]()) {
      o[g[0]] = 1;
      if (G.egi) {
        snd('iyi');
        say('Görev tamamlandı: ' + g[1] + '.', 4);
        egT = 6
      }
      yolYaz();
      save()
    }
    G.egi = 1;
    const s = EGR.find(g => !o[g[0]]), q = s && s[2]();
    if (s && G.egq != q) {G.egq = q; yolYaz()}
  }
  if (egT > 0 && !build && (egT -= dt) <= 0) yolYaz();
  const e = $('gor');
  if (e) {
    const h = !egAcik() || !!build;
    if (e.hidden != h) e.hidden = h
  }
}
function evYaz(e) {
  const o = S.eg || {}, s = EGR.find(g => !o[g[0]]);
  e.innerHTML = '<h3>Görev</h3>' +
    EGR.filter((g, i) => g == s || o[g[0]] && (!s || i >= EGR.indexOf(s) - 2)).slice(-3).map(g =>
      `<div class="${o[g[0]]?'ok':g==s?'si':''}"><i></i><span>${g[1]}${g==s?`<small>${g[2]()}</small>`:''}</span></div>`).join('')
}
function yolYaz() {
  let e = $('gor');
  const ev = egAcik(), on = G && G.kind == 'yol' || ev;
  if (!e) {
    if (!on) return;
    e = document.createElement('div');
    e.id = 'gor';
    e.setAttribute('role', 'status');
    document.body.append(e)
  }
  e.hidden = !on;
  e.classList.toggle('ev', !!ev);
  if (!on) return;
  if (ev) return evYaz(e);
  const s = yolSira();
  e.innerHTML = `<h3>${GRYB}</h3>` +
    GRY.map(g =>
      `<div class="${yolVar(g[0])?'ok':g==s?'si':''}"><i></i><span>${g[1]}${g==s?`<small>${g[2]()}</small>`:''}</span></div>`).join('')
}
function yolTik(dt) {
  if (G.yk && G.yk.box && !yolVar('kagit') && !cnt(G.yk.box, 'akagit')) S.yol.d.kagit = 1;
  if (P.hp <= 0 || G.bit) return;
  const q = G.yt = G.yt || {x: P.x, y: P.y, v: 0, k: 0}, d = Math.min(40, Math.hypot(P.x - q.x, P.y - q.y));
  q.x = P.x;
  q.y = P.y;
  if (P.mv) {
    q.v += d;
    if (P.run) q.k += d
  }
  if (q.v > 4 * T) yolOk('yuru');
  if (q.k > 6 * T) yolOk('kos');
  if (G.yk && G.yk.box && !inv && !cnt(G.yk.box, 'food')) yolOk('yemek');
  if (!G.sil || !cnt(G.sil.box, 'crowbar')) yolOk('silah');
  if (P.y < YENG * T - 6 && !P.vl) yolOk('atla');
  if (inv && inv.e && inv.e.nat) {const e = inv.e; (S.yol.a = S.yol.a || {})[e.y * G.w + e.x] = 1}
  if (G.stats.k > 0) yolOk('vur');
  if (G.var) {
    G.var.t += dt;
    P.vx = P.vy = 0;
    P.ang = Math.PI;
    if (G.var.t > (calm ? 1.6: 5.2)) {
      G.bit = 1;
      yolOk('arsa');
      document.body.classList.remove('sin');
      panel('<h2>Burası senin arsan</h2><p>Etrafı çitle çevrili. Buraya yerleşebilirsin.</p><button class="hot" data-a="yerles">Yerleş</button>')
    }
  }
    else if (P.y < (YCIT + 6.5) * T && Math.abs(P.x - YX * T) < 7 * T && !P.vl &&
      !G.units.some(u => u.side == 'zed' && u.hp > 0 && u.awake && dist(u, P) < 9 * T)) {
    G.var = {t: 0};
    if (inv) closeInv();
    P.act = null;
    document.body.classList.add('sin')
  }
}
/* arsaya varış: kamera ağır ağır yükselir, çitin ardındaki evi gösterir */
function yolKam() {
  const v = G.var;
  if (!v) {
    if (G.kind == 'yol') G.zum = W < H ? 1.1: 1.14;
    return
  }
  const k = calm ? 1: ss(clamp(v.t / 3.8, 0, 1));
  G.zum = (W < H ? 1.1: 1.14) + k * (W < H ? 1: .75);
  G.kx = (YX - cam.x / T) * k;
  G.ky = (YCIT - 6.2 - cam.y / T) * k
}
addEventListener('pointerdown', () => {
  if (G && G.var && G.var.t > .8) G.var.t = Math.max(G.var.t, 4.6)
});
/* levye doğrudan ele alınır */
const silCiz = () => put('crowbar', 24.72, .8, 110.62, .9, 1.4, 1.4, 1.4, 1.2, .4);
