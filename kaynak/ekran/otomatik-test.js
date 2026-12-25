/* KONU: Otomatik hız testi: çizimin parçalarını sırayla kapatıp her birinin telefonu ne kadar yorduğunu ölçer */
/* TST.k doluyken çizim o parçayı atlar. Oyuncuya zarar gelmez, bitince her şey eski hâline döner */
const TST = {k: '', S: null, i: 0, t: 0, n: 0, top: 0, cpu: 0, hp: 0}, TSL = [['', 'Her şey açık'], ['parlama', 'Parlama kapalı'],
  ['yumusatma', 'Kenar yumuşatma kapalı'], ['golge', 'Gölge yenileme kapalı'], ['yari', 'Çözünürlük yarı'],
  ['yazi', 'Üstteki işaretler kapalı'], ['gorus', 'Görüş karartması durgun'], ['ucboyut', '3B çizim kapalı'],
  ['', 'Her şey açık (yeniden)']];
function tstUygula(k) {
  const e = TST.k;
  TST.k = k;
  bloom.enabled = (!hafif() || qual < 2) && k != 'parlama';
  if (!hafif() && (e == 'yumusatma' || k == 'yumusatma')) {
    const w = comp.renderTarget1.width, h = comp.renderTarget1.height,
      t = k == 'yumusatma' ? new THREE.WebGLRenderTarget(w, h, {type: THREE.HalfFloatType}): RT.clone();
    t.setSize(w, h);
    if (t.isWebGLMultisampleRenderTarget) t.samples = RT.samples;
    comp.reset(t)
  }
  if (e == 'yari' || k == 'yari') resize();
  if (e == 'yazi' || k == 'yazi') c.clearRect(0, 0, cv.width, cv.height)
}
function tstBasla() {
  close();
  paused = false;
  Object.assign(TST, {S: [], i: 0, t: 0, n: 0, top: 0, cpu: 0, hp: P.hp, yer: G.kind});
  tstUygula(TSL[0][0]);
  tstYaz()
}
const tstYaz = () => say(`Hız testi ${TST.i+1}/${TSL.length}: ${TSL[TST.i][1]}. Olduğun yerde bekle.`, 5);
/* ilk 1,2 saniye yerleşme payı, sonraki 3 saniye ölçülür */
function tstKare(raw, cpu) {
  if (!TST.S) return;
  P.hp = Math.max(P.hp, TST.hp);
  const son = G.kind != TST.yer || paused;
  TST.t += raw;
  if (TST.t > 1.2) {TST.n++; TST.top += raw; TST.cpu += cpu}
  if (TST.t < 4.2 && !son) return;
  if (TST.n) TST.S.push(`${TSL[TST.i][1]}: ${Math.round(TST.n/TST.top)} FPS · kare ${(TST.top/TST.n*1e3).toFixed(1)} ms · işlemci ${(TST.cpu/TST.n).toFixed(1)} ms`);
  TST.t = TST.n = TST.top = TST.cpu = 0;
  do TST.i++; while (hafif() && (qual > 1 ? /^(parlama|yumusatma)$/: /^yumusatma$/).test((TSL[TST.i] || '')[0]));
  if (TST.i < TSL.length && !son) {tstUygula(TSL[TST.i][0]); tstYaz(); return }
  tstUygula('');
  OLC.test = [`${olcAd[TST.yer]||TST.yer}${son?' (yarıda kaldı)':''}`, ...TST.S];
  TST.S = null;
  OLC.atla = 1;
  if (!son) olcGoster()
}
