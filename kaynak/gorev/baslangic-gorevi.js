/* KONU: Komutan, silahçı ve poligon görevi */
function ilkBasla() {
  S.mt.gir = 1;
  basYer();
  save()
}
function basGec(n, ad) {
  S.mt.bas = n;
  save();
  snd('iyi');
  konKapa();
  if (ad) mBil(`Yeni görev: <b>${ad}</b>`)
}
/* komutanla konuşmadan bölge kapalı: güvenlik kapısı ve tren tarafı */
function basTik() {
  if (bas() == 4 && !kon && !tic && time > (G.odl || 0)) return basOdul();
  if (bas()) return;
  let v = 0;
  if (P.y > 10 * T && P.x > 12.72 * T) {P.x = 12.72 * T; v = 1}
  if (P.y > 16.9 * T) {P.y = 16.9 * T; v = 1}
  if (v && !(time < G.uyr)) {
    G.uyr = time + 4;
    const u = G.units.find(u => u.kim == 'demir');
    if (u) metroLaf(u, 'Önce komutanla konuş. Karargâhta seni bekliyor.')
  }
}
function basCiz() {
  if (bas()) return;
  put('bariyerK', 13.02, 0, 12.98, -Math.PI / 2);
  put('bariyerK', 9.75, 0, 17.3, 0);
  put('dikenliT', 13.4, 0, 16.6, Math.PI / 2, 1.2);
  put('dikenliT', 13.4, .3, 16.6, Math.PI / 2, 1.2)
}
/* konuşmalar */
function basKonus(u) {
  const n = bas(), k = u.kim, K = KIM[k], A = (m, d, ek) => {
    P.ang = P.va = angTo(P, u);
    konAc({u, p: K.p, ad: u.ad, is: K.is, m, d, ek});
    return true
  };
  if (k == 'rauf') {
    if (!n)
      return A('Artık yukarı çıkmanın vakti geldi. Araştırma birlikleri kuruyoruz.',
        [['Devam',
          () =>
            A('Seni hazırlayalım, zaman kaybetmeyelim. Silahçıya git, tabanca iste.',
              [['Tamam', () => basGec(1, 'Silahçıdan tabanca iste'), 'hot']]),
          'hot']]);
    return A(n == 7 ? MAKY:
      'Zaman kaybetmeyelim. ' +
        (n == 1 ? 'Silahçıya git, tabanca iste.':
          n == 5 ? 'Lokantaya git, yemek ve su al.':
            n == 6 ? 'Revirden bandaj al.': 'Atış poligonunda tabancayı test et.'),
      [['Tamam', konKapa, 'hot']])
  }
  if (k == 'nalan' && n == 1) return A(pick2(K.sel), [['Tabanca istiyorum', () => {
    basTabanca();
    S.mt.bas = 2;
    save();
    snd('kusan1');
    A('Komutan haber verdi. Al, bu tabanca senin, para istemez.',
      [['Sağ ol', () => basGec(2, 'Atış poligonunda tabancayı test et'), 'hot']],
      `<div class="gl">${esyaK({pistol:1},'od')}</div>`)
  }, 'hot'], ['Görüşürüz', konKapa]]);
  if (k == 'ekrem' && n == 2)
    return A('Yukarıya çıkacak asker sensin demek.',
      [['Evet',
        () =>
          A('Hâlâ o dandik tabancaları mı veriyorlar yukarı çıkacaklara? Mermiyi ayarlayayım. Sen 10 atış hedefi vur.',
            [['Tamam', basAtis, 'hot']]),
        'hot']]);
  if (k == 'zehra' && n == 5) return A(pick2(K.sel), [['Yemek ve su istiyorum', () => {
    for (const [e, m]of[['food', 2], ['water', 2]]) {
      const a = add(S.bag, e, m, 1);
      if (a < m) add(S.store, e, m - a, 1)
    }
    S.mt.bas = 6;
    S.mt.lok = 1;
    save();
    snd('canta');
    hud();
    A('Yukarı çıkacaksın demek. Al, bunlar yolluğun, para istemez.',
      [['Sağ ol', () => basGec(6, 'Revirden bandaj al'), 'hot']],
      `<div class="gl">${esyaK({food:2,water:2},'od')}</div>`)
  }, 'hot'], ['Görüşürüz', konKapa]]);
  if (k == 'selin' && n == 6) return A(pick2(K.sel), [['Bandaj istiyorum', () => {
    const a = add(S.bag, 'band', 3);
    if (a < 3) add(S.store, 'band', 3 - a);
    S.mt.bas = 7;
    S.mt.rev = 1;
    save();
    snd('sargi');
    hud();
    msgT = 0;
    A('Al, bunlar senin, para istemez. Yaralanırsan hemen sar.',
      [['Sağ ol', () => {konKapa(); mBil('Haritaya çıkmak için <b>makinistle konuş</b>')}, 'hot']],
      `<div class="gl">${esyaK({band:3},'od')}</div>`)
  }, 'hot'], ['Görüşürüz', konKapa]]);
  if (k == 'makinist' && n == 7)
    return A('Hazırlığını yaptıysan yukarı çıkabiliriz. Hazır mısın?', [['Hazırım', () => {
    S.mt.bas = 9;
    S.mt.mak = 1;
    save();
    snd('iyi');
    hatAc('metro')
  }, 'hot'], ['Daha değil', konKapa]]);
  if (k == 'makinist') return A('Önce hazırlığını bitir, sonra gel.', [['Tamam', konKapa, 'hot']]);
  if (k == 'ekrem' && n == 4) return basOdul(), true;
  return false
}
function basTabanca() {
  for (const s of['a', 'b']) if (!S.eq[s]) {
    S.eq[s] = 'pistol';
    S.ew = S.ew || {};
    const w = S.ew[s] = newW('pistol');
    w.m = 0;
    return hud()
  }
  if (!add(S.bag, 'pistol', 1)) add(S.store, 'pistol', 1)
}
function basAtis() {
  S.mt.atis = 0;
  basGec(3, '10 atış hedefi vur');
  const s = ['a', 'b'].find(s => S.eq[s] == 'pistol');
  if (s) {
    if (!PLG && polIc()) polGir();
    useGun = GK.indexOf('pistol')
  } else if (polIc()) odunc('pistol');
  hud()
}
function basVur() {
  if (bas() != 3) return;
  S.mt.atis = (S.mt.atis || 0) + 1;
  if (S.mt.atis >= ATIS) {
    S.mt.bas = 4;
    G.odl = time + .9;
    save()
  }
}
/* iki şarjör: biri boş tabancaya takılır, öteki çantaya */
function basOdul() {
  const u = G.units.find(u => u.kim == 'ekrem');
  if (!u) return;
  let n = 32;
  const q = PLG ? Object.values(PLG.m).find(q => q.w.k == 'pistol' && !q.m): null,
    w = PLG ? null: ['a', 'b'].map(s => S.eq[s] == 'pistol' && EW(s)).find(w => w && !w.m);
  if (q) {q.m = 16; n = 16} else if (w) {w.m = 16; n = 16}
  const a = add(S.bag, 'ammo', n);
  if (a < n) add(S.store, 'ammo', n - a);
  S.mt.bas = 5;
  save();
  snd('iyi');
  P.ang = P.va = angTo(P, u);
  konAc({u, p: KIM.ekrem.p, ad: u.ad, is: 'Görev bitti: Tabancayı test et',
    m: 'Tamamdır. Al sana iki şarjör, toplam 32 mermi. Yukarıda bol şans.',
    ek: `<div class="gl">${esyaK({ammo:16},'od').repeat(2)}</div>`,
    d: [['Sağ ol', () => basGec(5, 'Lokantadan yemek ve su al'), 'hot']]})
}
