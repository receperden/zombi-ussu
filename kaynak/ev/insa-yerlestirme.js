/* KONU: Yapı koyma, taşıma, döndürme */
/* bir kareye ne olacağını hesaplar: hem ön izleme hem kurma bunu kullanır */
function plan() {
  const g = build && build.g;
  if (!g) return null;
  const {x, y} = g, at = (x, y) => {const e = G.cells[y * G.w + x]; return yerde(e) ? null: e}, e0 = at(x, y),
    e = e0 && e0.of && !e0.nat ? e0.of: e0, d = DEF[tool], fl = S.fl[x + ',' + y], own = e && !e.nat && DEF[e.t],
    no = (msg, o) => ({x, y, ok: 0, msg, ...o}), out = x < 2 || y < 2 || x >= G.w - 2 || y >= G.h - 2;
  if (tool == 'up') {
    if (!own) return {x, y, idle: 1, msg: 'Yükseltmek için bir yapı seç'};
    const k = DEF[e.t].cost[e.lv];
    if (!k) return no(DEF[e.t].cost.length < 2 ? 'Bu yapı yükseltilmez': 'Bu yapı en üst seviyede', {e, hide: e});
    return {x, y, ok: can(k) ? 1: 0, k, hide: e, e: {...e, lv: e.lv + 1, hit: 0},
      msg: can(k) ? `${DEF[e.t].ln?DEF[e.t].ln[e.lv]:'Seviye '+(e.lv+1)}: ${cost(k)}`:
        `Yetmiyor, gereken: ${cost(k)}`}
  }
  if (tool == 'del') {
    if (!own && fl)
      return {x, y, ok: 1, red: 1, floor: 1, e: {}, back: S.mal ? {wood: 1}: {},
        msg: S.mal ? 'Parkeyi sök: 1 odun geri gelir': 'Parkeyi sök'};
    if (!own) return {x, y, idle: 1, msg: 'Sökmek için bir yapı seç'};
    if (e.t == 'posta') return no('Posta kutusu sökülmez, taşıyabilirsin');
    const q = S.mal ?
      Object.fromEntries(Object.entries(DEF[e.t].cost[0]).map(([k, v]) => [k, v >> 1]).filter(a => a[1])): {};
    return {x, y, ok: 1, red: 1, hide: e, e: {...e, hit: 0}, back: q,
      msg: `${S.mal?'Geri gelir: '+cost(q):'Sök'}${STO[e.t]&&e.box&&e.box.i.length?'. İçindekiler sandığa gider':''}`}
  }
  if (EKK.has(tool)) return ekPlan(x, y, own ? e: null, fl, no, out, d);
  if (tool == 'dtelli' && !e && dtSay() >= DTL) return no(`En fazla ${DTL} dikenli tel kurulur`);
  if (tool == 'sec') return own || fl || S.hl && S.hl[x + ',' + y] ? {x, y, idle: 1}: null;
  if (tool == 'mv') return tasi(x, y, own ? e: null, no, out);
  if (tool == 'floor') {
    if (out) return no('Buraya inşa edemezsin');
    if (build.done == x + ',' + y && fl) return null;
    if (fl) return no('Burada parke var');
    if (e && e.t == 'tarla') return no('Burada tarla var');
    if (e && e.nat)
      return no(e.t == 'cali' ? 'Önce çalıyı temizle':
        isRes(e) ? e.t == 'tree' ? 'Önce ağacı kes': 'Önce taşı kır': 'Burası dolu');
    return can(d.cost[0]) ? {x, y, ok: 1, floor: 1, k: d.cost[0], e: {}}:
      no(`Yetmiyor, gereken: ${cost(d.cost[0])}`, {floor: 1, e: {}})
  }
  if (build.done == x + ',' + y && e) return null;
  if (out) return no('Buraya inşa edemezsin');
  if (e)
    return no(e.t == 'cali' ? 'Önce çalıyı temizle':
      isRes(e) ? e.t == 'tree' ? 'Önce ağacı kes': 'Önce taşı kır': 'Burası dolu');
  if (tool == 'tarla' && fl) return no('Tarla parkeye kurulmaz');
  const n = {x, y, t: tool == 'pencere' ? 'wall': tool, pn: tool == 'pencere' ? 1: undefined, lv: 1, side: 'me',
    v: .5, a: 0, cd: 0, hit: 0, r: TURN.includes(tool) ? autoR(x, y): undefined};
  let two = null;
  if (d.w2) {
    const [a, b] = D4[n.r], X = x + a, Y = y + b;
    two = [X, Y];
    if (X < 2 || Y < 2 || X >= G.w - 2 || Y >= G.h - 2 || at(X, Y)) return no('İki boş kare gerekli', {e: n, two})
  }
  const on = (x, y) =>
    G.units.some(u => u.hp > 0 && Math.abs(u.x - x * T - 24) < 38 && Math.abs(u.y - y * T - 24) < 38);
  if (tool != 'spike' && tool != 'door' && tool != 'citkapi' && (on(x, y) || two && on(...two)))
    return no('Üstünde biri duruyor', {e: n, two});
  if (!can(d.cost[0])) return no(`Yetmiyor, gereken: ${cost(d.cost[0])}`, {e: n, two});
  return {x, y, ok: 1, k: d.cost[0], e: n, two}
}
/* taşıma: yapı bırakılana kadar eski yerinde durur; seviye, hasar ve içindekiler korunur */
function tasi(x, y, own, no, out) {
  const m = build.mv;
  if (!m) return own ? {x, y, ok: 1, hide: own, e: {...own, hit: 0}}: null;
  if (at(m.x, m.y) != m) {build.mv = null; return null}
  const n = {...m, x, y, hit: 0, r: TURN.includes(m.t) ? build.r || 0: m.r},
    bos = (a, b) => {const c = at(a, b); return !c || c == m || c.of == m || yerde(c)},
    on = (x, y) => G.units.some(u => u.hp > 0 && Math.abs(u.x - x * T - 24) < 38 && Math.abs(u.y - y * T - 24) < 38);
  let two = null;
  const kt = (msg) => no(msg, {e: n, two, hide: m});
  if (out) return kt('Buraya taşıyamazsın');
  if (!bos(x, y)) {const c = at(x, y); return kt(c.t == 'cali' ? 'Önce çalıyı temizle': 'Burası dolu')}
  if (DEF[m.t].w2) {
    const [a, b] = D4[n.r || 0];
    two = [x + a, y + b];
    if (two[0] < 2 || two[1] < 2 || two[0] >= G.w - 2 || two[1] >= G.h - 2 || !bos(...two))
      return kt('İki boş kare gerekli')
  }
  if (m.t != 'spike' && m.t != 'door' && m.t != 'citkapi' && (on(x, y) || two && on(...two)))
    return kt('Üstünde biri duruyor');
  return {x, y, ok: 1, hide: m, e: n, two}
}
function place(x, y) {
  build.g = {x, y};
  const p = plan();
  if (!p) return;
  if (!p.ok) return say(p.msg + '.');
  if (!p.red && !p.idle) for (const [a, b]of[[p.x, p.y], p.two || [p.x, p.y]]) if (yerde(at(a, b))) set(a, b, null);
  if (p.ekk) return ekKur(p);
  if (tool == 'mv') {
    const m = build.mv;
    if (!m) {
      build.mv = p.hide;
      build.g = {x: p.hide.x, y: p.hide.y};
      build.r = p.hide.r || 0;
      snd('don');
      tools();
      return
    }
    raze(m);
    m.x = x;
    m.y = y;
    if (TURN.includes(m.t)) m.r = p.e.r;
    set(x, y, m);
    half(m);
    build.mv = null;
    build.r = null;
    tool = build.once || 'sec';
    snd(['wall', 'door', 'fence', 'spike', 'bench', 'malz', 'arma'].includes(m.t) ? 'kurodun': 'kuresya');
    puff(x * T + 24, y * T + 24, '#c9a46e', 8)
  } else if (tool == 'up') {
    const e = p.hide;
    pay(p.k);
    e.lv++;
    snd(e.t == 'wall' ? e.lv > 2 ? 'kurtas': 'kurodun': 'kurdemir');
    e.max = e.hp = DEF[e.t].hp[e.lv - 1];
    float(cx(e), cy(e) - 30, DEF[e.t].ln ? DEF[e.t].ln[e.lv - 1]: 'Seviye ' + e.lv, '#c5ec84')
  } else if (tool == 'del') {
    snd('sok');
    for (const q in p.back) q in S.stash ? S.stash[q] += p.back[q]: add(S.store, q, p.back[q]);
    puff(x * T + 24, y * T + 24, '#c9a46e', 8);
    if (p.floor) delete S.fl[x + ',' + y]; else {
      if (spill(p.hide)) say('İçindekiler sandığına taşındı.');
      raze(p.hide)
    }
  } else {
    snd(['wall', 'pencere', 'tarla', 'door', 'fence', 'floor', 'spike', 'bench', 'malz', 'arma', 'citkapi',
      'kumes', 'kask'].includes(tool) ?
      'kurodun': 'kuresya');
    pay(p.k);
    if (p.floor) S.fl[x + ',' + y] = 1; else {
      const e = bld(x, y, tool == 'pencere' ? 'wall': tool, 1, 'me');
      if (tool == 'pencere') e.pn = 1;
      e.r = p.e.r;
      half(e)
    }
    puff(x * T + 24, y * T + 24, '#c9a46e', 8);
    build.done = x + ',' + y;
    /* parmakla: ön izleme aynı yönde bir sonraki boş kareye geçer */
    if (build.touch) {
      const l = build.last, D = l && Math.abs(x - l.x) + Math.abs(y - l.y) == 1 ? [[x - l.x, y - l.y]]: [];
      for (const [a, b]of[...D, [1, 0], [0, 1], [-1, 0], [0, -1]]) {
        const X = x + a, Y = y + b;
        if (X > 1 && Y > 1 && X < G.w - 2 && Y < G.h - 2 && !at(X, Y) &&
          !(tool == 'floor' && S.fl[X + ',' + Y])) {build.g = {x: X, y: Y}; break}
      }
    }
    build.last = {x, y};
    if (tool == 'bench') say('Masan hazır. İnşaatı bitirip yanına git.', 5); else if (S.step == 0) S.step = 1
  }
  G.field = null;
  save();
  tools();
  hud()
}
function turnB() {
  if (!build || !TURN.includes(TK())) return;
  snd('don');
  const g = build.g;
  build.r = ((g ? autoR(g.x, g.y): build.r || 0) + 1) % 4
}
