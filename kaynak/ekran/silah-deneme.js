/* KONU: "Silah dene" düğmesi */
/* ---- silah denemesi (yalnız deneme sürümü) ---- */
{
  const b = document.createElement('button');
  b.id = 'bDen';
  b.hidden = true;
  b.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M2 9h13V7h2v2h5v2h-8l-1 3h-3l-2 6H4l2-8H2z" fill="currentColor"/></svg><span>Silah dene</span>';
  const st = document.createElement('style');
  st.textContent = '#bDen{display:flex;align-items:center;gap:8px;background:#0e100dd4;border:1px solid #ffffff24;border-radius:3px;padding:6px 14px 6px 10px;box-shadow:0 2px 8px #0007}#bDen[hidden]{display:none}#bDen svg{width:23px;height:23px;color:#d9c24a}.inv-on #bDen{visibility:hidden}';
  document.head.append(st);
  $('bPlan').after(b);
  const f = document.createElement('button');
  f.id = 'bFen';
  f.hidden = true;
  f.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M3 9h9l4-3v12l-4-3H3z" fill="currentColor"/><path d="M18 8l4-2M18.500 12H23M18 16l4 2" stroke="currentColor" stroke-width="1.800"/></svg><span>Fener</span>';
  st.textContent = st.textContent.replace(/#bDen(?=[ {,\[])/g, ':is(#bDen,#bFen,#bSet2,#bMlz,#bYet)') +
    '#bFen.hot{background:#d9c24a;color:#17170f}#bFen.hot svg{color:#17170f}';
  b.after(f);
  f.onclick = () => {fenAc(); f.blur()};
  b.onclick = () => {
    if (!PER && !kon && !tic && !PLG) {
      if (G.kind == 'sergi') sergiCik(); else denPanel()
    }
  }
}
const DEN = ['smg', 'rifle', 'shotgun', 'sniper', 'pistol'];
function denPanel() {
  const v = k => S.eq.a == k || S.eq.b == k;
  panel(`<h2>Silah denemesi</h2><p>${basta()?'Görevler geçilir. ':''}Silaha dokun, dolu gelir. İki silah taşıyabilirsin, tekrar dokunursan mermi ve bandajın tamamlanır. Acıkmaz, susamazsın.</p><div class="row" style="flex-wrap:wrap;gap:8px">${DEN.map(k=>{const g=GUNS[GK.indexOf(k)];return`<button data-a="dsil:${k}" class="${v(k)?'hot':''}">${g.n}<small style="display:block;opacity:.75">${g.n2?g.n2*g.d:g.d} hasar</small></button>`}).join('')}</div><p style="margin:14px 0 6px;font-weight:700">Nereye gidelim?</p><div class="row" style="flex-wrap:wrap;gap:8px">${[['depo','Karanlık depo'],['avm','AVM'],['siginak','Sığınak'],['city','Şehir'],['home','Evim'],['sergi','Eşya sergisi'],...(G.kind=='depo'||G.kind=='sergi'?[['metro','Son Durak']]:[])].filter(q=>q[0]!=G.kind).map(q=>`<button data-a="dgit:${q[0]}">${q[1]}</button>`).join('')}<button data-a="close">${G.met?'Kapat':'Burada dene'}</button>${S.den&&!basta()?'<button data-a="dkapa">Düğmeyi gizle</button>':''}</div>`)
}
/* deneme çantası: büyük çanta, bol mermi ve bandaj; açlık ve susuzluk durur (düğme gizlenince eski haline döner) */
const DENM = {kapan: 2, tbomba: 2, tufek: 240, ammo: 128, sacma: 60, band: 20, ilkyardim: 3, food: 4, water: 2};
function denMal() {
  if (!S.den) {S.den = 1; S.dna = S.acl ? 1: 0}
  S.acl = 0;
  S.hun = S.thi = 100;
  for (const [s, k]of[['p', 'pack2'], ['w', 'belt']]) if (S.eq[s] != k) {
    const o = S.eq[s];
    if (setGear(s, k) && o) add(S.store, o, 1)
  }
  for (const k in DENM) {
    const n = DENM[k] - cnt(S.bag, k);
    if (n > 0) add(S.bag, k, n, k == 'water' ? 1: undefined)
  }
}
function denSil(k) {
  denMal();
  const E = S.ew || (S.ew = {});
  let s = S.eq.a == k ? 'a': S.eq.b == k ? 'b': '';
  if (!s) {
    s = 'a';
    const o = S.eq.b, w = o && EW('b');
    if (o && !(w && w.dn)) add(S.store, o, 1, w);
    S.eq.b = S.eq.a;
    E.b = S.eq.a ? EW('a'): null;
    S.eq.a = k;
    E.a = {...newW(k), dn: 1}
  }
  const w = EW(s);
  w.du = 100;
  w.jm = 0;
  w.m = silO(k, w).mg;
  useGun = GK.indexOf(k);
  save();
  snd('kusan2')
}
async function denGit(h) {
  if (PER) return;
  if (h == 'depo') return depoGit();
  if (h == 'metro') return depoCik();
  if (h == 'sergi') return sergiGit();
  if (!S.eq.a && !S.eq.b) denSil('smg');
  denMal();
  Object.assign(S.mt, {gir: 1, bas: 9, mak: 1, lok: 1, rev: 1});
  S.yb = 1;
  delete S.yol;
  close();
  const g = useGun;
  await trenGit(h);
  if (G.yo) G.yo.t = 99;
  useGun = g;
  hud()
}
