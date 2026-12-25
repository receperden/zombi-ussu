/* KONU: AVM harita ekranı */
/* ---- AVM taktik haritası: gerçek kareden çizilir ---- */
const AVHT = {market: ['#c9a13a', 'Yiyecek ve içecek'],
  elk: ['#5fa0d8', 'Elektronik'], tip: ['#e06a5a', 'Sağlık'], giy: ['#b98ac0', 'Giyim ve çanta'],
  kiy: ['#ffd24a', 'Değerli eşya'], alet: ['#d98a45', 'Alet ve malzeme'], sil: ['#e04a3a', 'Silah ve cephane'],
  diger: ['#9ab08a', 'Diğer'], depo: ['#a89a80', 'Depo, karışık']},
  avTur = lt =>
    /mutfak|lokanta|pet/.test(lt) ? 'market':
      /elk|pc|telefon/.test(lt) ? 'elk':
        lt == 'eczane' ? 'tip':
          /giyim|canta|giysi/.test(lt) ? 'giy':
            /insaat|spor|kamp/.test(lt) ? 'alet':
              /kuyum|saat/.test(lt) ? 'kiy': /silah|guv/.test(lt) ? 'sil': lt == 'crate' ? 'depo': 'diger',
  AVF = '"Barlow Condensed",sans-serif';
/* katın alt resmi: s piksel/kare; [ox,oy] sol üst dünya karesi */
const avAln = L => L == 1 ? [0, 0, 250, 181]: [AVX - 9, AVY[L] - 8, AW + 18, AH + 16], avBas = [];
function avTaban(g, L, s, ax, ay, aw, ah, cat = 0, seed = 5) {
  const rn = TOH(seed),
    F = (c, x, y, w, h) => {g.fillStyle = c; g.fillRect((x - ax) * s, (y - ay) * s, w * s, h * s)}, Bx = AVX,
    By = AVY[L];
  F('#14140f', ax, ay, aw, ah);
  if (L == 1) {
    F('#2a2d20', 0, 0, 250, 181);
    for (let i = 0; i < 2600; i++) {
      const x = rn() * 250, y = rn() * 180;
      if (avYes(x, y)) F(rn() < .5 ? '#31351f': '#23261b', x, y, .6 + rn() * 2, .6 + rn() * 2)
    }
    for (const [x, y, w, h]of AVK2) F('#47443c', x, y, w, h);
    for (const [x, y, w, h]of AVA) F('#322f2b', x, y, w, h);
    for (let i = 0; i < 1500; i++) {
      const x = rn() * 250, y = rn() * 180;
      if (!avYes(x, y)) F(rn() < .6 ? '#2a2824': '#3b3833', x, y, .4 + rn() * 1.8, .2 + rn() * .8)
    }
    const c = '#a59c86';
    for (let x = 0; x < 250; x += 5) F('#8d6f35', x, 171.4, 3, .2);
    for (const y of[31.4, 133.4]) for (let x = 40; x < 211; x += 4) F(c, x, y, 2, .18);
    for (const x of[34.4, 215.4]) for (let y = 38; y < 128; y += 4) F(c, x, y, .18, 2);
    for (const [x0, x1]of[[46.5, 113.5], [136.5, 205.5]])
      for (const y of[140.2, 148.2, 151.7, 159.7]) for (let x = x0; x <= x1; x += 3) F('#6d6757', x, y, .14, 3.9);
    for (const x of[3.2, 12.2, 15.7, 23.4, 222.2, 231.2, 234.7, 242.4])
      for (let y = 44.5; y <= 121.5; y += 3) F('#6d6757', x, y, 4.2, .14);
    for (let i = 0; i < 14; i++) F(c, 118 + i * .95, 130.4, .5, 2.2), F(c, 118 + i * .95, 32.6, .5, 2);
    for (const [x, y, w, h, d]of AVRAMP) {
      F('#1d1b18', x, y, w, h);
      for (let i = 0; i < 4; i++) F('#d98a45', x + .4, y + i + .4, w - .8, .16)
    }
    F('#c4b89c', Bx - .2, By - .2, AW + .4, AH + .4)
  } else F('#0f0f0c', Bx - 1, By - 1, AW + 2, AH + 2);
  const {g: q, od, no} = avOd[L];
  if (cat) {
    /* tepeden çatı */
    F('#c4b89c', Bx - .4, By - .4, AW + .8, AH + .8);
    F('#55524a', Bx + .5, By + .5, AW - 1, AH - 1);
    for (let i = 0; i < 900; i++)
      F(rn() < .6 ? '#4b4841': '#605d54', Bx + 1 + rn() * (AW - 6), By + 1 + rn() * (AH - 3), .5 + rn() * 4,
        .3 + rn() * 1.6);
    for (let x = 9; x < AW; x += 9) F('#3f3c36', Bx + x, By + .5, .14, AH - 1);
    for (let y = 9; y < AH; y += 9) F('#3f3c36', Bx + .5, By + y, AW - 1, .14);
    F('#2a2824', Bx + 66.6, By + 29, 28.8, 23.4);
    F('#c4b89c', Bx + 67.2, By + 29.6, 27.6, 22.2);
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 5; j++)
        F((i + j) % 4 ? '#4f8391': '#3c6470', Bx + 68 + i * 3.3, By + 30.4 + j * 4.2, 2.9, 3.8);
    for (const [x, y, w, h]of[[31, 9, 40, 2], [92, 9, 40, 2], [31, 68, 40, 2], [92, 68, 40, 2], [8, 30, 2, 26],
      [150, 28, 2, 26]])
      F('#26241f', Bx + x + .4, By + y + .4, w, h), F('#8b867a', Bx + x, By + y, w, h);
    for (let i = 0; i < 34; i++) {
      const x = 6 + rn() * (AW - 16), y = 4 + rn() * (AH - 10);
      if (x > 60 && x < 100 && y > 24 && y < 56) continue;
      const w = 2 + rn() * 3;
      F('#26241f', Bx + x + .4, By + y + .4, w, 2.4);
      F('#a39d8e', Bx + x, By + y, w, 2.4);
      for (let k = .4; k < w - .4; k += .6) F('#5d5a52', Bx + x + k, By + y + .4, .25, 1.6)
    }
    for (const [x, y]of doorCells(avB.A1)) F('#ffb04a', x, y, 1.1, 1.1)
  }
  if (!cat) for (let y = 0; y < AH; y++) for (let x = 0; x < AW; x++) {
    const c = q[y][x], o = od[no[y * AW + x]], X = Bx + x, Y = By + y;
    let r = '#4c4840';
    if (o) {
      r = o.no ? '#5d5648':
        o.k == 'servis' ? '#3a3227':
          o.k == 'merdiven' ? '#5a4a2a':
            o.k == 'asansor' ? '#3f4a4e':
              o.ar || o.k == 'depo' ? '#433c30':
                o.k == 'teknik' ? '#3f3a33':
                  o.k == 'otopark' ? '#383631':
                    /salonS|fuaye/.test(o.k) ? '#4a3535':
                      o.k == 'wc' ? '#46504f': /ofis|personel/.test(o.k) ? '#4a4a3d': '#544f45'
    }
    if (c == '~') r = '#0a0a08';
    F(r, X, Y, 1.04, 1.04);
    if (o && o.k == 'servis' && (x + y) % 3 == 0) F('#7a5a2c', X + .2, Y + .42, .6, .16)
  }
  if (!cat) {
    for (const o of od) if (o.no) {
      const [cr, cg, cb] = [1, 3, 5].map(i => parseInt(o.renk.slice(i, i + 2), 16));
      F(`rgba(${cr},${cg},${cb},.34)`, Bx + o.x, By + o.y, o.w, o.h)
    }
    for (let i = 0; i < 1500; i++) {
      const x = rn() * AW, y = rn() * AH;
      F(rn() < .6 ? '#00000026': '#ffffff0c', Bx + x, By + y, .3 + rn() * 1.9, .2 + rn() * .9)
    }
    for (let y = 0; y < AH; y++) for (let x = 0; x < AW; x++) {
      const c = q[y][x], X = Bx + x, Y = By + y;
      if (c == '#') {F('#0c0b09', X - .08, Y - .08, 1.16, 1.16)} else if (!'.+:~^=Phoi'.includes(c)) {
        const y2 = 'sc'.includes(c);
        F('#1f1c17', X + .06, Y + .06, .9, .9);
        F(y2 ? '#7d5a4a': 'KV$p'.includes(c) ? '#a88f5f': 'DB'.includes(c) ? '#8a6f48': '#8c8168', X + .13, Y + .13,
          .76, .76)
      } else if (c == 'P') F('#5a7a3f', X + .2, Y + .2, .6, .6)
    }
    for (let y = 0; y < AH; y++) for (let x = 0; x < AW; x++) {
      const c = q[y][x], X = Bx + x, Y = By + y;
      if (c == '#') F('#d2c7ad', X + .04, Y + .04, .94, .94);
        else if (c == '+' && avB['A' + L].kpb.has(x + ',' + y))
          F('#8f2f24', X + .04, Y + .04, .94, .94), F('#e0604a', X + .3, Y + .3, .4, .4);
        else if (c == '=') F('#7fb0bd', X, Y + .0, 1, 1), F('#2a3c42', X + .3, Y + .3, .4, .4);
          else if (c == ':' || c == '+')
            F('#e08a32', X + .05, Y + .05, .9, .9), c == ':' && F('#8a5420', X + .25, Y + .25, .5, .5)
    }
    const b = avB['A' + L];
    if (b) for (const [x, y]of doorCells(b)) F('#ffb04a', x, y, 1.02, 1.02);
    /* merdivenler, yürüyen merdivenler, asansörler */
    const mrd = (x, y, w, h, c, ok) => {
      F('#171510', Bx + x, By + y, w, h);
      for (let i = 0; i < h / .45; i++) F(c, Bx + x + .1, By + y + i * .45, w - .2, .24)
    };
    for (const [x, k]of[[26, 5], [131, 5], [26, 65], [131, 65]]) {
      if (L) mrd(x, k, 2, 3, '#f0c040');
      if (L < 2) mrd(x + 3, k, 2, 3, '#d9a040')
    }
    if (L < 2) for (const x of[66, 93]) mrd(x, 38, 3, 5, '#f0c040');
    if (L) for (const [x, y, ok]of[[73, L == 1 ? 32: 31, 1], [75, L == 1 ? 32: 31, 0], [85, 37, 0], [87, 37, 1]]) {
      mrd(x, y, 2, 12, ok ? '#7fc0d0': '#6a4038');
      if (!ok) {
        g.strokeStyle = '#e04a3a';
        g.lineWidth = s * .28;
        g.beginPath();
        g.moveTo((Bx + x - ax + .2) * s, (By + y - ay + 4) * s);
        g.lineTo((Bx + x - ax + 1.8) * s, (By + y - ay + 8) * s);
        g.moveTo((Bx + x - ax + 1.8) * s, (By + y - ay + 4) * s);
        g.lineTo((Bx + x - ax + .2) * s, (By + y - ay + 8) * s);
        g.stroke()
      }
    }
    if (L) {
      g.beginPath();
      g.arc((Bx + 81 - ax) * s, (By + 41 - ay) * s, 3.7 * s, 0, 7);
      g.fillStyle = L == 1 ? '#8d8570': '#38352c';
      g.fill();
      g.beginPath();
      g.arc((Bx + 81 - ax) * s, (By + 41 - ay) * s, 2.9 * s, 0, 7);
      g.fillStyle = L == 1 ? '#36565a': '#1a2628';
      g.fill()
    }
    for (const [x, y]of[[21, 6], [137, 71]]) {
      F('#5b6a70', Bx + x, By + y, 4, 4);
      g.strokeStyle = '#cfd8da';
      g.lineWidth = s * .14;
      g.strokeRect((Bx + x - ax + .3) * s, (By + y - ay + .3) * s, 3.4 * s, 3.4 * s);
      g.beginPath();
      g.moveTo((Bx + x - ax + .3) * s, (By + y - ay + .3) * s);
      g.lineTo((Bx + x - ax + 3.7) * s, (By + y - ay + 3.7) * s);
      g.moveTo((Bx + x - ax + 3.7) * s, (By + y - ay + .3) * s);
      g.lineTo((Bx + x - ax + .3) * s, (By + y - ay + 3.7) * s);
      g.stroke()
    }
  }
  if (L == 1) for (const b of avDis) {
    F('#0c0b09', b.x - .3, b.y - .3, b.w + .6, b.h + .6);
    F('#d2c7ad', b.x, b.y, b.w, b.h);
    F(b.in ? '#4d463a': '#2a2620', b.x + .8, b.y + .8, b.w - 1.6, b.h - 1.6);
    const I = PLAN[b.id] && G.ic && G.ic[b.id];
    if (I) for (let y = 1; y < b.h - 1; y++) for (let x = 1; x < b.w - 1; x++) {
      const c = I.g[y * b.w + x];
      if (c == '#') F('#d2c7ad', b.x + x, b.y + y, 1, 1);
        else if (!'.+:'.includes(c)) F('#8a6f48', b.x + x + .1, b.y + y + .1, .8, .8)
    }
    for (const [x, y]of doorCells(b)) F('#ffb04a', x, y, 1, 1)
  }
  /* araçlar, ağaçlar */
  if (G.avm) {
    for (const e of G.cells) {
      if (!e || e.of || e.x < ax || e.y < ay || e.x >= ax + aw || e.y >= ay + ah) continue;
      if (e.t == 'tree') {
        for (const [r, c]of[[1.15, '#1c2414'], [.95, '#3d4d28'], [.5, '#4d6032']]) {
          g.fillStyle = c;
          g.beginPath();
          g.arc((e.x + .5 - ax) * s, (e.y + .5 - ay) * s, r * s, 0, 7);
          g.fill()
        }
      }
        else if (e.t == 'bush') F('#46552c', e.x + .1, e.y + .1, .8, .8);
          else if (e.t == 'rock' || e.t == 'ore') F('#77736a', e.x + .1, e.y + .1, .8, .8)
    }
    const ar = (x, z, r, L, W, c) => {
      g.save();
      g.translate((x - ax) * s, (z - ay) * s);
      g.rotate(-r);
      g.fillStyle = '#0b0a08';
      g.fillRect(-W / 2 * s - 1, -L / 2 * s - 1, W * s + 2, L * s + 2);
      g.fillStyle = c;
      g.fillRect(-W / 2 * s, -L / 2 * s, W * s, L * s);
      g.fillStyle = '#1c2326';
      g.fillRect(-W * .4 * s, -L * .18 * s, W * .8 * s, L * .12 * s);
      g.fillRect(-W * .4 * s, L * .2 * s, W * .8 * s, L * .1 * s);
      g.restore()
    }, RC = ['#6a4a3e', '#7a7568', '#4a5a62', '#8a7d62', '#5a5f50', '#3d4146'];
    for (const e of G.cells)
      if (e && e.t == 'car' && !e.of && e.x > ax && e.y > ay && e.x < ax + aw && e.y < ay + ah)
        ar(e.x + .5, e.y + .5, e.dir || 0, 3.2, 1.5, RC[e.v * 6 | 0]);
    for (const v of G.veh)
      if (v.x > ax && v.z > ay && v.x < ax + aw && v.z < ay + ah)
        v.k == 'blok' ? ar(v.x, v.z, v.ry + 1.57, 2, .5, '#a8a08c'):
          ar(v.x, v.z, v.ry, v.k == 'bus' ? 9: 6, 2.2, v.k == 'bus' ? '#8a7a45': v.k == 'kont' ? '#7a4a38': '#66706a')
  }
  /* ızgara */
  g.strokeStyle = '#e9e0c014';
  g.lineWidth = 1;
  g.beginPath();
  const ox = L == 1 && aw > 200 ? 0: Bx, oy = L == 1 && aw > 200 ? 0: By;
  for (let x = ox; x <= ax + aw; x += 10) {g.moveTo((x - ax) * s, 0); g.lineTo((x - ax) * s, ah * s)}
  for (let y = oy; y <= ay + ah; y += 10) {g.moveTo(0, (y - ay) * s); g.lineTo(aw * s, (y - ay) * s)}
  g.stroke()
}
/* canlı yazılar: X,Y dünya karesini ekrana çevirir, z piksel/kare */
function avYazi(q, L, X, Y, z, tam, dis, aln) {
  const Bx = AVX, By = AVY[L], yz = (t, x, y, s, c, k = 700, hz = 'center') => {
    q.font = `${k} ${s}px ${AVF}`;
    if (window.__yk) {
      const m = q.getTransform(), w = q.measureText(t).width / 2, h = s * .36,
        P = [[x - w, y - h], [x + w, y + h]].map(([a, b]) => [m.a * a + m.c * b + m.e, m.b * a + m.d * b + m.f]);
      window.__yk.push([t, L, Math.min(P[0][0], P[1][0]), Math.min(P[0][1], P[1][1]), Math.max(P[0][0], P[1][0]),
        Math.max(P[0][1], P[1][1])])
    }
    q.textAlign = hz;
    q.textBaseline = 'middle';
    q.lineJoin = 'round';
    q.lineWidth = s * .28;
    q.strokeStyle = '#0c0b08e8';
    q.strokeText(t, x, y);
    q.fillStyle = c;
    q.fillText(t, x, y)
  }, olc = (t, s, k = 700) => {q.font = `${k} ${s}px ${AVF}`; return q.measureText(t).width};
  const kutular = [],
    bos = (x, y, w, h) => !kutular.some(([a, b, c, d]) => x < a + c && x + w > a && y < b + d && y + h > b),
    dol = (x, y, w, h) => kutular.push([x, y, w, h]);
  for (const o of dis ? []: avOd[L].od) {
    if (!o.no) continue;
    const cx = X(Bx + o.x + o.w / 2), W = o.w * z, H = o.h * z;
    let cy = Y(By + o.y + o.h / 2);
    const no = String(o.no).padStart(2, '0');
    /* sığan en büyük yazı: ad bir, iki ya da üç satır */
    const k = o.ad.split(' ');
    let en = null;
    for (let n = 1; n <= k.length; n++) {
      const L2 = n == 1 ? [o.ad]: n >= k.length ? k: [k.slice(0, k.length - 1).join(' '), k[k.length - 1]];
      const m = Math.max(...L2.map(t => olc(t, 20))) / 20,
        s = Math.min(W * .96 / m, H * .66 / (L2.length + 1.15), z * 2.6, tam ? 46: 30);
      if (!en || s > en.s + .3) en = {s, L2}
    }
    const s = en.s;
    if (s < 5.5) {
      if (z * 2 > 9) {
        const t = Math.min(16, z * 2.4);
        yz(no, cx, cy, t, '#ffd07a');
        dol(cx - t, cy - t / 2, t * 2, t)
      }
      continue
    }
    const T0 = cy - (en.L2.length * s + s * 1.1) / 2, bw = Math.max(olc(no, s * 1.05) + s * .6, s * 1.7);
    q.fillStyle = '#d9822b';
    q.fillRect(cx - bw / 2, T0 - s * .1, bw, s * 1.15);
    q.fillStyle = '#17130c';
    q.font = `700 ${s*1.05}px ${AVF}`;
    q.textAlign = 'center';
    q.textBaseline = 'middle';
    q.fillText(no, cx, T0 + s * .52);
    const [tc] = AVHT[avTur(o.lt)];
    for (let i = 0; i < o.deg; i++) {
      q.fillStyle = tc;
      q.beginPath();
      q.arc(cx + bw / 2 + s * .42 + i * s * .62, T0 + s * .5, s * .22, 0, 7);
      q.fill();
      q.strokeStyle = '#0c0b08';
      q.lineWidth = 1;
      q.stroke()
    }
    en.L2.forEach((t, i) => yz(t, cx, T0 + s * (1.65 + i), s, '#f4ecd6'));
    dol(cx - W / 2, T0 - 2, W, s * (en.L2.length + 1.4))
  }
  /* diğer odalar */
  for (const o of dis ? []: avOd[L].od) {
    if (o.no || /koridor|otopark/.test(o.k) || o.ar) continue;
    const cx = X(Bx + (o.k == 'servis' && L == 1 && o.w > 90 ? 48: o.x + o.w / 2)), cy = Y(By + o.y + o.h / 2);
    if (o.k == 'merdiven') {
      const s = clamp(z * 1.5, 7, 17);
      if (z > 3) yz('YANGIN', cx, cy + z * 1.6, s, '#f0c040'), yz('MERD.', cx, cy + z * 1.6 + s, s, '#f0c040');
      continue
    }
    if (o.k == 'asansor') {
      if (avOd[L].od.find(q => q.k == o.k && q.x == o.x) != o) continue;
      const s = clamp(z * 1.2, 7, 15);
      if (z > 3.4) yz('YÜK AS.', cx, cy, s, '#dfe8ea');
      continue
    }
    const D = o.h > o.w * 2.2, uz = (D ? o.h: o.w) * z * .94, kl = D ? o.ad.split(' '): null;
    const L2 = o.w * z < olc(o.ad, 11) && !D ? o.ad.split(' '): [o.ad];
    let s = Math.min(16, z * 1.9, uz / (Math.max(...L2.map(t => olc(t, 20))) / 20),
      (D ? o.w: o.h) * z * .8 / L2.length);
    if (s < 6.5) continue;
    q.save();
    q.translate(cx, cy);
    if (D) q.rotate(-Math.PI / 2);
    L2.forEach((t, i) =>
      yz(t, 0, (i - (L2.length - 1) / 2) * s, s, o.k == 'servis' ? '#d9a860': o.risk ? '#ffb0a0': '#cfc6ae', 600));
    q.restore();
    if (o.risk) {
      const u = clamp(z * 1.5, 7, 16), x = cx, y = cy - s * .9 * L2.length - u * .5;
      if ((D ? o.w: o.h) * z > s * L2.length + u * 2.2) {
        q.fillStyle = '#e04a3a';
        q.strokeStyle = '#0c0b08';
        q.lineWidth = 1.5;
        q.beginPath();
        q.moveTo(x, y - u * .7);
        q.lineTo(x + u * .75, y + u * .55);
        q.lineTo(x - u * .75, y + u * .55);
        q.closePath();
        q.fill();
        q.stroke();
        yz('!', x, y + u * .08, u, '#fff')
      }
    }
  }
  const b = clamp(z * 3, 11, 30);
  if (dis) {
    yz('ALIŞVERİŞ MERKEZİ', X(Bx + 81), Y(By + 60), z * 5, '#fff3d0');
    yz('Atriyum ışıklığı', X(Bx + 81), Y(By + 41), z * 2, '#fff3d0', 600)
  } else if (L == 1) {
    yz('KUZEY ANA GİRİŞ', X(Bx + 81), Y(By + 11), b * .7, '#ffb04a');
    yz('GÜNEY ANA GİRİŞ', X(Bx + 81), Y(By + 69), b * .7, '#ffb04a');
    yz('MERKEZ ATRİYUM', X(Bx + 81), Y(By + 30.4), b * .8, '#fff3d0');
    yz('Danışma', X(Bx + 81), Y(By + 52), b * .5, '#e0d6bc', 600)
  }
  if (L == 2) {
    yz('ATRİYUM BOŞLUĞU', X(Bx + 81), Y(By + 34), b * .72, '#fff3d0');
    yz('1. kat görünür', X(Bx + 81), Y(By + 47), b * .5, '#a8a08a', 600);
  }
  if (L == 0) {
    for (const [x, y]of[[80, 25], [80, 55]]) yz('KAPALI OTOPARK', X(Bx + x), Y(By + y), b * .9, '#fff3d0')
  }
  if (L && !dis)
    for (const y of[24.3, 55.9])
      for (const x of[48, 115]) yz('ANA KORİDOR', X(Bx + x), Y(By + y), b * .46, '#a89f88', 600);
  /* geçiş işaretleri */
  const ok = (x, y, t, c) => {
    const s = clamp(z * 1.7, 8, 17);
    if (z < 2.6 || dis) return;
    const w = olc(t, s) + s * .7;
    window.__yk && window.__yk.push([t, L, x - w / 2, y - s * .6, x + w / 2, y + s * .6]);
    q.fillStyle = '#14130ee0';
    q.fillRect(x - w / 2, y - s * .6, w, s * 1.2);
    q.strokeStyle = c;
    q.lineWidth = 1.2;
    q.strokeRect(x - w / 2, y - s * .6, w, s * 1.2);
    q.fillStyle = c;
    q.font = `700 ${s}px ${AVF}`;
    q.textAlign = 'center';
    q.textBaseline = 'middle';
    q.fillText(t, x, y)
  };
  for (const g of AVG) if (g.L == L && g.L2 != L) {
    const x = X(Bx + (g.t[0] + g.t[2]) / 2), y0 = (g.t[1] + g.t[3]) / 2;
    const yn = /ang/.test(g.k) && L == 1 && g.L2 > 1 ? -1: 0, sy = clamp(z * 1.7, 8, 17);
    ok(x + (/ang/.test(g.k) && L == 1 ? (g.L2 > 1 ? 1.5 * z: -1.5 * z): aln && /ampa/.test(g.k) ? 5 * z: 0),
      aln && /ampa/.test(g.k) ? clamp(Y(By + y0), Y(aln[1]) + sy, Y(aln[1] + aln[3]) - sy):
        Y(By + y0 + (/ampa/.test(g.k) ? 0: .75)) + yn * sy * 1.25,
      g.L2 > L ? '▲ ' + (g.L2 == 0 ? '-1': g.L2): '▼ ' + (g.L2 == 0 ? '-1': g.L2), g.L2 > L ? '#8fe07a': '#ffc04a')
  }
  if (L == 1 && (dis || !tam)) {
    for (const [t, x, y]of[['Güney otoparkı', 80, 151], ['Güney otoparkı', 171, 151], ['Batı otoparkı', 15, 100],
      ['Doğu otoparkı', 234, 100], ['Yükleme alanı', 60, 28], ['Çöp alanı', 169, 16], ['Güney caddesi', 62, 171.5],
      ['Kuzey servis yolu', 168, 31.5], ['Servis yolu', 34.5, 110], ['Servis yolu', 215.5, 62]]) {
      const D = /^Servis/.test(t);
      q.save();
      q.translate(X(x), Y(y));
      if (D) q.rotate(-Math.PI / 2);
      yz(t.toLocaleUpperCase('tr'), 0, 0, clamp(z * (/otopark/.test(t) ? 3.4: 2.1), 8, tam ? 44: 30), '#efe6cc');
      q.restore()
    }
    for (const b2 of avDis) yz(b2.n, X(b2.x + b2.w / 2), Y(b2.y + b2.h / 2), clamp(z * 1.9, 8, 18), '#f4ecd6');
    for (const [t, x, y]of[['GİRİŞ', 125, 122.6], ['GİRİŞ', 125, 38.4], ['YEMEK KATI GİRİŞİ', 208.5, 71],
      ['MARKET GİRİŞİ', 41.5, 82], ['YÜKLEME', 53, 38.6], ['SERVİS', 208, 118], ['OTOPARK RAMPASI', 87, 127],
      ['OTOPARK RAMPASI', 161, 33.6]]) {
      const s = clamp(z * 1.7, 7, 16), dk = x < 43 || x > 206;
      q.save();
      q.translate(X(x), Y(y));
      if (dk) q.rotate(-Math.PI / 2);
      yz(t, 0, 0, s, '#ffb04a');
      q.restore()
    }
    const E = G.exits || AVEX.map(([n, x, y]) => ({n, x: x * T, y: y * T, on: tam}));
    for (const e of E) {
      const x = X(clamp(e.x / T, 3, 247)), y = Y(clamp(e.y / T, 4, 176)), r = clamp(z * 6, 16, 44);
      if (e.on || tam) {
        const g = q.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, '#62ff4ac0');
        g.addColorStop(1, '#62ff4a00');
        q.fillStyle = g;
        q.beginPath();
        q.arc(x, y, r, 0, 7);
        q.fill()
      }
      const s = clamp(z * 2.3, 10, tam ? 26: 19), t = tam ? 'ÇIKIŞ: ' + e.n: e.on ? 'METRO': 'Kapalı',
        w = olc(t, s) / 2 + 4;
      yz(t,
        tam ? (e.x / T < 9 ? x + w: e.x / T > 240 ? x - w: x): x + (e.x / T < 9 ? w * .7: e.x / T > 240 ? -w * .7: 0),
        y + (tam ? s * 1.5: 0), s, e.on || tam ? '#dcffd2': '#a9a79a')
    }
  }
  /* ızgara harfleri */
  const [ax, ay, aw, ah] = aln || avAln(L), s = clamp(z * 1.8, 9, tam ? 26: 16),
    ox = L == 1 && !aln ? 0: Bx, oy = L == 1 && !aln ? 0: By, nx = L == 1 && !aln ? 25: 16,
    ny = L == 1 && !aln ? 18: 8;
  if (z > 1.8 || tam) {
    for (let i = 0; i < nx; i++) {
      const x = X(ox + i * 10 + 5);
      yz(String.fromCharCode(65 + i), x, Y(ay) + s * .8, s, '#c9b98a', 600);
      if (tam) yz(String.fromCharCode(65 + i), x, Y(ay + ah) - s * .8, s, '#c9b98a', 600)
    }
    for (let i = 0; i < ny; i++) {
      const y = Y(oy + i * 10 + 5);
      yz(String(i + 1), X(ax) + s * .8, y, s, '#c9b98a', 600);
      if (tam) yz(String(i + 1), X(ax + aw) - s * .8, y, s, '#c9b98a', 600)
    }
  }
}
function avPusula(q, x, y, r) {
  q.save();
  q.translate(x, y);
  q.fillStyle = '#14130ed8';
  q.strokeStyle = '#c9b98a';
  q.lineWidth = r * .05;
  q.beginPath();
  q.arc(0, 0, r, 0, 7);
  q.fill();
  q.stroke();
  for (let i = 0; i < 4; i++) {
    q.rotate(Math.PI / 2);
    q.fillStyle = '#8f8566';
    q.beginPath();
    q.moveTo(0, -r * .72);
    q.lineTo(r * .14, 0);
    q.lineTo(-r * .14, 0);
    q.fill()
  }
  q.fillStyle = '#e08a32';
  q.beginPath();
  q.moveTo(0, -r * .76);
  q.lineTo(r * .17, 0);
  q.lineTo(-r * .17, 0);
  q.fill();
  q.fillStyle = '#f4ecd6';
  q.font = `700 ${r*.42}px ${AVF}`;
  q.textAlign = 'center';
  q.textBaseline = 'middle';
  q.fillText('K', 0, -r * 1.24);
  q.restore()
}
let avHL = 1;
function avmMap(L) {
  if (paused && !hm) return;
  const yeni = !hm;
  if (yeni) {
    snd('harita');
    paused = true;
    calm0();
    stick.x = stick.y = 0;
    for (const k in keys) keys[k] = 0;
    $('mapv').hidden = false;
    $('mapl').hidden = true
  }
  avHL = L ?? avKt(P.y / T);
  const [ax, ay, aw, ah] = avAln(avHL);
  if (!avBas[avHL] || avBas[avHL].g != G) {
    const c = document.createElement('canvas'), s = phone ? 8: avHL == 1 ? 11: 13;
    c.width = aw * s;
    c.height = ah * s;
    avTaban(c.getContext('2d'), avHL, s, ax, ay, aw, ah);
    avBas[avHL] = {c, s, g: G}
  }
  HW = aw;
  HH = ah;
  let mk = $('mapk');
  if (!mk) {
    mk = document.createElement('div');
    mk.id = 'mapk';
    $('mapv').append(mk);
    const g = document.createElement('div');
    g.id = 'mapg';
    g.hidden = true;
    $('mapv').append(g);
    const st = document.createElement('style');
    st.textContent = '#mapg{position:absolute;right:max(12px,env(safe-area-inset-right));bottom:max(12px,env(safe-area-inset-bottom));max-height:calc(100% - 84px);overflow:auto;background:#14150ff2;color:#e9e4d2;border-radius:4px;padding:10px 14px;font-size:15px;line-height:1.35;display:grid;grid-template-columns:auto 1fr;gap:3px 10px;align-items:center}#mapg[hidden]{display:none}#mapg i{width:15px;height:15px;border-radius:50%;justify-self:center}#mapg b{justify-self:center;font-weight:700}#mapg p{grid-column:1/3;margin:3px 0 0;color:#b9b5a0}';
    document.head.append(st);
    g.innerHTML = Object.values(AVHT).map(([c, n]) => `<i style="background:${c}"></i><span>${n}</span>`).join('') +
      '<p>Nokta sayısı arttıkça ganimet değerlenir</p><b style="color:#8fe07a">▲ 2</b><span>Yukarı çıkan merdiven</span><b style="color:#ffc04a">▼ -1</b><span>Aşağı inen merdiven</span><b style="color:#e04a3a">✕</b><span>Çökmüş yürüyen merdiven</span><i style="background:#e08a32;border-radius:2px"></i><span>Kapı ve giriş</span><i style="background:#7fb0bd;border-radius:2px"></i><span>Camekân</span><i style="background:#7a5a2c;border-radius:2px"></i><span>Servis koridoru</span><b style="color:#e04a3a">▲</b><span>Tehlikeli ama değerli bölge</span><i style="background:#62ff4a"></i><span>Açık çıkış</span>'
  }
  mk.hidden = false;
  mk.innerHTML = [2, 1, 0].map(k => `<button data-k="${k}" aria-pressed="${k==avHL}">${AVK[k]}</button>`).join('') +
    `<button data-k="l" aria-pressed="${!$('mapg').hidden}">İşaretler</button>`;
  for (const b of mk.children) b.onclick = () => {
    if (b.dataset.k == 'l') {
      $('mapg').hidden = !$('mapg').hidden;
      b.setAttribute('aria-pressed', !$('mapg').hidden)
    } else avmMap(+b.dataset.k)
  };
  const bu = avKt(P.y / T) == avHL;
  hm = {p: new Map, z: 0, cx: bu ? P.x / T - ax: aw / 2, cy: bu ? P.y / T - ay: ah / 2, w: 1, h: 1};
  hSize();
  const m = Math.min(hm.w / HW, hm.h / HH);
  hm.z = Math.max(m, avHL == 1 && hm.w < 1100 ? m * 1.5: m);
  hDraw();
  if (yeni) $('mapx').focus({preventScroll: true})
}
function avmDraw() {
  const {w, h, z, d} = hm, q = $('mapc').getContext('2d'), fx = w / 2 / z, fy = h / 2 / z, [ax, ay] = avAln(avHL),
    B = avBas[avHL];
  hm.cx = fx * 2 >= HW ? HW / 2: clamp(hm.cx, fx, HW - fx);
  hm.cy = fy * 2 >= HH ? HH / 2: clamp(hm.cy, fy, HH - fy);
  const X = x => (x - ax - hm.cx) * z + w / 2, Y = y => (y - ay - hm.cy) * z + h / 2;
  q.setTransform(d, 0, 0, d, 0, 0);
  q.fillStyle = '#0b0c0a';
  q.fillRect(0, 0, w, h);
  q.imageSmoothingQuality = 'high';
  q.drawImage(B.c, X(ax), Y(ay), HW * z, HH * z);
  avYazi(q, avHL, X, Y, z);
  avPusula(q, w - (w < 900 ? 44: 56), h - (w < 900 ? 42: 56), w < 900 ? 24: 32);
  if (avKt(P.y / T) == avHL) {
    const px = X(P.x / T), py = Y(P.y / T), a = Math.atan2(Math.sin(P.va || 0), -Math.cos(P.va || 0)),
      r = clamp(z * 1.6, 10, 16);
    q.save();
    q.translate(px, py);
    q.fillStyle = '#ffd13b40';
    q.beginPath();
    q.arc(0, 0, r * 1.7, 0, 7);
    q.fill();
    q.rotate(a);
    q.fillStyle = '#ffd13b';
    q.strokeStyle = '#14150f';
    q.lineWidth = 2.5;
    q.beginPath();
    q.moveTo(0, -r);
    q.lineTo(r * .75, r * .8);
    q.lineTo(0, r * .42);
    q.lineTo(-r * .75, r * .8);
    q.closePath();
    q.stroke();
    q.fill();
    q.restore()
  }
}
