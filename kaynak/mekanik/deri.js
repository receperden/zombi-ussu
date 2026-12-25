/* KONU: Deri: ham deri, tabaklama tezgâhı, deri kıyafetler, deri çanta ve sergide giyip deneme */
/* DERI (temel/ayarlar.js) 0 iken bunların hiçbiri oyunda çıkmaz, yalnız sergide görünür. 1 yapınca ganimet, tarif, inşa ve yuvalar birlikte açılır */
Object.assign(IT,
  {hderi: {n: 'Ham deri', w: 1, h: 1, s: 5, kg: .6, d: 'Domuz ve köpekten çıkar, tabaklama tezgâhında deri olur'},
    ceket: {n: 'Deri ceket', w: 2, h: 2, s: 1, kg: 1.6, d: 'Canına 20 mavi zırh ekler, yelekten hafif', eq: 'c', zr: 20},
    deldiven: {n: 'Deri eldiven', w: 1, h: 1, s: 1, kg: .2, d: 'Canına 5 mavi zırh ekler', eq: 'e', zr: 5},
    cizme: {n: 'Deri çizme', w: 2, h: 2, s: 1, kg: .9, d: 'Canına 5 mavi zırh ekler', eq: 'f', zr: 5},
    packd: {n: 'Deri çanta', w: 2, h: 3, s: 1, kg: 1.1, d: '6 sıra yer, 40 kg taşır', eq: 'p'}});
if (DERI) {
  EKL.pig = [['hderi', 1, 2, 1]];
  EKL.dog = [['hderi', 1, 1, .7]];
  SLOT.e = ['Eldiven', 0, 'deldiven'];
  SLOT.f = ['Çizme', 0, 'cizme'];
  for (const s of['e', 'f']) {
    const d = document.createElement('div');
    d.className = 'slot';
    d.id = 'sl-' + s;
    $('sl-w').after(d)
  }
}
{
  /* yuvaların yeri; çok kısa ekranda üçer üçer dizilir, silah yuvalarının altına girmez */
  const st = document.createElement('style'), G5 = ':is(#sl-h,#sl-c,#sl-l,#sl-p,#sl-w,#sl-e,#sl-f)';
  st.textContent = `.slot[id^=sl]:is(#sl-e,#sl-f){width:56px;height:56px}#sl-e{left:61px;top:0}#sl-f{left:0;top:183px}
.slot.none:is(#sl-e,#sl-f) svg,.slot.none:is(#sl-e,#sl-f) img{opacity:.2;height:62%;margin-bottom:12px}
.port .slot[id^=sl]:is(#sl-e,#sl-f){width:38px;height:38px;left:84px}.port #sl-e{top:42px}.port #sl-f{top:84px}
@media(max-height:480px){.slot[id^=sl]:is(#sl-e,#sl-f){width:42px;height:42px}#sl-e{left:46px}#sl-f{top:138px}}
${DERI?`#ivd:not(.port *) #ivar{left:66px;top:192px;width:60px;line-height:1.1}
@media(max-height:480px){#ivd:not(.port *) .slot[id^=sl]${G5}{width:40px;height:40px}#sl-e,#sl-p,#sl-w{left:43px}#ivd:not(.port *) :is(#sl-c,#sl-p){top:43px}
#ivd:not(.port *) :is(#sl-l,#sl-w){top:86px}#ivd:not(.port *) #sl-f{top:129px}#ivd:not(.port *) #ivar{left:46px;top:134px;width:40px;font-size:13px;line-height:1.1}}`:''}
@media(max-height:330px){#ivd:not(.port *) .slot[id^=sl]${G5}{width:30px;height:30px}#ivd:not(.port *) .slot.none${G5} em{display:none}
#ivd:not(.port *) :is(#sl-e,#sl-p,#sl-w){left:32px}#ivd:not(.port *) :is(#sl-c,#sl-p,#sl-f){top:32px}
#ivd:not(.port *) :is(#sl-l,#sl-w){top:64px}#ivd:not(.port *) #sl-f{left:64px}#ivd:not(.port *) #ivar{left:65px;top:0;width:44px;font-size:11px;line-height:1.1}}`;
  document.head.append(st)
}
/* ==== tabaklama tezgâhı: en çok TBN ham deri birden, TBS saniyede deri olur. e.oc = {k: 'deri', n, T} ==== */
const TBN = 4, TBS = 300;
const tbHal = e => !e.oc ? '': ZMN() - e.oc.T < TBS * 1e3 ? 'is': 'hazir';
function tbSure(e) {
  const s = Math.max(1, Math.ceil(TBS - (ZMN() - e.oc.T) / 1e3));
  return s > 59 ? Math.ceil(s / 60) + ' dakika': s + ' saniye'
}
const tbYazi = e => ({'': total('hderi') ? 'Ham deri koy': 'Ham deri gerekli', is: 'Deri işleniyor', hazir: 'Deriyi al'})[tbHal(e)];
function tbKul(e) {
  const h = tbHal(e);
  if (h == 'is') return say(`${e.oc.n} deri işleniyor, ${tbSure(e)} kaldı.`);
  if (h == 'hazir') {
    const n = give('deri', e.oc.n);
    if (!n) return say('Koyacak yerin yok.');
    e.oc.n -= n;
    if (e.oc.n < 1) e.oc = null;
    snd('koy');
    float(cx(e), cy(e) - 26, `+${n} deri`, '#c5ec84')
  } else {
    const n = Math.min(TBN, total('hderi'));
    if (!n) return say('Ham deri gerek. Domuz ve köpekten çıkar.');
    pay({hderi: n});
    e.oc = {k: 'deri', n, T: ZMN()};
    snd('koy', mid(e));
    say(`${n} ham deri gerildi, ${tbSure(e)} sonra hazır.`)
  }
  save();
  hud()
}
/* ==== sergide giyip deneme: kayda ve çantaya dokunmaz, G.giy yalnız çizimi değiştirir ==== */
function dnyYakin(m) {
  let b = null;
  for (const e of G.dny) {
    const d = Math.hypot(P.x - e.x, P.y - e.y);
    if (d < m) {m = d; b = e}
  }
  return b
}
const dnyVar = e => !!G.giy && G.giy[IT[e.k].eq] == e.k, dnyYazi = e => dnyVar(e) ? 'Çıkar': 'Giy, dene';
function dnyKul(e) {
  const s = IT[e.k].eq;
  G.giy = {...S.eq, ...G.giy, [s]: dnyVar(e) ? S.eq[s]: e.k};
  snd('koy');
  hud()
}
const giyE = () => G.giy || S.eq;
