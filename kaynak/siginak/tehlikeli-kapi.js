/* KONU: Girilemeyen DANGER kapısı: arkasındaki özel enfekte arada bir vurur, hırlar */
/* Koridorun kuzey ucundaki duvarda durur; duvarın kendisi zaten kapalı olduğu için geçilemez */
const TKX = 24, TKZ = .5 + KAL;
function tkKur() {G.tk = {x: TKX * T, y: 1.1 * T, t: rnd(9, 16), q: [], s: 0, i: 0, yk: -99}}
/* olay: [kaç saniye sonra, tür] ; v vurma, V çok sert vurma, h hırlama, k kükreme, z tırmalama */
function tkOlay() {
  const r = R(), q = [];
  let t = 0;
  if (r < .45) {
    for (let i = 0, n = 3 + (R() * 4 | 0); i < n; i++) q.push([t += rnd(.3, .62), 'v']);
    q.push([t + .5, 'k'])
  } else if (r < .65) q.push([.1, 'h'], [rnd(2, 3), 'h']);
    else if (r < .82) {for (let i = 0; i < 6; i++) q.push([t += rnd(.18, .3), 'z']); q.push([t + .9, 'V'])}
      else q.push([.1, 'V'], [1.3, 'V'], [2.2, 'k']);
  return q
}
function tkTik(dt) {
  const k = G.tk, L = dist(P, k);
  if (k.s > 0) k.s = Math.max(0, k.s - dt * 2.6);
  if (k.i > 0) k.i = Math.max(0, k.i - dt * .8);
  if (!k.q.length) {
    if (L > 26 * T) return;
    /* ilk yaklaşmada bekletmez */
    if (L < 5 * T && time - k.yk > 40) {k.yk = time; k.t = Math.min(k.t, 1.2)}
    if ((k.t -= dt) > 0) return;
    k.t = rnd(16, 38);
    k.q = tkOlay();
    k.t0 = 0
  }
  k.t0 += dt;
  while (k.q.length && k.q[0][0] <= k.t0) {
    const c = k.q.shift()[1];
    if (c == 'h') snd('tses', k, 1.1, .6);
      else if (c == 'k') {snd('kgor', k, 1.2, .5); snd('tses', k, 1.2, .5); k.i = 1}
        else if (c == 'z') snd('demv', k, .7, 1.5);
          else {
      const g = c == 'V' ? 1.5: 1;
      snd('kurdemir', k, 1.7 * g, .48);
      snd('task', k, 1.1 * g, .42);
      snd('demv', k, 1.2, .4);
      k.s = g;
      k.i = 1;
      if (!calm && L < 330) shake = Math.max(shake, (c == 'V' ? 9: 5) * (1 - L / 330));
      if (L < 12 * T) for (let i = 0; i < 5; i++)
        G.fx.push({k: 'p', x: k.x + rnd(-52, 52), y: k.y, h: rnd(1.6, 2.2), vh: 0, vx: rnd(-12, 12), vy: rnd(5, 30), col: '#8f8a7e', l: rnd(.5, .9), r: rnd(1.5, 3)})
    }
  }
}
function tkSahne(add0) {
  const C = [TKX, .5, 0], S = [], K = [], b = (l, w, h, d, x, y, z, c) => hgKutu(l, C, w, h, d, TKX + x, y, TKZ + z, c);
  /* kasa ve sarı siyah şerit */
  for (const s of[-1, 1]) {
    b(S, .22, 2.26, .2, s * 1.4, 1.13, .08, '#2f3534');
    for (let i = 0; i < 10; i++) b(S, .1, .11, .21, s * 1.4, .15 + i * .22, .085, i % 2 ? '#1b1c1a': '#c9991f')
  }
  b(S, 3.02, .16, .22, 0, 2.24, .09, '#2f3534');
  b(S, 2.7, .05, .3, 0, .1, .1, '#2d3230');
  /* kanatlar: vurunca titreyen kısım */
  for (const s of[-1, 1]) {
    b(K, 1.27, 2.02, .1, s * .645, 1.13, .04, '#5d6664');
    for (const y of[.3, 1.96]) b(K, 1.2, .1, .14, s * .645, y, .05, '#454e4c');
    b(K, .1, 1.9, .14, s * 1.2, 1.13, .05, '#454e4c');
    for (let i = 0; i < 4; i++) b(K, .05, .05, .05, s * 1.2, .4 + i * .48, .13, '#8f9794');
    /* içeriden vurulmuş, dışa göçmüş saclar */
    for (const [x, y, w]of[[.42, .72, .3], [.8, .5, .2], [.62, .98, .16]]) {b(K, w, w * .8, .07, s * x, y, .08, '#69726f'); b(K, w * .55, w * .45, .07, s * x + .02, y, .115, '#79827e')}
    b(K, .05, .34, .06, s * .12, 1, .12, '#8f9794')
  }
  /* kapıyı tutan demir kollar ve zincir */
  for (const y of[.84, 1.24]) b(K, 2.5, .09, .07, 0, y, .16, '#7a5a2a');
  for (let i = 0; i < 9; i++) b(K, .09, .05, .04, -.36 + i * .09, 1.04 + Math.sin(i * 1.9) * .05, .21, '#9aa09e');
  b(K, .17, .2, .09, 0, .94, .24, '#a8812c');
  add0(hgGeo(S), icBoya, 0).castShadow = true;
  const g = G.tk.g = [add0(hgGeo(K), icBoya, 0)];
  /* levha */
  tkSahne.m = tkSahne.m || MS({map: ctex(cv2(512, 200, f => {
    f.fillStyle = '#d8d2c2';
    f.fillRect(0, 0, 512, 200);
    f.fillStyle = '#a81c12';
    f.fillRect(8, 8, 496, 112);
    f.textAlign = 'center';
    f.textBaseline = 'middle';
    f.fillStyle = '#f3eee0';
    f.font = '700 116px "Barlow Condensed",sans-serif';
    f.fillText('DANGER', 256, 70, 470);
    f.fillStyle = '#1b1a18';
    f.font = '700 60px "Barlow Condensed",sans-serif';
    f.fillText('ÖZEL ENFEKTE · GİRME', 256, 160, 480);
    /* pas ve kan sızıntısı */
    for (let i = 0; i < 46; i++) {f.fillStyle = i % 3 ? '#5a2a1455': '#4a060488'; f.fillRect(R() * 512, R() * 200, 1 + R() * 5, 4 + R() * 40)}
  })), roughness: .7});
  g.push(add0(new THREE.PlaneGeometry(1.7, .5).translate(TKX, 1.62, TKZ + .17), tkSahne.m, 0));
  /* uyarı lambası */
  const l = G.tk.isk = new THREE.MeshBasicMaterial({color: HGR.kapali.clone(), fog: false});
  for (const s of[-1, 1]) add0(new THREE.BoxGeometry(.16, .12, .12).translate(TKX + s * 1.4, 2.12, TKZ + .22), l, 0).receiveShadow = false
}
function tkCiz() {
  const k = G.tk;
  if (!k.g) return;
  const a = k.s * k.s * .05, x = a ? Math.sin(time * 71) * a * .5: 0, z = a ? Math.abs(Math.sin(time * 53)) * a: 0;
  for (const m of k.g) m.position.set(x, 0, z);
  k.isk.color.copy(HGR.kapali).multiplyScalar(k.i > 0 ? .35 + (time * 5 % 1 < .5 ? 1.2: 0): .35 + .25 * Math.sin(time * 1.6))
}
