/* KONU: Açılış menüsü ve menü müziği */
/* dokunmadan ses çıkmaz, bu yüzden bir başlangıç ekranı */
let ANA = 0, anaT = 0;
function anaAc() {
  ANA = 1;
  paused = true;
  calm0();
  stick.x = stick.y = 0;
  for (const k in keys) keys[k] = 0;
  clearTimeout(anaT);
  const e = $('ana');
  e.hidden = false;
  e.classList.remove('git');
  document.body.classList.add('ana-on');
  const g = S.mt.gir;
  $('anab').innerHTML = (g ? '<button class="hot" data-n="devam">Devam et</button>': '') +
    `<button data-n="yeni" class="${g?'':'hot'}">Yeni oyun</button><button data-n="ayar">Ayarlar</button>`;
  $('anab').firstChild.focus({preventScroll: true});
  muzAc()
}
function anaKapa() {
  if (!ANA) return;
  ANA = 0;
  paused = false;
  document.body.classList.remove('ana-on');
  const e = $('ana');
  e.classList.add('git');
  anaT = setTimeout(() => e.hidden = true, 750);
  muzKapa();
  last = performance.now();
  hud()
}
$('anab').onclick = ev => {
  const b = ev.target.closest('[data-n]');
  if (!b || !ANA) return;
  const n = b.dataset.n;
  if (n == 'ayar') return setPanel();
  if (n == 'yeni' && S.mt.gir)
    return panel('<h2>Yeni oyun</h2><p>Şimdiki oyunun silinir: evin, eşyaların ve depon gider. Geri alınamaz.</p><div class="row"><button data-a="close" class="hot">Vazgeç</button><button data-a="wipe">Sil ve başla</button></div>');
  anaKapa();
  if (n == 'yeni') ilkBasla()
};
/* menü müziği. Kendi bilgisayarında yerel/muzik.mp3 varsa o çalar; o dosya yayımlanmaz */
let MZ = null;
async function muzAc() {
  const c = AU.c;
  if (!c || MZ) return;
  const m = MZ = {g: c.createGain()};
  m.g.gain.value = 0;
  m.g.connect(c.destination);
  let a = null;
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) try {
    const r = await fetch('yerel/muzik.mp3');
    if (r.ok) a = await r.arrayBuffer()
  } catch(e) {}
  try {
    if (!a) a = (await bin('menu.mp3'));
    if (a.buffer) a = a.buffer;
    const b = await new Promise((y, z) => {const p = c.decodeAudioData(a, y, z); p && p.catch && p.catch(() => {})});
    if (MZ != m) return;
    m.s = c.createBufferSource();
    m.s.buffer = b;
    m.s.loop = true;
    m.s.connect(m.g);
    m.s.start();
    m.ok = 1;
    muzAyar(1.5)
  } catch(e) {console.warn('müzik', e)}
}
function muzAyar(d = .05) {
  if (!MZ || !MZ.ok) return;
  const t = AU.c.currentTime, g = MZ.g.gain;
  g.cancelScheduledValues(t);
  g.setValueAtTime(g.value, t);
  g.linearRampToValueAtTime(AU.v.m * AU.v.m, t + d)
}
function muzKapa() {
  const m = MZ;
  MZ = null;
  if (!m) return;
  if (!m.ok) return m.g.disconnect();
  const t = AU.c.currentTime;
  m.g.gain.cancelScheduledValues(t);
  m.g.gain.setValueAtTime(m.g.gain.value, t);
  m.g.gain.linearRampToValueAtTime(0, t + 1.3);
  m.s.stop(t + 1.4);
  m.s.onended = () => m.g.disconnect()
}
