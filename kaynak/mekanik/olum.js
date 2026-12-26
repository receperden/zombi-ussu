/* KONU: Ölünce ne olur */
function die() {
  snd('ol');
  S.kn = 0;
  puff(P.x, P.y, '#b3332f', 20);
  if (G.kind == 'depo') {
    setTimeout(() => {
      if (G.kind != 'depo') return;
      const g = useGun;
      scene('depo');
      denMal();
      useGun = g;
      hud();
      say('Öldün, depo baştan başladı. Eşyaların duruyor.', 4)
    }, 900);
    return
  }
  if (G.kind == 'yol') {
    setTimeout(() => {
      const y = P.y;
      yolBasla();
      if (y < YENG * T) {P.x = YX * T; P.y = (YENG - 3) * T}
      S.hun = Math.max(S.hun, 45);
      S.thi = Math.max(S.thi, 45);
      cam.x = P.x;
      cam.y = P.y;
      save();
      panel('<h2>Öldün</h2><p>Eşyaların duruyor. Yola devam edebilirsin.</p><button class="hot" data-a="close">Devam</button>')
    }, 900);
    return
  }
  if (G.kind == 'home') {
    P.hp = 1;
    P.down = 5;
    const w = G.wave;
    if (w) {
      w.q = [];
      for (const k in S.stash) {
        const v = Math.floor(S.stash[k] * .15);
        S.stash[k] -= v;
        w.lost[k] = (w.lost[k] || 0) + v
      }
      for (const u of G.units) if (u.side != 'me') u.flee = 1
    }
    say('Yere düştün! Saldırganlar deponun bir kısmını alıp kaçıyor.', 5);
    return
  }
  const n = pieces(), P0 = P.vur, xk = xpOl();
  save();
  setTimeout(() => {
    S.bag.i = [];
    S.ef = {};
    S.hun = Math.max(S.hun, 45);
    S.thi = Math.max(S.thi, 45);
    home();
    panel(`<h2>Öldün</h2><p>${P0?`Seni ${P0} öldürdü. `:''}${n?`Çantandaki her şey gitti.`:'Çantan boştu.'} Üstündeki silahlar, kıyafetler ve sandığın duruyor.${xk?` Yeteneklerin toplam ${xk} XP kaybetti, seviyen düşmedi.`:''}</p><button class="hot" data-a="close">Evde uyan</button>`)
  }, 900)
}
