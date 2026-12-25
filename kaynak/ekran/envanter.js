/* KONU: Çanta ve sandık ekranı */
/* ---- envanter ekranı ---- */
let inv = null, sel = null, drag = null, cell = 44, invT = 0, dollT = 0;
const TITLE = {chest: 'Sandık', store: 'Senin sandığın', crate: 'Kutu', shelf: 'Raf', walker: 'Zombi',
  runner: 'Koşan zombi', tank: 'Yavaş zombi', dog: 'Köpek', pig: 'Yaban domuzu', guard: 'Bekçi', raider: 'Yağmacı',
  solo: 'Yağmacı', ground: 'Yer', rack: 'Raf', fridge: 'Buzdolabı', ward: 'Dolap', msandik: 'Metal sandık',
  kitaplik: 'Ahşap kitaplık', mraf: 'Metal raf', cop: 'Çöp kutusu', mrk: 'Market rafı', mrkG: 'Market rafı',
  ecz: 'İlaç rafı', elk: 'Elektronik rafı', oyn: 'Oyuncak rafı', oynG: 'Oyuncak rafı', giy: 'Kıyafet rafı',
  katMasa: 'Kıyafet masası', aski: 'Askılık', ktp: 'Kitaplık', ktpG: 'Kitaplık', slh: 'Silah duvarı',
  slhG: 'Mühimmat rafı', dep: 'Depo rafı', koli: 'Koliler', reyon: 'Manav reyonu', dolapCam: 'İçecek dolabı',
  buzdolabi: 'Buzdolabı', mTezgah: 'Mutfak dolabı', vitrin: 'Vitrin', sifonyer: 'Şifonyer',
  ofisMasa: 'Çalışma masası', dosya: 'Dosya dolabı', otomat: 'Otomat'},
  SKIN = {msandik: 'iron', kitaplik: 'wood', mraf: 'iron', cop: 'iron', rack: 'iron', fridge: 'iron', ward: 'wood',
    chest: 'wood', store: 'wood', crate: 'card', shelf: 'iron', ground: 'dirt'};
const slotOk = (s, k) => !!IT[k].eq && (s == 'a' || s == 'b' ? 'g': s) == IT[k].eq;
function openInv(e) {
  if (PLG) return say('Poligondan çıkınca çantanı açabilirsin.', 2);
  if (P.vl || P.hp <= 0 || P.down > 0 || build) return;
  let t = 'ground', b;
  if (e && e.t == 'chest' && e.side == 'me') {
    t = 'store';
    b = S.store;
    b.h = Math.max(b.h, [5, 6, 8][Math.max(1, ...G.cells.filter(c => c && c.t == 'chest').map(c => c.lv)) - 1])
  } else if (e) {
    t = e.k == 'c' ? e.u.type: e.k == 'pile' ? 'ground': e.im && TITLE[e.mob] ? e.mob: e.t;
    b = e.k == 'c' ? e.u.box: e.box
  } else {
    e = G.fx.find(f => f.k == 'pile' && Math.hypot(f.x - P.x, f.y - P.y) < 62) || null;
    b = e ? e.box: mkbox(5, 4)
  }
  calm0();
  sp = null;
  stick.x = stick.y = 0;
  for (const k in keys) keys[k] = 0;
  G.act = null;
  inv = {e, box: b, t, rt: .25};
  snd((OPEN[t] || ['ara'])[0]);
  sel = null;
  $('inv').hidden = false;
  document.body.classList.add('inv-on');
  layInv();
  drawInv();
  dollT = 0;
  if ($('msg').textContent) msgT = Math.min(msgT, 1);
  $('ivx').focus({preventScroll: true})
}
function closeInv() {
  if (!inv) return;
  {const q = (OPEN[inv.t] || [])[1]; q && snd(q)}
  endDrag();
  const {e, box: b, t} = inv;
  inv = null;
  sel = hovR = null;
  $('ikart').hidden = true;
  $('inv').hidden = true;
  document.body.classList.remove('inv-on');
  if (!b.i.length) {
    if (e && e.k == 'pile') e.l = 0; else if (e && e.k == 'c') e.u.box = null; else if (e && e.t == 'crate') {
      if (at(e.x, e.y) == e) {set(e.x, e.y, null); G.field = null}
    } else if (e && e.t == 'shelf') e.n = 0
  } else if (t == 'ground' && !e) G.fx.push({k: 'pile', x: P.x, y: P.y + 4, box: b, l: 9, v: R()});
  if (useGun && !inSlot(GK[useGun])) useGun = 0;
  kartKoy();
  if (G.kind == 'home') save();
  hud()
}
function layInv() {
  if (!inv) return;
  const w = innerWidth, h = innerHeight, port = w < 760 && h > w, B = S.bag, C = inv.box,
    vis = Math.min(C.h, port ? (h < 720 ? 3: 4): 7);
  $('inv').className = port ? 'port': '';
  cell = port ? Math.min((w - 62) / 7, (h - 420) / (vis + B.h), 50):
    Math.min((w - (h < 480 ? 232: 310) - 150) / (7 + C.w), (h - (h < 480 ? 112: 190)) / Math.max(B.h, vis), 54);
  cell = Math.max(port ? 34: 27, Math.floor(cell));
  $('inv').style.setProperty('--c', cell + 'px');
  inv.vis = vis;
  for (const [id, b, v, sk]of[['ivb', B, B.h, 'bag'], ['ivc', C, vis, SKIN[inv.t] || 'flesh']]) {
    const g = $(id).querySelector('.grid');
    g.style.width = b.w * cell + 'px';
    g.style.height = b.h * cell + 'px';
    g.parentNode.style.height = v * cell + 'px';
    g.parentNode.style.width = b.w * cell + (b.h > v ? 10: 0) + 'px';
    frame($(id), sk, b.w * cell + (b.h > v ? 10: 0), v * cell)
  }
}
const own = () => inv.t == 'store' || !!STO[inv.t], puts = () => inv.box.only || MAT;
function itemEl(o, b) {
  const [w, h] = dim(o.k, o.r), d = document.createElement('div');
  d.className = 'it' + (o.q ? ' q': '') + (sel && sel.it == o ? ' sel': '');
  d.style.cssText = `left:${o.x*cell}px;top:${o.y*cell}px;width:${w*cell}px;height:${h*cell}px`;
  if (o.q) d.textContent = '?'; else {
    d.innerHTML = (SISE(o.k) ? icSu(o.su, o.k == 'ksu'): icon(o.k, o.r)) +
      (SISE(o.k) ? `<b>${lt(o.su)}</b>`:
        o.n > 1 ? `<b>${o.n}</b>`: o.su && o.su.k ? (o.su.ek ? `<b>${o.su.m}</b>`: '') + sagB(o.su): '');
    d.setAttribute('role', 'button');
    d.setAttribute('aria-label', `${IT[o.k].n} ${SISE(o.k)?lt(o.su):o.n}`)
  }
  d.ref = {box: b, it: o};
  return d
}
function drawInv() {
  if (!inv) return;
  if (inv.bh != S.bag.h) {inv.bh = S.bag.h; layInv()}
  for (const [id, b]of[['ivb', S.bag], ['ivc', inv.box]]) {
    const g = $(id).querySelector('.grid');
    if (g.offsetHeight != b.h * cell && b.h != g.dataset.h) {g.dataset.h = b.h}
    g.style.height = b.h * cell + 'px';
    g.replaceChildren(...b.i.map(o => itemEl(o, b)))
  }
  $('ivb').querySelector('h3').textContent = S.eq.p ? IT[S.eq.p].n: 'Cepler';
  $('ivc').querySelector('h3').textContent = inv.e && inv.e.k == 'c' && inv.e.u.nick || TITLE[inv.t];
  const l = load(), m = capKg();
  $('ivk').innerHTML = `<i style="transform:scaleX(${Math.min(1,l/m)})"></i><span>${l.toFixed(1).replace('.',',')} / ${m} kg</span>`;
  $('ivk').classList.toggle('full', l > m * .9);
  $('ivall').textContent = own() ? inv.box.only ? 'Yiyecekleri koy': 'Malzemeyi koy': 'Hepsini al';
  $('ivall').hidden = inv.t == 'ground' && !inv.box.i.length;
  $('ivall').disabled = own() ? !puts().some(k => cnt(S.bag, k)): !inv.box.i.some(o => !o.q);
  if (inv.t == 'cop') {
    $('ivall').textContent = inv.cs ? 'Emin misin? Sil': 'Çöpü boşalt';
    $('ivall').disabled = !inv.box.i.length
  }
  $('ivar').textContent = `Zırh ${Math.ceil(zirCan() - 1e-6)}/${zirUst()}`;
  for (const s in SLOT) {
    const el = $('sl-' + s), k = S.eq[s], [nm, no, gh] = SLOT[s];
    el.innerHTML = (no ? `<small>${no}</small>`: '') +
      (k ? icon(k, s == 'm' && $('inv').className == 'port'): (gh ? icon(gh): '') + `<em>${nm}</em>`);
    el.classList.toggle('none', !k && !!gh);
    el.title = k ? IT[k].n: nm;
    el.classList.toggle('sel', !!(sel && sel.slot == s));
    {
      const w = EW(s);
      if (w) el.insertAdjacentHTML('beforeend', (w.ek ? `<b>${w.m}</b>`: '') + sagB(w));
      el.ref = k ? {slot: s, it: {k, n: 1, r: 0, su: w || undefined}}: null
    }
  }
  for (const i of[0, 1, 2]) {
    const k = S.qs[i], el = $('qs-' + i), n = k ? cnt(S.bag, k): 0;
    const w = k == 'water', v = w ? suTop(S.bag): 0;
    el.innerHTML = `<small>${i+4}</small>` + (k ? icon(k) + `<b>${w?lt(v):n}</b>`: '<em>Boş</em>');
    el.classList.toggle('none', !!k && !(w ? v: n))
  }
  for (const i of[0, 1]) {
    const k = S.ts[i], el = $('ts-' + i), n = cnt(S.bag, k);
    el.innerHTML = `<small>${i+7}</small>${icon(k)}<b>${n}</b>`;
    el.classList.toggle('none', !n);
    el.title = IT[k].n
  }
  const o = sel && sel.it, i = $('ivi');
  if (!o)
    i.innerHTML = `<p>${phone?'Sürükle ya da dokunup seç. İki kez dokun: aktar.':'Sürükle, çift tıkla: aktar. Sağ tık: sandıktan al, çantada kullan ya da kuşan. R: döndür.'}</p>`;
    else {
    const d = IT[o.k], bt = [];
    const inBag = sel.box == S.bag;
    if (sel.slot) bt.push(['un', 'Çıkar']); else {
      bt.push(['mv', inBag ? (inv.t == 'ground' ? 'Yere bırak': 'Aktar'): 'Al']);
      if (d.eq) bt.push(['eq', d.eq == 'm' || d.eq == 'g' ? 'Kuşan': 'Giy']);
      if (d.use && (inBag || own())) bt.push(['us', SISE(o.k) ? 'İç': d.use.kur ? 'Kur': 'Kullan']);
      if (o.n > 1) bt.push(['sp', 'Böl'])
    }
    if (o.su && o.su.m > 0) bt.push(['bo', 'Mermiyi al']);
    if (sel.slot && inv) bt.push(['mv', inv.t == 'ground' ? 'Yere bırak': 'Aktar']);
    i.innerHTML = `<p><b>${d.n}${SISE(o.k)?' · '+(o.su?lt(o.su):'boş'):o.n>1?' ×'+o.n:''}</b> ${d.d}. ${(d.kg*o.n+(+o.su||0)).toFixed(1).replace('.',',')} kg</p><div>${bt.map(([a,t],j)=>`<button data-i="${a}" class="${j?'':'hot'}">${t}</button>`).join('')}</div>`
  }
}
const clash = () =>
  say2(room('ammo') < 1 || S.bag.i.length ? 'Sığmadı: çantada yer ya da ağırlık payı yok.': 'Sığmadı.');
let s2 = 0;
function say2(t) {
  snd('olmaz');
  const e = $('ivm');
  e.textContent = t;
  e.classList.add('on');
  clearTimeout(s2);
  s2 = setTimeout(() => e.classList.remove('on'), 1900)
}
const gone = ref => {
  if (ref.slot) return setGear(ref.slot, null) || (say2('Önce çantanı boşalt, içindekiler sığmaz.'), false);
  ref.box.i = ref.box.i.filter(o => o != ref.it);
  return true
};
/* n tanesini öteki tarafa gönder */
function send(ref, dst) {
  hovR = null;
  if (!ref || ref.it.q || dst == ref.box) return false;
  const o = ref.it;
  if (ref.slot && !gone(ref)) return false;
  const n = add(dst, o.k, o.n, o.su);
  if (!n) {
    if (ref.slot) setGear(ref.slot, o.k, o.su);
    dst == S.bag ? clash():
      say2(dst.only && !dst.only.includes(o.k) ? 'Buraya yalnızca yiyecek ve içecek konur.': 'Orada yer yok.');
    return false
  }
  if (!ref.slot) {
    o.n -= n;
    if (o.n < 1) gone(ref); else clash()
  }
  return true
}
function equip(ref, s) {
  const o = ref.it, k = o.k;
  if (!IT[k].eq || o.q) return false;
  if (!s) s = IT[k].eq != 'g' ? IT[k].eq: !S.eq.a ? 'a': !S.eq.b ? 'b': 'a';
  if (!slotOk(s, k)) return false;
  const old = S.eq[s], ow = EW(s);
  if (ref.slot) {
    const w = EW(ref.slot);
    S.eq[ref.slot] = old;
    S.eq[s] = k;
    S.ew[ref.slot] = ow;
    S.ew[s] = w;
    return true
  }
  const b0 = ref.box.i, h0 = S.bag.h, s0 = S.bag.i;
  gone(ref);
  const back = t => {
    S.eq[s] = old;
    if (ow) S.ew[s] = ow;
    S.bag.h = h0;
    S.bag.i = s0;
    ref.box.i = b0;
    say2(t);
    return false
  };
  if (!setGear(s, k, o.su)) return back('Önce çantanı boşalt, içindekiler sığmaz.');
  if (old && !add(ref.box, old, 1, ow) && !add(S.bag, old, 1, ow) && !add(inv.box, old, 1, ow))
    return back('Eskisini koyacak yer yok.');
  return true
}
/* bir yudum: önce en az kalan şişe biter, şişe çantada kalır */
function drink(from, it, kir) {
  if (P.hp <= 0 || P.down > 0) return false;
  const t = q => q.i.filter(o => o.k == (kir ? 'ksu': 'water') && o.su > 0).sort((a, b) => a.su - b.su)[0],
    o = it ? it.su > 0 && it:
      t(from || S.bag) || !from && G.kind == 'home' && (t(S.store) || boxes().map(t).find(Boolean)),
    de = m => {inv ? say2(m): say(m); return false};
  if (!o) return de(cnt(S.bag, 'water') || it ? 'Şişen boş. Bir sebil bulup doldur.': 'Çantanda su yok.');
  if (S.thi > 97) return de('Susamadın.');
  suAl(o);
  if (kir) return kirIc();
  S.thi = Math.min(100, S.thi + IT.water.use.thi);
  float(P.x, P.y - 44, `+${IT.water.use.thi} su`, '#8fd0ee');
  return true
}
/* kirli su susuzluğu az giderir, can götürür ama öldürmez */
function kirIc() {
  S.thi = Math.min(100, S.thi + IT.ksu.use.thi);
  P.hp = Math.max(Math.min(P.hp, 1), P.hp - 8);
  float(P.x, P.y - 44, `+${IT.ksu.use.thi} su`, '#b7a46a');
  const m = 'Kirli su mideni bozdu. Önce ocakta kaynat.';
  inv ? say2(m): say(m, 3);
  return true
}
/* sebil ve varil: çantadaki şişeleri doldurur, şişe yoksa biraz içirir. Varilin suyu kirlidir, temiz suyun üstüne konmaz */
const suKap = (o, e) => o.su < 1 && (e && e.t == 'varil' ? o.k == 'ksu' || o.k == 'water' && !(o.su > 0): o.k == 'water'),
  suAcik = e => S.bag.i.some(o => suKap(o, e));
function sebil(e) {
  let n = 0, agir = 0;
  for (const o of S.bag.i.filter(o => suKap(o, e)).sort((a, b) => b.su - a.su)) {
    const yer = Math.floor((capKg() - kgOf(S.bag) + 1e-6) / YUD) * YUD, m = Math.min(1 - o.su, e.sb - n, yer);
    if (yer < Math.min(1 - o.su, YUD)) agir = 1;
    if (m <= 0) continue;
    o.su = +(o.su + m).toFixed(2);
    if (e.t == 'varil') o.k = 'ksu';
    n += m
  }
  if (n) {
    e.sb = +(e.sb - n).toFixed(2);
    snd('su');
    float(cx(e), cy(e) - 26, `+${lt(n)} ${e.t == 'varil' ? 'kirli su': 'su'}`, e.t == 'varil' ? '#b7a46a': '#8fd0ee');
    if (e.sb <= 0) say(e.t == 'varil' ? 'Varilin suyu bitti.': 'Sebilin suyu bitti.')
  }
    else if (agir) say('Çantan çok ağır, su almıyor.');
      else if (S.thi > 97) say(cnt(S.bag, 'water') ? 'Şişelerin dolu.': 'Susamadın. Şişen olsaydı doldururdun.');
        else {
    e.sb = Math.max(0, +(e.sb - YUD).toFixed(2));
    snd('su');
    if (e.t == 'varil') kirIc(); else {
      S.thi = Math.min(100, S.thi + 15);
      float(P.x, P.y - 44, '+15 su', '#8fd0ee')
    }
  }
  hud()
}
function useItem(k, from, it) {
  if (SISE(k)) return drink(from, it, k == 'ksu');
  const v = IT[k] && IT[k].use;
  if (!v || P.hp <= 0 || P.down > 0) return false;
  if (v.kur) return tzBasla(k, from);
  const b = from ||
    (cnt(S.bag, k) ? S.bag: G.kind == 'home' && (cnt(S.store, k) ? S.store: boxes().find(q => cnt(q, k))) || null);
  if (!b) {say(`Çantanda ${IT[k].n.toLocaleLowerCase('tr')} yok.`); return false}
  if (v.zr && zirUst() - zirCan() < 1) {
    const t = zirUst() ? 'Zırhın zaten dolu.': 'Önce zırh giymelisin.';
    inv ? say2(t): say(t);
    return false
  }
  const az = v.zr || (v.hun > 0 && S.hun <= 97) || (v.thi > 0 && S.thi <= 97) || (v.hp && P.hp < P.max) || (S.kn && KANB.includes(k)) ||
    (v.st && P.st < STM - 10),
    no = v.ac ? '':
      v.ef && S.ef[v.ef[0]] > v.ef[1] * .4 ? 'Etkisi hâlâ sürüyor.':
        az || v.ef ? '': v.hun > 0 ? 'Karnın tok.': v.thi > 0 ? 'Susamadın.': 'Canın zaten dolu.';
  if (no) {inv ? say2(no): say(no); return false}
  rem(b, k, 1);
  if (v.ac) {
    let n = add(b, v.ac[0], v.ac[1]);
    n += n < v.ac[1] ? give(v.ac[0], v.ac[1] - n): 0;
    if (!n) {
      add(b, k, 1);
      inv ? say2('Açmak için yer yok.'): say('Açmak için yer yok.');
      return false
    }
    float(P.x, P.y - 44, `+${n} ${IT[v.ac[0]].n.toLocaleLowerCase('tr')}`, '#e8d08a');
    return true
  }
  if (v.hp) P.hp = Math.min(P.max, P.hp + v.hp);
  const zd = v.zr && zirDol(v.zr);
  if (KANB.includes(k)) kanDur();
  if (v.hun) S.hun = clamp(S.hun + v.hun, 0, 100);
  if (v.thi) S.thi = clamp(S.thi + v.thi, 0, 100);
  if (v.st) {P.st = v.st >= 100 ? STM: Math.min(STM, P.st + v.st); P.tired = 0}
  if (v.ef) S.ef[v.ef[0]] = v.ef[1];
  {
    let y = 44;
    for (const [t, c]of[[v.hun && `+${v.hun} yemek`, '#c5ec84'],
      [v.thi && `${v.thi>0?'+':''}${v.thi} su`, '#8fd0ee'], [v.hp && `+${v.hp} can`, '#c5ec84'],
      [zd && `+${zd} zırh`, '#7cc0ff'], [v.ef && EFN[v.ef[0]], '#f0d23c']])
      if (t) {float(P.x, P.y - y, t, c); y += 18}
  }
  return true
}
/* açlık 18, susuzluk 12 dakikada biter; koşunca hızlanır, evde yarı hızda */
let needW = 0;
function needs(dt) {
  if (P.hp <= 0 || P.down > 0) return;
  for (const k in S.ef) if (S.ef[k] > 0) {
    S.ef[k] -= dt;
    if (k == 'antib') P.hp = Math.min(P.max, P.hp + .8 * dt);
    if (S.ef[k] <= 0) {delete S.ef[k]; say(`${EFN[k]} etkisi bitti.`, 2.5)}
  }
  if (!S.acl) {S.hun = S.thi = 100; return }
  const m = (G.kind == 'home' ? .5: 1) * (P.run ? 1.5: 1) * (efk('vitamin') ? .5: 1) * dt, a = [S.hun, S.thi];
  S.hun = Math.max(0, S.hun - m * 100 / 1080);
  S.thi = Math.max(0, S.thi - m * 100 / 720);
  for (const [i, n, w]of[[0, S.hun,
    ['Acıktın, bir şeyler ye.', 'Açlıktan canın azalıyor!', 'Çok açsın! Hemen bir şeyler ye.']],
    [1, S.thi, ['Susadın, su iç.', 'Susuzluktan canın azalıyor!', 'Çok susadın! Hemen su iç.']]])
    if (a[i] > 0 && n <= 0) say(w[1], 5);
      else if (a[i] > 10 && n <= 10)
        say(a[1 - i] > 10 && (i ? S.hun: S.thi) <= 10 ? 'Çok aç ve susuzsun! Hemen ye ve iç.': w[2], 6);
        else if (a[i] > 25 && n <= 25) say(w[0], 4);
  const z = (S.hun <= 0) + (S.thi <= 0);
  if (z && (needW -= dt) <= 0) {
    needW = 2.5;
    const lo = G.kind == 'home' ? 10: 0;
    if (P.hp > lo) {
      P.hp = Math.max(lo, P.hp - z * 2);
      P.hit = .08;
      float(P.x, P.y - 44, '-' + z * 2, '#ff8a70');
      if (P.hp <= 0) die()
    }
  }
}
/* belirli bir kareye bırak */
function drop(ref, b, x, y, r, cx, cy) {
  if (b.only && !b.only.includes(ref.it.k)) {say2('Buraya yalnızca yiyecek ve içecek konur.'); return false}
  if ((ref.slot == 'p' || ref.slot == 'w') && b == S.bag) return send(ref, b);
  const o = ref.it, same = ref.box == b,
    over = b.i.find(q =>
      q != o && !q.q && q.k == o.k && cx >= q.x && cy >= q.y && cx < q.x + dim(q.k, q.r)[0] &&
        cy < q.y + dim(q.k, q.r)[1]),
    s = stackOf(b, o.k), lim = b == S.bag && !same ? room(o.k, o.su || 0): 1e9;
  if (over && s > 1) {
    const m = Math.min(o.n, s - over.n, lim);
    if (m < 1) {lim < 1 && clash(); return false}
    over.n += m;
    o.n -= m;
    if (o.n < 1) gone(ref);
    return true
  }
  if (!fits(b, o.k, x, y, r, same ? o: null)) return false;
  const m = same ? o.n: Math.min(o.n, s, lim);
  if (m < 1) {clash(); return false}
  if (same) {
    o.x = x;
    o.y = y;
    o.r = r;
    return true
  }
  if (ref.slot || m == o.n) {
    if (!gone(ref)) return false
  } else o.n -= m;
  b.i.push({k: o.k, n: m, x, y, r, ...(o.su != null ? {su: o.su}: {})});
  return true
}
function act2(a) {
  const o = sel;
  if (!o) return;
  let ok = true;
  if (a == 'mv') ok = send(o, o.box == S.bag || o.slot ? inv.box: S.bag);
  if (a == 'un') ok = send(o, S.bag);
  if (a == 'bo') {
    bosalt(o.it.su) || say2('Çantada yer yok.');
    drawInv();
    hud();
    return
  }
  if (a == 'eq') ok = equip(o);
  if (a == 'us') {useItem(o.it.k, o.box, o.it); ok = o.it.n < 1}
  if (a == 'sp') {
    const h = o.it.n >> 1, p = spot({...o.box, g: 0}, o.it.k);
    if (!p) {say2('Bölmek için boş kare yok.'); return }
    o.it.n -= h;
    o.box.i.push({k: o.it.k, n: h, ...p})
  }
  if (ok && (o.slot || !o.box.i.includes(o.it) || a == 'sp')) sel = null;
  dollT = 0;
  drawInv();
  hud()
}
$('ivi').onclick = e => {const b = e.target.closest('[data-i]'); b && act2(b.dataset.i)};
$('ivall').onclick = () => {
  if (!inv) return;
  sel = null;
  if (inv.t == 'cop') {
    if (!inv.box.i.length) return;
    if (!inv.cs) {
      const v = inv;
      v.cs = 1;
      setTimeout(() => {
        if (inv == v && v.cs) {v.cs = 0; drawInv()}
      }, 2600)
    } else {
      inv.cs = 0;
      inv.box.i = [];
      snd('karis');
      save()
    }
    drawInv();
    return
  }
  if (own()) {
    let f = 0;
    for (const k of puts()) {
      if (SISE(k)) {
        for (const o of S.bag.i.filter(o => o.k == k))
          if (add(inv.box, k, 1, o.su)) S.bag.i = S.bag.i.filter(q => q != o); else f++;
        continue
      }
      const n = cnt(S.bag, k), a = add(inv.box, k, n);
      rem(S.bag, k, a);
      f += n - a
    }
    f && say2('Hepsi sığmadı.')
  } else {
    let left = 0;
    for (const o of[...inv.box.i]) if (!o.q) {
      const n = add(S.bag, o.k, o.n, o.su);
      o.n -= n;
      left += o.n
    }
    inv.box.i = inv.box.i.filter(o => o.n > 0);
    left && clash()
  }
  drawInv();
  hud()
};
$('ivs').onclick = () => {
  sel = null;
  tidy(S.bag);
  drawInv()
};
$('ivx').onclick = () => closeInv();
/* sürükleme */
const gridAt = (x, y) => {
  for (const [id, b]of[['ivb', S.bag], ['ivc', inv.box]]) {
    const g = $(id).querySelector('.grid'), v = g.parentNode.getBoundingClientRect();
    if (x > v.left - 8 && x < v.right + 8 && y > v.top - 8 && y < v.bottom + 8) {
      const q = g.getBoundingClientRect();
      return {b, g, x: (x - q.left) / cell, y: (y - q.top) / cell}
    }
  }
  return null
};
function endDrag() {
  if (!drag) return;
  drag.gh && drag.gh.remove();
  document.querySelectorAll('#inv .hl').forEach(e => e.remove());
  document.querySelectorAll('#inv .want').forEach(e => e.classList.remove('want'));
  document.querySelectorAll('#inv .lift').forEach(e => e.classList.remove('lift'));
  drag = null
}
function aimDrag() {
  const d = drag, [w, h] = dim(d.ref.it.k, d.r), q = gridAt(d.x, d.y);
  document.querySelectorAll('#inv .hl').forEach(e => e.remove());
  d.gh.style.cssText = `width:${w*cell}px;height:${h*cell}px;transform:translate(${d.x-w*cell/2}px,${d.y-h*cell/2-(d.touch?26:0)}px)`;
  d.at = null;
  if (!q) return;
  const yy = d.touch ? q.y - 26 / cell: q.y;
  let r = d.r, x = Math.round(q.x - w / 2), y = Math.round(yy - h / 2), W = w, H = h;
  const cx = Math.floor(q.x), cy = Math.floor(yy), same = d.ref.box == q.b ? d.ref.it: null, k = d.ref.it.k,
    cl = () => {x = clamp(x, 0, Math.max(0, q.b.w - W)); y = clamp(y, 0, Math.max(0, q.b.h - H))};
  cl();
  let ok = fits(q.b, k, x, y, r, same);
  if (!ok && IT[k].w != IT[k].h) {
    const x2 = clamp(Math.round(q.x - h / 2), 0, Math.max(0, q.b.w - h)),
      y2 = clamp(Math.round(yy - w / 2), 0, Math.max(0, q.b.h - w));
    if (fits(q.b, k, x2, y2, r ^ 1, same)) {
      r ^= 1;
      x = x2;
      y = y2;
      W = h;
      H = w;
      ok = true
    }
  }
  const over = q.b.i.find(o =>
    o != d.ref.it && !o.q && o.k == k && IT[k].s > 1 && cx >= o.x && cy >= o.y && cx < o.x + dim(k, o.r)[0] &&
      cy < o.y + dim(k, o.r)[1]);
  if (over) {
    ok = over.n < stackOf(q.b, k);
    x = over.x;
    y = over.y;
    [W, H] = dim(k, over.r)
  }
  const e = document.createElement('div');
  e.className = 'hl' + (ok ? '': ' no');
  e.style.cssText = `left:${x*cell}px;top:${y*cell}px;width:${W*cell}px;height:${H*cell}px`;
  q.g.append(e);
  d.at = {b: q.b, x, y, r, cx, cy, ok}
}
$('inv').onpointerdown = e => {
  if (drag || e.target.closest('button')) return;
  const el = e.target.closest('.it,.slot');
  if (!el) {
    if (e.target.id == 'inv' || e.target.id == 'ivw') closeInv();
    return
  }
  if (el.classList.contains('q') || !el.ref) return;
  e.preventDefault();
  if (e.button == 2) {
    sel = el.ref;
    const k = el.ref.it.k;
    act2(IT[k].eq && !el.ref.slot ? 'eq': IT[k].use && (el.ref.slot || el.ref.box == S.bag) ? 'us': 'mv');
    return
  }
  $('inv').setPointerCapture(e.pointerId);
  drag = {id: e.pointerId, ref: el.ref, el, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY,
    r: el.ref.it.r || 0, touch: e.pointerType != 'mouse', fast: e.ctrlKey || e.shiftKey, t0: performance.now(),
    view: el.closest('.view')}
};
$('inv').onpointermove = e => {
  const d = drag;
  if (!d || e.pointerId != d.id) return;
  const py = d.y;
  d.x = e.clientX;
  d.y = e.clientY;
  if (d.scr) {d.view.scrollTop -= d.y - py; return }
  if (!d.gh) {
    if (Math.hypot(d.x - d.x0, d.y - d.y0) < 7) return;
    /* parmakla hızlı dikey çekme: listeyi kaydır */
    if (d.touch && d.view && d.view.scrollHeight > d.view.clientHeight + 4 &&
      Math.abs(d.y - d.y0) > Math.abs(d.x - d.x0) &&
      performance.now() - d.t0 < 220) {
      d.scr = 1;
      d.view.scrollTop -= d.y - d.y0;
      return
    }
    $('ikart').hidden = true;
    hovR = null;
    d.gh = document.createElement('div');
    d.gh.className = 'ghost';
    d.gh.innerHTML = icon(d.ref.it.k, d.r) + (d.ref.it.n > 1 ? `<b>${d.ref.it.n}</b>`: '');
    $('inv').append(d.gh);
    d.el.classList.add('lift');
    for (const s in SLOT) if (slotOk(s, d.ref.it.k)) $('sl-' + s).classList.add('want');
    if (IT[d.ref.it.k].use && !IT[d.ref.it.k].use.kur) for (const i of[0, 1, 2]) $('qs-' + i).classList.add('want');
    if ((IT[d.ref.it.k].use || {}).kur) for (const i of[0, 1]) $('ts-' + i).classList.add('want')
  }
  aimDrag()
};
let tapT = 0, tapO = null;
$('inv').onpointerup = e => {
  const d = drag;
  if (!d || e.pointerId != d.id) return;
  if (d.scr) {endDrag(); return }
  const {ref, at: q, gh} = d, sl = gh && [...document.querySelectorAll('#inv .slot')].find(s => {
    const r = s.getBoundingClientRect();
    return d.x > r.left && d.x < r.right && d.y > r.top && d.y < r.bottom
  });
  endDrag();
  if (!gh) {
    const now = performance.now(), same = tapO && (tapO == ref.it || tapO == ref.slot),
      dbl = same && now - tapT < 340;
    tapT = now;
    tapO = ref.slot || ref.it;
    if (dbl || d.fast) {
      sel = ref;
      act2('mv');
      tapO = null;
      return
    }
    sel = sel && (sel.slot ? sel.slot == ref.slot: sel.it == ref.it) ? null: ref;
    drawInv();
    return
  }
  sel = null;
  if (sl) {
    const id = sl.id;
    if (id.startsWith('sl-')) equip(ref, id.slice(3)) || say2('Bu oraya takılmaz.'); else if (id.startsWith('ts-')) {
      const k = ref.it.k, i = +id.slice(3);
      if (!(IT[k].use || {}).kur) say2('Buraya yalnızca tuzak koyulur.');
        else if (S.ts[i] != k) {S.ts[1 - i] = S.ts[i]; S.ts[i] = k}
    }
      else if ((IT[ref.it.k].use || {}).kur) say2('Tuzağı 7 ya da 8 numaralı yuvaya koy.');
        else if (IT[ref.it.k].use) S.qs[+id.slice(3)] = ref.it.k; else say2('Buraya bandaj, yemek ya da su koy.')
  } else if (q) {
    if (!drop(ref, q.b, q.x, q.y, q.r, q.cx, q.cy) && q.b != ref.box && !q.ok) send(ref, q.b)
  }
  dollT = 0;
  drawInv();
  hud()
};
$('inv').onpointercancel = endDrag;
$('inv').oncontextmenu = e => e.preventDefault();
function invKey(k) {
  if (k == 'escape' || k == 'e' || k == 'i' || k == 'tab') closeInv(); else if (k == 'r' && drag && drag.gh) {
    drag.r ^= 1;
    drag.gh.innerHTML = icon(drag.ref.it.k, drag.r);
    aimDrag()
  } else if (k == 'f' && !drag) $('ivall').click()
}
/* aranan kutuda eşyalar sırayla görünür */
function invStep(dt) {
  if (!inv) return;
  const q = inv.box.i.find(o => o.q);
  if (q && (inv.rt -= dt) <= 0) {
    inv.rt = .3;
    q.q = 0;
    if (!drag) drawInv(); else inv.late = 1
  } else if (inv.late && !drag) {inv.late = 0; drawInv()}
}
/* el çizimi çerçeveler */
function frame(host, sk, w, h) {
  const q = host.querySelector('canvas'), D = Math.min(2, devicePixelRatio || 1), pl = 16, pt = 30, pb = 14,
    m = sk == 'flesh' || sk == 'dirt' ? 11: 8, W0 = w + pl * 2, H0 = h + pt + pb, key = [sk, w, h, D].join();
  if (q.dataset.k == key) return;
  q.dataset.k = key;
  const W = W0 + m * 2, H = H0 + m * 2;
  q.width = W * D;
  q.height = H * D;
  q.style.cssText = `left:${-m}px;top:${-m}px;width:${W}px;height:${H}px`;
  const g = q.getContext('2d');
  g.setTransform(D, 0, 0, D, m * D, m * D);
  let sd = w * 7 + h * 13 + sk.length * 31;
  const rr = () => (sd = (sd * 16807 + 11) % 2147483647) / 2147483647, j = a => (rr() - .5) * 2 * a;
  const C = {bag: ['#8c8567', '#6c6650', '#a9a283'], wood: ['#6f4a2b', '#4e3320', '#8f653d'],
    card: ['#a07c4e', '#7c5d38', '#bf9a68'], iron: ['#565d5c', '#3d4342', '#757d7a'],
    flesh: ['#b8ab92', '#8f836d', '#d3c8b0'], dirt: ['#4b3a28', '#36291c', '#63503a']}[sk],
    edge = (x, y, a, b, rad, jt, st) => {
    const p = [];
    const L = [[x + rad, y, x + a - rad, y], [x + a, y + rad, x + a, y + b - rad],
      [x + a - rad, y + b, x + rad, y + b], [x, y + b - rad, x, y + rad]];
    for (const [x1, y1, x2, y2]of L) {
      const n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / st));
      for (let i = 0; i <= n; i++) p.push([x1 + (x2 - x1) * i / n + j(jt), y1 + (y2 - y1) * i / n + j(jt)])
    }
    g.beginPath();
    p.forEach((v, i) => {
      const n = p[(i + 1) % p.length], mx = (v[0] + n[0]) / 2, my = (v[1] + n[1]) / 2;
      i ? g.quadraticCurveTo(v[0], v[1], mx, my): g.moveTo(mx, my)
    });
    g.closePath()
  }, rough = sk == 'flesh' || sk == 'dirt', ink = '#15120d';
  g.lineJoin = g.lineCap = 'round';
  if (sk == 'bag') {
    for (const x of[W0 * .36, W0 * .64]) {
      g.strokeStyle = ink;
      g.lineWidth = 11;
      g.beginPath();
      g.moveTo(x, 10);
      g.lineTo(x + j(3), -3);
      g.stroke();
      g.strokeStyle = '#4d4937';
      g.lineWidth = 6;
      g.stroke()
    }
    g.strokeStyle = ink;
    g.lineWidth = 10;
    g.beginPath();
    g.moveTo(W0 * .36, -2);
    g.quadraticCurveTo(W0 * .5, -9, W0 * .64, -2);
    g.stroke();
    g.strokeStyle = '#5d5843';
    g.lineWidth = 5;
    g.stroke()
  }
  edge(0, 0, W0, H0, sk == 'bag' ? 24: rough ? 16: 7, rough ? 5.5: 1.2, rough ? 13: 34);
  const gr = g.createLinearGradient(0, 0, W0 * .3, H0);
  gr.addColorStop(0, C[2]);
  gr.addColorStop(.35, C[0]);
  gr.addColorStop(1, C[1]);
  g.fillStyle = gr;
  g.shadowColor = '#000a';
  g.shadowBlur = 9;
  g.shadowOffsetY = 3;
  g.fill();
  g.shadowColor = 'transparent';
  g.save();
  g.clip();
  if (sk == 'wood') {
    for (let y = 0, i = 0; y < H0; y += 26, i++) {
      g.fillStyle = i % 2 ? '#0002': '#ffffff0c';
      g.fillRect(0, y, W0, 26);
      g.strokeStyle = '#23150b';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(0, y + j(1));
      g.lineTo(W0, y + j(1.5));
      g.stroke();
      g.strokeStyle = '#2a1a0e77';
      g.lineWidth = 1;
      for (let n = 0; n < 5; n++) {
        const x = rr() * W0, l = 20 + rr() * 60, v = y + 4 + rr() * 18;
        g.beginPath();
        g.moveTo(x, v);
        g.quadraticCurveTo(x + l / 2, v + j(3), x + l, v);
        g.stroke()
      }
    }
  }
  for (let i = 0; i < W0 * H0 / 170; i++) {
    g.fillStyle = rr() < .5 ? '#0000001c': '#ffffff12';
    const s = 1 + rr() * 2.4;
    g.fillRect(rr() * W0, rr() * H0, s, s * (.5 + rr()))
  }
  for (let i = 0; i < 7; i++) {
    const x = rr() < .5 ? rr() * 20: W0 - rr() * 20, y = rr() * H0;
    const b = g.createRadialGradient(x, y, 1, x, y, 26);
    b.addColorStop(0, '#0e0a0540');
    b.addColorStop(1, '#0e0a0500');
    g.fillStyle = b;
    g.fillRect(x - 26, y - 26, 52, 52)
  }
  if (sk == 'flesh') for (let i = 0; i < 9; i++) {
    const x = rr() < .5 ? rr() * 26: W0 - rr() * 26, y = rr() * H0, s = 3 + rr() * 11;
    g.fillStyle = `rgba(${95+rr()*30|0},16,12,${.45+rr()*.35})`;
    g.beginPath();
    for (let a = 0; a <
      6.3; a += .7) {const q2 = s * (.6 + rr() * .7); g.lineTo(x + Math.cos(a) * q2, y + Math.sin(a) * q2)}
    g.fill();
    for (let n = 0; n < 4; n++) {
      g.beginPath();
      g.arc(x + j(24), y + j(24), .8 + rr() * 2, 0, 7);
      g.fill()
    }
  }
  if (sk == 'card') {
    g.fillStyle = '#d9c08d55';
    g.fillRect(W0 * .42, 0, W0 * .16, H0);
    g.strokeStyle = '#5b432766';
    g.lineWidth = 1;
    for (const x of[W0 * .42, W0 * .58]) {
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x, H0);
      g.stroke()
    }
  }
  g.restore();
  g.strokeStyle = ink;
  g.lineWidth = rough ? 3.5: 4;
  g.stroke();
  if (sk == 'bag') {
    edge(6, 6, W0 - 12, H0 - 12, 19, .6, 40);
    g.strokeStyle = '#dcd5b577';
    g.lineWidth = 1.500;
    g.setLineDash([6, 4]);
    g.stroke();
    g.setLineDash([]);
    g.strokeStyle = ink;
    g.lineWidth = 6;
    g.beginPath();
    g.moveTo(22, 25);
    g.lineTo(W0 - 22, 25);
    g.stroke();
    g.strokeStyle = '#b9a45f';
    g.lineWidth = 2.600;
    g.setLineDash([2.500, 2.500]);
    g.stroke();
    g.setLineDash([]);
    g.fillStyle = '#c9ae5a';
    g.strokeStyle = ink;
    g.lineWidth = 1.600;
    g.beginPath();
    g.roundRect(W0 - 34, 20, 8, 17, 3);
    g.fill();
    g.stroke();
    for (const y of[.3, .62]) {
      g.fillStyle = '#4d4937';
      g.lineWidth = 2;
      g.beginPath();
      g.roundRect(-5, H0 * y, 10, 28, 3);
      g.fill();
      g.stroke();
      g.beginPath();
      g.roundRect(W0 - 5, H0 * y, 10, 28, 3);
      g.fill();
      g.stroke()
    }
  }
  if (sk == 'wood' || sk == 'iron') {
    const mt = sk == 'wood' ? '#59605f': '#7c5a3c';
    for (const [x, y, a, b]of[[0, 0, 1, 1], [W0, 0, -1, 1], [0, H0, 1, -1], [W0, H0, -1, -1]]) {
      g.fillStyle = mt;
      g.strokeStyle = ink;
      g.lineWidth = 2.400;
      g.beginPath();
      g.moveTo(x - a * 2, y - b * 2);
      g.lineTo(x + a * 30, y - b * 2);
      g.lineTo(x + a * 26, y + b * 9);
      g.lineTo(x + a * 10, y + b * 11);
      g.lineTo(x + a * 9, y + b * 26);
      g.lineTo(x - a * 2, y + b * 30);
      g.closePath();
      g.fill();
      g.stroke();
      g.fillStyle = '#b9b7a8';
      for (const [u, v]of[[20, 4], [4, 20], [5, 5]]) {
        g.beginPath();
        g.arc(x + a * u, y + b * v, 1.700, 0, 7);
        g.fill()
      }
    }
  }
  if (sk == 'wood') {
    g.fillStyle = '#b18d3e';
    g.strokeStyle = ink;
    g.lineWidth = 2.200;
    g.beginPath();
    g.roundRect(W0 / 2 - 10, H0 - 13, 20, 18, 3);
    g.fill();
    g.stroke();
    g.fillStyle = ink;
    g.beginPath();
    g.arc(W0 / 2, H0 - 6, 2.500, 0, 7);
    g.fill();
    g.fillRect(W0 / 2 - 1, H0 - 6, 2, 6)
  }
  if (sk == 'flesh') {
    g.strokeStyle = '#2b2118';
    g.lineWidth = 1.600;
    for (const [x, y]of[[W0 * .5, H0 - 5], [W0 * .78, 4], [W0 * .22, H0 - 5]]) for (let i = -1; i < 2; i++) {
      g.beginPath();
      g.moveTo(x + i * 6, y - 4);
      g.lineTo(x + i * 6 + 2, y + 4);
      g.stroke()
    }
  }
  edge(pl - 4, pt - 4, w + 8, h + 8, rough ? 9: 4, rough ? 2.6: .7, rough ? 12: 44);
  g.fillStyle = '#1a1b17';
  g.fill();
  g.strokeStyle = ink;
  g.lineWidth = 4;
  g.stroke();
  const tw = Math.min(W0 - 40, 132);
  g.fillStyle = '#12100c';
  for (let i = 0; i < 4; i++) {
    g.beginPath();
    const y = 3 + i * 4.500;
    g.moveTo(10 + rr() * 8, y + j(1));
    g.lineTo(10 + tw - rr() * 16, y + j(1.5));
    g.lineTo(10 + tw - rr() * 22, y + 7);
    g.lineTo(8 + rr() * 7, y + 6.500);
    g.fill()
  }
}
/* karakterin canlı görüntüsü: yalnız oyuncu, silahı ve çantası 2. katmanda */
let dollRT = null, dollEye = null, dollBuf = null, dollTmp = null;
function doll() {
  const q = $('ivdoll'), w = 200, h = 400;
  if (!P.rig) return;
  if (!dollRT) {
    dollRT = new THREE.WebGLRenderTarget(w, h);
    dollRT.texture.encoding = THREE.sRGBEncoding;
    dollEye = new THREE.PerspectiveCamera(22, w / h, .3, 30);
    dollEye.layers.set(2);
    dollBuf = new Uint8Array(w * h * 4);
    dollTmp = document.createElement('canvas');
    dollTmp.width = q.width = w;
    dollTmp.height = q.height = h;
    sc.traverse(o => o.isLight && o.layers.enable(2))
  }
  const ps = [P.rig.m], it = GK[useGun] || MEL[S.melee];
  ps.push(...P.rig.m.children);
  for (const k of[it, 'bpack', 'packd', 'helmet', 'beltg']) if (M[k]) ps.push(...M[k].parts);
  for (const o of ps) o.layers.enable(2);
  const a = P.ra + .42, X = P.x / T, Y = P.y / T,
    s0 = [sun.intensity, hemi.intensity, sun.color.clone(), hemi.color.clone(), sun.position.clone()],
    bg = sc.background, fg = [sc.fog.near, sc.fog.far], au = gl.shadowMap.autoUpdate,
    cc = gl.getClearColor(new THREE.Color()).clone(), ca = gl.getClearAlpha(), rs = sun.receiveShadow;
  dollEye.position.set(X + Math.sin(a) * 4, 1.15, Y + Math.cos(a) * 4);
  dollEye.lookAt(X, .72, Y);
  dollEye.updateMatrixWorld();
  sun.intensity = 2.1;
  hemi.intensity = 1.25;
  sun.color.set(0xffe2b8);
  hemi.color.set(0xb9c4cc);
  sun.position.set(X + Math.sin(a - .9) * 8, 9, Y + Math.cos(a - .9) * 8);
  sun.updateMatrixWorld();
  sc.background = null;
  sc.fog.near = 60;
  sc.fog.far = 90;
  gl.shadowMap.autoUpdate = false;
  gl.shadowMap.needsUpdate = false;
  const sh = ps.map(o => o.receiveShadow), was = gl.getRenderTarget();
  P.rig.m.receiveShadow = false;
  gl.setRenderTarget(dollRT);
  gl.setClearColor(0, 0);
  gl.clear();
  gl.render(sc, dollEye);
  gl.readRenderTargetPixels(dollRT, 0, 0, w, h, dollBuf);
  gl.setRenderTarget(was);
  gl.setClearColor(cc, ca);
  P.rig.m.receiveShadow = sh[0];
  for (const o of ps) o.layers.disable(2);
  [sun.intensity, hemi.intensity] = s0;
  sun.color.copy(s0[2]);
  hemi.color.copy(s0[3]);
  sun.position.copy(s0[4]);
  sun.updateMatrixWorld();
  sc.background = bg;
  [sc.fog.near, sc.fog.far] = fg;
  gl.shadowMap.autoUpdate = au;
  const im = new ImageData(new Uint8ClampedArray(dollBuf.buffer.slice(0)), w, h);
  dollTmp.getContext('2d').putImageData(im, 0, 0);
  const g = q.getContext('2d');
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, w, h);
  g.setTransform(1, 0, 0, -1, 0, h);
  g.drawImage(dollTmp, 0, 0)
}
/* ekrandaki kuşak: 1-3 silahlar, 4-6 kullanılanlar, çanta */
function pickSlot(i) {
  if (P.hp <= 0 || build) return;
  if (i > 5) {
    useItem(S.ts[i - 6]);
    inv && drawInv();
    hud();
    return
  }
  if (i < 3) {
    const k = S.eq['mab'[i]];
    if (!k && i) return say('Bu yuva boş. Çantadan silah kuşan.');
    if (i && useGun == GK.indexOf(k) && gs() == 'mab'[i] && !inv) return doldur();
    useGun = i ? GK.indexOf(k): 0;
    P.aim = 0;
    dollT = 0
  } else S.qs[i - 3] && useItem(S.qs[i - 3]);
  inv && drawInv();
  hud()
}
let beltK = '';
function belt() {
  const cur = useGun ? (S.eq.a == GK[useGun] ? 1: 2): 0,
    k = JSON.stringify([S.eq, S.qs, cur,
      ['a', 'b'].map(s => {const w = S.eq[s] && EW(s); return w ? [w.m, cnt(S.bag, GS[w.k].c), w.ek]: 0}),
      ['m', 'a', 'b'].map(s => {const w = EW(s); return w && Math.ceil(w.du / 4)}), S.qs.map(q => cnt(S.bag, q)),
      S.ts.map(q => q + cnt(S.bag, q)), suTop(S.bag), build]);
  hid('belt', !!build);
  if (k == beltK) return;
  beltK = k;
  $('belt').innerHTML = ['m', 'a', 'b'].map((s, i) => {
    const e = S.eq[s];
    return `<button data-b="${i}" class="${cur==i?'on':''}${e||!i?'':' none'}" aria-label="${e?IT[e].n:i?'Boş silah yuvası':'Yumruk'}"><small>${i+1}</small>${e?icon(e):i?'':'<em>Yumruk</em>'}${e&&i?`<b>${EW(s).m}<i class="yd">/${Math.min(999,cnt(S.bag,GS[e].c))}</i></b>`:''}${e?sagB(EW(s)):''}</button>`
  }).join('') + S.qs.map((q, i) => {
    const n = q == 'water' ? suTop(S.bag): cnt(S.bag, q);
    return `<button data-b="${i+3}" class="${n?'':'none'}" aria-label="${IT[q].n} ${n}"><small>${i+4}</small>${icon(q)}<b>${q=='water'?lt(n):n}</b></button>`
  }).join('') + S.ts.map((q, i) => {
    const n = cnt(S.bag, q);
    return n ?
      `<button data-b="${i+6}" aria-label="${IT[q].n} ${n}"><small>${i+7}</small>${icon(q)}<b>${n}</b></button>`: ''
  }).join('') + `<button data-b="bag" aria-label="Çantayı aç"><small>I</small>${icon('pack')}</button>`;
  artGoster('belt', S.qs.map((q, i) => [$('belt').children[i + 3], q, q == 'water' ? suTop(S.bag): cnt(S.bag, q)]))
}
$('belt').onclick = e => {
  const b = e.target.closest('[data-b]');
  if (!b) return;
  b.blur();
  b.dataset.b == 'bag' ? openInv(): pickSlot(+b.dataset.b)
};
addEventListener('resize', () => {
  if (inv) {
    endDrag();
    layInv();
    drawInv()
  }
});
