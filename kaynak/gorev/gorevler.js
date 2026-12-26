/* KONU: Fiyatlar, itibar, görevler ve ödüller */
/* ==== PARA, ALIŞVERİŞ, GÖREV ==== */
const FYT = {cam: 14, kcam: 5, hkagit: 2, kz1: 380, kz3: 1700, kz4: 3200, pbalik: 48, hderi: 12, ceket: 340, deldiven: 90, cizme: 150, packd: 620, wood: 4, stone: 4, metal: 10, cloth: 8, food: 30, water: 25,
  band: 35, ammo: 4, pick: 30, axe: 120, bat: 140, pistol: 600, smg: 1500, meat: 30, pickaxe: 150, helmet: 450,
  vest: 900, pants: 380, pack0: 160, pack1: 420, pack2: 950, belt: 260, shotgun: 1700, sniper: 4200, rifle: 3600,
  knife: 90, machete: 260, bbat: 110, crowbar: 140, sledge: 230, pan: 60, fasulye: 28, ton: 24, makarna: 32,
  ekmek: 26, cips: 12, cikolata: 16, gazoz: 18, enerji: 30, meyve: 22, ilkyardim: 180, agri: 40, antib: 90,
  vitamin: 60, adrenalin: 110, elek: 35, benzin: 120, deri: 22, silahp: 160, tutkal: 25, bant: 15, barut: 10, dal: 1,
  dtel: 30, halat: 45, hip: 12, hurda: 5, kapan: 150, tbomba: 220, kalas: 18, koli: 15, tel: 8, vida: 1, vidak: 25,
  yapis: 15, carsaf: 20, civi: 1, civik: 28, ip: 12, iplik: 2, sacma: 8, tufek: 7, susturucu: 650, agizlik: 320,
  uzsarjor: 480, nokta: 520, durbun: 900, tutamak: 300, lazer: 380, domates: 12,
  patates: 18, havuc: 13, misir: 23, tdomates: 8, tpatates: 8, thavuc: 8, tmisir: 8, yumurta: 8, pet: 60, kpat: 34,
  kmis: 40, omlet: 36, corba: 70},
  fyt = k => IT[k].v || FYT[k] || 20, lira = n => Math.round(n).toLocaleString('tr-TR') + ' ₺';
const RUT = [[0, 'Yabancı'], [5, 'Tanıdık'], [14, 'Dost'], [28, 'Bizden biri']], rut = () => {
  let r = 0;
  RUT.forEach(([n], i) => {
    if (S.mt.itb >= n) r = i
  });
  return r
}, IND = () => [0, .05, .1, .16][rut()];
const SINIF = {silah: k =>
  /^[gm]$/.test(IT[k].eq || '') || IT[k].ek || ['ammo', 'sacma', 'tufek', 'barut', 'silahp', 'pick'].includes(k),
  malz: k =>
    ['wood', 'stone', 'metal', 'elek', 'benzin', 'tutkal', 'bant', 'dtel', 'halat', 'hip', 'hurda', 'kalas', 'koli',
      'cam', 'kcam', 'hkagit', 'tel', 'vida', 'vidak', 'yapis', 'civi', 'civik', 'dal', 'yaprak', 'axe', 'pickaxe', 'crowbar',
      'sledge'].includes(k),
  yemek: k => !!IT[k].use && (IT[k].use.hun > 0 || IT[k].use.thi > 0) && !SISE(k),
  ilac: k => ['band', 'ilkyardim', 'agri', 'antib', 'vitamin', 'adrenalin'].includes(k),
  giyim: k => /^[hclpwef]$/.test(IT[k].eq || '') || ['cloth', 'carsaf', 'iplik', 'ip', 'deri', 'hderi'].includes(k)};
/* satıcılar: portre, iş, selam, aldığı, sattığı [eşya, en az, fazlası, ihtimal, itibar] */
const KIM = {mumtaz: {p: 'ihtiyar',
  is: 'Değerli eşya ve malzeme alır', al: 'hepsi', s: .45, mal: [],
  sel: ['Otur evlat. Her eşyanın bir hikâyesi vardır, bir de fiyatı.',
    'Saat, yüzük, külçe… İnsanlar yanına alamadı, sen aldın.']},
  ekrem: {p: 'asker', is: 'Atış eğitmeni',
    sel: ['Mermi benden. Hedefler kayar, sen nefesini tut.',
      'Silahını tanımadan yukarı çıkanın adını duvara yazıyoruz. Buyur, çalış.']},
  nalan: {p: 'kadin1', is: 'Silah ve mermi', al: 'silah', s: .55,
    sel: ['Dokunmadan bakabilirsin. Dokunursan paranı hazırla.', 'Yukarıda susan silahlar burada konuşur. Ne lazım?'],
    mal: [['ammo', 40, 60, 1], ['sacma', 8, 16, 1], ['tufek', 10, 30, .9], ['knife', 1, 0, .8],
      ['machete', 1, 0, .6], ['pistol', 1, 1, 1], ['smg', 1, 0, .55], ['shotgun', 1, 0, .6, 5],
      ['rifle', 1, 0, .4, 14], ['sniper', 1, 0, .25, 28], ['silahp', 1, 2, .7], ['barut', 4, 8, .8],
      ['nokta', 1, 0, .45, 5], ['uzsarjor', 1, 0, .45, 5], ['susturucu', 1, 0, .35, 14], ['tutamak', 1, 0, .5],
      ['agizlik', 1, 0, .45], ['durbun', 1, 0, .3, 14], ['lazer', 1, 0, .4]]},
  zehra: {p: 'asci', is: 'Son Vagon Lokantası', al: 'yemek', s: .55,
    sel: ['Aç karnına dünya kurtarılmaz. Otur, bir tabak koyayım.',
      'Kaşığını yanında getirdin mi? Bizimkiler bitti.'],
    mal: [['ekmek', 1, 2, 1], ['food', 2, 3, 1], ['makarna', 1, 2, .8], ['fasulye', 1, 3, .8], ['gazoz', 1, 3, .9],
      ['meyve', 1, 2, .8], ['enerji', 1, 2, .6], ['cikolata', 1, 2, .7], ['cips', 1, 3, .7], ['water', 2, 2, 1]]},
  selin: {p: 'doktor', is: 'Revir doktoru', al: 'ilac', s: .65,
    sel: ['Yaran varsa göster, yoksa kapıyı tıkama lütfen.', 'İlaç az, hasta çok. Bulduğunu bana getir.'],
    mal: [['band', 4, 6, 1], ['agri', 2, 3, 1], ['antib', 1, 2, .7], ['vitamin', 1, 2, .8], ['ilkyardim', 1, 1, .7],
      ['adrenalin', 1, 1, .4, 5]]},
  rauf: {p: 'subay', is: 'İstasyon komutanı',
    sel: ['Burası Son Durak. Kurallar basit: içeride kavga yok, dışarıda merhamet yok.', 'Yukarıda dikkatli ol.']},
  makinist: {p: 'isci', is: 'Treni kullanır', sel: ['Nereye gidiyoruz?']},
  demir: {p: 'asker', is: 'Nöbetçi', sel: ['Hoş geldin. Silahın belinde kalsın, elin de cebinden uzak.']},
  umut: {p: 'cocuk', is: 'Sekiz yaşında',
    sel: ['Sen yukarıdan mı geldin? Gerçekten gökyüzü mavi mi?', 'Annem yukarı çıktı. Komutan amca dönecek diyor.']},
  kerem: {p: 'kapson', is: 'Çalgıcı',
    sel: ['Dört tel kaldı, idare ediyoruz.', 'Müzik karın doyurmaz ama aç olduğunu unutturur.']}};
const TARIF = {rauf: 'Karargâhta, trenin karşısında', demir: 'Kontrol noktasında',
  nalan: 'Silahçıda, karargâhın yanında', zehra: 'Lokantada', selin: 'Revirde, güney peronunun başında',
  umut: 'Oyun halısında, hamamın önünde', kerem: 'Kamp ateşinde'};
/* görevler: iste = getirilecek, vur = öldürülecek, ver = ödül */
const GRV = [{id: 'umut', k: 'umut',
  ad: 'Tatlı bir şey',
  m: 'Doğum günüm var ama kimse hatırlamadı. Yukarıda hâlâ çikolata var mı? Bir tane yeter… iki olursa arkadaşıma da veririm.',
  iste: {cikolata: 2}, ver: {itb: 3, esya: {kolye: 1}},
  son: 'Gerçek çikolata! Al, bu annemindi. Bana büyük geliyor, sana uğur getirir.'},
  {id: 'selin1', k: 'selin', ad: 'İlaç dolabı',
    m: 'Dolabım boş. Bu gece ateşi çıkan üç kişi var, ikisi sabahı zor görür. Eczaneyi bulursan rafları benim için de boşalt.',
    iste: {antib: 2, band: 4}, ver: {para: 450, itb: 3}, son: 'İkisinin ateşi düştü bile. Adını sordular, söyledim.'},
  {id: 'selin2', k: 'selin', son1: 'selin1', ad: 'Ameliyat gecesi',
    m: 'Tünelden dönen bir askerin bacağını kurtarabilirim ama uyuşturacak hiçbir şeyim yok.',
    iste: {agri: 4, ilkyardim: 1}, ver: {para: 700, itb: 4, esya: {adrenalin: 2}},
    son: 'Yürüyecek. Belki topallar ama yürüyecek.'},
  {id: 'zehra', k: 'zehra', ad: 'Kazan boş kaldı',
    m: 'Bu akşam kırk kişi doyacak, elimde yarım çuval mantar var. Et ve makarna getir, en azından bir gece tok uyusunlar.',
    iste: {meat: 4, makarna: 2}, ver: {para: 380, itb: 3},
    son: 'Kokuyu alıyor musun? Bak kuyruk nereye kadar uzadı.'},
  {id: 'rauf1', k: 'rauf', ad: 'Sokakları temizle',
    m: 'Keşif ekibim çıkamıyor, sokaklar dolu. Şehre git, yürüyen ne varsa indir. Sayarak dön.', vur: {hepsi: 15},
    ver: {para: 600, itb: 3, esya: {ammo: 40}}, son: 'On beş. Saydırdım. Ekip bu sabah ilk defa eksiksiz döndü.'},
  {id: 'rauf2', k: 'rauf', son1: 'rauf1', ad: 'Ağır olanlar',
    m: 'O şişman, yavaş olanlar barikatları yıkıyor. Üçünü benim için indir. Yakınına girme.', vur: {tank: 3},
    ver: {para: 900, itb: 4}, son: 'İyi iş. Barikat bir hafta daha dayanır.'},
  {id: 'rauf3', k: 'rauf', son1: 'rauf2', ad: 'Silahlı grup',
    m: 'Zombiler aç, bunlar açgözlü. İki kuryemi vurdular. Şehirdeki silahlı adamlardan dördünü ortadan kaldır.',
    vur: {silahli: 4}, ver: {para: 1600, itb: 6, esya: {susturucu: 1}},
    son: 'Kuryelerin ailelerine haber verdim. Bunu al, sessiz olman gerekecek.'},
  {id: 'nalan', k: 'nalan', ad: 'Barut kokusu',
    m: 'Mermi dolduracak barutum kalmadı. Yarın istasyona bir şey gelirse askerler kürek sallayacak.',
    iste: {barut: 8, silahp: 2}, ver: {para: 650, itb: 3, esya: {nokta: 1}},
    son: 'Tam kıvamında. Al bunu, namluna göz olsun.'},
  {id: 'demir', k: 'demir', ad: 'Uzun nöbet',
    m: 'Altı saattir buradayım, dört saat daha var. Uyanık tutacak bir şey bul.', iste: {enerji: 2},
    ver: {para: 170, itb: 2}, son: 'Kalbim yerinden çıkacak ama gözüm açık. Sağ ol.'},
  {id: 'kerem', k: 'kerem', ad: 'Kopan tel',
    m: 'İki tel koptu, artık her şarkı aynı çıkıyor. İnce bir tel bulsan çocuklara gerçek bir şey çalarım.',
    iste: {tel: 3}, ver: {itb: 3, esya: {gazoz: 2}}, son: 'Dinle bak şimdi…'}];
/* ek görevler (GRV, iş panosu, alttaki hedef yazıları) şimdilik kapalı; 1 yapınca hepsi geri gelir */
let EKG = 0;
/* görevler tek tek açılır: sıradaki bitmeden yenisi verilmez (önceden alınmışlar durur) */
const SIRA = ['rauf1', 'demir', 'kerem', 'umut', 'zehra', 'selin1', 'nalan', 'selin2', 'rauf2', 'rauf3'],
  GD = id => S.mt.gr[id], bitti = id => !!(GD(id) && GD(id).d), siradaki = () => SIRA.find(id => !bitti(id)),
  acikG = k => {
  if (basta() || !EKG) return [];
  const s = siradaki(), al = GRV.some(g => GD(g.id) && !bitti(g.id));
  return GRV.filter(g => g.k == k && !bitti(g.id) && (GD(g.id) || g.id == s && !al))
}, hedefM = () => {
  if (bas() == 7 || bas() == 9 && P.y > 19.4 * T && P.y < 22.6 * T) return MAKY;
  if (basta()) return 'Görev: ' + basAd();
  if (!EKG) return '';
  const g = GRV.find(g => GD(g.id) && !bitti(g.id)) || GRV.find(g => g.id == siradaki());
  if (!g) return '';
  const h = HALK.find(q => q[6].kim == g.k), ad = h ? h[0]: '';
  return !GD(g.id) ? `Görev: ${ad} ile konuş. ${TARIF[g.k]}.`:
    hazir(g) ? `Görev: ${g.ad}. Tamam, ${ad} seni bekliyor.`:
      `Görev: ${g.ad}. ` +
        (g.iste ? Object.entries(g.iste).map(([k, n]) => `${IT[k].n} ${Math.min(n,cnt(S.bag,k))}/${n}`):
          Object.entries(g.vur).map(([k, n]) => `${VAD[k]} ${GD(g.id)[k]||0}/${n}`)).join(', ')
}, hazir = g => {
  const q = GD(g.id);
  if (!q || q.d) return 0;
  if (g.yer) return q.t ? 1: 0;
  if (g.iste) return Object.entries(g.iste).every(([k, n]) => cnt(S.bag, k) >= n) ? 1: 0;
  return Object.entries(g.vur).every(([k, n]) => (q[k] || 0) >= n) ? 1: 0
}, VAD = {hepsi: 'Zombi', tank: 'Ağır zombi', silahli: 'Silahlı adam'};
/* öldürülenler göreve yazılır */
function metroOldur(u) {
  if (!S.mt || !EKG) return;
  for (const g of GRV) {
    const q = GD(g.id);
    if (!g.vur || !q || q.d) continue;
    let v = 0;
    for (const k in g.vur)
      if (k == 'hepsi' ? u.side == 'zed':
        k == 'silahli' ? u.type == 'guard' || u.type == 'raider' || u.type == 'solo': u.type == k) {
      if ((q[k] || 0) < g.vur[k]) {q[k] = (q[k] || 0) + 1; v = 1}
    }
    if (v) {
      const n = Object.entries(g.vur).map(([k, n]) => `${VAD[k]} ${q[k]||0}/${n}`).join(', ');
      say(hazir(g) ? `${g.ad}: tamam! Son Durak'a dön.`: `${g.ad}: ${n}`, 2.4)
    }
  }
}
function ode(n) {S.para = Math.max(0, Math.round(S.para + n)); paraCiz()}
function itibar(n) {
  const a = rut();
  S.mt.itb += n;
  if (rut() > a) {
    const r = rut();
    setTimeout(() =>
      mBil(`Artık istasyonda <b>${RUT[r][1]}</b> sayılıyorsun. Fiyatlar %${Math.round(IND()*100)} indi.`),
      700)
  }
  paraCiz()
}
let bilT = 0;
function mBil(h, k = '') {
  const e = $('mbil');
  e.innerHTML = h;
  e.className = 'on ' + k;
  clearTimeout(bilT);
  bilT = setTimeout(() => e.className = '', 3400)
}
function paraCiz() {
  const h = `<b>${lira(S.para)}</b>${G&&G.met?`<span>${RUT[rut()][1]}</span>`:''}`;
  if ($('mpara').h != h) {$('mpara').h = h; $('mpara').innerHTML = h}
}
/* satıcının malı: şehre her gidişten sonra yenilenir */
function malGetir(k) {
  const q = S.mt.sat[k];
  if (q && q.f == S.mt.sf) return q.L;
  const L = [];
  for (const [e, a, b, o, it]of KIM[k].mal) if (R() < o) L.push([e, a + (R() * (b + 1) | 0), it || 0]);
  S.mt.sat[k] = {f: S.mt.sf, L};
  return L
}
const alF = k => Math.max(1, Math.round(fyt(k) * (1 - IND()))), satF = (o, kim) => {
  const K = KIM[kim], k = o.k;
  if (k == 'para') return 50;
  const it = IT[k];
  if (K.al != 'hepsi' && !SINIF[K.al](k)) return 0;
  if (it.ot) return K.al == 'hepsi' ? otF(k): 0;
  if (it.v) return Math.round(it.v * (K.al == 'hepsi' ? 1: 0));
  const w = o.su && o.su.k ? .35 + .65 * o.su.du / 100: 1;
  return Math.max(it.s >= 20 ? .25: 1, fyt(k) * (K.s + IND() * .5) * w)
};
