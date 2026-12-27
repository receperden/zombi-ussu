/* KONU: Ağaç ve kaya kırma, vurma, arama, kullan düğmesi */
/* ağaç baltayla kesilir, taş kazmayla kırılır; alet çantadaysa kendiliğinden ele alınır */
const hasTool = k => S.eq.m == k || cnt(S.bag, k) > 0,
  isRes = e => e.t != 'cali' && !YRD[e.t] && NT.includes(e.t), toolOf = e => e.t == 'tree' ? 'axe': kzmEn();
function chopAt(b) {
  const k = toolOf(b), tr = b.t == 'tree';
  if (!hasTool(k)) {
    P.auto = null;
    P.cd = .5;
    if (!(P.nag > time)) {
      P.nag = time + 2.5;
      say(tr ? 'Ağaç kesmek için balta gerek. Çalışma masasında üret.':
        (b.t == 'ore' ? 'Maden': 'Taş') + ' kırmak için kazma gerek. Çalışma masasında üret.',
        3)
    }
    return
  }
  if (!tr && !kzYet(b)) {
    P.auto = null;
    P.cd = .5;
    if (!(P.nag > time)) {
      P.nag = time + 2.5;
      snd('olmaz');
      say(`Kazman bu madene yetmiyor. En az ${IT[kzGer(b)].n.toLocaleLowerCase('tr')} gerek.`, 3)
    }
    return
  }
  const s = SWK[tr ? 'chop': 'mine'];
  P.weak = P.tired ? 1: 0;
  const d = s.d * (P.weak ? 1.45: 1);
  P.cd = d + .04;
  P.sw = P.sw > .1 ? P.sw + .05: .2;
  P.swk = tr ? 'chop': 'mine';
  P.tool = k;
  P.toolT = d + .5;
  P.slow = d;
  tire(4);
  look(P, mid(b));
  P.chop = {b, t: d * .49};
  snd('savur', null, .8, .9, d * .3);
  if (P.an) P.an.sw = 0
}
function chopHit(b) {
  if (at(b.x, b.y) != b) return;
  const tr = b.t == 'tree', or = b.t == 'ore', mk = or ? b.mn || 'demir': '', mr = MINR[mk],
    k = tr ? 'wood': or && !mr.az ? mk: 'stone',
    a = Math.atan2(cx(b) - P.x, cy(b) - P.y), hx = cx(b) - Math.sin(a) * (tr ? 9: 16),
    hy = cy(b) - Math.cos(a) * (tr ? 9: 16);
  if (tr && b.hd == null) for (let i = 0; i < 5; i++) {
    const q = i * 1.26;
    puff(cx(b) + Math.sin(q) * 30, cy(b) + Math.cos(q) * 30 - 14, i % 2 ? '#4f6b30': '#6b7f42', 5)
  }
  b.hd = a;
  b.ht = time;
  noise(3);
  hark(P.x, P.y, 230, P);
  snd(tr ? 'balta': or ? 'maden': 'kazma');
  puff(hx, hy - 14, tr ? '#d9a866': '#b9b5aa', tr ? 7: 8);
  puff(tr ? cx(b): hx, (tr ? cy(b): hy) - 14, tr ? '#5f7f3a': or ? mr.renk: '#ffd98a', tr ? 4: or ? 6: 3);
  if (!calm) shake = Math.max(shake, tr ? 1.5: 2.5);
  if (!gain(k, 1, cx(b), cy(b) - 34)) {P.auto = null; return }
  const yk = tr ? 'odun': 'maden', [yv, yt] = yetK(yk), me = yt - 3 - yv;
  xpVer(yk, YTX.vurus);
  b.n -= 4 / yv;
  if (b.n > .05) return;
  xpVer(yk, YTX.bitir);
  set(b.x, b.y, null);
  G.field = null;
  P.auto = null;
  if (or) {gain(mk, mr.son + (mr.az ? 0: me), cx(b), cy(b) - 52); gain('stone', 3 + (mr.az ? me: 0), cx(b), cy(b) - 70)} else {
    gain(k, yt - yv, cx(b), cy(b) - 52);
    if (b.t == 'tree') {
      const n = give('dal', 3);
      if (n) float(cx(b), cy(b) - 70, `+${n} dal`)
    }
  }
  if (G.kind == 'home' && !or) {(S.gone = S.gone || []).push([b.x, b.y, NT.indexOf(b.t)]); save()}
  snd(tr ? 'catir': 'task', mid(b));
  if (tr) {
    G.fx.push({k: 'tree', x: b.x, y: b.y, v: b.v, a, l: 3.6});
    G.deco.push({k: 'stump', x: b.x + .5, z: b.y + .5, s: .4, ry: b.v * 6, t: WHITE})
  } else {
    puff(cx(b), cy(b) - 10, '#b9b5aa', 14);
    if (!calm) shake = 5;
    for (let i = 0; i < 9; i++) {
      const q = R() * 6.28, v = rnd(25, 95);
      G.fx.push({k: 'shd', x: cx(b) + Math.sin(q) * 8, y: cy(b) + Math.cos(q) * 8, h: rnd(.15, .5),
        vx: Math.sin(q) * v, vy: Math.cos(q) * v, vh: rnd(1.5, 4), l: rnd(2, 2.8), r: rnd(.13, .27),
        i: 1 + (R() * 6 | 0), a: R() * 6})
    }
  }
}
/* vuruş yönü: fare ya da sürüklenen düğme; yoksa yürüdüğün, o da yoksa baktığın yön. Hedefe kendiliğinden dönmez */
function facing() {
  const m = P.man, g = !m && fresh1() && mouse.g;
  if (m) P.ang = Math.atan2(m.x, m.y); else if (g) P.ang = g.a; else if (P.mv) P.ang = Math.atan2(P.dx, P.dy);
  P.dx = Math.sin(P.ang || 0);
  P.dy = Math.cos(P.ang || 0)
}
/* sopanın önünde duran en yakın düşman */
function front(r, w) {
  facing();
  let b = null, m = r;
  for (const v of G.units) if (v.hp > 0 && hostile('me', v.side) && !mrdAyr(P, v)) {
    const d = dist(P, v);
    if (d < m && (d < 20 || Math.abs(wrapA(Math.atan2(v.x - P.x, v.y - P.y) - (P.ang || 0))) < w)) {m = d; b = v}
  }
  return b
}
function attack() {
  if (G.met && (!PLG || kon || tic)) return;
  if (PLG && !useGun) return say('Poligonda ateşli silah kullan. Ekrem ödünç verir.', 2);
  if (P.cd > 0 || P.hp <= 0 || build || P.vl) return;
  G.act = P.olt = P.sar = null;
  if (useGun) return ates();
  const m = MELEE[S.melee], wk = P.tired ? .5: 1;
  P.swk = '';
  P.cd = (m.cd || .46) * (P.tired ? 1.74: 1);
  P.sw = .2;
  P.slow = .5;
  P.vd = null;
  const t = front(m.rg || 68, 1.05);
  if (t) {
    snd('savur', null, 1, m.cd > .6 ? .75: 1);
    if (m.ses) snd(m.ses, null, 1.1, m.hk ? 1.35: .7, .05);
    P.toolT = 0;
    tire(m.st || 13);
    const mw = EW('m'), kr = mw ? silO(mw.k, mw).d / m.d: 1;
    asin(mw, (MAS[S.melee] || 0) * yetAs('yakin'));
    if (!calm) {
      const ag = m.cd > .6, d = ag ? .14: .09;
      donBas(t, d);
      P.vd = {t: time, d, w: ag ? .07: .055, c: S.melee ? (m.an || .42) * .42: .15};
      shake = Math.max(shake, m.cd > .6 ? 7: 4)
    }
    const sn = P.cr && !t.awake && G.kind != 'home';
    hark(P.x, P.y, m.hk || (sn ? 46: 105), P);
    if (sn) float(t.x, t.y - 46, 'Sessiz vuruş', '#c5ec84');
    const kb = m.kb || 9;
    hurt(t, (sn ? m.d * (m.sn || 3): m.d) * wk * kr,
      {a: Math.atan2(t.x - P.x, t.y - P.y), t: 's', kf: sn ? 0: KF[S.melee] * (P.tired ? .4: 1), km: 1.8, kb,
        ol: sn && S.melee && CANX[t.type] && t.type != 'tank'});
    snd('et', t, 1, m.cd > .6 ? .65: .9);
    if (!sn) itme();
    if (t.hp <= 0) titre(45); else if (m.cd > .6 || kb > 15) titre(28);
    if (kb > 15 && t.type != 'tank') t.cd = Math.max(t.cd || 0, .45);
    return
  }
  let b = null, bs = 74;
  for (const e of NC())
    if (e &&
      (e.nat ? e.n && e.t != 'shelf' && e.t != 'crate' && e.t != 'bush' && e.t != 'cali' && !YRD[e.t]:
        e.side != 'me' && e.t != 'chest')) {
    const q = mid(e), d = dist(P, q);
    if (d < 74) {
      const s = d - 18 * ((q.x - P.x) * (P.dx || 0) + (q.y - P.y) * (P.dy || 0)) / (d || 1);
      if (s < bs) {bs = s; b = e}
    }
  }
  if (b && b.nat && isRes(b)) return chopAt(b);
  P.toolT = 0;
  snd('savur');
  if (!b) return tire(7);
  tire(3);
  look(P, mid(b));
  if (b.of) b = b.of;
  hark(P.x, P.y, 200, P);
  if (!b.nat) {
    asin(EW('m'), (MAS[S.melee] || 0) * .6 * yetAs('yakin'));
    hitCell(b, m.d * (m.wl || 1));
    noise(b.t == 'turret' ? 4: 6);
    return
  }
  if (at(b.x, b.y) != b) return;
  b.hit = .15;
  snd('demv', mid(b));
  puff(cx(b), cy(b) - 16, '#d08a5a', 5);
}
/* kullanılabilir en yakın şey */
const um = e => e.k ? (e.u || e): mid(e);
function usable() {
  if (G.met) return metroYakin();
  if (P.kp) return P.kp;
  if (P.olt) return P.olt.g;
  let b = null, m = 72;
  if (G.tz) for (const z of G.tz) if (!z.dl) {
    const d = tzUz(z, P.x, P.y);
    if (d < m - 8) {m = d; b = z}
  }
  for (const f of G.fx) if (f.k == 'c' && f.u.box && f.l < 4.2 || f.k == 'pile') {
    const d = dist(P, um(f)) + 14;
    if (d < m) {m = d; b = f}
  }
  for (const e of NC())
    if (e &&
      (e.sb > 0 ||
        (e.nat && e.n && (e.t == 'shelf' || e.t == 'crate' || e.t == 'bush' || e.t == 'cali' || YRD[e.t])) ||
        (e.side == 'foe' &&
          ((e.t == 'chest' && !(e.box && !e.box.i.length)) ||
            (e.t == 'door' && (S.pick > 0 || hasTool('crowbar'))))) ||
        (e.t == 'chest' || e.t == 'bench' || EVK[e.t] || STO[e.t] && !e.nat) && e.side == 'me')) {
    const d = dist(P, mid(e)) + (e.t == 'tarla' && tarHal(e) == 'bekle' ? 30: 0) - (yerde(e) ? 26: 0);
    if (d < m) {m = d; b = e}
  }
  if (!b) {
    m = 68;
    for (const e of NC()) if (e && e.nat && isRes(e)) {
      const d = dist(P, mid(e));
      if (d < m) {m = d; b = e}
    }
  }
  if (G.kpl) b = avKapYakin(b ? m: 86) || b;
  if (G.hg) b = hgYakin(b ? m: 86) || b;
  if (G.gol) b = blYakin(b ? m: 62) || b;
  if (G.dny) b = dnyYakin(75) || b;
  return b
}
function use() {
  if (G.met) return void(P.hp > 0 && !P.otur && metroKullan());
  if (P.vl || G.act || P.hp <= 0 || P.down > 0 || build) return;
  if (P.auto) {P.auto = null; return }
  P.sar = null;
  const e = usable();
  if (!e) return;
  if (e.t == 'golet') return blKul(e);
  if (e.t == 'dene') return dnyKul(e);
  if (e != P.kp) look(P, um(e));
  if (e.tz) return tzKul(e);
  if (e.sil) return silAl(e);
  if (e.t == 'avkapi') return avKapKul(e);
  if (e.t == 'hangar') return hgKul(e);
  if (yerde(e)) {
    P.toolT = 0;
    const tn = topla2(e.n);
    if (gain(YRD[e.t], tn, cx(e), cy(e) - 20)) {
      topOldu(e, tn > e.n);
      snd(e.t == 'dal' ? 'odunv': 'tasv', null, .45, 1.3);
      set(e.x, e.y, null);
      save()
    }
    return
  }
  if (e.nat && isRes(e)) {
    P.auto = e;
    if (P.cd <= 0) chopAt(e);
    return
  }
  if (e.t == 'bench') return openBench();
  if (e.t == 'radyo' && !e.nat) return radAc(e);
  if (e.t == 'tarla') return tarKul(e);
  if (e.t == 'posta') return posAc();
  if (e.t == 'arma') return agAc(e);
  if (e.t == 'malz') return openBench(1);
  if (e.t == 'lamba' && !e.nat) return lamAc(e);
  if (e.t == 'ocak' && !e.nat) return ocKul(e);
  if (ERM[e.t] && !e.nat) return erKul(e.of || e);
  if (e.t == 'kumes') return yumAl(e.of || e);
  if (e.t == 'varil' && sebDol(e) < YUD)
    return say(rfV(e.x, e.y) ? 'Varil çatının altında, yağmur almıyor.': 'Varil boş. Yağmur yağınca dolar.');
  if (e.t == 'sebil' && !e.nat && sebDol(e) < YUD) return say('Sebil boş. Yavaş yavaş dolar.');
  if (e.k == 'pile' || e.box || e.t == 'chest' && e.side == 'me') return openInv(e);
  G.act = {e, t: 0,
    d: e.sb != null ? 1.4: e.t == 'chest' ? 2: e.t == 'door' ? 1.8: e.k ? .6: e.t == 'cali' ? 1.1: .8};
  if (e.t == 'cali') snd('cali', mid(e))
}
function finish(e) {
  if (e.k) return e.u.box && openInv(e);
  const x = cx(e), y = cy(e) - 26;
  if (at(e.x, e.y) != e) return;
  if (e.sb != null) {
    sebDol(e);
    sebil(e);
    if (!e.nat) save();
    return
  }
  if (e.t == 'tarla') return tarBit(e);
  if (e.t == 'door') {
    if (S.pick > 0) {
      snd('kilit');
      hark(x, y, 48, P);
      S.pick--
    } else {
      snd('odunk');
      hark(x, y, 420, P);
      noise(8)
    }
    set(e.x, e.y, null);
    G.field = null;
    float(x, y, 'Kilit açıldı');
    return
  }
  if (e.t == 'chest') {
    noise(8);
    e.open = 1;
    e.box = loot('chest', G.b.lv);
    return openInv(e)
  }
  if (e.t == 'cali') {
    set(e.x, e.y, null);
    G.field = null;
    snd('cali', mid(e), 1.1, .85);
    for (let i = 0; i < 14; i++) {
      const a = i * .45;
      puff(cx(e) + Math.sin(a) * rnd(4, 20), cy(e) + Math.cos(a) * rnd(4, 18) - 10, i % 3 ? '#5f7436': '#8a7a4c', 2)
    }
    const tn = topla2(3);
    if (gain('yaprak', tn, x, y)) topOldu(e, tn > 3);
    save();
    return
  }
  if (e.t != 'bush') {e.box = loot(e.lt || e.t); return openInv(e)}
  snd('cali');
  const tn = topla2(3);
  if (gain('yaprak', tn, x, y)) {
    topOldu(e, tn > 3);
    set(e.x, e.y, null);
    if (R() < .2 && give('food', 1)) float(x, y - 18, '+1 konserve')
  }
  G.field = null
}
function heal() {useItem('band')}
