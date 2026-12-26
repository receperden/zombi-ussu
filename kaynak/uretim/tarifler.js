/* KONU: Üretim tarifleri ve üretme kuralları */
/* ---- çalışma masası: üretim ekranı ---- */
/* k: eşya, c: malzeme, n: kaç tane çıkar, x: yanında gelen mermi, t: hangi sekmede */
const REC = [{k: 'axe', t: 0, c: {wood: 8, stone: 5}, s: 'Ağaç devirmek için şart.'},
  {k: 'pickaxe', t: 0, c: {wood: 8, metal: 6}, s: 'Taşı parçalayan ağır demir uç.'},
  {k: 'bkazma', t: 0, c: MTC({kalas: 2, metal: 16}), s: 'Bakır damarına ilk bununla girersin.'},
  {k: 'dkazma', t: 0, c: {kalas: 2, kbronz: 6}, s: 'Demir damarını söker, bakırı da kırar.'},
  {k: 'gkazma', t: 0, c: {kalas: 2, kdemir: 8}, s: 'Gümüş damarına bununla girersin.'},
  {k: 'akazma', t: 0, c: {kalas: 2, kgumus: 8}, s: 'Altın damarına yalnız bunun ucu geçer.'},
  {k: 'olta', t: 0, c: {dal: 3, ip: 1}, s: 'Su kenarında sabırla beklersin, akşama balık var.'},
  {k: 'knife', t: 0, c: {metal: 4, bant: 1}, s: 'Hızlı ve sessiz. Arkadan yaklaşana göre.'},
  {k: 'bbat', t: 0, c: {kalas: 2, tutkal: 1}, s: 'Sert ağaçtan, vurduğunu geri savurur.'},
  {k: 'bat', t: 0, c: {bbat: 1, civi: 12}, s: 'Beyzbol sopasına çakılmış paslı çiviler.'},
  {k: 'machete', t: 0, c: {metal: 10, deri: 1}, s: 'Uzun ağızlı, seri keser.'},
  {k: 'crowbar', t: 0, c: {metal: 8}, s: 'Kilitli kapıyı zorla açar, gürültüsü çoktur.'},
  {k: 'sledge', t: 0, c: {metal: 18, kalas: 1, bant: 1}, s: 'Ağır ve yavaş. Duvarı da kafayı da ezer.'},
  {k: 'pan', t: 0, c: {metal: 6}, s: 'Mutfaktan çıkma, sesi sokağı ayağa kaldırır.'},
  {k: 'pistol', t: 1, c: {metal: 18, silahp: 1, vida: 4}, x: 12, s: 'Uzaktan vurur ama gürültüsü zombileri çeker.'},
  {k: 'smg', t: 1, c: {metal: 28, silahp: 3, vida: 8}, x: 24, s: 'Kalabalığı durdurur, mermiyi çabuk bitirir.'},
  {k: 'shotgun', t: 1, c: {metal: 22, silahp: 2, kalas: 1, vida: 6}, x: 12,
    s: 'Yedi saçma birden. Yakındakini yere serer.'},
  {k: 'rifle', t: 1, c: {metal: 34, silahp: 4, elek: 1, vida: 10}, x: 24, s: 'Seri, isabetli ve güçlü.'},
  {k: 'sniper', t: 1, c: {metal: 30, silahp: 5, kalas: 2, elek: 2, yapis: 1}, x: 10,
    s: 'Dürbünlü. Tek mermi çoğuna yeter.'},
  {k: 'ammo', t: 1, c: {metal: 3, barut: 1}, n: 15, s: 'Tabanca için.'},
  {k: 'sacma', t: 1, c: {metal: 3, barut: 1}, n: 8, s: 'Pompalı tüfek için iri saçma.'},
  {k: 'tufek', t: 1, c: {metal: 4, barut: 2}, n: 12, s: 'AK-47, M4A4 ve keskin nişancı tüfeği için.'},
  {k: 'kapan', t: 7, c: MTC({metal: 14, tel: 2, vida: 4}), s: 'Yay gerilir, dişler açılır. Basan kaçamaz.'},
  {k: 'tbomba', t: 7, c: MTC({barut: 3, tel: 2, hurda: 4}), s: 'İnce tel, sıkı pim. Geçen pişman olur.'},
  {k: 'helmet', t: 2, c: {metal: 12, cloth: 4}, s: 'Eski bir asker kaskı, içi yeniden kaplandı.'},
  {k: 'kz1', t: 2, c: {metal: 14, cloth: 8, iplik: 4}, s: 'İnce plakalı, hiç yoktan iyidir.'},
  {k: 'vest', t: 2, c: {kbronz: 6, cloth: 10, iplik: 8}, s: 'Cepli kumaşın içine dikilmiş bronz plakalar.'},
  {k: 'kz3', t: 2, c: {vest: 1, kdemir: 9, cloth: 10, iplik: 10}, s: 'Kalın demir plakalı, yanları da kapalı.'},
  {k: 'kz4', t: 2, c: {kz3: 1, kaltin: 3, cloth: 12, silahp: 2, deri: 2}, s: 'En ağırı. Kurşun sana değil ona çarpar.'},
  {k: 'pants', t: 2, c: {cloth: 10, deri: 2, iplik: 4}, s: 'Dizleri deriyle ve sert plakayla güçlendirildi.'},
  {k: 'pack0', t: 2, c: {cloth: 6}, s: 'Hafif bir bez çanta.'},
  {k: 'pack1', t: 2, c: {cloth: 12, iplik: 4}, s: 'Uzun yağma gezileri için.'},
  {k: 'pack2', t: 2, c: {cloth: 20, metal: 8, halat: 1}, s: 'Metal iskeletli, evi sırtında taşırsın.'},
  {k: 'belt', t: 2, c: {deri: 2, cloth: 4}, s: 'Küçük parçalar hep elinin altında.'},
  {k: 'band', t: 3, c: {cloth: 3}, s: 'Temiz bezden sarılmış sargı.'},
  {k: 'ilkyardim', t: 3, c: {band: 3, agri: 1, bant: 1}, s: 'Canını tek seferde doldurur.'},
  {k: 'pick', t: 3, c: {tel: 2}, s: 'İnce telden bükülmüş, sessiz iş görür.'},
  {k: 'metal', t: 4, c: {hurda: 10, benzin: 1}, n: 12, s: 'Hurda, benzin ateşinde eritilir.'},
  {k: 'kalas', t: 4, c: {wood: 4}, n: 2, s: 'Kütükten biçilmiş düzgün tahta.'},
  {k: 'civi', t: 4, c: {metal: 1}, n: 12, s: 'Demirden kesilmiş çivi.'},
  {k: 'vida', t: 4, c: {metal: 1}, n: 8, s: 'Dişleri elle açılmış vida.'},
  {k: 'tel', t: 4, c: {hurda: 2}, n: 2, s: 'Hurdadan çekilmiş ince tel.'},
  {k: 'dtel', t: 4, c: {tel: 3, civi: 4}, s: 'Dikenlerini son seviyeye çıkarmak için.'},
  {k: 'cloth', t: 4, c: {carsaf: 1}, n: 5, s: 'Çarşafı yırt, kumaş yap.'},
  {k: 'iplik', t: 4, c: {cloth: 1}, n: 5, s: 'Kumaştan sökülmüş iplik.'},
  {k: 'ip', t: 4, c: {iplik: 6}, s: 'Bükülmüş ince ip.'},
  {k: 'hip', t: 4, c: {dal: 4}, s: 'Dal liflerinden bükülmüş kaba ip.'},
  {k: 'halat', t: 4, c: {hip: 3, ip: 1}, s: 'Ağır yük taşıyan kalın halat.'},
  {k: 'susturucu', t: 5, c: {metal: 8, silahp: 1, yapis: 1}, s: 'Boru içine dizilmiş metal halkalar.'},
  {k: 'agizlik', t: 5, c: {metal: 6, vida: 2}, s: 'Gazı yana atar, silah tepmez.'},
  {k: 'uzsarjor', t: 5, c: {metal: 5, tel: 2, vida: 2}, s: 'İki şarjörden bir uzun şarjör.'},
  {k: 'nokta', t: 5, c: {elek: 2, metal: 3, vida: 2}, s: 'Işıklı nokta nereye bakarsan orayı vurur.'},
  {k: 'durbun', t: 5, c: {elek: 2, metal: 5, yapis: 1}, s: 'Uzaktakini burnunun dibine getirir.'},
  {k: 'tutamak', t: 5, c: {kalas: 1, vida: 4, bant: 1}, s: 'Sol elinle sıkıca kavrarsın.'},
  {k: 'lazer', t: 5, c: {elek: 3, tel: 1, bant: 1}, s: 'Kırmızı ışını hedefin üstüne getir.'}];
{
  const B = {pickaxe: {wood: 8, metal: 8}, knife: {metal: 6, bant: 1}, bbat: {kalas: 3, tutkal: 1},
    bat: {bbat: 1, civi: 20}, machete: {metal: 16, deri: 2}, crowbar: {metal: 14},
    sledge: {metal: 28, kalas: 2, bant: 1}, pan: {metal: 10}, pistol: {metal: 28, silahp: 1, vida: 10},
    smg: {metal: 44, silahp: 2, vida: 16}, shotgun: {metal: 36, silahp: 2, kalas: 2, vida: 12},
    rifle: {metal: 54, silahp: 3, elek: 2, vida: 20}, sniper: {metal: 50, silahp: 4, kalas: 3, elek: 2, yapis: 1},
    helmet: {metal: 18, cloth: 8}, pants: {cloth: 18, deri: 3, iplik: 10},
    pack0: {cloth: 8}, pack1: {cloth: 22, iplik: 10}, pack2: {cloth: 36, metal: 14, halat: 2},
    belt: {deri: 3, cloth: 8}, pick: {tel: 3}, kalas: {wood: 6}, halat: {hip: 4, ip: 2},
    susturucu: {metal: 12, silahp: 1, yapis: 1}, agizlik: {metal: 10, vida: 4}, uzsarjor: {metal: 9, tel: 3, vida: 4},
    nokta: {elek: 3, metal: 5, vida: 4}, durbun: {elek: 3, metal: 8, yapis: 1}, tutamak: {kalas: 2, vida: 6, bant: 1},
    lazer: {elek: 4, tel: 2, bant: 1}},
    N = {ammo: 12, sacma: 6, tufek: 10, civi: 10};
  for (const r of REC) {
    if (B[r.k]) r.c = MTC(B[r.k]);
    if (N[r.k]) r.n = N[r.k]
  }
}
const BTB = () => bench && bench.mz ? [4]: [0, 1, 7, 2, 3, 5, 6],
  RTAB = ['Yakın dövüş', 'Ateşli', 'Giyim', 'Sağlık', 'Malzeme', 'Eklenti', 'Silah ve tamir', 'Tuzak'],
  RANK = [...KZL, 'pan', 'knife', 'axe', 'bbat', 'crowbar', 'machete', 'bat', 'sledge', 'pack0', 'pack1', 'packd', 'pack2', ...KZS];
const STAT = {olta: () => [['Balık', 'tutar']], axe: () => [['+' + MELEE[1].d, 'Hasar'], ['Ağaç', 'keser']],
  pickaxe: () => [['+' + MELEE[3].d, 'Hasar'], ['Taş', 'kırar']], bat: () => [['+' + MELEE[2].d, 'Hasar']],
  pistol: () =>
    [['+' + GUNS[1].d, 'Hasar'], [(1 / GUNS[1].cd).toFixed(1).replace('.', ','), 'Atış, saniyede'],
      ['+12', 'Mermi hediye']],
  smg: () =>
    [['+' + GUNS[2].d, 'Hasar'], [(1 / GUNS[2].cd).toFixed(1).replace('.', ','), 'Atış, saniyede'],
      ['+24', 'Mermi hediye']],
  ammo: () => [['+10', 'Mermi']], band: () => [['+50', 'Can']], pick: () => [['1', 'Kapıyı sessizce açar']],
  belt: () => [['+7', 'Kare'], ['+6 kg', 'Taşıma']]};
{
  const vg = n => String(+n.toFixed(2)).replace('.', ',');
  MEL.forEach((k, i) => {
    if (i > 3) STAT[k] = () => {
      const m = MELEE[i];
      return [[String(m.d), 'Hasar'], [vg(1 / (m.cd || .46)), 'Vuruş, saniyede']]
    }
  });
  GK.forEach((k, i) => {
    if (i > 2) STAT[k] = () => {
      const g = GUNS[i];
      return [[g.n2 ? g.n2 + '×' + g.d: String(g.d), 'Hasar'], [vg(1 / g.cd), 'Atış, saniyede'],
        ['+' + REC.find(r => r.k == k).x, 'Mermi hediye']]
    }
  });
  STAT.ammo = () => [['+15', 'Mermi']];
  STAT.kapan = () => [['30', 'Hasar'], ['4 sn', 'Açma süresi']];
  STAT.tbomba = () => [['45', 'En çok hasar'], ['×2', 'Zombi ve yağmacıya'], ['3 m', 'Etki alanı']];
  STAT.ilkyardim = () => [['+100', 'Can']];
  for (const r of REC) if (!STAT[r.k]) STAT[r.k] = () => [['+' + (r.n || 1), IT[r.k].n]]
}
GK.forEach((k, i) => {
  if (i) STAT[k] = () => {
    const o = silO(k);
    return [[o.n2 > 1 ? o.n2 + '×' + o.d: String(o.d), 'Hasar'], [o.mz + ' m', 'Menzil'],
      [String(o.mg), 'Mermi, şarjör'], ['+' + REC.find(r => r.k == k).x, IT[o.c].n]]
  }
});
STAT.sacma = () => [['+8', 'Fişek']];
STAT.tufek = () => [['+12', 'Mermi']];
{
  const e = (k, ...l) => STAT[k] = () => l;
  e('susturucu', ['−%70', 'Duyulma mesafesi'], ['−%5', 'Hasar']);
  e('agizlik', ['−%30', 'Dikey tepme'], ['−%15', 'Yatay tepme']);
  e('uzsarjor', ['+%50', 'Mermi']);
  e('nokta', ['+10', 'İsabet']);
  e('durbun', ['+14', 'İsabet'], ['+%35', 'Menzil']);
  e('tutamak', ['−%32', 'Yatay tepme'], ['−%18', 'Dikey tepme']);
  e('lazer', ['+12', 'Kullanım'], ['+5', 'İsabet'])
}
for (const k of['helmet', 'pants', 'ceket', 'deldiven', 'cizme']) STAT[k] = () => [['%' + Math.round(IT[k].ar * 100), 'Daha az hasar']];
for (const [k, l]of[['bkazma', 'Bakır'], ['dkazma', 'Bakır, demir'], ['gkazma', 'Bakır, demir, gümüş'], ['akazma', 'Bakır, demir, gümüş, altın']]) STAT[k] = () => [['+' + MELEE[3].d, 'Hasar'], [l, 'kırar']];
for (const k of KZS) STAT[k] = () => [['+' + IT[k].zr, 'Mavi zırh'], [IT[k].sv + '/4', 'Seviye']];
PACK.forEach((k, i) => STAT[k] = () => [[[28, 35, 49, 42][i], 'Kare'], [CAP[i] + ' kg', 'Taşıma']]);
const inSlot = k => Object.values(S.eq).filter(q => q == k).length;
/* üretilen eşya boş yuvaya ya da daha iyisiyse yerine takılır, değilse çantaya, sığmazsa sandığa gider */
function make(r) {
  if (!can(r.c)) return '';
  pay(r.c);
  const k = r.k, e = IT[k].eq;
  let where;
  const put = (q, n, w) => {
    const a = cnt(S.bag, q);
    give(q, n, w);
    return cnt(S.bag, q) >= a + n ? 'Çantana kondu': 'Sandığına kondu'
  };
  if (!e) where = put(k, r.n || 1); else {
    const s = e != 'g' ? e: inSlot(k) ? '': !S.eq.a ? 'a': !S.eq.b ? 'b': '', old = s && S.eq[s], ow = old && EW(s);
    if (s && (!old || RANK.indexOf(k) > RANK.indexOf(old)) && setGear(s, k)) {
      if (old) put(old, 1, ow);
      where = e == 'm' || e == 'g' ? 'Kuşandın': 'Giydin'
    } else where = put(k, 1)
  }
  if (r.x) put(GS[k].c, r.x);
  save();
  return where
}
let bench = null, B3 = null;
