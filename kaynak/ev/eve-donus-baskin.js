/* KONU: Eve dönüş ve kapalı duran baskın kodu */
function home() {
  scene('home');
  regrow();
  if (BASKIN && !G.wave && S.trips >= 2) wave();
  save()
}
function leave() {
  if ((G.big || G.sg) && !G.vardi) {G.leave = 0; G.armed = false; return hatAc(G.kind)}
  snd('iyi');
  const n = RES.reduce((a, k) => a + G.bag[k], 0),
    l = Object.entries(G.bag).filter(e => e[1]).map(([k, v]) =>
      `${v} ${(N[k]||IT[k].n).toLocaleLowerCase('tr')}`).join(', '),
    raid = G.kind == 'raid', nm = raid ? G.b.n: '';
  if (raid && n && S.step == 2) S.step = 3;
  if (!raid && n && S.step == 1) S.step = 2;
  home();
  panel(`<h2>${raid?(n?'Çaldın ve kaçtın':'Eli boş döndün'):'Eve döndün'}</h2><p>${raid?nm+'. ':''}${n?'Çantandaki malzeme: '+l+'.':'Çantanda malzeme yok.'}</p>${G.wave?'<p>Dışarıda sesler var. Eve baskın geliyor!</p>':''}<div class="row">${n?'<button class="hot" data-a="dump">Sandığa koy</button>':''}<button data-a="close" class="${n?'':'hot'}">${n?'Çantada kalsın':'Tamam'}</button></div>`)
}
let BASKIN = 0;
function wave() {
  S.trips = 0;
  const n = TURRETS ? 4 + S.def * 2: 4 + Math.round(S.def * 1.5), q = [];
  for (let i = 0; i < n; i++) q.push(S.def > 0 && i % 4 == 3 ? 'tank': i % 3 == 2 ? 'runner': 'walker');
  for (let i = 0; i < Math.min(6, 1 + Math.ceil(S.def / 2)); i++) q.splice(3 + i * 2, 0, 'raider');
  const ra = q.filter(t => t == 'raider').length;
  G.wave = {t: 15, q, gap: 0, lost: {}, ra, all: q.length};
  G.called = 0;
  snd('gong');
  say('Baskın geliyor! Silahını hazırla, istersen klanı çağır.', 6);
  hud()
}
function endWave() {
  snd('iyi');
  const l = Object.entries(G.wave.lost).filter(e => e[1] > 0).map(([k, v]) =>
    `${v} ${(N[k]||IT[k].n).toLocaleLowerCase('tr')}`).join(', ');
  S.def++;
  if (S.step == 3) S.step = 4;
  const r = 6 + S.def * 3;
  S.stash.metal += r;
  S.stash.wood += r;
  G.wave = null;
  for (const u of G.units) if (u.type == 'ally') u.bye = 1;
  S.trips = 0;
  save();
  panel(`<h2>${l?'Baskın bitti, ama soyuldun':'Baskını püskürttün'}</h2><p>${l?`Çalınan: ${l}. `:'Kimse bir şey çalamadı. '}Ödül: ${r} metal, ${r} odun.</p><p>Bir süre kalkanın var. Hasarlı yapıları inşa ekranından onarabilirsin.</p><button class="hot" data-a="close">Devam</button>`)
}
function clan() {
  if (G.called) return;
  G.called = 1;
  const n = G.kind == 'home' ? 3: 2;
  for (let i = 0; i < n; i++) {
    const y = (G.kind == 'home' ? HC[1] + 10: G.h - 1.5) * T, x = G.w * T / 2 + (i - 1) * 44;
    let q = {x, y};
    if (blocked(x, y, 14, 'me')) q = freeSpot(G.w / 2 - 4 | 0, (y / T | 0) - 2, 8, 3);
    unit('ally', q.x, q.y, 'me', {name: CLAN[i].name, col: CLAN[i].c})
  }
  noise(20);
  say('Klan yolda! (Denemede botlar, asıl oyunda gerçek oyuncular)', 5);
  hud()
}
