/* KONU: Bütün eşyalar (IT): ad, boyut, ağırlık, açıklama */
/* ---- eşyalar ve kareli kutular ---- */
/* w,h: kapladığı kare, s: bir yığında en çok, kg: tanesinin ağırlığı, eq: takıldığı yer */
const IT = {wood: {n: 'Odun', w: 2, h: 1, s: 10, kg: .5, d: 'İnşaat ve üretim malzemesi'},
  stone: {n: 'Taş', w: 1, h: 1, s: 10, kg: .6, d: 'Sağlam duvar yapmak için'},
  metal: {n: 'Metal', w: 1, h: 1, s: 10, kg: .5, d: 'Silah, mermi ve sağlam yapılar için'},
  cloth: {n: 'Kumaş', w: 1, h: 1, s: 10, kg: .1, d: 'Bandaj ve çanta yapılır'},
  food: {n: 'Konserve', w: 1, h: 1, s: 5, kg: .4, d: 'Açlığı 35 giderir, 10 can verir', use: {hun: 35, hp: 10}},
  water: {n: 'Su şişesi', w: 1, h: 1, s: 1, kg: .1,
    d: '1 litre alır. Her içişte 0,25 litre gider, susuzluğu 15 azaltır', use: {thi: 15}},
  ksu: {n: 'Kirli su', w: 1, h: 1, s: 1, kg: .1,
    d: 'Yağmur varilinden. İçersen canın azalır, ocakta kaynat ya da tarlayı sula', use: {thi: 8}},
  band: {n: 'Bandaj', w: 1, h: 1, s: 5, kg: .1, d: '2,5 saniyede sarılır, 50 can verir, kanamayı durdurur', use: {hp: 50}},
  ammo: {n: 'Mermi', w: 1, h: 1, s: 60, kg: .01, d: 'Tabanca kullanır'},
  pick: {n: 'Maymuncuk', w: 1, h: 1, s: 5, kg: .05, d: 'Kapıyı sessizce açar'},
  axe: {n: 'Balta', w: 1, h: 3, s: 1, kg: 1.8, d: '18 hasar, iki kat toplar', eq: 'm'},
  bat: {n: 'Çivili sopa', w: 1, h: 3, s: 1, kg: 1.3, d: '28 hasar, iki kat toplar', eq: 'm'},
  pistol: {n: 'Tabanca', w: 2, h: 1, s: 1, kg: .9, d: '26 hasar, isabetli', eq: 'g'},
  smg: {n: 'AK-47', w: 3, h: 1, s: 1, kg: 3.5, d: '22 hasar, hızlı atar, çok teper', eq: 'g'}};
IT.akagit = {n: 'Araştırma kağıdı', w: 1, h: 1, s: 50, kg: .01, v: 6, d: 'Araştırma masasında kilit açar'};
IT.yaprak = {n: 'Yaprak', w: 1, h: 1, s: 20, kg: .02, v: 1, d: 'Çalılardan toplanır'};
IT.plan = {n: 'Plan', w: 1, h: 1, s: 1, kg: .05, d: 'Araştırma masasında kilit açar'};
Object.assign(IT, {meat: {n: 'Av eti', w: 1, h: 1, s: 5, kg: .5, d: 'Açlığı 25 giderir', use: {hun: 25}}});
Object.assign(IT, {pickaxe: {n: 'Kazma', w: 2, h: 3, s: 1, kg: 2.4, d: '16 hasar, taş kırar', eq: 'm'}});
IT.axe.d = '18 hasar, ağaç keser';
IT.bat.d = '28 hasar';
/* ==== yeni eşyalar ==== */
/* silah sırası: useGun ve S.melee bu listelerdeki yeri tutar */
const GK = ['', 'pistol', 'smg', 'shotgun', 'sniper', 'rifle'],
  MEL = ['', 'axe', 'bat', 'pickaxe', 'knife', 'machete', 'bbat', 'crowbar', 'sledge', 'pan'];
{
  const e = (k, n, w, h, s, kg, d, o) => IT[k] = {n, w, h, s, kg, d, ...o}, g = {eq: 'g'}, m = {eq: 'm'},
    u = (use) => ({use});
  e('shotgun', 'Pompalı tüfek', 4, 1, 1, 3.4, 'Yakında çok güçlü, saçma dağılır', g);
  e('sniper', 'Keskin nişancı tüfeği', 4, 1, 1, 5, '95 hasar, çok uzağı görür, yavaş atar', g);
  e('rifle', 'M4A4', 4, 1, 1, 3.9, '20 hasar, seri ve isabetli', g);
  e('knife', 'Bıçak', 1, 2, 1, .3, '14 hasar, çok hızlı. Sessiz vuruşu 5 kat', m);
  e('machete', 'Pala', 1, 3, 1, .8, '24 hasar, hızlı', m);
  e('bbat', 'Beyzbol sopası', 1, 3, 1, 1, '20 hasar, geri iter', m);
  e('crowbar', 'Levye', 1, 3, 1, 1.9, '19 hasar. Kilitli kapıyı gürültüyle açar', m);
  e('sledge', 'Balyoz', 2, 3, 1, 5.5, '46 hasar, ağır. Duvara 3 kat vurur', m);
  e('pan', 'Tava', 1, 2, 1, 1.3, '13 hasar, çok geri iter, çok ses çıkarır', m);
  e('fasulye', 'Konserve fasulye', 1, 1, 5, .4, 'Açlığı 30 giderir', u({hun: 30}));
  e('ton', 'Ton balığı', 1, 1, 5, .2, 'Açlığı 22 giderir', u({hun: 22}));
  e('makarna', 'Makarna', 1, 1, 3, .5, 'Açlığı 35 giderir, 5 su götürür', u({hun: 35, thi: -5}));
  e('ekmek', 'Ekmek', 2, 1, 2, .5, 'Açlığı 25 giderir', u({hun: 25}));
  e('cips', 'Cips', 1, 1, 5, .1, 'Açlığı 12 giderir, 6 su götürür', u({hun: 12, thi: -6}));
  e('cikolata', 'Çikolata', 1, 1, 5, .1, 'Açlığı 12 giderir, enerjiyi doldurur', u({hun: 12, st: 100}));
  e('gazoz', 'Gazoz', 1, 1, 4, .35, 'Susuzluğu 18, açlığı 4 giderir', u({thi: 18, hun: 4}));
  e('enerji', 'Enerji içeceği', 1, 1, 4, .3, 'Susuzluğu 10 giderir. 45 sn enerjin hızlı dolar',
    u({thi: 10, st: 60, ef: ['enerji', 45]}));
  e('meyve', 'Meyve suyu', 1, 1, 4, .35, 'Susuzluğu 24 giderir', u({thi: 24}));
  e('ilkyardim', 'İlk yardım çantası', 2, 1, 1, .9, '4 saniyede sarılır, canı tamamen doldurur, kanamayı durdurur', u({hp: 100}));
  e('agri', 'Ağrı kesici', 1, 1, 5, .05, '60 sn daha az hasar alırsın', u({ef: ['agri', 60]}));
  e('antib', 'Antibiyotik', 1, 1, 5, .05, '60 sn boyunca canın yavaşça dolar', u({ef: ['antib', 60]}));
  e('vitamin', 'Vitamin', 1, 1, 5, .05, '5 dakika yarı hızda acıkır, susarsın', u({ef: ['vitamin', 300]}));
  e('adrenalin', 'Adrenalin iğnesi', 1, 1, 3, .05, '20 can. 20 sn yorulmaz, hızlı koşarsın',
    u({hp: 20, st: 100, ef: ['adrenalin', 20]}));
  e('elek', 'Elektronik parça', 1, 1, 10, .1, 'Dürbün ve nişangâh yapımında');
  e('benzin', 'Benzin', 2, 2, 1, 4, 'Hurdayı eritmek için');
  e('deri', 'Deri', 1, 1, 10, .3, 'Kemer ve sağlam kıyafet için');
  e('silahp', 'Silah parçası', 1, 1, 5, .6, 'Ateşli silah yapmak için');
  const v = (k, n, kg, s, v) => e(k, n, 1, 1, s, kg, 'Değerli. Değeri ' + v + ' ₺', {v});
  v('saat', 'Kol saati', .1, 5, 400);
  v('yuzuk', 'Yüzük', .02, 5, 650);
  v('kolye', 'Altın kolye', .05, 5, 900);
  v('kulce', 'Banka altını', 1, 5, 5000);
  v('telefon', 'Telefon', .2, 5, 300);
  v('para', 'Nakit para', .01, 100, 50);
  e('tutkal', 'Ahşap tutkalı', 1, 1, 3, .5, 'Ahşap işleri için');
  e('bant', 'Bant', 1, 1, 5, .1, 'Sap sarmak ve sargı için');
  e('barut', 'Barut', 1, 1, 10, .1, 'Mermi doldurmak için');
  e('dal', 'Dal', 1, 1, 10, .2, 'Ağaçtan düşer, lifinden ip olur');
  e('kapan', 'Ayı kapanı', 2, 2, 1, 2.5, 'Yere kurulur. Basanı yakalar, açana kadar bırakmaz', u({kur: 1}));
  e('tbomba', 'Telli bomba', 2, 1, 1, 1, 'Yere tel gerilir. Tele takılan olunca patlar', u({kur: 1}));
  e('dtel', 'Dikenli tel', 1, 1, 5, .8, 'Dikenleri güçlendirmek için');
  e('halat', 'Halat', 1, 1, 3, .8, 'Büyük çanta ve ağır yük için');
  e('hip', 'Hasır ip', 1, 1, 5, .2, 'Halat örmek için');
  e('hurda', 'Hurda metal', 1, 1, 10, .5, 'Eritilince metal, bükülünce tel olur');
  e('kalas', 'Kalas', 3, 1, 5, 1.2, 'Dipçik ve sap yapmak için');
  e('koli', 'Koli bandı', 1, 1, 5, .1, 'Kırığı döküğü tutturur');
  e('tel', 'Tel', 1, 1, 10, .1, 'Dikenli tel ve maymuncuk için');
  e('vida', 'Vida', 1, 1, 50, .01, 'Silah ve dolap yapmak için');
  e('vidak', 'Vida kutusu', 1, 1, 3, .3, 'Açınca 25 vida çıkar', u({ac: ['vida', 25]}));
  e('yapis', 'Yapıştırıcı', 1, 1, 5, .05, 'Küçük tamir ve dürbün için');
  e('carsaf', 'Çarşaf', 1, 1, 3, .5, 'Yırtınca kumaş olur');
  e('civi', 'Çivi', 1, 1, 50, .01, 'Sopaya ve kalasa çakılır');
  e('civik', 'Çivi kutusu', 1, 1, 3, .4, 'Açınca 30 çivi çıkar', u({ac: ['civi', 30]}));
  e('ip', 'İp', 1, 1, 5, .1, 'Bağlamak ve dikmek için');
  e('iplik', 'İplik', 1, 1, 20, .01, 'Kıyafet ve çanta dikmek için')
}
IT.ammo.d = 'Bütün ateşli silahlar kullanır';
IT.metal.d = 'Silah, mermi ve sağlam yapılar için';
/* sebzeler: yetişme süresi (sn), hasatta çıkan; w: bir sulama bu sürenin yarısını yetiştirir */
const SEB = {havuc: {n: 'Havuç', s: 300, hun: 14},
  patates: {n: 'Patates', s: 420, hun: 20}, domates: {n: 'Domates', s: 540, hun: 12, thi: 8},
  misir: {n: 'Mısır', s: 720, hun: 26}, mor: {n: 'Mor yaprak', s: 1800, ot: 1}}, /* ot: yalnız serada büyür, yenmez, satılır */
  SEBK = Object.keys(SEB);
for (const k of SEBK) {
  const o = SEB[k];
  IT[k] = {n: o.n, w: 1, h: 1, s: 5, kg: .2, d: `Açlığı ${o.hun}${o.thi?', susuzluğu '+o.thi:''} giderir`,
    use: o.thi ? {hun: o.hun, thi: o.thi}: {hun: o.hun}};
  IT['t' + k] = {n: o.n + ' tohumu', w: 1, h: 1, s: 10, kg: .01, d: 'Sebze tarlasına ekilir'}
}
IT.mor = {n: 'Mor yaprak', w: 1, h: 1, s: 10, kg: .05, v: 80, ot: 1, d: 'Metroda Mümtaz alır, çok satınca fiyatı düşer'};
IT.tmor.d = 'Yalnız serada yetişir';
/* md: maden; değerli eşyaların toplu satışına girmez, tek tek satılır */
IT.bronz = {n: 'Ham bakır', w: 1, h: 1, s: 10, kg: .5, v: 30, md: 1, d: 'Kayadan çıkar, eritme fırınında bronz külçe olur'};
IT.demir = {n: 'Ham demir', w: 1, h: 1, s: 10, kg: .5, v: 20, md: 1, d: 'Kayadan çıkar, eritme fırınında demir külçe olur'};
IT.gumus = {n: 'Ham gümüş', w: 1, h: 1, s: 10, kg: .4, v: 70, md: 1, d: 'Kayadan çıkar, eritme fırınında gümüş külçe olur'};
IT.altin = {n: 'Ham altın', w: 1, h: 1, s: 10, kg: .3, v: 300, md: 1, d: 'Çok nadir çıkar, eritme fırınında altın külçe olur'};
IT.kbronz = {n: 'Bronz külçe', w: 1, h: 1, s: 10, kg: .8, v: 70, md: 1, d: 'Demir kazma ve 2. seviye kurşun geçirmez zırh için'};
IT.kdemir = {n: 'Demir külçe', w: 1, h: 1, s: 10, kg: .8, v: 50, md: 1, d: 'Gümüş kazma ve 3. seviye kurşun geçirmez zırh için'};
IT.kgumus = {n: 'Gümüş külçe', w: 1, h: 1, s: 10, kg: .6, v: 160, md: 1, d: 'Altın kazma için'};
IT.kaltin = {n: 'Altın külçe', w: 1, h: 1, s: 10, kg: .5, v: 660, md: 1, d: '4. seviye kurşun geçirmez zırh için, metroda Mümtaz iyi para verir'};
IT.hkagit = {n: 'Kullanılmış kağıt', w: 1, h: 1, s: 20, kg: .05, d: 'Kağıt presinde araştırma kağıdı olur'};
IT.cam = {n: 'Cam', w: 1, h: 1, s: 10, kg: .4, d: 'Eritme fırınında kırık camdan yapılır, sera kurmak için'};
IT.kcam = {n: 'Kırık cam', w: 1, h: 1, s: 10, kg: .3, d: 'Eritme fırınında cam olur'};
IT.olta = {n: 'Olta', w: 1, h: 3, s: 1, kg: .8, d: 'Su kenarında balık tutarsın'};
IT.balik = {n: 'Çiğ balık', w: 1, h: 1, s: 5, kg: .4, d: 'Çiğ yenmez, ocakta pişirilir'};
let ZMN = () => Date.now();
const EVK = {arma: 1, malz: 1, posta: 1, sebil: 1, radyo: 1, tarla: 1, varil: 1, ocak: 1, tabak: 1, eritme: 1, pres: 1, kumes: 1, lamba: 1};
{
  const y = (k, n, h, o = {}, kg = .3) =>
    IT[k] = {n, w: 1, h: 1, s: 5, kg, d: `Açlığı ${h}${o.thi?', susuzluğu '+o.thi:''} giderir`, use: {hun: h, ...o}};
  y('yumurta', 'Yumurta', 8, {}, .06);
  y('pet', 'Pişmiş et', 50);
  y('pbalik', 'Pişmiş balık', 40, {}, .3);
  y('kpat', 'Közlenmiş patates', 36, {}, .2);
  y('kmis', 'Közlenmiş mısır', 42, {}, .2);
  y('omlet', 'Sahanda yumurta', 34, {}, .15);
  y('corba', 'Sebze çorbası', 65, {thi: 25}, .5)
}
const EFN = {enerji: 'Enerjik', agri: 'Ağrı kesici', antib: 'Antibiyotik', vitamin: 'Vitamin',
  adrenalin: 'Adrenalin'},
  efk = k => S.ef && S.ef[k] > 0;
/* şehir ve kutulardan çıkanlar: [eşya, en az, fazlası, ihtimal] */
const EKL = {mutfak: [['fasulye', 1, 2, .2],
  ['ton', 1, 2, .18], ['makarna', 1, 1, .16], ['ekmek', 1, 1, .14], ['cips', 1, 2, .18], ['cikolata', 1, 1, .13],
  ['gazoz', 1, 2, .18], ['enerji', 1, 1, .1], ['meyve', 1, 1, .15], ['pan', 1, 1, .05], ['knife', 1, 1, .06],
  ['para', 2, 8, .05]],
  ev: [['ton', 1, 1, .08], ['cips', 1, 1, .08], ['makarna', 1, 1, .07], ['carsaf', 1, 1, .16], ['iplik', 3, 6, .12],
    ['ip', 1, 1, .08], ['agri', 1, 1, .08], ['vitamin', 1, 1, .06], ['bant', 1, 1, .08], ['koli', 1, 1, .07],
    ['yapis', 1, 1, .07], ['saat', 1, 1, .05], ['yuzuk', 1, 1, .035], ['kolye', 1, 1, .025], ['telefon', 1, 1, .06],
    ['para', 2, 14, .12], ['bbat', 1, 1, .03], ['knife', 1, 1, .04], ['elek', 1, 1, .06]],
  giysi: [['carsaf', 1, 1, .2], ['iplik', 4, 8, .2], ['deri', 1, 2, .12], ['saat', 1, 1, .06], ['yuzuk', 1, 1, .05],
    ['kolye', 1, 1, .04], ['para', 3, 15, .1]],
  giyim: [['iplik', 5, 10, .3], ['deri', 1, 3, .25], ['ip', 1, 1, .1], ['carsaf', 1, 1, .08], ['para', 3, 12, .06]],
  avm: [['cikolata', 1, 1, .09], ['enerji', 1, 1, .09], ['cips', 1, 1, .08], ['telefon', 1, 1, .05],
    ['elek', 1, 2, .1], ['deri', 1, 1, .06], ['saat', 1, 1, .04], ['yuzuk', 1, 1, .02], ['kolye', 1, 1, .015],
    ['para', 3, 20, .09], ['iplik', 3, 5, .06], ['bbat', 1, 1, .02]],
  eczane: [['agri', 1, 2, .32], ['antib', 1, 2, .25], ['vitamin', 1, 2, .28], ['adrenalin', 1, 1, .09],
    ['ilkyardim', 1, 1, .09], ['bant', 1, 1, .12]],
  silah: [['barut', 2, 4, .35], ['silahp', 1, 1, .22], ['shotgun', 1, 1, .03], ['rifle', 1, 1, .013],
    ['sniper', 1, 1, .009], ['knife', 1, 1, .07], ['machete', 1, 1, .05], ['deri', 1, 2, .1], ['vida', 4, 10, .12]],
  ofis: [['telefon', 1, 1, .1], ['elek', 1, 2, .22], ['para', 3, 14, .12], ['koli', 1, 1, .2], ['yapis', 1, 1, .15],
    ['saat', 1, 1, .05], ['kulce', 1, 1, .01]],
  insaat: [['civi', 6, 14, .35], ['vida', 6, 12, .35], ['civik', 1, 1, .1], ['vidak', 1, 1, .1],
    ['kalas', 1, 2, .3], ['tel', 1, 3, .28], ['dtel', 1, 1, .12], ['halat', 1, 1, .12], ['tutkal', 1, 1, .2],
    ['bant', 1, 1, .18], ['hurda', 2, 5, .4], ['benzin', 1, 1, .12], ['crowbar', 1, 1, .06], ['sledge', 1, 1, .04]],
  crate: [['hurda', 2, 4, .3], ['civi', 5, 10, .22], ['vida', 4, 10, .2], ['kalas', 1, 1, .12], ['tel', 1, 2, .18],
    ['hip', 1, 2, .14], ['benzin', 1, 1, .05], ['koli', 1, 1, .1], ['barut', 1, 2, .1], ['fasulye', 1, 1, .1],
    ['crowbar', 1, 1, .03]],
  shelf: [['fasulye', 1, 1, .15], ['ton', 1, 1, .15], ['cips', 1, 1, .12], ['gazoz', 1, 1, .14],
    ['meyve', 1, 1, .1], ['ekmek', 1, 1, .08], ['bant', 1, 1, .08]],
  chest: [['barut', 2, 4, .35], ['silahp', 1, 1, .25], ['ilkyardim', 1, 1, .12], ['adrenalin', 1, 1, .08],
    ['para', 5, 25, .25], ['kulce', 1, 1, .05], ['halat', 1, 1, .1], ['vidak', 1, 1, .12], ['civik', 1, 1, .12],
    ['benzin', 1, 1, .1], ['shotgun', 1, 1, .05], ['machete', 1, 1, .06]],
  guard: [['agri', 1, 1, .12], ['enerji', 1, 1, .12], ['para', 2, 12, .25], ['knife', 1, 1, .08],
    ['barut', 1, 2, .15], ['silahp', 1, 1, .07], ['shotgun', 1, 1, .03], ['saat', 1, 1, .05]],
  raider: [['enerji', 1, 1, .1], ['agri', 1, 1, .1], ['para', 2, 10, .2], ['silahp', 1, 1, .08],
    ['machete', 1, 1, .06], ['rifle', 1, 1, .015], ['cikolata', 1, 1, .1]],
  walker: [['para', 1, 6, .13], ['telefon', 1, 1, .03], ['saat', 1, 1, .025], ['yuzuk', 1, 1, .015],
    ['iplik', 1, 3, .05]],
  hayvan: [['deri', 1, 1, .75]]};
EKL.runner = EKL.tank = EKL.walker;
EKL.pig = EKL.dog = EKL.hayvan;
for (const [t, ...l]of[['silah', ['sacma', 4, 8, .28], ['tufek', 10, 20, .24], ['susturucu', 1, 1, .05],
  ['agizlik', 1, 1, .06], ['uzsarjor', 1, 1, .06], ['nokta', 1, 1, .05], ['durbun', 1, 1, .03],
  ['tutamak', 1, 1, .06], ['lazer', 1, 1, .04]],
  ['chest', ['sacma', 3, 6, .2], ['tufek', 8, 16, .18], ['uzsarjor', 1, 1, .04], ['nokta', 1, 1, .04],
    ['susturucu', 1, 1, .03]],
  ['crate', ['sacma', 2, 5, .08], ['tufek', 5, 10, .07]],
  ['guard', ['tufek', 5, 10, .14], ['sacma', 2, 5, .1], ['tutamak', 1, 1, .03], ['lazer', 1, 1, .02]],
  ['raider', ['sacma', 2, 6, .14], ['tufek', 4, 10, .1], ['agizlik', 1, 1, .03], ['nokta', 1, 1, .02]]])
  EKL[t].push(...l);
/* kırık cam: evler, mutfak, ofis, inşaat ve kasalar. AVM'ye şimdilik konmadı */
for (const [t, n, c]of[['ev', 2, .14], ['mutfak', 2, .14], ['ofis', 2, .16], ['insaat', 3, .25], ['crate', 2, .14]]) EKL[t].push(['kcam', 1, n, c]);
/* kullanılmış kağıt: en çok ofis ve kitaplıklarda. Bulunan araştırma kağıdını aşağı yukarı ikiye katlar; o da AVM'de yok */
for (const [t, a, n, c]of[['ofis', 1, 2, .25], ['kitap', 1, 2, .25], ['ev', 1, 2, .08], ['crate', 1, 1, .05]]) (EKL[t] || (EKL[t] = [])).push(['hkagit', a, n, c]);
const AVYOK = new Set(['kcam', 'hkagit']);
function ekLoot(t, p, r) {
  for (const [k, a, b, c]of EKL[t] || []) if (!AVYOK.has(k) || !(G && G.avm)) p(k, a + r(b), c)
}
/* ==== silah özellikleri ==== her silah kendi kaydını taşır: k adı, du sağlamlık (0-100), m şarjördeki mermi, ek takılı eklentiler, jm tutukluk */
{
  const e = (k, n, s, kg, d, o) => IT[k] = {n, w: 1, h: 1, s, kg, d, ...o};
  IT.ammo.n = '9 mm mermi';
  IT.ammo.d = 'Tabanca kullanır';
  e('sacma', 'Saçma fişeği', 20, .04, 'Pompalı tüfek kullanır');
  e('tufek', '7.62 mm mermi', 60, .02, 'AK-47, M4A4 ve keskin nişancı tüfeği kullanır');
  e('susturucu', 'Susturucu', 1, .4, 'Silah sesini çok azaltır', {ek: 'n'});
  e('agizlik', 'Namlu freni', 1, .2, 'Geri tepmeyi azaltır', {ek: 'n'});
  e('uzsarjor', 'Uzun şarjör', 1, .4, 'Yarı yarıya daha çok mermi alır', {ek: 's'});
  e('nokta', 'Kırmızı nokta', 1, .2, 'İsabeti artırır', {ek: 'o'});
  e('durbun', 'Dürbün', 1, .5, 'İsabeti ve menzili artırır, uzağı gösterir', {ek: 'o'});
  e('tutamak', 'Ön tutamak', 1, .3, 'Silahı sabit tutar', {ek: 't'});
  e('lazer', 'Lazer', 1, .2, 'Silahı hızlı doğrultursun', {ek: 't'})
}
const YUV = {n: 'Namlu', s: 'Şarjör', o: 'Nişan', t: 'Kabza'},
  EKY = {pistol: {n: ['susturucu', 'agizlik'], s: ['uzsarjor'], o: ['nokta'], t: ['lazer']},
    smg: {n: ['susturucu', 'agizlik'], s: ['uzsarjor'], o: ['nokta', 'durbun'], t: ['tutamak', 'lazer']},
    shotgun: {n: ['susturucu', 'agizlik'], s: ['uzsarjor'], o: ['nokta'], t: ['tutamak', 'lazer']},
    rifle: {n: ['susturucu', 'agizlik'], s: ['uzsarjor'], o: ['nokta', 'durbun'], t: ['tutamak', 'lazer']},
    sniper: {n: ['susturucu', 'agizlik'], s: ['uzsarjor'], t: ['tutamak']}};
