/* KONU: Fare, dokunma ve klavye */
/* inşada fare: ön izleme imleci izler; parmak: dokunulan yere gelir, sürüklenir, Kur ile kurulur */
const paintAt = (e, first) => {
  const q = pick(e.clientX, e.clientY);
  if (!q || !first && build.g && q.x == build.g.x && q.y == build.g.y || q.x < 0 || q.y < 0 || q.x >= G.w ||
    q.y >= G.h)
    return;
  build.g = q;
  const p = plan();
  if (p && (p.ok || first)) place(q.x, q.y)
};
const aimType = e => {
  const t = e.pointerType != 'mouse';
  if (build.touch != t) {build.touch = t; $('build').classList.toggle('touch', t)}
}, aimAt = e => {
  aimType(e);
  build.mx = e.clientX;
  build.my = e.clientY;
  const q = pick(e.clientX, e.clientY);
  build.g = q && q.x >= 0 && q.y >= 0 && q.x < G.w && q.y < G.h ? q: null
};
/* fare: sol tuş imlece saldırır, sağ tuş nişan alır; soldaki daireden başlarsa yön çubuğu olur */
const mus = e => {
  if (e.pointerType != 'mouse' || build || sp) return false;
  if (mouse.x != e.clientX || mouse.y != e.clientY) mouse.t = time;
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  const l = e.buttons & 1;
  if (l && !mouse.l) P.want = .3;
  mouse.l = l;
  mouse.r = e.buttons & 2;
  return true
};
cv.onpointerdown = e => {
  if (sp) return;
  if (e.pointerType == 'mouse' && !build) {
    const q = $('stick').getBoundingClientRect();
    if (e.button || Math.hypot(e.clientX - q.x - q.width / 2, e.clientY - q.y - q.height / 2) > q.width / 2) {
      if (document.activeElement != document.body) document.activeElement.blur();
      cv.setPointerCapture(e.pointerId);
      mus(e);
      return
    }
  }
  cv.setPointerCapture(e.pointerId);
  sp = {id: e.pointerId, x: e.clientX, y: e.clientY, cx: cam.x, cy: cam.y, m: 0};
  if (build) {
    aimType(e);
    sp.rb = e.button;
    if (build.men) {sp.kap = 1; menKapa()}
    sp.ow = build.mv || e.button ? null: dokun(e);
    if (sp.kap && sp.ow && sp.ow.fl) sp.ow = null;
    if (!build.touch && !e.button && PAINTS.has(tool)) {
      sp.pt = 1;
      if (!sp.ow && !sp.kap) paintAt(e, 1)
    }
    const g = build.g;
    if (g && build.touch) {
      const q = proj((g.x + .5) * T, .35, (g.y + .5) * T);
      if (Math.hypot(q.x - e.clientX, q.y - e.clientY) < Math.max(30, Z * T * .62)) {
        sp.uz = Math.hypot(q.x - e.clientX, q.y - e.clientY);
        const f = proj((g.x + .5) * T, 0, (g.y + .5) * T);
        sp.gr = 1;
        sp.ox = f.x - e.clientX;
        sp.oy = f.y - e.clientY
      }
    }
  }
  if (!build) {
    const s = $('stick').style;
    s.left = e.clientX - 58 + 'px';
    s.top = e.clientY - 58 + 'px';
    s.bottom = 'auto'
  }
};
cv.onpointerleave = e => {
  if (build && e.pointerType == 'mouse' && !sp) build.g = build.mx = null
};
cv.onpointermove = e => {
  if (mus(e)) return;
  if (build && e.pointerType == 'mouse' && !sp) {aimAt(e); return }
  if (!sp || e.pointerId != sp.id) return;
  const dx = e.clientX - sp.x, dy = e.clientY - sp.y;
  if (Math.hypot(dx, dy) > 9) sp.m = 1;
  if (build) {
    if (e.pointerType == 'mouse') {build.mx = e.clientX; build.my = e.clientY}
    if (sp.pt) return paintAt(e);
    if (sp.gr) {
      const q = pick(e.clientX + sp.ox, e.clientY + sp.oy);
      if (q && sp.m) build.g = {x: clamp(q.x, 0, G.w - 1), y: clamp(q.y, 0, G.h - 1)};
      return
    }
    if (e.pointerType != 'mouse') {
      if (!sp.m) return;
      if (!sp.st) {
        sp.st = 1;
        const s = $('stick').style;
        s.left = sp.x - 58 + 'px';
        s.top = sp.y - 58 + 'px';
        s.bottom = 'auto'
      }
    } else if (sp.m) {
      build.tk = 0;
      const a = -dx / Z, b = -dy / Z / Math.sin(PITCH);
      cam.x = sp.cx + a * Math.cos(YAW) + b * Math.sin(YAW);
      cam.y = sp.cy + b * Math.cos(YAW) - a * Math.sin(YAW)
    }
    if (e.pointerType == 'mouse') return
  }
  const L = Math.hypot(dx, dy), k = L > 46 ? 46 / L: 1;
  stick.x = dx * k / 46;
  stick.y = dy * k / 46;
  $('stick').firstElementChild.style.transform = `translate(${dx*k}px,${dy*k}px)`
};
cv.onpointerup = cv.onpointercancel = e => {
  if (mus(e)) {
    if (e.type != 'pointerup') mouse.l = mouse.r = 0;
    return
  }
  if (!sp || e.pointerId != sp.id) return;
  if (build && !sp.m && e.type == 'pointerup') {
    const q = pick(e.clientX, e.clientY);
    if (sp.ow) {menAc(sp.ow)} else if (sp.pt || sp.rb || sp.kap || tool == 'sec'); else if (q && !build.touch) {
      if (q.x >= 0 && q.y >= 0 && q.x < G.w && q.y < G.h) place(q.x, q.y)
    } else if (q && (!sp.gr || sp.uz > Z * T * .4) && q.x >= 0 && q.y >= 0 && q.x < G.w && q.y < G.h) build.g = q
  }
  sp = null;
  stick.x = stick.y = 0;
  $('stick').style.cssText = '';
  $('stick').firstElementChild.style.transform = ''
};
cv.oncontextmenu = e => e.preventDefault();
addEventListener('keydown', e => {
  const k = e.key.toLocaleLowerCase('en');
  if (KT.on) {
    if (k == 'escape') katKapa();
    return
  }
  if (metroTus(k, e)) return;
  if (agE) {
    if (!e.repeat) agTus(k, e);
    return
  }
  if (bench) {
    if (!e.repeat) benchKey(k, e);
    return
  }
  if (inv) {
    if (k == 'tab') e.preventDefault();
    if (!e.repeat) invKey(k);
    if (k >= '1' && k <= '8') pickSlot(k - 1);
    return
  }
  if (hm) {
    if (!e.repeat && (k == 'm' || k == 'escape') || k == 'tab') {e.preventDefault(); k != 'tab' && mapClose()}
    if (k == '+' || k == '=') hZoom(1.3);
    if (k == '-') hZoom(1 / 1.3);
    return
  }
  if (paused) {
    if (k == 'escape') close();
    return
  }
  if ([' ', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
    e.preventDefault();
    if (document.activeElement != document.body) document.activeElement.blur()
  }
  keys[k] = 1;
  if (e.repeat) return;
  if (k == 'e') {use(); return void(keys[k] = 0)}
  if (k == 'i' || k == 'tab') {e.preventDefault(); build || openInv()}
  if (k >= '1' && k <= '8' && !build) pickSlot(k - 1);
  if (k == 'm' && G.big) cityMap();
  if (k == 'h') heal();
  if (k == 'q' && !build) swap();
  if (k == 'r' && !build) doldur();
  if (k == 'c') crouch();
  if (k == 'v') itme();
  if (k == 'f') fenAc();
  if (k == ' ' && !build) atla();
  if (build) {
    if (k == 'r') turnB();
    if (k == 'q' || k == 'tab') katAc();
    if (k >= '1' && k <= HZK + '' && !build.mv) {const o = hiz()[k - 1]; o && setTool(o.k)}
    if (k == 'escape') {
      if (build.mv) vazgec();
        else if (build.men) menKapa(); else if (tool != 'sec') setTool('sec'); else $('bDone').click()
    }
  }
});
addEventListener('keyup', e => {keys[e.key.toLocaleLowerCase('en')] = 0});
addEventListener('blur', () => {
  for (const k in keys) keys[k] = 0;
  calm0()
});
