/* KONU: Çalışma masası ekranı, silah parçası takma, ayarlar paneli */
function openBench(mz) {
  if (inv) closeInv();
  if (!B3) buildBench();
  paused = true;
  calm0();
  stick.x = stick.y = 0;
  for (const k in keys) keys[k] = 0;
  bench = {t: 0, k: 'axe', an: 0, in: 1, free: null, mx: 0, my: 0, last: 0, mz: mz ? 1: 0};
  $('bench').hidden = false;
  document.body.classList.add('bench-on');
  snd('suru');
  benchTab(mz ? 4: 0);
  $('bgo') && $('bgo').focus({preventScroll: true})
}
function closeBench() {
  if (!bench) return;
  for (const k in MH) if (MH[k].T) for (const t of MH[k].T) t.dispose();
  bench = null;
  $('bench').hidden = true;
  document.body.classList.remove('bench-on');
  paused = false;
  const p = comp.passes[0];
  p.scene = sc;
  p.camera = eye;
  hud()
}
function benchTab(i) {
  bench.t = (i + RTAB.length) % RTAB.length;
  bench.k = (REC.find(r => r.t == bench.t) || {k: null}).k;
  bench.pw = bench.ws = null;
  bench.in = 0;
  layBench();
  const a = $('bt').querySelector('[aria-selected=true]');
  a && a.scrollIntoView && a.scrollIntoView({block: 'nearest', inline: 'center'})
}
/* yerleşim: masanın boş kalan orta kısmı hesaplanır, kamera oraya ortalanır */
function layBench() {
  const w = innerWidth, h = innerHeight, port = w < h, low = h < 480;
  $('bench').className = port ? 'port': low ? 'low': '';
  const cols = port ? 8: 6,
    c = port ? Math.min(56, Math.floor((w - 30) / cols)): Math.floor(clamp((h - (low ? 74: 150)) / 7, 36, 62));
  bench.c = c;
  const b = mkbox(cols, 1, {g: 1});
  if (bench.t == MODT) bench.mw = modS();
  for (const r of bench.t == MODT ? bench.mw: REC) if (bench.t == MODT || r.t == bench.t) {
    const [iw, ih] = dim(r.k, 0);
    for (let y = 0, ok = 0; !ok; y++) {
      b.h = Math.max(b.h, y + ih);
      for (let x = 0; x <= cols - iw; x++) if (fits(b, r.k, x, y, 0)) {
        b.i.push({k: r.k, x, y, r: 0, n: 1, r0: r});
        ok = 1;
        break
      }
    }
  }
  const rows = port ? Math.max(3, Math.floor((h * .27) / c)): 7;
  b.h = Math.max(b.h, rows);
  bench.b = b;
  const L = $('bl');
  L.style.cssText = `width:${cols*c+(port?0:1)}px;max-height:${rows*c+1}px;--c:${c}px`;
  if (port) {L.style.left = (w - cols * c) / 2 + 'px'; $('bi').style.bottom = rows * c + 22 + 'px'}
    else $('bi').style.bottom = L.style.left = '';
  drawBench();
  const li = L.getBoundingClientRect(), inf = $('bi').getBoundingClientRect(),
    tp = $('bt').getBoundingClientRect().bottom;
  bench.free = port ? {x: 0, y: tp, w, h: inf.top - tp}: {x: li.right, y: tp, w: inf.left - li.right, h: h - tp};
  if (bench.t == MODT) modCiz()
}
/* masa: malzemeler solda, ortada ok, çıkan eşya sağda (MSX). 3'ten çok malzeme iki sütuna dizilir: [x, z] */
const MSX = .34, masaYer = n => {
  const a = n > 3 ? Math.ceil(n / 2): n, l = [];
  for (let i = 0; i < n; i++) {
    const s = i < a ? 0: 1, m = s ? n - a: a, j = s ? i - a: i;
    l.push([n > 3 ? s ? -.24: -.48: -.36, m < 2 ? 0: m < 3 ? j * .34 - .17: j * .29 - .3])
  }
  return l
};
function drawBench() {
  $('bek').hidden = bench.t != MODT;
  $('bench').classList.toggle('modk', bench.t == MODT);
  const r = REC.find(q => q.k == bench.k) || {c: {}}, kl = recKil(r.k), ok = !kl && can(r.c), c = bench.c,
    own = k => total(k) + inSlot(k);
  $('bt').innerHTML = '<kbd>A</kbd>' +
    BTB().map(i => `<button role="tab" data-i="${i}" aria-selected="${i==bench.t}">${RTAB[i]}</button>`).join('') +
    '<kbd>D</kbd>';
  if (bench.t == MODT) return modCiz();
  $('bl').innerHTML = `<div class="grid" style="height:${bench.b.h*c}px">` + bench.b.i.map(o => {
    const q = REC.find(e => e.k == o.k), [iw, ih] = dim(o.k, 0);
    return `<button class="it${o.k==bench.k?' sel':''}${recKil(o.k)?' no kl':can(q.c)?'':' no'}" data-k="${o.k}" aria-label="${IT[o.k].n}" title="${IT[o.k].n}" style="left:${o.x*c}px;top:${o.y*c}px;width:${iw*c}px;height:${ih*c}px">${icon(o.k)}${recKil(o.k)?KLT:''}</button>`
  }).join('') + '</div>';
  const kg = (IT[r.k].kg * (r.n || 1)).toFixed(2).replace(/0$/, '').replace('.', ',');
  $('bi').innerHTML = `<h3>${IT[r.k].n}${r.n?` ×${r.n}`:''}</h3><div class="bb"><p>${r.s}</p><div class="st">${STAT[r.k]().map(([a,b])=>`<div><b>${a}</b> ${b}</div>`).join('')}</div><div class="nd">${Object.entries(r.c).map(([k,n])=>`<div class="${total(k)>=n||!S.mal?'':'low'}">${icon(k)}<span>${IT[k].n}</span><b>${total(k)}/${n}</b></div>`).join('')}</div><button id="bgo" class="hot" ${ok&&!bench.an?'':'disabled'}>${bench.an?'Yapılıyor…':kl?'Kilitli':ok?'Üret':'Malzeme yetmiyor'}</button>${kl?'<p class="klp">Araştırma masasında açılır</p>':''}</div><footer><span>Sende ${own(r.k)} var</span><span>${kg} kg</span></footer>`;
  const cok = Object.keys(r.c).length;
  $('btags').innerHTML = Object.entries(r.c).map(([k, n]) =>
    `<b class="${total(k)>=n||!S.mal?'':'low'}">${n}${cok > 3 ? '': ' ' + IT[k].n.toLocaleLowerCase('tr')}</b>`).join('') + '<i class="eok"></i>';
  const s = B3.spotI;
  s.clear();
  s.add(B3.model(r.k));
  B3.M2.forEach((g, i) => {
    g.clear();
    const k = Object.keys(r.c)[i];
    if (k) g.add(B3.pile(k))
  });
  bench.yr = masaYer(cok);
  bench.sc = Math.min(1, .46 / (B3.model(r.k).userData.w || .46))
}
function pickRec(k) {
  if (!bench || bench.an || bench.k == k) return;
  bench.k = k;
  bench.in = 0;
  snd('sayfa');
  drawBench();
  const f = [...$('bl').querySelectorAll('.it')].find(e => e.dataset.k == k);
  f && f.focus({preventScroll: true})
}
function craft() {
  if (!bench || bench.an) return;
  const r = REC.find(q => q.k == bench.k);
  if (!r || recKil(r.k) || !can(r.c)) return;
  if (calm) return done();
  bench.hn = 0;
  snd('suru');
  bench.an = .001;
  drawBench()
}
function done() {
  const r = REC.find(q => q.k == bench.k), w = make(r);
  snd('bitti');
  snd(r.k == 'pistol' ? 'kusan1':
    IT[r.k].eq == 'g' ? 'kusan2':
      r.k == 'ammo' || r.k == 'sacma' || r.k == 'tufek' ? 'mermi':
        IT[r.k].ek ? 'kusan2': IT[r.k].eq && IT[r.k].eq != 'm' ? 'giy': r.k == 'band' ? 'ara': 'kusan0',
    null, .9, 1, .22);
  bench.an = 0;
  bench.pop = 1;
  drawBench();
  const m = $('bm');
  m.textContent = `${IT[r.k].n} hazır. ${w}.`;
  m.classList.add('on');
  clearTimeout(bench.mt);
  bench.mt = setTimeout(() => m.classList.remove('on'), 2200);
  $('bgo').disabled ? 0: $('bgo').focus({preventScroll: true})
}
function benchKey(k, e) {
  if (k == 'escape' || k == 'e') return closeBench();
  if (k == 'a' || k == 'd') {
    if (!bench.an) {
      const l = BTB();
      benchTab(l[(l.indexOf(bench.t) + (k == 'd' ? 1: l.length - 1)) % l.length])
    }
    return
  }
  if (k.startsWith('arrow')) {
    e.preventDefault();
    if (bench.t == MODT) {
      const l = bench.b.i, i = l.findIndex(o => o.r0.w == bench.ws);
      l.length && modSec(l[(i + (k == 'arrowright' || k == 'arrowdown' ? 1: l.length - 1)) % l.length].r0.w);
      return
    }
    const l = REC.filter(r => r.t == bench.t), i = l.findIndex(r => r.k == bench.k);
    pickRec(l[(i + (k == 'arrowright' || k == 'arrowdown' ? 1: l.length - 1)) % l.length].k)
  }
}
function benchDraw() {
  if (MB.yeni && !bench.an) {MB.yeni = 0; drawBench()}
  const now = performance.now() / 1000, dt = Math.min(.05, now - (bench.last || now));
  bench.last = now;
  const {bs, be, ham, h0, spotI, M2, chips} = B3, f = bench.free, ease = x => 1 - Math.pow(1 - x, 3);
  const ppu = Math.min(f.w / (W < H ? 1.12: 1.2), (f.h - 34) / .7), t = Math.tan(15 * Math.PI / 180),
    D = clamp(H / (2 * t * ppu), 1.2, 5.2), el = 1.06;
  be.aspect = W / H;
  const px = calm ? 0: bench.mx * .05, py = calm ? 0: bench.my * .035;
  be.position.set(px, Math.sin(el) * D, Math.cos(el) * D + py);
  be.lookAt(0, 0, 0);
  be.setViewOffset(W, H, W / 2 - (f.x + f.w / 2), H / 2 - (f.y + f.h / 2 - 12), W, H);
  be.updateMatrixWorld();
  bench.in = calm ? 1: Math.min(1, bench.in + dt * 3.4);
  const q = ease(bench.in);
  const X0 = bench.t == MODT ? 0: MSX;
  let y = .009 + (1 - q) * .16, s = (.86 + .14 * q) * (X0 ? bench.sc: 1);
  spotI.position.x = X0;
  if (bench.pop > 0) {
    bench.pop = Math.max(0, bench.pop - dt * 1.7);
    const p = 1 - bench.pop;
    y += Math.sin(p * Math.PI) * .1;
    s *= 1 + Math.sin(p * Math.PI) * .12;
    spotI.rotation.y = calm ? 0: Math.sin(p * Math.PI) * .35
  } else spotI.rotation.y = 0;
  let near0 = 0;
  if (bench.an) {
    bench.an += dt / 1.35;
    const a = bench.an;
    near0 = ease(clamp(a * 2.2, 0, 1));
    const b = clamp((a - .25) / .7, 0, 1) * 3, sw = Math.abs(Math.cos(b * Math.PI)), hit = b % 1;
    {
      const n = Math.min(3, Math.floor(b + .5));
      if (n > (bench.hn || 0)) {
        bench.hn = n;
        const c = REC.find(q => q.k == bench.k).c;
        AU.last.cekic = AU.last.orsd = AU.last.makas = -9;
        snd((c.cloth || 0) >= (c.metal || 0) && c.cloth ? 'makas': (c.metal || 0) > (c.wood || 0) ? 'orsd': 'cekic')
      }
    }
    ham.position.set(X0 + .27, .055 + sw * .06 + (B3.model(bench.k).userData.h || 0), -.02);
    ham.rotation.set(Math.PI / 2, Math.PI * .86, .1 + sw * .85, 'YZX');
    chips.visible = b > .5;
    chips.position.set(X0, .03 + Math.sin(hit * Math.PI) * .07, -.07);
    chips.scale.setScalar(.5 + hit * 1.3);
    y += sw < .12 ? -.004: 0;
    if (a >= 1) {chips.visible = false; done()}
  }
  if (!bench.an) {ham.position.copy(h0[0]); ham.rotation.copy(h0[1])}
  spotI.position.y = y;
  spotI.scale.setScalar(s);
  const tags = [...$('btags').children];
  M2.forEach((g, i) => {
    const yr = bench.yr && bench.yr[i];
    if (!yr || bench.t == MODT) return;
    const [x0, z0] = yr;
    g.position.x = lerp(x0, X0, near0);
    g.position.z = lerp(z0, -.05, near0);
    g.scale.setScalar(Math.max(.001, (1 - near0 * .95) * (.6 + .4 * q) * (bench.yr.length > 2 ? .72: 1)));
    const e = tags[i];
    if (e) {
      scr.set(x0, 0, z0 + (bench.yr.length > 2 ? .055: .095)).project(be);
      e.style.transform = `translate(-50%,0) translate(${(scr.x+1)/2*W}px,${(1-scr.y)/2*H}px)`;
      e.style.opacity = bench.an ? 0: q
    }
  });
  const ok = $('btags').lastElementChild;
  if (ok && ok.className) {
    scr.set(-.03 - (bench.yr.length < 4 ? .02: .01), 0, 0).project(be);
    ok.style.transform = `translate(-50%,-50%) translate(${(scr.x+1)/2*W}px,${(1-scr.y)/2*H}px)`
  }
  U.uP.value.z = -99;
  const p = comp.passes[0];
  p.scene = bs;
  p.camera = be;
  const g = grade.uniforms;
  g.vk.value = 0;
  g.t.value = now % 10;
  g.ex.value = 1;
  g.tint.value.set(1, 1, 1);
  g.sat.value = 1.02;
  for (const m of MATS) m.envMapIntensity = .55 * (m.alphaTest ? .6: 1);
  envK = -1;
  comp.render();
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.clearRect(0, 0, cv.width, cv.height)
}
$('bt').onclick = e => {
  const b = e.target.closest('[data-i]');
  if (b && !bench.an) benchTab(+b.dataset.i)
};
$('bl').onclick = e => {const b = e.target.closest('[data-k]'); b && pickRec(b.dataset.k)};
/* ==== özellik kartı ==== q verilirse farkı gösterir: yeşil daha iyi, kırmızı daha kötü */
const sy1 = (n, b = 0) => String(+n.toFixed(b)).replace('.', ',');
function kartS(k, w, q) {
  if (ZIR(k)) return `<div class="krt"><div><span>Mavi zırh</span><b style="color:#7cc0ff">${zirYaz(w)}</b></div><div><span>Seviye</span><b>${IT[k].sv}/4</b></div></div>`;
  const o = silO(k, w), p = q && IT[q.k].eq == IT[k].eq ? silO(q.k, q): null, L = [], R = (ad, g, o2 = {}) => {
    const v = g(o), z = p ? g(p): null, bs = o2.b || 0, f = z == null ? 0: +(v - z).toFixed(bs),
      iy = o2.az ? f < 0: f > 0, bir = o2.u || '';
    let br = '';
    if (o2.bar) {
      const a = clamp(v, 0, 100), c = z == null ? a: clamp(z, 0, 100);
      br = `<i><u style="width:${Math.min(a,c)}%"></u>${a!=c?`<u class="${a>c?'iy':'ko'}" style="left:${Math.min(a,c)}%;width:${Math.abs(a-c)}%"></u>`:''}</i>`
    }
    L.push(`<div class="${o2.bar?'cb':''}${o2.bas?' bas':''}"><span>${ad}</span>${f?`<em class="${iy?'iy':'ko'}">${iy?'▲':'▼'} (${f>0?'+':'−'}${sy1(Math.abs(f),bs)})</em>`:''}<b>${o2.y?o2.y(o):sy1(v,bs)+bir}</b>${br}</div>`)
  };
  if (o.ml) {
    R('Hasar', o => o.d, {bas: 1});
    R('Sağlamlık', o => Math.ceil(o.du), {bar: 1, u: '%'});
    R('Kafaya vurma', o => o.kf * 100, {bar: 1, u: '%'});
    R('Vuruş hızı', o => o.hz, {u: '/dk'});
    R('Menzil', o => o.mz, {b: 1, u: ' m'});
    R('Savurma', o => o.kb);
    R('Yorma', o => o.yo, {az: 1})
  } else {
    R('Hasar', o => o.d * o.n2, {bas: 1, y: o => o.n2 > 1 ? `${o.n2}×${sy1(o.d)}`: sy1(o.d)});
    R('Sağlamlık', o => Math.ceil(o.du), {bar: 1, u: '%'});
    R('İsabet', o => o.is, {bar: 1, u: '%'});
    R('Kullanım', o => o.er, {bar: 1, u: '%'});
    R('Güvenilirlik', o => o.gv, {bar: 1, u: '%'});
    R('Menzil', o => Math.round(o.mz), {u: ' m'});
    R('Yatay tepme', o => Math.round(o.yy), {az: 1});
    R('Dikey tepme', o => Math.round(o.dy), {az: 1});
    R('Atış hızı', o => Math.round(o.hz), {u: '/dk'});
    R('Doldurma', o => o.tek ? o.rl * o.mg: o.rl, {b: 1, u: ' sn', az: 1});
    R('Şarjör', o => o.mg);
    L.push(`<div><span>Mermi</span><b class="cl">${icon(o.c)}${IT[o.c].n.replace(' mermi','').replace(' fişeği','')}</b></div>`)
  }
  return `<div class="krt">${L.join('')}</div>`
}
const kgS = (k, w) => {
  const e = w && w.ek ? Object.values(w.ek).filter(Boolean): [];
  return sy1(IT[k].kg + e.reduce((n, x) => n + IT[x].kg, 0), 1) + ' kg'
}, ekS = (k, w) => {
  const a = EKY[k];
  return ZIR(k) ? 'Göğüslük': a ? `Eklenti ${w&&w.ek?Object.values(w.ek).filter(Boolean).length:0}/${Object.keys(a).length}`: 'Yakın silah'
};
/* çantada: seçilen ya da fareyle üstüne gelinen silahın kartı */
let hovR = null;
function kartKoy() {
  const el = $('ikart'), r = !inv || drag ? null: hovR || sel, k = r && r.it && !r.it.q && r.it.k;
  if (!k || !SIL(k)) {el.hidden = true; return }
  const w = r.it.su && r.it.su.k ? r.it.su: newW(k), g = IT[k].eq == 'g',
    s0 = g ? useGun ? gs(): S.eq.a ? 'a': 'b': 'm', ref = r.slot ? null: EW(s0);
  const e = w.ek && Object.values(w.ek).filter(Boolean).map(x => IT[x].n).join(', ');
  el.innerHTML = `<h3>${IT[k].n}</h3><p>${IT[k].d}${e?`<br><q>${e}</q>`:''}${w.jm?'<br><q>Tutukluk yapmış</q>':''}</p>${kartS(k,w,ref!=w?ref:null)}<footer><span>${g?`Dolu: ${w.m}`:''}${g?' · ':''}${ekS(k,w)}</span><span>${kgS(k,w)}</span></footer>`;
  el.hidden = false;
  const it = [...document.querySelectorAll('#inv .it,#inv .slot')].find(x =>
    x.ref && (r.slot ? x.ref.slot == r.slot: x.ref.it == r.it));
  if (!it) return;
  const b = it.getBoundingClientRect(), c = el.getBoundingClientRect(), W = innerWidth, H = innerHeight;
  if (H < 480) {
    el.style.left = (r.slot ? W - c.width - 6: Math.max(6, $('ivb').getBoundingClientRect().left - c.width - 8)) +
      'px';
    el.style.top = '6px';
    return
  }
  let x = b.right + 10, y = clamp(b.top - 20, 6, Math.max(6, H - c.height - 6));
  if (x + c.width > W - 6) x = b.left - c.width - 10;
  if (x < 6) {
    x = clamp(b.left + b.width / 2 - c.width / 2, 6, W - c.width - 6);
    y = b.top > H / 2 ? Math.max(6, b.top - c.height - 8): Math.min(b.bottom + 8, H - c.height - 6)
  }
  el.style.left = x + 'px';
  el.style.top = y + 'px'
}
$('inv').addEventListener('pointermove', e => {
  if (e.pointerType != 'mouse') return;
  const el = !drag && e.target.closest && e.target.closest('.it,.slot'),
    r = el && el.ref && !el.ref.it.q && SIL(el.ref.it.k) ? el.ref: null;
  if (r != hovR) {hovR = r; kartKoy()} else if (drag) $('ikart').hidden = true
});
/* ==== masa: silahlarım ==== */
const MODT = 6, modS = () => {
  const L = [];
  for (const s of['a', 'b', 'm', 'c']) {
    const w = EW(s);
    if (w) L.push({k: w.k, w, y: s == 'c' ? 'Üstünde': 'Kuşandın'})
  }
  const F = (b, y) => {
    for (const o of b.i) if (OZEL(o.k) && !o.q) {
      if (!o.su || !o.su.k) o.su = newW(o.k);
      L.push({k: o.k, w: o.su, y})
    }
  };
  F(S.bag, 'Çantanda');
  F(S.store, 'Sandığında');
  for (const b of boxes()) F(b, 'Rafında');
  return L.sort((a, b) => (IT[a.k].eq == 'g' ? 0: 1) - (IT[b.k].eq == 'g' ? 0: 1))
};
const modW = () => {const L = bench.mw || []; return L.find(q => q.w == bench.ws) || L[0] || null};
function modCiz() {
  const c = bench.c, r = modW();
  bench.ws = r && r.w;
  $('bl').innerHTML = `<div class="grid" style="height:${bench.b.h*c}px">` + bench.b.i.map((o, i) => {
    const [iw, ih] = dim(o.k, 0), w = o.r0.w;
    return `<button class="it${w==bench.ws?' sel':''}" data-w="${i}" aria-label="${IT[o.k].n}" title="${IT[o.k].n}, ${o.r0.y.toLocaleLowerCase('tr')}" style="left:${o.x*c}px;top:${o.y*c}px;width:${iw*c}px;height:${ih*c}px">${icon(o.k)}${sagB(w)}</button>`
  }).join('') + '</div>';
  $('btags').innerHTML = '';
  const s = B3.spotI, E = $('bek');
  s.clear();
  for (const g of B3.M2) g.clear();
  if (!r) {
    $('bi').innerHTML = '<h3>Tamir edilecek şey yok</h3><div class="bb"><p style="display:block!important">Önce bir silah ya da zırh üret, ya da şehirde bul.</p></div>';
    E.hidden = true;
    return
  }
  const {k, w} = r, g = IT[k].eq == 'g', t = tamirC(w), ok = t && can(t), h = w.du >= 99.5;
  s.add(modelW(k, w));
  $('bi').innerHTML = `<h3>${IT[k].n}</h3><div class="bb mod">${kartS(k,w,bench.pw)}${h?'':`<div class="nd">${Object.entries(t).map(([q,n])=>`<div class="${total(q)>=n||!S.mal?'':'low'}">${icon(q)}<span>${IT[q].n}</span><b>${total(q)}/${n}</b></div>`).join('')}</div>`}<button id="btm" class="hot" ${ok&&!h?'':'disabled'}>${h?ZIR(k)?'Mavi dolu':'Sağlam':ok?'Tamir et':'Tamir malzemesi yetmiyor'}</button></div><footer><span>${r.y}</span><span>${kgS(k,w)}</span></footer>`;
  E.hidden = !g;
  if (!g) return;
  const Y = EKY[k];
  if (!Y[bench.yu]) bench.yu = Object.keys(Y)[0];
  const y = bench.yu, on = w.ek[y];
  E.innerHTML = `<div class="sc">${Y[y].map(e=>{const n=total(e),me=on==e;return`<button data-e="${e}" class="${me?'on':''}" ${me||n?'':'disabled'}>${icon(e)}<span>${IT[e].n}<small>${me?'Takılı, çıkar':n?IT[e].d:'Sende yok, Eklenti kısmında yap'}</small></span></button>`}).join('')}</div><div class="yv">${Object.keys(Y).map(q=>`<button data-y="${q}" class="${q==y?'on':''}" aria-pressed="${q==y}">${w.ek[q]?icon(w.ek[q]):'<i>+</i>'}<small>${YUV[q]}</small></button>`).join('')}</div>`;
  const f = bench.free;
  if (f) {
    E.style.left = f.x + f.w / 2 + 'px';
    E.style.maxWidth = Math.max(220, f.w - 10) + 'px';
    E.style.bottom = innerHeight - f.y - f.h + 8 + 'px'
  }
}
function modTak(e) {
  const r = modW();
  if (!r || bench.an) return;
  const w = r.w, y = IT[e].ek, on = w.ek[y];
  bench.pw = JSON.parse(JSON.stringify(w));
  if (on == e) w.ek[y] = ''; else {
    if (!total(e)) return;
    pay({[e]: 1}, 1);
    w.ek[y] = e
  }
  if (on) give(on, 1);
  const mg = silO(r.k, w).mg;
  if (w.m > mg) {give(GS[r.k].c, w.m - mg); w.m = mg}
  snd(on == e ? 'kusan0': 'kusan2');
  bench.pop = 1;
  save();
  modCiz()
}
function modTamir() {
  const r = modW(), c = r && tamirC(r.w);
  if (!c || !can(c)) return;
  pay(c);
  bench.pw = JSON.parse(JSON.stringify(r.w));
  r.w.du = 100;
  r.w.jm = 0;
  snd('orsd');
  snd('bitti', null, 1, 1, .25);
  bench.pop = 1;
  save();
  const m = $('bm');
  m.textContent = `${IT[r.k].n} tamir edildi.`;
  m.classList.add('on');
  clearTimeout(bench.mt);
  bench.mt = setTimeout(() => m.classList.remove('on'), 2200);
  modCiz()
}
function modSec(w) {
  bench.ws = w;
  bench.pw = null;
  bench.in = 0;
  snd('sayfa');
  modCiz()
}
$('bl').addEventListener('click', e => {
  const b = e.target.closest('[data-w]');
  b && modSec(bench.b.i[+b.dataset.w].r0.w)
});
$('bi').addEventListener('click', e => {
  if (e.target.id == 'btm') modTamir()
});
$('bek').onclick = e => {
  const y = e.target.closest('[data-y]'), q = e.target.closest('[data-e]');
  if (y) {
    bench.yu = y.dataset.y;
    bench.pw = null;
    snd('tik');
    modCiz()
  } else if (q) modTak(q.dataset.e)
};
/* masada üstünde eklentileriyle duran silah */
function modelW(k, w) {
  const o = B3.model(k).clone(), i = o.children[0] && o.children[0].children[0];
  if (!i) return o;
  if (w && w.ek && w.ek.s && SARJ[k] && masaHazir(k)) i.children[0].geometry = sarjsiz(k, MH[k]);
  if (w && w.ek) for (const y in w.ek) if (w.ek[y]) {
    let[n, x, q, z, s] = ekYer(k, y, w.ek[y]);
    const Y = masaHazir(k) && MNTB[k] && MNTB[k][y], H = masaHazir(n);
    if (Y)[x, q, z] = Y;
    for (const p of H ? [H]: LIB[n]) {
      const m = new THREE.Mesh(p.g, p.m);
      m.scale.setScalar(s);
      m.position.set(x, q, z);
      m.castShadow = m.receiveShadow = true;
      i.add(m)
    }
  }
  return o
}
/* küçük sağlamlık çizgisi */
const sagB = w =>
  w && w.du < 99.5 ? `<i class="sag${w.du<=20?' az':''}"><u style="width:${Math.max(4,w.du)}%"></u></i>`: '';
$('bl').ondblclick = e => {e.target.closest('[data-k]') && craft()};
$('bi').onclick = e => {
  if (e.target.id == 'bgo') craft()
};
$('bx').onclick = closeBench;
$('bench').onpointermove = e => {
  if (bench && e.pointerType == 'mouse') {
    bench.mx += ((e.clientX / W - .5) * 2 - bench.mx) * .2;
    bench.my += ((e.clientY / H - .5) * 2 - bench.my) * .2
  }
};
addEventListener('resize', () => {bench && layBench()});
const vol = (n, k) =>
  `<label class="item"><div>${n}</div><input type="range" min="0" max="1" step=".05" value="${AU.v[k]}" data-v="${k}"></label>`;
let aySek = 'ses';
function grafUyg() {
  /* telefonda başta Düşük gelir */
  qual = AU.v.q ?? (phone ? 2: 0);
  slow = 0;
  const n = [phone ? 2048: 4096, 2048, 1024][qual];
  if (sun.shadow.mapSize.x != n) {
    sun.shadow.mapSize.setScalar(n);
    if (sun.shadow.map) {sun.shadow.map.dispose(); sun.shadow.map = null}
  }
  hafifUyg()
}
function setPanel() {
  const ac = (k, n, a, b, on, h = 1) => item(n, on ? a: b, k, on ? 'Kapat': 'Aç', !0, on && h ? 'hot': ''),
    tus = (k, n) => `<div class="item"><div>${n}</div><kbd>${k}</kbd></div>`, kq = phone ? qual + '': AU.v.q == null ? 'o': AU.v.q + '',
    kay = $('card').className == 'ayk' && $('card').dataset.s == aySek ? $('card').lastElementChild.scrollTop: 0;
  const B = {ses: () => vol('Oyun sesleri', 's') + vol('Kuş sesleri', 'a') + vol('Menü müziği', 'm'),
    gor: () =>
      `<div class="item"><div>Grafik kalitesi<small>${phone?['Yüksek: bütün efektler açık, en yavaşı','Orta: daha net, lambalar parlar','Düşük: en akıcı hâli'][qual]:kq=='o'?'Cihazın zorlanırsa oyun kendisi düşürür':'Oyun takılırsa düşür'}</small></div><div class="sec">${(phone?[['2','Düşük'],['1','Orta'],['0','Yüksek']]:[['o','Otomatik'],['0','Yüksek'],['1','Orta'],['2','Düşük']]).map(q=>`<button data-a="kal:${q[0]}" class="${kq==q[0]?'hot':''}" aria-pressed="${kq==q[0]}">${q[1]}</button>`).join('')}</div></div>` +
        item('Savaş efektleri',
          S.efz ? 'Az: telefon takılırsa bunu kullan': 'Çok: parlama, sarsıntı ve dağılan eşyalar', 'defz',
          S.efz ? 'Çok yap': 'Az yap') +
        (phone && navigator.vibrate ?
          item('Titreşim', S.ttk ? 'Kapalı': 'Açık: yara alınca, sert vuruşta ve patlamada', 'dttk', S.ttk ? 'Aç': 'Kapat'):
          '') +
        item('Hız ölçümü', OLC.on ? 'Açık: oynarken veri toplar': 'Kapalı', 'dolc', OLC.on ? 'Kapat': 'Aç') +
        (OLC.on ? item('Ölçüm raporu', 'Kopyalayıp sohbete yapıştır', 'dolr', 'Göster'): '') +
        (document.fullscreenEnabled ?
          item('Tam ekran', document.fullscreenElement ? 'Açık': 'Kapalı', 'tam',
            document.fullscreenElement ? 'Çık': 'Aç'):
          ''),
    kon: () =>
      phone ?
        [['Sol çubuk', 'Yürü, sonuna kadar itersen koş'],
          ['Ateş düğmesi', 'Sürükle: nişan al. Sonuna kadar it: ateş et'], ['Vur düğmesi', 'Yakın silahla vur'],
          ['Alttaki yuvalar', 'Silah değiştir, bandaj, yemek ve su kullan'], ['Fener', 'Işığı aç, kapat'],
          ['Çömel', 'Sessiz yürü']].map(q =>
          `<div class="item"><div>${q[0]}<small>${q[1]}</small></div></div>`).join(''):
        [['W A S D', 'Yürü'], ['Shift', 'Koş'], ['C', 'Çömel'], ['Boşluk', 'Atla'], ['Sağ tık', 'Nişan al'],
          ['Sol tık', 'Ateş et, vur'], ['R', 'Şarjör doldur'], ['Q', 'Silah değiştir'], ['E', 'Kullan, ara, konuş'],
          ['F', 'Fener'], ['Tab', 'Çanta'], ['1 - 6', 'Yuvalar'], ['7 - 8', 'Tuzak kur'], ['H', 'İyileş'],
          ['M', 'Harita']].map(q =>
          tus(...q)).join(''),
    den: () =>
      devAyar() + ac('dhz5', '5 kat hız', 'Açık: haritayı hızlı gezersin, enerjin gitmez', 'Kapalı', !!S.hz5) +
        item('Silah denemesi', 'Silahı seç, depo, AVM ya da şehirde dene', 'dpan', 'Aç') +
        item('Giriş yolunu oyna', 'Yukarı çıkış haritasını baştan başlatır', 'dyol', 'Oyna') +
        ac('dmal', 'Sınırsız malzeme', 'Açık: kurma, onarım ve üretim malzeme istemez', 'Kapalı', !S.mal) +
        ac('dbd', 'Bedava araştırma', 'Açık: kilitler kağıt ve plan istemez', 'Kapalı', !S.kgt) +
        ac('dkac', 'Bütün kilitler açık', 'Açık: her şeyi kurup üretebilirsin', 'Kapalı', !!S.dk) +
        ac('dacl', 'Açlık ve susuzluk olmasın', 'Açık: hep dolu kalır', 'Kapalı', !S.acl) +
        ac('dbko', 'Baktığın yer açılsın', 'Açık: AVM\'de önünü kapatan duvar ve merdiven saydamlaşır', 'Kapalı',
          !S.bko) +
        (ANA ? '':
          item('100 araştırma kağıdı', 'Çantana, sığmazsa sandığına girer', 'dkg', 'Ver') +
            item('Bütün silahlar ve kıyafetler', 'Hepsini giydirir, 200 mermi verir', 'trial', 'Ver') +
            item('Yağmur', '2 dakika yağmur yağdırır', 'dyag', 'Yağdır')),
    oyn: () =>
      (ANA || G.tren ? '': item('Ana menü', 'Oyunun kaydedilir', 'ana', 'Dön')) +
        item('Araştırmayı sıfırla', 'Ağaçta açtıkların yeniden kilitlenir', 'dar', 'Sıfırla') +
        item('Oyunu sıfırla', 'Evin, eşyaların ve depon silinir', 'reset', 'Sıfırla') +
        item('Model yapımcıları', 'Arabaları ve eşyaları yapanlar', 'dyapim', 'Aç')};
  panel(`<header><h2>Ayarlar</h2><button data-a="close" class="hot">Kapat</button></header><nav role="tablist">${[['ses','Ses'],['gor','Görüntü'],['kon','Kontroller'],['den','Deneme'],['oyn','Oyun']].map(q=>`<button role="tab" data-a="sek:${q[0]}" aria-selected="${aySek==q[0]}">${q[1]}</button>`).join('')}</nav><section>${B[aySek]()}</section>`);
  const c = $('card');
  c.className = 'ayk';
  c.dataset.s = aySek;
  c.lastElementChild.scrollTop = kay;
  c.querySelector('[aria-selected=true]').focus({preventScroll: true})
}
$('bSet').onclick = setPanel;
{
  const b = $('bSet').cloneNode(true);
  b.id = 'bSet2';
  b.hidden = true;
  $('bFen').after(b);
  b.onclick = () => {
    b.blur();
    if (!PER && !kon && !tic && !PLG) setPanel()
  }
}
