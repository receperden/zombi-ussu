/* KONU: Jeneratör, pano, yatak ve görev işaretleri */
/* ---- istasyondaki noktalar: jeneratör, pano, su, yatak ---- */
const METKUL = [{x: 38.6, z: 17, r: 64, txt: 'Su doldur, iç', f() {
  let n = 0;
  for (const q of S.bag.i) if (q.k == 'water' && (q.su || 0) < 1) {q.su = 1; n++}
  S.thi = Math.min(100, S.thi + 50);
  snd('su');
  say(n ? `${n} şişe doldu, kana kana içtin.`: 'Kana kana içtin.', 2.5)
}}, {x: 3.8, z: 13, r: 78, var: () => EKG, txt: 'İş panosuna bak', f: pano},
  {x: 29.5, z: 38.8, r: 120, txt: () => S.para < 40 ? 'Uyumak 40 ₺': 'Burada uyu, 40 ₺', f: uyu}];
function pano() {
  const p = S.mt.pano && S.mt.pano.f == S.mt.sf ? S.mt.pano:
    (S.mt.pano = {f: S.mt.sf,
      L: [['cloth', 8, 10], ['metal', 12, 10], ['wood', 20, 15], ['band', 3, 3], ['hurda', 8, 10],
        ['fasulye', 3, 3], ['iplik', 15, 15], ['elek', 2, 3], ['barut', 5, 5], ['deri', 4, 4], ['vida', 20, 20],
        ['stone', 15, 15]].sort(() =>
        R() - .5).slice(0,
        3).map(([k, a, b]) => {
    const n = a + (R() * b | 0);
    return {k, n, p: Math.max(20, Math.round(fyt(k) * n * .95 / 5) * 5)}
  })});
  konAc({p: 'demir' && 'asker', ad: 'İş panosu', is: 'Şehre her gidişten sonra yeni ilanlar asılır',
    m: 'İstasyonun günlük ihtiyaçları. Malı bırak, parasını al.',
    ek: `<div class="gl">${p.L.map(o=>`<div class="${o.d?'':cnt(S.bag,o.k)>=o.n?'ok':''}" style="${o.d?'opacity:.4':''}">${icon(o.k)}${IT[o.k].n} ${o.d?'teslim edildi':Math.min(o.n,cnt(S.bag,o.k))+'/'+o.n} · <b style="color:#f0d98a">${lira(o.p)}</b></div>`).join('')}</div>`,
    d: [...p.L.filter(o => !o.d).map(o => [`${IT[o.k].n} teslim et`, () => {
    rem(S.bag, o.k, o.n);
    o.d = 1;
    ode(o.p);
    itibar(1);
    snd('parca');
    pano()
  }, cnt(S.bag, o.k) >= o.n ? 'hot': 'yok']), ['Kapat', konKapa]]})
}
async function uyu() {
  if (S.para < 40) return say('Yatak 40 ₺. Paran yetmiyor.', 2.5);
  ode(-40);
  await perdeyle('Uyuyorsun…', async() => {
    await bekle(900);
    P.hp = P.max;
    P.st = 100;
    P.tired = 0;
    S.hun = Math.max(20, S.hun - 8);
    S.thi = Math.max(20, S.thi - 8)
  });
  save();
  say('Dinlendin. Canın ve enerjin doldu.', 3)
}

/* ---- görev işaretleri ---- */
function metroIsaret() {
  if (kon || tic) return;
  for (const u of G.units) if (u.kim && !(G.blt && G.blt.u == u && time < G.blt.s)) {
    const A = acikG(u.kim), h = A.some(hazir), y = A.some(g => !GD(g.id)) || basta() && basKim() == u.kim;
    if (!h && !y) continue;
    const p = proj(u.x, u.k == 'cocuk' ? 1.45: 1.85, u.y), Y = p.y - (u.name ? 22: 4) - Math.sin(time * 3) * 3;
    if (p.x < -30 || p.y < -30 || p.x > W + 30 || p.y > H + 60) continue;
    c.fillStyle = h ? '#9ccb5a': '#d9c24a';
    c.strokeStyle = '#14110c';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(p.x, Y + 4);
    c.lineTo(p.x - 11, Y - 9);
    c.lineTo(p.x, Y - 22);
    c.lineTo(p.x + 11, Y - 9);
    c.closePath();
    c.stroke();
    c.fill();
    c.fillStyle = '#17160c';
    c.font = '700 18px "Barlow Condensed",sans-serif';
    c.fillText(h ? '✓': '!', p.x, Y - 3)
  }
  /* yakındaki eylem için küçük nokta */
  const e = !kon && !tic && metroYakin();
  if (e && e.hk != 'k') {
    const q = e.q || {x: e.o[0], z: e.o[1]}, p = proj(q.x * T, .9, q.z * T);
    c.strokeStyle = '#f1ead2';
    c.lineWidth = 2.5;
    c.beginPath();
    c.arc(p.x, p.y, 7 + Math.sin(time * 4) * 1.5, 0, 7);
    c.stroke()
  }
}
