/* KONU: İnşa kataloğu, hızlı çubuk, yapı menüsü */
/* yapı kartlarının resimleri oyundaki modellerden çekilir */
let THUMB = null;
function thumbs() {
  THUMB = {};
  const w = 440, h = 320, rt = new THREE.WebGLRenderTarget(w, h), s = new THREE.Scene(),
    q = new THREE.OrthographicCamera(-1, 1, 1, -1, .1, 20), buf = new Uint8Array(w * h * 4), PI = Math.PI;
  rt.texture.encoding = THREE.sRGBEncoding;
  s.environment = sc.environment;
  s.add(new THREE.HemisphereLight(0xdfe6ea, 0x6a5a44, .9));
  const l = new THREE.DirectionalLight(0xffe6bf, 1.9);
  l.position.set(-1, 3, 3);
  s.add(l);
  const was = gl.getRenderTarget(), cc = gl.getClearColor(new THREE.Color()).clone(), ca = gl.getClearAlpha(),
    z0 = U.uP.value.z, au = gl.shadowMap.autoUpdate;
  U.uP.value.z = -99;
  gl.shadowMap.autoUpdate = false;
  for (const k in DEF) {
    if (k == 'turret') continue;
    const g = new THREE.Group();
    capt = [];
    if (k == 'floor') put('tile', -.5, 0, -.5, 0, 1);
      else cell3({x: -1, y: -1, t: k, lv: 1, side: 'me', v: .5, r: 0, o: 0,
        ...(k == 'pencere' ? {t: 'wall', pn: 1}:
          k == 'tarla' ? {ek: {k: 'domates', p: 1, w: 9, T: ZMN()}}:
            k == 'sebil' ? {sb: 8}:
              k == 'perde' ? {t: 'wall', pn: 1, pr: {s: 0}}:
                k == 'tablo' ? {t: 'wall', tb: {s: 0, v: 1}}:
                  k == 'sera' ? {t: 'tarla', sr: 1, ek: {k: 'domates', p: .7, w: 9, T: ZMN()}}: {})});
    if (k == 'wall' || k == 'fence' || k == 'tablo')
      [1, 3].forEach(i => put(k != 'fence' ? armK(1, 2, 1, i): 'farm', -.5, 0, -.5, DIR[i][2]));
    for (const [m, q]of capt) for (const p of LIB[m]) {
      const o = new THREE.Mesh(p.g, p.m);
      o.matrixAutoUpdate = false;
      o.matrix.copy(q);
      g.add(o)
    }
    capt = null;
    s.add(g);
    g.updateMatrixWorld(true);
    const b = new THREE.Box3().setFromObject(g), c0 = b.getCenter(new V3());
    q.position.set(c0.x + Math.sin(YAW) * 4, c0.y + 2.9, c0.z + Math.cos(YAW) * 4);
    q.lookAt(c0);
    q.updateMatrixWorld();
    let X = .1, Y = .1;
    for (let i = 0; i < 8; i++) {
      v1.set(i & 1 ? b.max.x: b.min.x, i & 2 ? b.max.y: b.min.y,
        i & 4 ? b.max.z: b.min.z).applyMatrix4(q.matrixWorldInverse);
      X = Math.max(X, Math.abs(v1.x));
      Y = Math.max(Y, Math.abs(v1.y))
    }
    const e = Math.max(X / w * h, Y) * 1.03;
    q.left = -e * w / h;
    q.right = e * w / h;
    q.top = e;
    q.bottom = -e;
    q.updateProjectionMatrix();
    gl.setRenderTarget(rt);
    gl.setClearColor(0, 0);
    gl.clear();
    gl.render(s, q);
    gl.readRenderTargetPixels(rt, 0, 0, w, h, buf);
    s.remove(g);
    const im = new ImageData(new Uint8ClampedArray(buf.buffer.slice(0)), w, h),
      a = cv2(w, h, g2 => g2.putImageData(im, 0, 0));
    THUMB[k] = cv2(w / 2, h / 2, g2 => {
      g2.imageSmoothingQuality = 'high';
      g2.setTransform(1, 0, 0, -1, 0, h / 2);
      g2.drawImage(a, 0, 0, w / 2, h / 2)
    }).toDataURL()
  }
  gl.setRenderTarget(was);
  gl.setClearColor(cc, ca);
  gl.shadowMap.autoUpdate = au;
  U.uP.value.z = z0;
  rt.dispose()
}
const TSV = p =>
  `<svg viewBox="0 0 48 40" aria-hidden="true" stroke="#14110c" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round">${p}</svg>`,
  TIC = {up: TSV('<path d="M24 4l15 15h-9v17H18V19H9z" fill="#9ccb5a"/>'),
    mv: TSV('<path d="M24 2l7 8h-4v7h7v-4l8 7-8 7v-4h-7v7h4l-7 8-7-8h4v-7h-7v4l-8-7 8-7v4h7v-7h-4z" fill="#d9c24a"/>'),
    del: TSV('<path d="M10 37L30 14" stroke-width="9"/><path d="M10 37L30 14" stroke="#b07a45" stroke-width="5"/><path d="M20 7l8-5 14 13-4 7-6-3-5-6z" fill="#a7aaa8"/>')};
TIC.sus = TIC.rfT = TIC.rf1 = TIC.hl = TIC.del;
/* aynı eşyanın çeşitleri: baş eşya -> çeşitler; katalogda tek kart görünür */
const CES = {};
const KT = {on: 0, c: -1, q: '', y: 0, g: null},
  sade = t => t.toLocaleLowerCase('tr').replace(/[ıçğöşüâî]/g, c => 'icgosuai'['ıçğöşüâî'.indexOf(c)]),
  malY = c =>
    Object.entries(c).map(([q, n]) =>
      `<i class="${total(q)>=n||!S.mal?'':'low'}"><svg viewBox="0 0 17 17" aria-label="${N[q]}">${IC[q]}</svg>${n}</i>`).join('');
/* hızlı çubuk: sabitlenenler kalır, yeni seçilen en eskisinin yerine geçer; diğerleri yer değiştirmez */
const HZK = 6, hiz = () => {
  if (!S.hiz) S.hiz = ['bench', 'wall', 'door', 'floor', 'chest'].map((k, i) => ({k, t: i, p: 0}));
  if (S.hiz.some(o => kilit(o.k))) S.hiz = S.hiz.filter(o => !kilit(o.k));
  return S.hiz
}, hizEkle = k => {
  const h = hiz(), t = Math.max(0, ...h.map(o => o.t)) + 1, o = h.find(o => o.k == k);
  if (o) return void(o.t = t);
  if (h.length < HZK) return void h.push({k, t, p: 0});
  const b = h.filter(o => !o.p).sort((a, b) => a.t - b.t)[0];
  if (b) {b.k = k; b.t = t}
};
function sabitle(k) {
  if (kilit(k)) return void katSoz(kilSoz(k));
  const h = hiz();
  let o = h.find(o => o.k == k);
  if (o && o.p) o.p = 0; else {
    if (h.filter(o => o.p).length >= HZK) return void katSoz('En fazla ' + HZK + ' eşya sabitlenir');
    hizEkle(k);
    o = h.find(o => o.k == k);
    if (o) o.p = 1
  }
  save();
  tools();
  katCiz()
}
let ksT = 0;
function katSoz(t) {
  $('ksoz').textContent = t;
  $('ksoz').hidden = false;
  clearTimeout(ksT);
  ksT = setTimeout(() => {$('ksoz').hidden = true}, 1800)
}
function katAc() {
  if (!build || build.mv) return;
  for (const k in keys) keys[k] = 0;
  stick.x = stick.y = 0;
  if (!THUMB) thumbs();
  menKapa();
  KT.on = 1;
  KT.a = 0;
  KT.g = null;
  KT.q = '';
  if (KT.c >= 0 && !CATS[KT.c][1].some(k => !kilit(k))) KT.c = -1;
  $('kara').value = '';
  $('kat').hidden = false;
  katCiz(1)
}
function katKapa() {
  KT.on = 0;
  $('kat').hidden = true;
  $('kara').blur()
}
function katCiz(bas) {
  if (!KT.on) return;
  const alt = new Set(Object.values(CES).flatMap(l => l.slice(1))),
    gor = k => KT.y ? !kilit(k) && can(DEF[k].cost[0]): KT.a || !kilit(k), uy = k => (CES[k] || [k]).filter(gor),
    kl = CATS.flatMap(c => c[1]).some(kilit), q = sade(KT.q.trim()),
    say2 = l => l.filter(k => !alt.has(k) && uy(k).length).length;
  $('kbol').innerHTML = [['Hepsi', CATS.flatMap(c => c[1])], ...CATS].map((c, i) =>
    i && !KT.a && !c[1].some(k => !kilit(k)) ? '':
      `<button role="tab" data-c="${i-1}" aria-selected="${!q&&!KT.g&&i-1==KT.c}">${c[0]}<small>${KT.y||!KT.a?say2(c[1]):c[1].filter(k=>!kilit(k)).length+'/'+say2(c[1])}</small></button>`).join('');
  $('ky').setAttribute('aria-pressed', !!KT.y);
  $('ktum').hidden = !kl;
  $('ktum').setAttribute('aria-pressed', !!KT.a);
  $('kelde').innerHTML = bedE();
  const G1 = (b, l) => l.length ? (b ? `<h3>${b}</h3>`: '') + `<div class="kg">${l.map(kart).join('')}</div>`: '';
  let h = '';
  if (q)
    h = G1('',
      CATS.flatMap(c => c[1].filter(k => sade(DEF[k].n + ' ' + c[0]).includes(q) && gor(k))).map(k => [k, 1]));
    else if (KT.g) h = `<button data-g="" class="kger">‹ Geri</button>` + G1(DEF[KT.g].n, uy(KT.g).map(k => [k, 1]));
      else CATS.forEach((c, i) => {
    if (KT.c < 0 || KT.c == i)
      h += G1(KT.c < 0 ? c[0]: '', c[1].filter(k => !alt.has(k) && uy(k).length).map(k => [k]))
  });
  $('klis').innerHTML = h ||
    `<p>${q?KT.a||!CATS.some(c=>c[1].some(k=>kilit(k)&&sade(DEF[k].n+' '+c[0]).includes(q)))?'Bu isimde bir eşya yok.':'Bu eşya henüz kilitli. Görmek için Tümünü göster düğmesine bas.':'Elindeki malzemeyle yapabileceğin bir şey yok.'}</p>`;
  if (bas) $('klis').scrollTop = 0
}
const bedE = () =>
  MATK.map(k => `<i><svg viewBox="0 0 17 17" aria-label="${N[k]}">${IC[k]}</svg>${total(k)}</i>`).join(''),
  MATK = [...new Set(Object.values(DEF).flatMap(d => Object.keys(d.cost[0])))];
const KLT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.500 11V7.500a4.500 4.500 0 0 1 9 0V11" fill="none" stroke="currentColor" stroke-width="2.600"/><rect x="4.500" y="10.500" width="15" height="11" rx="2" fill="currentColor"/><path d="M12 14.500v3.500" stroke="#1b1c17" stroke-width="2.400" stroke-linecap="round"/></svg>';
function kart([k, tek]) {
  const d = DEF[k];
  if (!CES[k] && kilit(k))
    return `<div class="kk kil"><button data-l="${k}" aria-label="${d.n}, kilitli"><img src="${THUMB[k]}" alt=""><b>${d.n}</b><small>${BINF[k]||''}</small><span>${KLT}Kilitli</span></button></div>`;
  const v = !tek && CES[k], o = hiz().find(o => o.k == k && o.p);
  return `<div class="kk ${can(d.cost[0])?'':'no'}"><button data-t="${v?'':k}" data-g="${v?k:''}"><img src="${THUMB[k]}" alt=""><b>${d.n}</b><small>${v?v.length+' çeşit':BINF[k]||''}</small><span>${v?'':malY(d.cost[0])}</span></button>${v?'':`<button class="kpin" data-p="${k}" aria-pressed="${!!o}" aria-label="${d.n}: çubuğa sabitle" title="Çubuğa sabitle"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.800l2.900 6 6.500.800-4.800 4.500 1.300 6.500L12 17.400l-5.900 3.200 1.300-6.500L2.600 9.600l6.500-.800z"/></svg></button>`}</div>`
}
$('kat').onclick = e => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (b.id == 'kx') return katKapa();
  if (b.id == 'ky') {
    KT.y = KT.y ? 0: 1;
    KT.a = 0;
    if (KT.c >= 0 && !CATS[KT.c][1].some(k => !kilit(k))) KT.c = -1;
    return katCiz(1)
  }
  if (b.id == 'ktum') {
    KT.a = KT.a ? 0: 1;
    KT.y = 0;
    if (!KT.a && KT.c >= 0 && !CATS[KT.c][1].some(k => !kilit(k))) KT.c = -1;
    return katCiz(1)
  }
  if (d.p) return sabitle(d.p);
  if (d.l) {snd('tik'); return katSoz(kilSoz(d.l))}
  if (d.c != null) {
    KT.c = +d.c;
    KT.g = null;
    KT.q = '';
    $('kara').value = '';
    return katCiz(1)
  }
  if (d.t) return setTool(d.t);
  if (d.g != null) {KT.g = d.g || null; katCiz(1)}
};
$('kara').oninput = () => {
  KT.q = $('kara').value;
  KT.g = null;
  katCiz(1)
};
/* kurulu yapıya dokununca açılan menü */
const BOY = {posta: 1.1, ocak: .9, varil: 1, kumes: 1.1, lamba: 1.3,
  citkapi: .9, dtelli: .4, malz: 1.3, arma: 1.7, mraf: 1.6, kitaplik: 1.6, sebil: 1.3, tarla: .2, wall: 2, door: 2,
  rack: 1.6, ward: 1.6, fridge: 1.6, spike: .4, fence: .9},
  evim = (x, y) => {const c = at(x, y), e = c && c.of && !c.nat ? c.of: c; return e && !e.nat && DEF[e.t] ? e: null};
function dokun(e) {
  const q = pick(e.clientX, e.clientY);
  if (!q || q.x < 0 || q.y < 0 || q.x >= G.w || q.y >= G.h) return null;
  if (EKK.has(tool)) {
    if (tool == 'cati' && rfV(q.x, q.y)) return {rf: 1, x: q.x, y: q.y};
    const g = build.g;
    build.g = {x: q.x, y: q.y};
    const p = plan();
    build.g = g;
    if (p && p.ok) return null
  }
  if (tool == 'sec') {
    const X = (q.x + .5) * T, Y = (q.y + .5) * T, b = proj(X, 0, Y).y - proj(X, 1, Y).y;
    for (const h of[1.7, 1.3, .8, .4]) {
      const r = pick(e.clientX, e.clientY + b * h), o = r && evim(r.x, r.y);
      if (o && (BOY[o.t] || .8) >= h) return {e: o, x: o.x, y: o.y}
    }
  }
  const o = evim(q.x, q.y);
  if (o) return {e: o, x: o.x, y: o.y};
  if (S.hl && S.hl[q.x + ',' + q.y] && (tool == 'sec' || tool == 'hali')) return {hl: 1, x: q.x, y: q.y};
  return S.fl[q.x + ',' + q.y] && (tool == 'sec' || tool == 'floor') ? {fl: 1, x: q.x, y: q.y}: null
}
function menAc(m) {
  build.men = m;
  menCiz();
  snd('don')
}
function menKapa() {
  if (build) build.men = null;
  $('ymen').hidden = true
}
function menCiz() {
  const m = build && build.men;
  if (!m) return;
  const e = m.e,
    b = (k, n, alt, dis, no) =>
      `<button data-m="${k}" ${dis?'disabled':''}>${TIC[k]}<b>${n}</b><span class="${no?'low':''}">${alt}</span></button>`;
  let h;
  if (m.hl) h = `<h4>Halı</h4><div>${b('hl','Sök',S.mal?'1 kumaş döner':'Malzeme dönmez')}</div>`; else if (m.rf) {
    const n = catiGr(m.x, m.y).length;
    h = `<h4>Çatı</h4><div>${b('rfT','Hepsini sök',(n>>1)+' odun döner')}${b('rf1','Bu kareyi sök','&nbsp;')}</div>`
  } else if (m.fl) h = `<h4>Parke</h4><div>${b('del','Sök',S.mal?'1 odun döner':'Malzeme dönmez')}</div>`; else {
    const d = DEF[e.t], k = d.cost[e.lv],
      q = S.mal ? Object.fromEntries(Object.entries(d.cost[0]).map(([k, v]) => [k, v >> 1]).filter(a => a[1])): {},
      hp = Math.ceil(e.hp / e.max * 100);
    h = `<h4>${d.ln?d.ln[e.lv-1]+(e.pn?', pencereli':''):d.n+(d.cost.length>1?' '+e.lv+'. seviye':'')}${hp<100?`<small>Sağlamlık %${hp}</small>`:''}</h4><div>${d.cost.length>1?b('up',k?'Yükselt':'En üst',k?malY(k):'seviyede',!k||!can(k)):''}${b('mv','Taşı','Ücretsiz')}${e.sr||e.pr||e.tb?b('sus',e.sr?'Serayı sök':e.pr?'Perdeyi sök':'Tabloyu sök',S.mal?'1 '+(e.sr?'metal':e.pr?'kumaş':'odun')+' döner':'Malzeme dönmez'):''}${e.t=='posta'?'':b('del','Sök',Object.keys(q).length?malK(q)+' döner':'Malzeme dönmez')}</div>`
  }
  $('ymen').innerHTML = h;
  $('ymen').hidden = false;
  menYer()
}
const malK = c =>
  Object.entries(c).map(([q, n]) =>
    `<i><svg viewBox="0 0 17 17" aria-label="${N[q]}">${IC[q]}</svg>${n}</i>`).join('');
function menYer() {
  const m = build && build.men;
  if (!m) {
    if (!$('ymen').hidden) $('ymen').hidden = true;
    return
  }
  if (m.e && at(m.x, m.y) != m.e) return menKapa();
  const el = $('ymen'), w = el.offsetWidth, h = el.offsetHeight,
    p = proj((m.x + .5) * T, m.e ? Math.min(1.5, BOY[m.e.t] || .8) + .25: .1, (m.y + .5) * T),
    a = proj((m.x + .5) * T, 0, (m.y + .5) * T), alt = H - $('build').offsetHeight - 8;
  let y = p.y - h - 8;
  if (y < 8) y = a.y + 34;
  el.style.transform = `translate(${Math.round(clamp(p.x-w/2,8,W-w-8))}px,${Math.round(clamp(y,8,Math.max(8,alt-h)))}px)`
}
$('ymen').onclick = ev => {
  const b = ev.target.closest('[data-m]'), m = build && build.men;
  if (!b || !m) return;
  const k = b.dataset.m, o = tool;
  if (k == 'sus' || k == 'rfT' || k == 'rf1' || k == 'hl') return ekSok(k, m);
  tool = k;
  if (k == 'mv') {
    build.once = o;
    build.men = null;
    $('ymen').hidden = true;
    place(m.x, m.y);
    return
  }
  place(m.x, m.y);
  tool = o;
  if (k == 'del') menKapa(); else menCiz();
  tools()
};
function insYuru() {
  const b = build, X = P.x / T | 0, Y = P.y / T | 0;
  if (P.mv) b.tk = 1;
  if (b.tk) {
    cam.ox = cam.oy = 0;
    cam.x += (P.x - cam.x) * .12;
    cam.y += (P.y - cam.y) * .12
  }
  if (b.touch) {
    if (b.g && b.px != null && !(sp && sp.gr) && (b.px != X || b.py != Y))
      b.g = {x: clamp(b.g.x + X - b.px, 2, G.w - 3), y: clamp(b.g.y + Y - b.py, 2, G.h - 3)}
  } else if (P.mv && b.mx != null && !b.men && !KT.on) {
    if (sp) {
      if (sp.pt && !sp.ow && !sp.kap) paintAt({clientX: b.mx, clientY: b.my})
    } else {const q = pick(b.mx, b.my); b.g = q && q.x >= 0 && q.y >= 0 && q.x < G.w && q.y < G.h ? q: null}
  }
  b.px = X;
  b.py = Y
}
function vazgec() {
  build.mv = null;
  build.r = null;
  tool = build.once || 'sec';
  tools()
}
function onarYaz() {
  let m = 0;
  for (const e of G.cells) if (e && e.max && !e.of) m += e.max - e.hp;
  const h = m < 1;
  if ($('bFix').hidden != h) $('bFix').hidden = h;
  if (!h) {
    const t = 'Hepsini onar: ' + Math.ceil(m / 30) + ' odun';
    if ($('bFix').textContent != t) $('bFix').textContent = t
  }
}
function tools() {
  if (!build || tool == 'up' || tool == 'del') return;
  if (!THUMB) thumbs();
  const m = build.mv, sec = tool == 'sec', d = DEF[TK()];
  $('hiz').innerHTML = hiz().map(({k, p}) =>
    `<button data-t="${k}" class="${can(DEF[k].cost[0])?'':'no'}" aria-pressed="${k==tool}" aria-label="${DEF[k].n}" title="${DEF[k].n}"><img src="${THUMB[k]}" alt="">${p?'<u></u>':''}</button>`).join('') +
    '<button id="bKat" aria-label="Kataloğu aç" title="Kataloğu aç"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M4 12h16" stroke="currentColor" stroke-width="3.500" stroke-linecap="round"/></svg></button>';
  $('hiz').classList.toggle('kap', !!m);
  $('binf').innerHTML = m ? `<b>${d.n}</b> yeni yerini göster`:
    sec ? BINF.sec:
      `<b>${d.n}</b><span>${malY(d.cost[0])}</span>${tool=='dtelli'?`<span>${dtSay()}/${DTL}</span>`:''}`;
  $('bPut').textContent = m ? 'Bırak': 'Kur';
  $('bPut').hidden = sec;
  $('bTurn').hidden = !TURN.includes(TK());
  $('bCay').hidden = !m;
  $('bDone').hidden = !!m;
  onarYaz()
}
/* parmakla kurarken ön izleme en yakın uygun kareye gelir */
function yerBul() {
  if (!build.touch) return;
  const g = build.g || {x: P.x / T | 0, y: P.y / T | 0};
  let b = null, m = 99;
  for (let y = g.y - 4; y <= g.y + 4; y++) for (let x = g.x - 4; x <= g.x + 4; x++) {
    const d = Math.hypot(x - g.x, y - g.y);
    if (d >= m) continue;
    build.g = {x, y};
    const p = plan();
    if (p && (p.ok || /^Yetmiyor/.test(p.msg || ''))) {m = d; b = {x, y}}
  }
  build.g = b || g
}
function setTool(t) {
  if (DEF[t] && kilit(t)) {say(kilSoz(t) + '.'); t = 'sec'}
  tool = t;
  if (!build) return;
  if (KT.on) katKapa();
  menKapa();
  build.r = build.mv = null;
  build.done = '';
  build.last = null;
  if (DEF[t]) {
    hizEkle(t);
    save();
    yerBul();
    if (!build.ip) {
      build.ip = 1;
      say(build.touch ? 'Dokun: yerini seç. Boş yerde sürükle: yürü.':
        PAINTS.has(t) ? 'Tıkla ve kur, basılı tutup diz. WASD ile yürü.': 'Tıkla ve kur. WASD ile yürü, R döndürür.',
        4)
    }
  }
  tools()
}
$('hiz').onclick = e => {
  const b = e.target.closest('button');
  if (!b || !build || build.mv) return;
  if (b.id == 'bKat') return katAc();
  setTool(b.dataset.t == tool ? 'sec': b.dataset.t)
};
$('bCay').onclick = () => build && build.mv && vazgec();
$('bPut').onclick = () => {
  if (build && build.g) place(build.g.x, build.g.y)
};
$('bTurn').onclick = turnB;
$('bBuild').onclick = () => {
  if (P.vl) return;
  calm0();
  stick.x = stick.y = 0;
  build = {g: null, r: null, touch: phone, done: '', last: null};
  const X = P.x / T | 0, Y = P.y / T | 0;
  let m = 99;
  for (let y = Y - 3; y <= Y + 3; y++) for (let x = X - 3; x <= X + 3; x++) {
    const d = Math.hypot(x - X, y - Y);
    if (d >= 1.4 && d < m && x > 1 && y > 1 && x < G.w - 2 && y < G.h - 2 && !at(x, y)) {m = d; build.g = {x, y}}
  }
  tool = 'sec';
  tools();
  hud();
  $('build').classList.toggle('touch', phone);
  katAc()
};
$('bDone').onclick = () => {
  katKapa();
  menKapa();
  build = null;
  tool = 'sec';
  hud()
};
$('bFix').onclick = () => {
  let m = 0;
  for (const e of G.cells) if (e && e.max) m += e.max - e.hp;
  if (m < 1) return say('Hasarlı yapı yok.');
  const k = {wood: Math.ceil(m / 30)};
  if (!can(k)) return say(`Yetmiyor. Gereken: ${cost(k)}.`);
  pay(k);
  for (const e of G.cells) if (e && e.max) e.hp = e.max;
  snd('onar');
  save();
  menCiz();
  tools();
  say(`Onarıldı: ${cost(k)}.`)
};
$('bMap').onclick = mapPanel;
$('bPlan').onclick = cityMap;
$('bWave').onclick = wave;
$('bClan').onclick = clan;
$('use').onclick = use;
$('bagw').onclick = () => openInv();
$('crouch').onclick = crouch;
$('dol').onclick = () => doldur();
$('it').onpointerdown = e => {e.preventDefault(); itme()};
$('it').onkeydown = e => {if (e.key == 'Enter' && !e.repeat) itme()};
$('kan').onclick = heal;
$('jump').onpointerdown = e => {e.preventDefault(); atla()};
$('jump').onkeydown = e => {
  if (e.key == 'Enter') atla()
};
$('atk').onpointerdown = e => {
  e.preventDefault();
  if (pull.id != null) return;
  $('atk').setPointerCapture(e.pointerId);
  Object.assign(pull, {id: e.pointerId, x: e.clientX, y: e.clientY, t: time, dx: 0, dy: 0, k: 0, far: 0, fired: 0});
  if (!useGun) {pull.fired = 1; P.want = .3}
};
$('atk').onpointermove = e => {
  if (e.pointerId != pull.id) return;
  pull.dx = e.clientX - pull.x;
  pull.dy = e.clientY - pull.y;
  const L = Math.hypot(pull.dx, pull.dy);
  pull.k = Math.min(1, L / 60);
  if (pull.k > .2) pull.far = 1;
  const m = L > 44 ? 44 / L: 1;
  $('atk').style.transform = pull.far ? `translate(${pull.dx*m}px,${pull.dy*m}px)`: '';
  $('atk').classList.toggle('pull', !!pull.far)
};
$('atk').onpointerup = $('atk').onpointercancel = $('atk').onlostpointercapture = e => {
  if (e.pointerId != pull.id) return;
  if (e.type == 'pointerup' && !pull.fired && !pull.far) P.want = .4;
  pull.id = null;
  pull.k = pull.far = 0;
  $('atk').style.transform = '';
  $('atk').classList.remove('pull')
};
$('atk').onkeydown = e => {
  if (e.key == 'Enter') attack()
};
let sp = null;
