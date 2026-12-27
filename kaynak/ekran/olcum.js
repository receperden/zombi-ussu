/* KONU: Hız ölçümü: oynarken veri toplar, kopyalanabilen rapor çıkarır. Hiçbir yere kendiliğinden göndermez */
const OLK = 'zu-olcum', OLC = {on: 0, h: {}, uz: [], hata: [], kay: 0, yuk: 0, t0: 0, kal: [], once: null};
{
  try {OLC.on = localStorage.getItem(OLK + '-ac') == '1' ? 1: 0} catch {}
  const y = m => {
    m = String(m && m.message || m).slice(0, 160);
    const e = OLC.hata.find(e => e.m == m);
    if (e) e.n++; else if (OLC.hata.length < 12) OLC.hata.push({m, n: 1})
  }, ce = console.error;
  addEventListener('error', e => e.message && y(e.message + ' (' + (e.lineno || '?') + ')'));
  addEventListener('unhandledrejection', e => y(e.reason));
  console.error = (...a) => {y(a.map(q => q && q.message || q).join(' ')); ce.apply(console, a)};
  gl.domElement.addEventListener('webglcontextlost', () => {OLC.kay++; olcSakla()});
  /* geçen sefer düzgün kapanmadıysa (telefon belleği dolup sayfayı kapattıysa) burada anlaşılır */
  try {
    const o = JSON.parse(localStorage.getItem(OLK));
    if (OLC.on && o && o.acik && o.metin) OLC.once = o
  } catch {}
  addEventListener('pagehide', () => olcSakla(1));
  document.addEventListener('visibilitychange', () => {OLC.atla = 3; if (document.hidden) olcSakla(1)})
}
function olcSakla(kapandi) {
  if (!OLC.on) return;
  try {if (G) localStorage.setItem(OLK, JSON.stringify({acik: kapandi ? 0: 1, z: Date.now(), metin: olcRapor(1)}))} catch {}
}
const olcYeni = () => ({b: new Uint32Array(251), n: 0, top: 0, st: 0, dr: 0, uc: 0, ucM: 0, ci: 0, ciM: 0, can: 0, sn: [], sT: 0, sN: 0,
  t30: 0, t60: 0, geo: 0, dok: 0, px: 0});
/* her karede: raw kare süresi (sn), a oyun adımı (ms), b çizim (ms) */
function olcKare(raw, a, b) {
  if (OLC.k != G.kind) {OLC.k = G.kind; OLC.atla = 2}
  const I = gl.info.render, uc = I.triangles, ci = I.calls;
  gl.info.reset();
  if (paused || document.hidden || raw <= 0) return;
  if (OLC.atla > 0) {OLC.atla -= raw; return }
  const h = OLC.h[G.kind] || (OLC.h[G.kind] = olcYeni()), ms = raw * 1e3;
  h.b[Math.min(250, Math.round(ms))]++;
  h.n++;
  h.top += ms;
  h.st += a;
  h.dr += b;
  h.uc += uc;
  h.ucM = Math.max(h.ucM, uc);
  h.ci += ci;
  h.ciM = Math.max(h.ciM, ci);
  h.can = Math.max(h.can, G.units.length);
  h.geo = gl.info.memory.geometries;
  h.dok = gl.info.memory.textures;
  h.px = gl.domElement.width + 'x' + gl.domElement.height;
  if (ms > 36) h.t30++;
  if (ms > 17.5) h.t60++;
  /* 20 saniyelik ortalamalar: ısınınca yavaşlıyor mu */
  h.sT += ms;
  h.sN++;
  if (h.sT > 2e4) {
    if (h.sn.length < 40) h.sn.push(Math.round(h.sN / h.sT * 1e3));
    h.sT = h.sN = 0
  }
  if (ms > 90) {
    OLC.uz.push({k: G.kind, ms: Math.round(ms), a: Math.round(a), b: Math.round(b), x: P.x / T | 0, y: P.y / T | 0,
      z: Math.round(performance.now() / 1e3)});
    if (OLC.uz.length > 24) {OLC.uz.sort((p, q) => q.ms - p.ms); OLC.uz.length = 16}
  }
  if (OLC.sq != qual) {
    if (OLC.sq != null) OLC.kal.push(`${G.kind}: ${OLC.sq} > ${qual}`);
    OLC.sq = qual
  }
  OLC.gT = (OLC.gT || 0) + ms;
  OLC.gN = (OLC.gN || 0) + 1;
  OLC.gM = Math.max(OLC.gM || 0, ms);
  if (OLC.gT > 500) {
    const f = Math.round(OLC.gN / OLC.gT * 1e3), k = $('olc');
    k.textContent = `${f} fps · en az ${Math.round(1e3/OLC.gM)} · ${Math.round(uc/1e3)}k · ${(a+b).toFixed(0)} ms`;
    k.className = f >= 50 ? '': f >= 30 ? 'orta': 'kotu';
    OLC.gT = OLC.gN = OLC.gM = 0
  }
  if ((OLC.sak = (OLC.sak || 0) + ms) > 1e4) {OLC.sak = 0; olcSakla()}
}
/* karelerin yüzde p'si bu süreden kısa (ms) */
const olcYuz = (h, p) => {
  let s = h.n * p, i = 0;
  while (i < 250 && (s -= h.b[i]) > 0) i++;
  return Math.max(1, i)
};
const olcAd = {home: 'Ev', city: 'Şehir', avm: 'AVM', metro: 'Metro', yol: 'Orman yolu', forest: 'Orman', depo: 'Karanlık depo', siginak: 'Sığınak'};
function olcRapor(kisa) {
  const L = ['SON DURAK HIZ RAPORU', new Date().toISOString().slice(0, 16).replace('T', ' ')], C = OLC.cihaz || {}, n = navigator;
  L.push('', '[Cihaz]', `Model: ${C.model||'?'} ${C.os||''}`, `Tarayıcı: ${n.userAgent}`, `Ekran kartı: ${C.gpu||'?'}`,
    `Çekirdek: ${n.hardwareConcurrency||'?'} · Bellek: ${n.deviceMemory?n.deviceMemory+' GB':'?'}`,
    `Ekran: ${innerWidth}x${innerHeight} · yoğunluk ${devicePixelRatio} · dokunmatik ${phone?'evet':'hayır'}`,
    `İçeride: ${top==window?'sekme':'çerçeve (uygulama ya da Claude sayfası)'}`);
  L.push('', '[Ayarlar]', `Kalite: ${phone?'telefon':AU.v.q==null?'otomatik':'elle'} ${['yüksek','orta','düşük'][qual]} · Efekt: ${S.efz?'az':'çok'}`,
    `Kalite düşüşleri: ${OLC.kal.join(', ')||'yok'}`);
  const r = performance.getEntriesByType('resource');
  L.push('', '[Açılış]', `Oyuna kadar: ${(OLC.yuk/1e3).toFixed(1)} sn · dosya ${r.length} · inen ${(r.reduce((a,e)=>a+(e.transferSize||0),0)/1048576).toFixed(1)} MB`,
    `Bağlantı: ${n.connection&&n.connection.effectiveType||'?'}`);
  for (const k in OLC.h) {
    const h = OLC.h[k];
    if (h.n < 30) continue;
    const o = v => (v / h.n).toFixed(1);
    L.push('', `[${olcAd[k]||k}] ${Math.round(h.top/1e3)} sn · ${h.px}`,
      `FPS: ortalama ${Math.round(h.n/h.top*1e3)} · en kötü %5 ${Math.round(1e3/olcYuz(h,.95))} · en kötü %1 ${Math.round(1e3/olcYuz(h,.99))}`,
      `60 altı kare: %${Math.round(h.t60/h.n*100)} · 30 altı kare: %${(h.t30/h.n*100).toFixed(1)}`,
      `Süre (ms): kare ${o(h.top)} · oyun hesabı ${o(h.st)} · çizim hazırlığı ${o(h.dr)}`,
      `Üçgen: ${Math.round(h.uc/h.n/1e3)}k (en çok ${Math.round(h.ucM/1e3)}k) · çizim emri ${Math.round(h.ci/h.n)} (en çok ${h.ciM})`,
      `Canlı en çok: ${h.can} · geometri ${h.geo} · doku ${h.dok}`, `20 sn'lik FPS: ${h.sn.join(' ')||'kısa sürdü'}`)
  }
  if (OLC.test) L.push('', `[Otomatik test] ${OLC.test[0]}`, ...OLC.test.slice(1));
  if (!Object.keys(OLC.h).length) L.push('', 'Henüz veri yok: raporu kapatıp biraz oyna.');
  const u = [...OLC.uz].sort((a, b) => b.ms - a.ms).slice(0, 10);
  L.push('', '[Takılmalar]', u.length ? '': 'yok');
  for (const q of u) L.push(`${q.ms} ms · ${olcAd[q.k]||q.k} ${q.x},${q.y} · hesap ${q.a} · çizim ${q.b} · ${q.z}. sn`);
  const m = performance.memory;
  L.push('', '[Bellek ve hatalar]', `JS belleği: ${m?Math.round(m.usedJSHeapSize/1048576)+' / '+Math.round(m.jsHeapSizeLimit/1048576)+' MB':'?'} · görüntü kaybı: ${OLC.kay}`,
    `Hatalar: ${OLC.hata.length?'':'yok'}`, ...OLC.hata.map(e => `${e.n}x ${e.m}`));
  if (!kisa && OLC.once) L.push('', '[!] Geçen sefer oyun beklenmedik biçimde kapanmış. O anki rapor:', OLC.once.metin);
  return L.filter((q, i) => q || L[i - 1]).join('\n')
}
async function olcCihaz() {
  const C = OLC.cihaz = {};
  try {
    const g = gl.getContext(), e = g.getExtension('WEBGL_debug_renderer_info');
    C.gpu = g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL: g.RENDERER)
  } catch {}
  try {
    const u = await navigator.userAgentData.getHighEntropyValues(['model', 'platformVersion']);
    C.model = u.model;
    C.os = u.platform + ' ' + u.platformVersion
  } catch {}
}
function olcAc(on) {
  OLC.on = on ? 1: 0;
  try {localStorage.setItem(OLK + '-ac', OLC.on + ''); if (!on) localStorage.removeItem(OLK)} catch {}
  gl.info.autoReset = !on;
  hid('olc', !on);
  OLC.atla = 1;
  if (on && !OLC.cihaz) olcCihaz()
}
function olcGoster() {
  const k = $('olr'), p0 = paused;
  if (!k.hidden) return;
  paused = true;
  k.hidden = false;
  const a = k.querySelector('textarea'), s = k.querySelector('p');
  a.value = olcRapor();
  a.scrollTop = 0;
  s.textContent = 'Kopyala, sonra sohbete yapıştır. Rapor kendiliğinden gönderilmez.';
  k.onclick = async e => {
    const b = e.target.dataset.o;
    if (b == 'kop') {
      let ok = 0;
      try {await navigator.clipboard.writeText(a.value); ok = 1} catch {
        a.focus();
        a.select();
        try {ok = document.execCommand('copy')} catch {}
      }
      s.textContent = ok ? 'Kopyalandı. Şimdi sohbete yapıştır.': 'Kopyalanamadı. Yazıya basılı tutup tümünü seç, kopyala.'
    }
    if (b == 'pay') try {await navigator.share({title: 'Hız raporu', text: a.value})} catch {}
    if (b == 'tst') {k.hidden = true; last = performance.now(); tstBasla(); return }
    if (b == 'sil') {
      OLC.h = {};
      OLC.uz = [];
      OLC.kal = [];
      OLC.hata = [];
      OLC.once = null;
      OLC.test = null;
      OLC.kay = 0;
      a.value = olcRapor();
      s.textContent = 'Sıfırlandı. Kapatıp oynamaya başla.'
    }
    if (b == 'kap') {k.hidden = true; paused = p0; last = performance.now()}
  };
  k.querySelector('[data-o=pay]').hidden = !navigator.share
}
