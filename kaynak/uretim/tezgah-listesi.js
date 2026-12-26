/* KONU: Tezgahta eşya seçme listesi: her satırda resim, ad ve durum; açık olanlar üstte, kilitliler altta */
{
  const st = document.createElement('style');
  st.textContent = `#bl .bnl{display:grid;grid-template-columns:1fr;gap:4px;padding:5px}
#bl .bnl h5{grid-column:1/-1;display:flex;justify-content:space-between;margin:3px 4px 0;font-size:15px;line-height:20px;font-weight:700;color:var(--dim)}
#bl .bn{display:grid;grid-template-columns:56px minmax(0,1fr) auto;align-items:center;gap:9px;width:100%;min-height:50px;padding:3px 9px 3px 5px;text-align:left;background:#24251f;border:1px solid #0000;border-radius:4px}
#bl .bn>:is(svg,img):first-child{width:56px;height:40px;object-fit:contain}
#bl .bn b{display:block;font-size:17px;line-height:19px}
#bl .bn small{display:block;font-size:14px;line-height:16px;color:#ff9c85}
#bl .bn.var small{color:#9fdc6e}
#bl .bn.kl small{color:var(--dim)}
#bl .bn.kl>:is(svg,img):first-child{opacity:.4;filter:grayscale(1)}
#bl .bn.kl b{color:#b9b4a0}
#bl .bn>svg:last-child:not(:first-child){width:18px;height:18px;color:#c9b04a}
#bl .bn.sel{background:#3b3820;border-color:#dcc43c;box-shadow:inset 3px 0 0 #dcc43c}
#bench.port #bi .klp{grid-column:1/-1}
#bench.port #bl .bnl{grid-template-columns:1fr 1fr}
#bench.low #bl .bn{grid-template-columns:44px minmax(0,1fr) auto;gap:7px;min-height:44px;padding:2px 6px 2px 4px}
#bench.low #bl .bn>:is(svg,img):first-child{width:44px;height:34px}
#bench.low #bl .bn b{font-size:15px;line-height:16px}#bench.low #bl .bn small{font-size:13px;line-height:14px}`;
  document.head.append(st)
}
/* sıra yalnız sekme açılınca kurulur, seçerken ya da üretirken satırlar yer değiştirmez */
const bnSira = t => {const l = REC.filter(r => r.t == t); return [...l.filter(r => !recKil(r.k)), ...l.filter(r => recKil(r.k))]};
function bnCiz() {
  const l = bench.b.i, a = l.filter(r => !recKil(r.k)), k = l.filter(r => recKil(r.k)), bas = (ad, q) => q.length ? `<h5><span>${ad}</span><span>${q.length}</span></h5>`: '',
    sat = r => {
      const kl = recKil(r.k), v = !kl && can(r.c), sc = r.k == bench.k;
      return `<button class="bn${kl ? ' kl': v ? ' var': ''}${sc ? ' sel': ''}" data-k="${r.k}" aria-pressed="${sc}">${icon(r.k)}<span><b>${IT[r.k].n}</b><small>${kl ? 'Araştırılmadı': v ? 'Yapılabilir': 'Malzeme eksik'}</small></span>${kl ? KLT: ''}</button>`
    };
  $('bl').innerHTML = `<div class="bnl">${bas('Açık', a)}${a.map(sat).join('')}${bas('Kilitli', k)}${k.map(sat).join('')}</div>`;
  const L = $('bl'), s = L.querySelector('.sel');
  if (!s) return;
  const p = L.getBoundingClientRect(), q = s.getBoundingClientRect();
  if (q.bottom > p.bottom) L.scrollTop += q.bottom - p.bottom + 5; else if (q.top < p.top) L.scrollTop -= p.top - q.top + 5
}
