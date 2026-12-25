/* KONU: AVM'de açılıp kapanan kapılar */
/* Kapıların hemen hepsi hep açıktır; kat başına yalnız AVKS kadarı kapalı başlar, elle açılıp kapanır.
   Kapalıyken yolu, görüşü ve mermiyi keser. Silahlılar kendi açar, peşindeki zombi vura vura kırar.
   Yol haritası kapıyı hep geçilir sayar (kap), böylece açıp kapamak haritayı yeniden hesaplatmaz */
const AVKS = 2, AVKCAN = 90, AVKM = [];
/* hangi kapılar: arka oda kapıları, iki yanı boş, birbirinden uzak; her gelişte aynı */
function avKapSec(L, g, od, kpb) {
  const rn = TOH(911 + L * 37), A = [], sec = [],
    oda = (x, y) => od.find(o => x >= o.x && x < o.x + o.w && y >= o.y && y < o.y + o.h),
    arka = o => o && (o.ar || /^(depo|personel|teknik|ofis|mutfak)$/.test(o.k)) && o.w * o.h >= 24;
  for (let y = 2; y < AH - 2; y++) for (let x = 2; x < AW - 2; x++) {
    if (g[y][x] != '+' || kpb.some(k => k.x == x && k.y == y)) continue;
    const h = g[y][x - 1] == '#' && g[y][x + 1] == '#', [a, b] = h ? [0, 1]: [1, 0];
    if (!h && !(g[y - 1][x] == '#' && g[y + 1][x] == '#')) continue;
    if (g[y + b][x + a] != '.' || g[y - b][x - a] != '.') continue;
    if (arka(oda(x + a, y + b)) != arka(oda(x - a, y - b))) A.push({x, y, h, r: rn()})
  }
  A.sort((p, q) => p.r - q.r);
  for (const k of A) if (sec.length < AVKS && sec.every(q => Math.hypot(q.x - k.x, q.y - k.y) > 35)) sec.push(k);
  return sec
}
function avKapKur() {
  G.kpl = [];
  for (const L of[0, 1, 2]) for (const {x, y, h}of avOd[L].akp) {
    const X = AVX + x, Y = AVY[L] + y;
    if (at(X, Y)) continue;
    const k = {x: X, y: Y, h, t: 'avkapi', ac: 0, o: 0, hp: AVKCAN, sal: 0};
    k.e = {x: X, y: Y, t: 'brick', nat: 1, sk: 1, v: .5, kap: k};
    G.kpl.push(k);
    G.cells[Y * G.w + X] = k.e
  }
}
/* kanat: menteşesi başlangıç noktasında, duvarlarla birlikte alçalan tek parça */
function avKapCiz(b, gr) {
  for (let i = AVKM.length; i--;) if (AVKM[i].L == b.kt || !G.avm) AVKM.splice(i, 1);
  for (const {x, y, h}of avOd[b.kt].akp) {
    const l = [], C = [b.x + x + .5, b.y + y + .5, h ? 0: 1],
      kt = (w, y0, y1, d, px, pz, c) => {
      for (const [p, q]of y0 < ALC && y1 > ALC ? [[y0, ALC], [ALC, y1]]: [[y0, y1]])
        l.push([new THREE.BoxGeometry(w, q - p, d), new THREE.Matrix4().makeTranslation(px, (p + q) / 2, pz), hx(c)])
    };
    kt(.84, .1, 2.08, .07, .42, 0, '#4f6a78');
    for (const s of[-1, 1]) {
      kt(.74, .14, .42, .012, .42, s * .04, '#8d9698');
      kt(.5, 1.02, 1.08, .05, .46, s * .06, '#c9b98a')
    }
    kt(.3, 1.45, 1.85, .078, .42, 0, '#1b2326');
    const g = birles(l), n = g.attributes.position.count, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) a.set(C, i * 3);
    g.setAttribute('aC', new THREE.BufferAttribute(a, 3));
    const m = new THREE.Mesh(g, icBoya);
    m.position.set(b.x + x + (h ? .08: .5), 0, b.y + y + (h ? .5: .08));
    m.castShadow = m.receiveShadow = true;
    gr.add(m);
    AVKM.push({L: b.kt, m, X: b.x + x, Y: b.y + y, h})
  }
}
const avKapYaz = k => k.ac ? 'Kapıyı kapat': 'Kapıyı aç';
/* oyuncunun yanındaki kapı; kırılmış kapı kullanılmaz */
function avKapYakin(m) {
  let b = null;
  if (G.kpl) for (const k of G.kpl) {
    if (k.hp <= 0) continue;
    const d = dist(P, mid(k)) + 12;
    if (d < m) {m = d; b = k}
  }
  return b
}
function avKapAc(k, ac) {
  k.ac = ac;
  G.cells[k.y * G.w + k.x] = ac ? null: k.e;
  G.nc = null;
  G.field = null
}
function avKapKul(k) {
  const o = mid(k);
  if (k.ac && G.units.some(u => u.hp > 0 && Math.abs(u.x - o.x) < T / 2 + u.r * .75 && Math.abs(u.y - o.y) < T / 2 + u.r * .75))
    return say('Kapının önü dolu.');
  avKapAc(k, k.ac ? 0: 1);
  snd(k.ac ? 'gard': 'gardk', o);
  hark(o.x, o.y, P.cr ? 70: 150, P)
}
function avKapTik(dt) {
  for (const k of G.kpl) {
    if (!k.ac) {
      const o = mid(k);
      for (const u of G.units) {
        if (u == P || u.hp <= 0 || u.side == 'hay' || Math.abs(u.x - o.x) > 62 || Math.abs(u.y - o.y) > 62) continue;
        /* yolu bu kapıdan geçen */
        if (!u.pt || !u.pt.slice(0, 3).some(p => Math.hypot(p.x - o.x, p.y - o.y) < 26)) continue;
        u.skt = time;
        u.skn = 0;
        if (u.side != 'zed') {
          avKapAc(k, 1);
          snd('gard', o);
          break
        }
        if (!u.awake) continue;
        look(u, o);
        if (u.cd > 0) continue;
        u.cd = u.type == 'tank' ? 1.5: u.type == 'runner' ? .75: .95;
        u.sw = .2;
        k.hp -= UNIT[u.type].d;
        k.sal = .16;
        snd('demv', o);
        if (k.hp <= 0) {
          avKapAc(k, 1);
          snd('task', o);
          float(o.x, o.y - 30, 'Kapı kırıldı', '#ff9a7a');
          break
        }
      }
    }
    if (k.sal > 0) k.sal -= dt;
    k.o = damp(k.o, k.ac ? k.hp > 0 ? 1.42: 1.85: 0, 9, dt)
  }
  for (const q of AVKM) {
    const k = G.kpl.find(k => k.x == q.X && k.y == q.Y);
    if (!k) continue;
    q.m.rotation.set(0, (q.h ? 0: -Math.PI / 2) + k.o + (k.sal > 0 ? Math.sin(k.sal * 90) * .035: 0),
      k.hp > 0 ? 0: -.07 * Math.min(1, k.o))
  }
}
