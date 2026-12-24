/* Göndermeden önce: node araclar/kontrol.js
   Dosya listesi, yazım hatası ve aynı adla iki kez yazılmış işlev var mı diye bakar. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const K = path.join(__dirname, '..', 'kaynak'), hata = [];
const sira = JSON.parse(fs.readFileSync(path.join(K, 'sira.json'), 'utf8'));
const hepsi = [];
(function gez(d) {
  for (const f of fs.readdirSync(path.join(K, d), {withFileTypes: true})) {
    const y = d ? d + '/' + f.name : f.name;
    if (f.isDirectory()) gez(y); else if (f.name.endsWith('.js')) hepsi.push(y);
  }
})('');
for (const f of hepsi) if (!sira.includes(f)) hata.push(`kaynak/${f} sira.json içinde yok, oyuna girmez`);
sira.forEach((f, i) => {
  if (!hepsi.includes(f)) hata.push(`sira.json içindeki ${f} dosyası yok`);
  if (sira.indexOf(f) != i) hata.push(`${f} sira.json içinde iki kez yazılmış`);
});
let kod = '(async()=>{\n', satir = 2;
const yer = [], ad = {};
for (const f of sira.filter(f => hepsi.includes(f))) {
  let m = fs.readFileSync(path.join(K, f), 'utf8').replace(/\r\n/g, '\n');
  if (!m.endsWith('\n')) m += '\n';
  if (/^(<{7}|={7}$|>{7})/m.test(m)) hata.push(`kaynak/${f} içinde çözülmemiş birleştirme işareti var`);
  m.split('\n').forEach((l, i) => {
    const q = /^(?:async )?function\*? ([\w$]+)/.exec(l);
    if (!q) return;
    const y = `kaynak/${f}:${i + 1}`;
    if (ad[q[1]]) hata.push(`"${q[1]}" işlevi iki yerde: ${ad[q[1]]} ve ${y}`);
    ad[q[1]] = y;
  });
  yer.push([satir, f]);
  satir += m.split('\n').length - 1;
  kod += m;
}
kod += '})()';
try { new vm.Script(kod, {filename: 'oyun.js'}) } catch (e) {
  const n = +(/oyun\.js:(\d+)/.exec(e.stack) || [])[1];
  let q = yer[0];
  for (const y of yer) if (y[0] <= n) q = y;
  hata.push(`${e.message}: kaynak/${q[1]}:${n - q[0] + 1}`);
}
if (hata.length) { console.log('HATA VAR\n- ' + hata.join('\n- ')); process.exit(1) }
console.log(`Tamam: ${sira.length} dosya, ${Object.keys(ad).length} işlev`);
