/* KONU: Can, nefes, görev yazısı, paneller */
/* ---- arayüz ---- */
const GOAL = ['Hedef: İnşa et ekranından evine duvar ya da diken ekle.',
  'Hedef: Trenle şehir merkezine git, loot topla ve açık bir duraktan dön.',
  'Hedef: Şehir merkezini yağmala, evini güçlendir.', 'Hedef: Evine gelen baskını püskürt.',
  'Üssünü büyüt, şehirden daha iyi eşyalar bul.'];
function say(t, s = 2.5) {$('msg').textContent = t; msgT = s}
const txt = (i, t) => {
  if ($(i).textContent != t) $(i).textContent = t
}, hid = (i, b) => {
  if ($(i).hidden != b) $(i).hidden = b
};
let resKey = '';
function hud() {
  if (!G) return;
  paraCiz();
  const h = G.kind == 'home', n = load();
  {
    const c = clamp(P.hp / 100, 0, 1), t = `scaleX(${c})`;
    $('hpb').style.transform = t;
    $('hpg').style.transform = t;
    $('can').classList.toggle('az', c < .3);
    txt('hps', Math.max(0, Math.ceil(P.hp)) + '/100');
    txt('sts', Math.ceil(P.st) + '/' + STM)
  }
  zirHud();
  $('stb').style.transform = `scaleX(${P.st/STM})`;
  $('stw').className = 'cb' + (P.tired ? ' tired': '');
  for (const [i, v]of[['ene', P.tired ? Math.min(P.st / STM * 100, 25): Math.max(P.st / STM * 100, 26)], ['hun', S.hun], ['thi', S.thi]]) {
    const y = String(Math.ceil(v)), k = $(i + 'b');
    if (k.v != y) {k.v = y; k.style.setProperty('--v', y)}
    txt(i + 't', y);
    const w = 'need' + (v <= 25 ? ' low': v <= 50 && i != 'ene' ? ' orta': '');
    if ($(i).className != w) $(i).className = w
  }
  hid('kan', !S.kn);
  kanHaber();
  txt('hpt', 'Can ' + Math.max(0, Math.ceil(P.hp)));
  $('bagb').style.transform = `scaleX(${Math.min(1,n/capKg())})`;
  txt('bagt', `${Math.round(n)}/${capKg()} kg`);
  $('bagw').classList.toggle('dolu', n > capKg() * .85);
  belt();
  const o = h ? Object.fromEntries(RES.map(k => [k, total(k)])): G.bag, k = JSON.stringify(o) + h;
  if (k != resKey) {
    resKey = k;
    $('res').innerHTML = Object.keys(N).filter(q => q != 'yaprak').map(q =>
      `<span title="${N[q]}"><svg viewBox="0 0 17 17" width="20" height="20" role="img" aria-label="${N[q]}">${IC[q]}</svg><b>${o[q]}</b></span>`).join('');
    artGoster('res' + h, Object.keys(N).filter(q => q != 'yaprak').map((q, i) => [$('res').children[i], q, o[q]]))
  }
  hid('bPlan', !G.big);
  hid('bFen', !!G.tren || !!build || !S.mt.gir);
  hid('bYet', $('bFen').hidden);
  hid('bMlz', !S.dev || G.kind != 'home' || !!build);
  $('bFen').classList.toggle('hot', !!S.fen);
  if ($('bSet2')) hid('bSet2', G.kind == 'home' || !!build || !!PLG || !!G.tren || !S.mt.gir);
  hid('bDen',
    !!build || !!PLG || !!G.tren ||
      !(G.met && basta() && S.mt.gir || S.den || G.kind == 'depo' || G.kind == 'sergi'));
  {
    const t = G.kind == 'sergi' ? 'Sergiden çık': 'Silah dene', b = $('bDen').lastElementChild;
    if (b.textContent != t) b.textContent = t
  }
  {
    const t = G.avm ? 'AVM haritası': 'Şehir haritası', b = $('bPlan').lastElementChild;
    if (b.textContent != t) b.textContent = t
  }
  hid('home', !h || !!build);
  hid('bMap', !MAPS || !!G.wave);
  hid('bWave', !!G.wave);
  hid('act', !!build);
  hid('stick', !!build && !build.touch);
  $('stick').classList.toggle('ins', !!build);
  for (const i of['atk', 'jump', 'crouch']) {
    const g = !!G.met && !(PLG && i != 'jump');
    if ($(i).hidden != g) $(i).hidden = g
  }
  hid('build', !build);
  if (toh && (build || inv || G.act || at(toh.x, toh.y) != toh || dist(P, mid(toh)) > 92)) tohKapa();
  erTik();
  hid('kat', !build || !KT.on);
  if (build) onarYaz();
  hid('alarm', !(G.kind == 'raid' || G.wave));
  if (G.kind == 'raid') {
    $('alb').style.transform = `scaleX(${G.alarm/100})`;
    txt('alt', G.horde ? 'Alarm çalıyor, kaç!': `Alarm %${Math.floor(G.alarm)}`)
  } else if (G.wave) {
    const w = G.wave, l = w.q.length + G.units.filter(u => u.side != 'me').length;
    $('alb').style.transform = `scaleX(${w.t>0?w.t/15:l/w.all})`;
    txt('alt', w.t > 0 ? `Baskına ${Math.ceil(w.t)} sn`: `Kalan saldırgan: ${l}`)
  }
  hid('bClan', !!build || G.called || !(G.kind == 'raid' || G.wave));
  const e = usable();
  hid('use', !e);
  if (e)
    txt('use',
      e.hk ? e.txt:
        e.tz ? tzYazi(e): e.t == 'avkapi' ? avKapYaz(e): e.t == 'golet' ? blYazi(e): e.t == 'dene' ? dnyYazi(e):
          yerde(e) ? e.t == 'dal' ? 'Odun topla': 'Taş topla':
            G.act ? 'Bekle…':
              evYazi(e) ? evYazi(e):
                e.sb != null ? suAcik(e) ? 'Şişeyi doldur': 'Sebilden iç':
                  P.auto ? 'Bırak':
                    e.nat && isRes(e) ?
                      (hasTool(toolOf(e)) ? e.t == 'tree' ? 'Ağacı kes': e.t == 'ore' ? kzYet(e) ? MINR[e.mn || 'demir'].ad: IT[kzGer(e)].n + ' gerekli': 'Taşı kır':
                        e.t == 'tree' ? 'Balta gerekli': 'Kazma gerekli'):
                      e.k == 'c' ? 'Üstünü ara':
                        e.sil ? 'Levyeyi al':
                          e.k ? 'Yerden al':
                            e.t == 'bench' ? 'Masada üret':
                              !e.nat && STO[e.t] ?
                                {rack: 'Rafı aç', fridge: 'Buzdolabını aç', ward: 'Dolabı aç',
                                  msandik: 'Metal sandığı aç', kitaplik: 'Kitaplığı aç', mraf: 'Metal rafı aç',
                                  cop: 'Çöp kutusunu aç'}[e.t]:
                                e.t == 'chest' ? (e.side == 'me' ? 'Sandığını aç': 'Sandığı soy'):
                                  e.t == 'door' ? 'Kilidi sessizce aç': e.t == 'cali' ? 'Çalıyı temizle': 'Ara');
  {
    const V = engel(), q = V || P.vl;
    txt('jump', q && q.uz ? 'Tırman': 'Atla');
    if ($('jump').classList.contains('yok') == !!q) G.met || $('jump').classList.toggle('yok', !q)
  }
  txt('crouch', P.cr ? 'Kalk': 'Çömel');
  if ($('crouch').ariaPressed != String(!!P.cr)) $('crouch').ariaPressed = String(!!P.cr);
  txt('atk', useGun ? P.rl ? P.rl.jam ? 'Açılıyor': 'Doluyor': 'Ateş': 'Vur');
  {
    const w = useGun ? EW(gs()): null;
    hid('dol', !!G.met || !w || !!P.rl || !w.jm && w.m >= silO(w.k, w).mg)
  }
  {
    let q = $('efk');
    if (!q) {
      q = document.createElement('div');
      q.id = 'efk';
      q.style.cssText = 'display:flex;flex-wrap:wrap;gap:5px;pointer-events:none';
      $('hayat').after(q)
    }
    const h = Object.keys(S.ef).filter(efk).map(k =>
      `<b style="background:#0f120fdd;color:#f0d98a;border-radius:4px;padding:2px 8px;font-size:15px">${EFN[k]} ${S.ef[k]>=60?Math.ceil(S.ef[k]/60)+' dk':Math.ceil(S.ef[k])+' sn'}</b>`).join('');
    if (q.h != h) {q.h = h; q.innerHTML = h}
    q.hidden = !h;
    q.style.display = h ? 'flex': 'none'
  }
  if (msgT <= 0)
    txt('msg',
      G.met && hedefM() ? hedefM():
        !EKG ? '':
          h && !G.wave && !G.cells.some(e => e && e.t == 'bench') ?
            'Hedef: İnşa et ekranından evine çalışma masası kur.': GOAL[S.step])
}
const cost = o => Object.entries(o).map(([k, v]) => `${v} ${(N[k]||IT[k].n).toLocaleLowerCase('tr')}`).join(', '),
  can = o => !S.mal || Object.entries(o).every(([k, v]) => total(k) >= v), pay = (o, z) => {
  if (!S.mal && !z) return;
  for (const k in o) {
    let n = o[k] - rem(S.store, k, o[k]);
    n -= rem(S.bag, k, n);
    for (const b of boxes()) if (n > 0) n -= rem(b, k, n)
  }
};
function panel(h) {
  if (inv) closeInv();
  paused = true;
  calm0();
  stick.x = stick.y = 0;
  $('card').className = '';
  $('card').innerHTML = h;
  $('panel').hidden = false;
  const b = $('card').querySelector('button:not(:disabled)');
  b && b.focus({preventScroll: true})
}
function close() {
  paused = !!ANA;
  $('card').className = '';
  $('panel').hidden = true;
  hud()
}
const item = (n, d, a, l, ok = true, hot = '') =>
  `<div class="item"><div>${n}<small>${d}</small></div><button data-a="${a}" class="${hot}" ${ok?'':'disabled'}>${l}</button></div>`;
/* eski haritalar listede yok; yalnız yeni haritalar görünür */
const MAPS = 1;
function mapPanel() {
  return hatAc('home');
  if (!MAPS) return;
  snd('harita');
  panel(`<h2>Harita</h2><p>Çıkıştan dönmeden ölürsen çantandakiler gider.${S.trips==1?' Bu geziden sonra evine baskın gelebilir.':''}</p>` +
    Object.entries(PLACES).filter(([, p]) => p.city || p.met).map(([k, p]) =>
      item(p.n, p.d, 'go:' + k, 'Git', true, p.met ? '': 'hot')).join('') +
    '<button data-a="close">Evde kal</button>')
}
$('card').onclick = ev => {
  const b = ev.target.closest('[data-a]');
  if (!b) return;
  const [a, v] = b.dataset.a.split(':');
  if (a == 'sek') {aySek = v; return setPanel()}
  if (a == 'ana') {
    if (S.dev) return void devCik().then(() => ANA || anaAc());
    save();
    close();
    return anaAc()
  }
  if (a == 'tam') {
    document.fullscreenElement ? document.exitFullscreen():
      document.documentElement.requestFullscreen().catch(() => {});
    return void setTimeout(() => $('card').className == 'ayk' && setPanel(), 350)
  }
  if (a == 'kal') {
    if (v == 'o') delete AU.v.q; else AU.v.q = +v;
    try {localStorage.setItem(KEY + '-ses', JSON.stringify(AU.v))} catch(q) {}
    grafUyg();
    return setPanel()
  }
  if (ANA && ['dpan', 'dyol', 'trial', 'dyag', 'dkg'].includes(a)) {
    const y = !S.mt.gir;
    close();
    anaKapa();
    if (y) {
      if (a == 'dyol') return void ilkYol();
      S.mt.gir = 1;
      basYer();
      save()
    }
  }
  if (devTik(a)) return;
  if (a == 'close') close();
  if (a == 'yerles') return void yolBit();
  if (a == 'dyol') {
    save();
    close();
    delete S.yb;
    delete S.yol;
    perdeyle('Yukarı çıkılıyor…', async() => yolBasla());
    return
  }
  if (a == 'dump') {
    for (const k of MAT) rem(S.bag, k, add(S.store, k, S.res[k]));
    save();
    close();
    say('Malzemeler sandığına kondu.')
  }
  if (a == 'go' && !v.startsWith('raid') && PLACES[v]) {
    if (PER) return;
    close();
    trenGit(v);
    return
  }
  if (MAPS && (a == 'go' || a == 'raid')) {
    if (PER) return;
    S.mt.sf = (S.mt.sf || 0) + 1;
    save();
    S.trips++;
    close();
    perdeyle(a == 'go' ? 'Şehre gidiliyor…': 'Yola çıkılıyor…', () => {
      scene(a == 'go' ? v: 'raid', +v);
      close();
      say(a == 'go' ?
        v == 'city' ? 'Topla ve açık çıkışlardan birine ulaş. Haritayı açıp yolunu bul.':
          'Topla, savaş ve yeşil çıkışa dön.':
        'Bekçiler seni uzaktan görebilir. Gürültü alarmı doldurur.',
        5)
    })
  }
  if (a == 'pos') {v ? posAc(v): posAc(); return }
  if (a == 'posal') {posAl(v); return }
  if (a == 'dmal') {
    S.mal = S.mal ? 0: 1;
    save();
    setPanel();
    return
  }
  if (a == 'dolc') {
    olcAc(!OLC.on);
    setPanel();
    return
  }
  if (a == 'dolr') {olcGoster(); return }
  if (a == 'dttk') {
    S.ttk = S.ttk ? 0: 1;
    titre(60);
    save();
    setPanel();
    return
  }
  if (a == 'defz') {
    S.efz = S.efz ? 0: 1;
    save();
    setPanel();
    return
  }
  if (a == 'dbd') {
    S.kgt = S.kgt ? 0: 1;
    save();
    setPanel();
    return
  }
  if (a == 'dkg') {
    const n = give('akagit', 100);
    save();
    close();
    say(n ? `${n} araştırma kağıdı verildi.`: 'Koyacak yerin yok.');
    return
  }
  if (a == 'dar') {
    S.ar = {};
    save();
    close();
    say('Araştırma sıfırlandı.');
    return
  }
  if (a == 'dhz5') {
    S.hz5 = S.hz5 ? 0: 1;
    save();
    setPanel();
    return
  }
  if (a == 'dbko') {
    S.bko = S.bko ? 0: 1;
    save();
    setPanel();
    return
  }
  if (a == 'dacl') {
    S.acl = S.acl ? 0: 1;
    save();
    setPanel();
    return
  }
  if (a == 'dkac') {
    S.dk = S.dk ? 0: 1;
    save();
    setPanel();
    return
  }
  if (a == 'dyag') {
    S.ya = ZMN();
    S.yz = S.ya + 12e4;
    save();
    close();
    say('Yağmur başlıyor.');
    return
  }
  if (a == 'dsil') {
    denSil(v);
    denPanel();
    return
  }
  if (a == 'dgit') {denGit(v); return }
  if (a == 'dkapa') {
    S.den = 0;
    S.acl = S.dna || 0;
    delete S.dna;
    save();
    close();
    return
  }
  if (a == 'dpan') {denPanel(); return }
  if (a == 'dyapim') {
    panel('<h2>Model yapımcıları</h2><p><b>Rashad Ibrahimli</b><br>Abandoned Generic Sedan 1 ve 2, Rusty Abandoned Truck with Interior, Crashed Abandoned Car, Crashed Abandoned Truck</p><p><b>spacelynxcanfly</b><br>Zhiguli Soviet Cars</p><p><b>__Maros__(oooFFFFEDDMODELS)</b>: Etagère<br><b>bretzel44</b>: Cash Register<br><b>wasabicats</b>: Cash Register<br><b>Hawtor Studio</b>: Rusty Japanese Arcade<br><b>Patrick Matthew</b>: Mannequin Female Torso Stand<br><b>Khoa Nguyen</b>: Wardrobe Rack<br><b>galina3d</b>: Old Plaid Sofa<br><b>donnichols</b>: Old Bed<br><b>Viktor Kiseliov</b>: Old Bed<br><b>Eugen S.</b>: An old refrigerator and a wooden crate<br><b>Lyskilde</b>: Gas Stove<br><b>Zlat</b>: Washing Machine<br><b>Shedmon</b>: Dirty Toilet<br><b>kEam</b>: Bathroom Sink | Low-Poly | Game-Ready<br><b>Mehdi Shahsavan</b>: Office Desk _ 6MB<br><b>thethieme</b>: Office Chair Modern, Dumpster (Old and weathered)<br><b>Amiel Goco</b>: Rusty Filing Cabinet<br><b>jimbogies</b>: Warehouse Shelving Unit<br><b>MaX3Dd</b>: Wooden Pallet Low-poly<br><b>Kamran Mughal</b>: Warehouse Forklift Gameready<br><b>Glowbox 3D</b>: Theater Chair - Red Velvet<br><b>James Preston Cardona</b>: Gas Pump<br><b>Coozy</b>: Old Soviet Bus Stop<br><b>BytesCrafter</b>: Abandoned Wrecked Bus<br><b>Tactical_Beard</b>: Tent<br><b>Nikoleta.Zhecheva</b>: Electrical Breaker Panel Box – LP model<br></p><p><b>Caboose3d</b>: Propane Tanks<br><b>ZiemniaQ</b>: Old, dirty, stacked tires, PBR textures free<br><b>w0ppy</b>: Damaged Tables<br><b>FrodoUndead</b>: Hay Bales<br><b>thiezubu</b>: Random Machines<br><b>JJ Chalupnik</b>: Workbench<br><b>Meerschaum Digital</b>: Crate of Pears (Game Ready / 4K PBR), Pepper Crate (Game Ready / 4K PBR)<br><b>doorbin</b>: Deep Freezer V1<br><b>Jared64</b>: Popcorn Machine<br><b>Whiskey</b>: Post apocalyptic Old Billboard Free low-poly<br><b>sixonetwo</b>: Elevator with Animation LOWPOLY<br><b>Shaddy</b>: The Old Fountain (Free)<br><b>Universe UA</b>: Rusty steel column<br><b>lyricizt</b>: Pile of Clothes<br><b>Ujjval Singhal</b>: Large Pile Of Cloth<br><b>takuser</b>: Clothespile<br><b>Alex Jung</b>: Old Man Shoes<br><b>Alexander Kurmanin</b>: Post-apocalypse Pillow pack<br><b>Anežka Hájková</b>: White Towel<br><b>plaggy</b>: CC0 - Inflatable Pool<br><b>Lyskilde</b>: Garden Urn<br><b>Daniel Zhabotinsky</b>: LCT 3000 \'95 - Low poly model<br><b>Renafox</b>: M725 Military Ambulance<br></p><p>Kaynak: sketchfab.com. Lisans: Creative Commons Attribution 4.0 (CC BY 4.0). Modeller oyun için hafifletildi.</p><div class="row"><button data-a="close" class="hot">Kapat</button></div>');
    return
  }
  if (a == 'trial') {
    S.melee = 2;
    S.gun = S.smg = 1;
    for (const [s, k]of[['p', 'pack2'], ['w', 'belt'], ['h', 'helmet'], ['c', 'vest'], ['l', 'pants']]) setGear(s, k);
    {
      for (const k of['shotgun', 'sniper', 'rifle', 'knife', 'machete', 'bbat', 'crowbar', 'sledge', 'pan'])
        add(S.store, k, 1);
      for (const k of['fasulye', 'ton', 'makarna', 'ekmek', 'cips', 'cikolata', 'gazoz', 'enerji', 'meyve',
        'ilkyardim', 'agri', 'antib', 'vitamin', 'adrenalin'])
        add(S.store, k, 1);
      for (const k in IT) if (IT[k].ek) add(S.store, k, 2);
      give('sacma', 40);
      give('tufek', 90)
    }
    S.ammo += 150;
    save();
    close();
    say(phone ? 'Ateş düğmesini sürükle: nişan al. Sonuna kadar it: ateş et.':
      'Sağ tık nişan alır, sol tık ateş eder. Q silah değiştirir.',
      7)
  }
  if (S.dev && (a == 'reset' || a == 'wipe')) return void devSifir();
  if (a == 'reset')
    panel('<h2>Baştan başla?</h2><p>Evin, eşyaların ve depon silinir. Geri alınamaz.</p><div class="row"><button data-a="close" class="hot">Vazgeç</button><button data-a="wipe">Sil ve başla</button></div>');
  if (a == 'wipe') {
    try {localStorage.setItem(KEY + '-onceki', JSON.stringify(S))} catch(e) {}
    S = bind(fresh());
    useGun = 0;
    scene('metro');
    basYer();
    save();
    close();
    anaKapa();
    ilkBasla()
  }
};
