/* Oyunu kaynak/ klasöründeki parçalardan açar: sira.json'daki sırayla indirir, tek betik olarak çalıştırır.
   Bütün parçalar aynı kapsamı paylaşır; sıra önemlidir. */
(async () => {
  const yaz = t => { const e = document.getElementById('lt'); if (e) e.textContent = t };
  const al = async (f, n = 3) => {
    for (;;) {
      try {
        const r = await fetch('kaynak/' + f, {cache: 'no-cache'});
        if (!r.ok) throw Error(f + ' ' + r.status);
        return await r.text();
      } catch (e) {
        if (n-- < 1) throw e;
        await new Promise(k => setTimeout(k, 500));
      }
    }
  };
  const sira = JSON.parse(await al('sira.json')), metin = await Promise.all(sira.map(f => al(f)));
  const BAS = '(async()=>{\n', yer = [];
  let kod = BAS, satir = 2;
  metin.forEach((m, i) => {
    m = m.replace(/\r\n/g, '\n');
    if (!m.endsWith('\n')) m += '\n';
    yer.push([satir, sira[i]]);
    satir += m.split('\n').length - 1;
    kod += m;
  });
  kod += "})().catch(e=>{console.error(e);document.getElementById('lt').textContent='Oyun açılamadı. Bağlantını kontrol edip sayfayı yenile. ('+e.message+')'});\n";
  /* birleşik satır numarasını gerçek dosya ve satıra çevirir */
  const bul = n => { let q = yer[0]; for (const y of yer) if (y[0] <= n) q = y; return `kaynak/${q[1]}:${n - q[0] + 1}` };
  const cevir = t => String(t).replace(/oyun\.js:(\d+)/g, (_, n) => bul(+n));
  window.kaynakYeri = bul;
  const ce = console.error.bind(console);
  console.error = (...a) => ce(...a.map(x => x instanceof Error && x.stack ? cevir(x.stack) : x));
  addEventListener('error', e => {
    if (/oyun\.js/.test(e.filename || '')) {
      ce('Hata yeri: ' + bul(e.lineno) + ' → ' + e.message);
      if (e.error instanceof SyntaxError || !window.__acildi) yaz('Kodda hata var: ' + bul(e.lineno) + ' (' + e.message + ')');
    }
  });
  const s = document.createElement('script');
  s.textContent = kod + '//# sourceURL=oyun.js';
  document.body.append(s);
  window.__acildi = 1;
})().catch(e => {
  console.error(e);
  document.getElementById('lt').textContent = 'Oyun açılamadı. Bağlantını kontrol edip sayfayı yenile. (' + e.message + ')';
});
