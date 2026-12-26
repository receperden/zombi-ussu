/* KONU: Nişan, hasar verme (hurt), ölüm sonucu */
function swap() {
  const o = [0];
  for (const k of[S.eq.a, S.eq.b]) if (k && !o.includes(GK.indexOf(k))) o.push(GK.indexOf(k));
  useGun = o[(o.indexOf(useGun) + 1) % o.length];
  P.aim = 0;
  hud()
}
/* elle nişan: fare imleci ya da Ateş düğmesini sürüklemek */
const mouse = {x: 0, y: 0, l: 0, r: 0},
  pull = {id: null, x: 0, y: 0, t: 0, dx: 0, dy: 0, k: 0, far: 0, fired: 0},
  aimPl = new THREE.Plane(new THREE.Vector3(0, 1, 0), -.8), aimPt = new THREE.Vector3();
function calm0() {
  atkHeld = false;
  mouse.l = mouse.r = 0;
  pull.id = null;
  pull.k = pull.far = 0;
  P && (P.want = 0);
  const b = $('atk');
  b.style.transform = '';
  b.classList.remove('pull')
}
function manual() {
  if (pull.id != null && pull.k > .2) {
    const L = Math.hypot(pull.dx, pull.dy) || 1, x = pull.dx / L, y = pull.dy / L;
    return {x: x * Math.cos(YAW) + y * Math.sin(YAW), y: y * Math.cos(YAW) - x * Math.sin(YAW), s: .16}
  }
  if (mouse.l || mouse.r) {
    rc.setFromCamera({x: mouse.x / W * 2 - 1, y: 1 - mouse.y / H * 2}, eye);
    if (rc.ray.intersectPlane(aimPl, aimPt)) {
      const x = aimPt.x * T - P.x, y = aimPt.z * T - P.y, L = Math.hypot(x, y);
      if (L > 6) return {x: x / L, y: y / L, s: .06}
    }
  }
  return null
}
const hostile = (a, b) =>
  a != b && (a != 'hay' && b != 'hay' || a == 'me' || b == 'me') && !(G.kind == 'home' && a != 'me' && b != 'me');
/* kim: sözü söyleyen; duvarın ardındaysa yazısı da görünmez */
function float(x, y, t, col = '#fff', kim) {G.fx.push({k: 't', x, y, t, col, l: 1.1, kim})}
function puff(x, y, col, n = 6) {
  for (let i = 0; i < n; i++)
    G.fx.push({k: 'p', x, y: y + 14, h: .6, vh: rnd(1, 4), vx: rnd(-90, 90), vy: rnd(-90, 90), col, l: rnd(.35, .8),
      r: rnd(2, 5)})
}
const CANX = {walker: 2.2221, runner: 2.4999, tank: 1.5384, raider: 1.666, guard: 1.636, solo: 1, ally: 1};
function hurt(u, d, o) {
  if (u.hp <= 0) return;
  const kf = !!(o && o.kf && u != P && R() < o.kf);
  if (kf) d *= o.km || 2;
  const d0 = d;
  let mv = 0;
  if (u == P) {
    d *= (1 - armor()) * (efk('agri') ? .7: 1);
    mv = zirYe(d);
    if (o && o.by) P.vur = o.by.nick
  } else if (u.eq) {
    d *= 1 - ['h', 'c', 'l', 'e', 'f'].reduce((n, s) => n + (u.eq[s] ? IT[u.eq[s]].ar || 0: 0), 0);
    mv = zirBot(u, d)
  }
  const h0 = u.hp;
  u.hp -= u == P ? d - mv: o && o.ol ? u.hp: (d - mv) / (CANX[u.type] || 1);
  if (u.hdf) u.hp = u.max;
  xpVur(u, h0, o);
  u.hit = .12;
  if (u != P && u.vl && u.hp <= 0) {
    /* çitin üstünde ölürse yakın yana düşer */
    const V = u.vl, b = V.t / V.d > .6;
    u.x = b ? V.x1: V.x0;
    u.y = b ? V.y1: V.y0;
    u.vl = null
  }
  if (mv >= 1 && (u == P || !o || !o.by || o.by == P)) G.fx.push({k: 't', x: u.x + rnd(-10, 10), y: u.y - 30, t: '' + Math.round(mv), col: '#7cc0ff', l: .6, big: 16});
  if (d - mv >= 5 && (u == P || !o || !o.by || o.by == P))
    G.fx.push({k: 't', x: u.x + rnd(-10, 10), y: u.y - 10, t: (kf ? 'Kafadan ': '') + Math.round(d - mv),
      col: u == P ? '#ff8a70': kf ? '#ffd24a': '#fff', l: kf ? .95: .6, big: kf ? 23: 16});
  etki(u, d, o, kf);
  dovusEt(u, d, o, kf);
  if (d >= 5) snd(o && o.t == 'm' ? 'et': 'vur', u, d >= 20 ? 1.2: .9);
  if (kf) {
    snd('kafa', u, 1.1);
    snd('splat', u, .9, 1, .03);
    if (u.hp > 0 && o.t == 's') say3(u, 'h', 1.2)
  }
  if (u.hp > 0) u == P ? (P.yrl = time, d >= 2 && snd('aci')): d >= 2 && say3(u, 'h'); else if (u != P) {
    say3(u, 'd', kf ? 1.35: 1.1);
    snd('splat', u, .8, .85, .08);
    if (o) {u.ang = o.a + Math.PI; u.kb && (u.kb.x *= 1.5, u.kb.y *= 1.5)}
  }
  if (u == P) {
    if (!calm) shake = Math.max(shake, 6);
    if (d >= 2) titre(u.hp <= 0 ? [120, 60, 220]: Math.round(clamp(25 + d * 2.2, 30, 110)))
  }
  if (u == P) {
    G.act = null;
    sarKes('Yara aldın, sargı yarım kaldı.');
    if (inv) {closeInv(); say('Saldırı altındasın!', 1.5)}
  }
  if (u == P && d > mv) kana(d0, o, (d - mv) / d);
  if (u.side == 'zed') alarm(u, o && o.by || P);
  if (u.type == 'solo') {
    u.kim = o && o.by ? o.by.type + ' ' + (o.by.w ? o.by.w.k: ''): 'zombi';
    if (u.hp > 0) ygVur(u, d, o ? o.by || P: null);
      else if (o && (o.by || P) == P) say(u.nick + ' öldü. Üstünü arayabilirsin.', 3.5)
  } else if (u.side == 'hay') angry(u);
  if (u.side != 'me' && UNIT[u.type].rng && u.hp > 0 && G.kind != 'home') wake(u, o && o.by || P, !u.awake);
  if (u.hp <= 0) {
    if (u == P) return die();
    if (!o) puff(u.x, u.y - 12, '#7a1008', 5);
    {
      /* ölüler gezi boyunca kalır; en eskiler ancak çok birikince kaybolur */
      const cs = G.fx.filter(f => f.k == 'c' && !f.git), m = G.big ? 60: 16;
      if (cs.length >= m)(cs.find(f => !f.u.box) || cs[0]).git = 1
    }
    G.fx.push({k: 'c', u, l: 5});
    if (u.side != 'me') {
      const bx = u.type == 'solo' ? ygKutu(u): loot(u.type, G.b ? G.b.lv: 1);
      if (bx.i.length) u.box = bx;
      if (!o || !o.by || o.by == P) {G.stats.k++; metroOldur(u)}
      if (u.carry) {
        for (const k in u.carry) S.stash[k] += u.carry[k];
        float(u.x, u.y - 30, 'Ganimet geri alındı', '#c5ec84')
      }
    }
  }
}
function hitCell(e, d) {
  if (e.of) e = e.of;
  if (e.t == 'posta') return;
  if (e.t == 'spike' && !e.hp) return;
  e.hp -= d;
  e.hit = .12;
  {
    const m = matOf(e), o = mid(e);
    if (e.hp <= 0) snd(m == 'tas' ? 'task': 'odunk', o); else if (d >= 4) snd(m + 'v', o)
  }
  puff(cx(e), cy(e) - 14, e.t == 'fridge' || e.lv > (e.t == 'wall' ? 2: 1) ? '#8f8b84': '#9b6b43', 4);
  if (e.hp <= 0) {
    puff(cx(e), cy(e), '#6b4a33', 16);
    if (e.side == 'me' && spill(e)) say(`${DEF[e.t].n} kırıldı, içindekiler sandığına taşındı.`, 4);
    raze(e)
  }
}
