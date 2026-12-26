/* KONU: Bütün dekorların dizildiği deneme yolu */
/* ---- eşya sergisi: geniş asfalt yolda bütün dekorlar ---- */
/* yeni eklenen her şey önce SON EKLENENLER bölümüne konur. sg_ ile başlayanlar sergiParca içinde kurulur */
const SERGI = [["SON EKLENENLER",
  [["sg_bkazma", "Bakır kazma"], ["sg_dkazma", "Demir kazma"], ["sg_gkazma", "Gümüş kazma"], ["sg_akazma", "Altın kazma"], ["sg_tas", "Taş"], ["sg_bronz", "Bakır kayası"], ["sg_demir", "Demir kayası"], ["sg_gumus", "Gümüş kayası"], ["sg_altin", "Altın kayası"], ["sg_ibronz", "Ham bakır"],
    ["sg_idemir", "Ham demir"], ["sg_igumus", "Ham gümüş"], ["sg_ialtin", "Ham altın"], ["sg_sera", "Mor yaprak serası"], ["sg_tarla", "Mor yaprak tarlası"],
    ["sg_mor", "Mor yaprak bitkisi"], ["sg_imor", "Mor yaprak"], ["sg_tmor", "Mor yaprak tohumu"],
    ["golet", "Balık göleti (dene)"], ["sg_olta", "Olta"], ["sg_balik", "Çiğ balık"],
    ["sg_pbalik", "Pişmiş balık"], ["sg_hderi", "Ham deri"], ["sg_tabak", "Tabaklama tezgâhı"],
    ["sg_ceket", "Deri ceket (dene)"], ["sg_deldiven", "Deri eldiven (dene)"], ["sg_cizme", "Deri çizme (dene)"],
    ["sg_packd", "Deri çanta (dene)"], ["sg_kz1", "Kurşun geçirmez zırh 1 (dene)"],
    ["sg_vest", "Kurşun geçirmez zırh 2 (dene)"], ["sg_kz3", "Kurşun geçirmez zırh 3 (dene)"],
    ["sg_kz4", "Kurşun geçirmez zırh 4 (dene)"], ["sg_eritme", "Eritme fırını"],
    ["sg_ikbronz", "Bronz külçe"], ["sg_ikdemir", "Demir külçe"], ["sg_ikgumus", "Gümüş külçe"], ["sg_ikaltin", "Altın külçe"], ["sg_icam", "Cam"], ["sg_ikcam", "Kırık cam"], ["sg_pres", "Kağıt presi"],
    ["sg_ihkagit", "Kullanılmış kağıt"]],
  400],
  ["YERİNE GELENLER",
  [["tupKafes", "Tüp dolabı"], ["lastikY", "Lastik yığını"], ["kirikT", "Kırık tahtalar"],
    ["balya", "Saman balyası"], ["avKazan0", "Su kazanı"], ["avKazan1", "Makine dolabı"], ["avKazan2", "Su pompası"],
    ["tezgahAlet", "Alet tezgahı"], ["reyon1", "Manav kasaları dolu"], ["reyon2", "Manav kasaları yarım"],
    ["reyon0", "Manav kasaları boş"], ["buzK", "Dondurucu"], ["patMis", "Mısır makinesi"], ["pano", "Reklam panosu"],
    ["avYuk", "Yük asansörü"], ["avHavuz", "Süs havuzu"], ["kolon", "Demir kolon"], ["yerGiysi0", "Kıyafetler 1"],
    ["yerGiysi1", "Kıyafetler 2"], ["yerGiysi2", "Kıyafetler 3"], ["yerAyakkabi", "Ayakkabılar"],
    ["yerYastik", "Yastık"], ["yerHavlu", "Havlu"], ["cocukHavuz", "Çocuk havuzu"], ["cicekTarh", "Çiçeklik"],
    ["box", "Karton koli"], ["boxT", "Yan yatmış koli"], ["crateP", "Plastik kasa"], ["copKova", "Çöp kovası"],
    ["kamyon0", "Kamyon"], ["kamyon1", "Paslı kamyon"], ["bus0", "Otobüs"], ["ar_hatch0", "Küçük araba mavi"],
    ["ar_hatch1", "Küçük araba yeşil"], ["ar_hatch2", "Küçük araba kırmızı"]],
  354],
  ["YENİ EŞYALAR",
    [["e2_market", "Market rafı"], ["e2_kasaBant", "Kasa bandı"], ["e2_yazar", "Yazarkasa"], ["e2_atari", "Atari"],
      ["e2_manken", "Manken"], ["e2_askiA", "Askılık 1"], ["e2_askiB", "Askılık 2"], ["e2_kanepe", "Kareli kanepe"],
      ["e2_yatak", "Yatak"], ["e2_demirYat", "Demir yatak"], ["e2_buzdo", "Eski buzdolabı"], ["e2_ocak", "Ocak"],
      ["e2_camasir", "Çamaşır makinesi"], ["e2_klozet", "Klozet"], ["e2_lavabo", "Lavabo ve ayna"],
      ["e2_ofisMasa", "Ofis masası"], ["e2_ofisSan", "Ofis sandalyesi"], ["e2_dosya", "Dosya dolabı"],
      ["e2_depoRaf", "Kolili depo rafı"], ["e2_palet", "Palet"], ["e2_forklift", "Forklift"],
      ["e2_sinema", "Sinema koltuğu"], ["e2_pompa", "Benzin pompası"], ["e2_durak", "Otobüs durağı"],
      ["e2_konteyner", "Çöp konteyneri"], ["e2_cadir", "Çadır"], ["e2_elPano", "Elektrik panosu"],
      ["e2_otobus", "Hurda otobüs"]],
    326],
  ["YENİ ARABALAR",
    [["ab_sedanA", "Terk edilmiş sedan 1"], ["ab_sedanB", "Terk edilmiş sedan 2"], ["ab_pikap", "Paslı pikap"],
      ["ab_kazaA", "Kazalı araba"], ["ab_kazaB", "Kazalı pikap"], ["ab_eskiA", "Eski araba beyaz"],
      ["ab_eskiB", "Eski araba mavi"], ["ab_eskiC", "Eski araba yeşil"], ["ab_eskiD", "Eski araba kırmızı"]],
    317],
  ["YENİ İNDİRİLENLER",
    [["y_kasa", "Tahta kasa"], ["y_karton", "Karton koli"], ["y_plKasa", "Plastik kasa"],
      ["y_plKutu", "Plastik kutu"], ["y_depoArb", "Depo arabası"], ["y_jener", "Jeneratör"], ["y_varil", "Varil"],
      ["y_beton", "Beton bariyer"], ["y_yangin", "Yangın tüpü"], ["y_projek", "El projektörü"],
      ["y_copA", "Çöp kovası"], ["y_copB", "Paslı çöp kovası"], ["y_poset", "Çöp poşeti"],
      ["y_bavulA", "Çıkartmalı bavul"], ["y_bavulB", "Bavul"], ["y_tekSan", "Tekerlekli sandalye"],
      ["y_koltuk", "Koltuk"], ["y_kahve", "Kahve arabası"], ["y_masa", "Katlanır masa"],
      ["y_sandal", "Katlanır sandalye"], ["y_tabure", "Bar taburesi"], ["y_tahta", "Ayaklı yazı tahtası"],
      ["y_kanepe", "Kanepe"]]],
  ["DEPO VE İNŞAAT",
    [["", ""], ["", ""], ["crate", "Kasa"], ["", ""], ["crateW", "Tahta kasa"], ["koli0", "Koli boş"],
      ["koli1", "Koli dolu"], ["", ""], ["yerKutu", "Yerde kutular"], ["barrel", "Varil"], ["barrelB", "Mavi varil"],
      ["barrelL", "Yatık varil"], ["varil", "Su varili"], ["fici", "Tahta fıçı"], ["elArabasi", "El arabası"],
      ["aletSandik", "Alet sandığı"], ["aletAraba", "Alet arabası"], ["", ""], ["cimento", "Çimento"],
      ["tuglaYig", "Tuğla yığını"], ["rubble", "Moloz"], ["merdiven", "Merdiven"], ["tup", "Gaz tüpü"], ["", ""],
      ["jerry", "Benzin bidonu"], ["gen", "Jeneratör"], ["jenBuyuk", "Büyük jeneratör"], ["suTank", "Su deposu"],
      ["hurdaY", "Hurda yığını"], ["tire", "Lastik"], ["", ""], ["kovaM", "Kova"], ["komur", "Kömür"],
      ["odunY", "Odun yığını"], ["yerOdun", "Yerde odun"], ["kutuk", "Kütük"], ["log", "Tomruk"],
      ["stump", "Ağaç kökü"], ["", ""], ["", ""], ["avPano", "Elektrik panosu"], ["", ""], ["", ""], ["", ""],
      ["motorT", "Motor"], ["ivirZ0", "Ufak parçalar"]]],
  ["RAFLAR",
    [["mrk1", "Market rafı"], ["mrk0", "Market rafı boş"], ["mrkG1", "Orta market rafı"], ["mrkG0", "Orta raf boş"],
      ["dep1", "Depo rafı"], ["dep0", "Depo rafı boş"], ["ecz1", "İlaç rafı"], ["elk1", "Elektronik rafı"],
      ["oyn1", "Oyuncak rafı"], ["oynG1", "Orta oyuncak rafı"], ["giy1", "Kıyafet rafı"], ["ktp1", "Kitaplık"],
      ["ktpG1", "Orta kitaplık"], ["spr1", "Spor rafı"], ["tak1", "Alet rafı"], ["slh1", "Silah duvarı"],
      ["slhG1", "Mühimmat rafı"], ["rafCelik", "Çelik raf"], ["rafGenis", "Geniş raf"], ["rafKutu", "Kutu raf"],
      ["rafPas", "Paslı raf"], ["shelf", "Eski raf"], ["mraf", "Metal raf"], ["kitaplik", "Ahşap kitaplık"],
      ["kitapR", "Kitap rafı"], ["raflik", "Raf"], ["saatRaf", "Saat rafı"], ["etRay", "Et rayı"]]],
  ["DÜKKAN",
    [["bnkavm", "Tezgah"], ["bnkmutfak", "Mutfak tezgahı"], ["bnkeczane", "Eczane tezgahı"],
      ["bnksilah", "Silah tezgahı"], ["bnkgiyim", "Giyim tezgahı"], ["bnksinema", "Sinema tezgahı"],
      ["tezgah", "Eski tezgah"], ["kasTez", "Kasa tezgahı"], ["barTez", "Bar tezgahı"], ["yazarkasa", "Yazarkasa"],
      ["vitrin1", "Vitrin"], ["vitrinS1", "Silah vitrini"], ["dolapCam1", "İçecek dolabı"],
      ["otomat0", "İçecek otomatı"], ["otomat1", "Atıştırmalık otomatı"], ["", ""], ["", ""], ["", ""],
      ["aski1", "Askılık"], ["katMasa1", "Kıyafet masası"], ["manken", "Manken"], ["kabin", "Deneme kabini"],
      ["atari0", "Atari 1"], ["atari1", "Atari 2"], ["berber", "Berber koltuğu"], ["koltukS", "Sinema koltuğu"],
      ["kafeMasa", "Kafe masası"], ["kafeS", "Kafe sandalyesi"], ["plastikS", "Plastik sandalye"],
      ["barS", "Bar sandalyesi"], ["tabure", "Tabure"], ["terazi", "Terazi"], ["levha", "Kaygan zemin levhası"],
      ["", ""], ["gitarD", "Gitar standı"], ["gitar", "Gitar"], ["kumasT0", "Kumaş topları"],
      ["dikisM", "Dikiş makinesi"]]],
  ["AVM YAPILARI",
    [["avYur0", "Yürüyen merdiven"], ["avAsn", "Asansör"], ["", ""], ["", ""], ["avBariyer", "Bariyer"],
      ["avKork", "Korkuluk"], ["merdivenIc", "İç merdiven"], ["bitki", "Saksı bitkisi"], ["saksi", "Büyük saksı"],
      ["", ""], ["bankSokak", "Bank"], ["bankM", "Metro bankı"], ["", ""]]],
  ["OFİS VE ELEKTRONİK",
    [["ofisMasa", "Çalışma masası"], ["ofisS", "Ofis sandalyesi"], ["dosya", "Dosya dolabı"],
      ["dolapA", "Çelik dolap"], ["cabinet", "Dolap"], ["tv", "Televizyon"], ["radyo0", "Radyo"],
      ["radyoM", "Radyo masası"], ["telsizM", "Telsiz masası"], ["haritaM", "Harita masası"],
      ["tahtaK", "Kara tahta"], ["sebil0", "Su sebili boş"], ["sebil4", "Su sebili dolu"],
      ["kamera", "Güvenlik kamerası"], ["ilkYardim", "İlk yardım çantası"], ["gazete", "Gazeteler"]]],
  ["EV EŞYASI",
    [["kanepe0", "Kanepe"], ["sofa", "Eski kanepe"], ["sedir", "Sedir"], ["berjer", "Berjer"], ["koltuk", "Koltuk"],
      ["chair", "Sandalye"], ["sandalyeDeri", "Deri sandalye"], ["table", "Masa"], ["yemekMasa", "Yemek masası"],
      ["sehpa", "Sehpa"], ["tvUnite", "Televizyon ünitesi"], ["tvDolap", "Televizyon dolabı"], ["bufe0", "Büfe"],
      ["sifonyer0", "Şifonyer"], ["cekmece", "Çekmeceli dolap"], ["komodin", "Komodin"], ["ward", "Gardırop"],
      ["portmanto0", "Portmanto"], ["ciftY0", "Çift kişilik yatak"], ["yatak0", "Tek yatak"], ["bed", "Eski yatak"],
      ["lambader", "Lambader"], ["somine", "Şömine"], ["cerceve", "Çerçeve"], ["tablo0", "Tablo"],
      ["oyKutu0", "Oyuncak kutusu"], ["camasirM", "Çamaşır makinesi"], ["klozet", "Klozet"], ["lavabo", "Lavabo"],
      ["kuvet", "Küvet"], ["mTezgah", "Mutfak dolabı"], ["mEvye", "Evye"], ["mOcak", "Ocak"], ["ocak", "Fırın"],
      ["mikrodalga", "Mikrodalga"], ["buzdolabi0", "Buzdolabı"], ["fridge", "Eski buzdolabı"],
      ["msandik", "Metal sandık"], ["cop", "Çöp kutusu"], ["haliO", "Halı"]]],
  ["YERDEKİLER",
    [["", ""], ["", ""], ["", ""], ["", ""], ["", ""], ["", ""], ["yerValiz", "Açık bavul"],
      ["yerOyuncak0", "Oyuncaklar 1"], ["yerOyuncak1", "Oyuncaklar 2"], ["yerKitap0", "Kitaplar"],
      ["yerSise", "Şişeler"], ["yerTabak", "Tabaklar"], ["case", "Çanta"], ["bpack", "Sırt çantası"],
      ["trash", "Çöp poşeti"], ["can", "Konserve"], ["bottle", "Şişe"], ["bardak", "Bardak"], ["kitapE", "Kitap"]]],
  ["KAMP VE METRO",
    [["cadir", "Çadır"], ["atesY", "Ateş yeri"], ["yerYatak0", "Yer yatağı 1"], ["yerYatak1", "Yer yatağı 2"],
      ["yorgan0", "Yorgan"], ["ranza0", "Ranza"], ["sofra0", "Sofra"], ["mMasa", "Masa"],
      ["mYuvarlak", "Yuvarlak masa"], ["mSandalye", "Sandalye"], ["mSira", "Sıra"], ["bench", "Üretim masası"],
      ["kazan", "Kazan"], ["tavaAski", "Tava askısı"], ["kumT0", "Kum torbaları"], ["dikenliT", "Dikenli tel"],
      ["muhKutu", "Mühimmat kutusu"], ["muhYig", "Mühimmat yığını"], ["mg", "Makineli tüfek"],
      ["dedektor", "Güvenlik kapısı"], ["bariyerK", "Kollu bariyer"], ["kulubeK", "Kontrol kulübesi"],
      ["drezin", "Drezin"], ["hedefT", "Atış hedefi"], ["mantarR0", "Mantar rafı"], ["fideR", "Fide rafı"],
      ["sebzeT0", "Sebze tezgahı"], ["etTep0", "Et tepsisi"]]],
  ["SOKAK VE OTOPARK",
    [["barrier", "Beton bariyer"], ["betonBlok", "Beton blok"], ["koni", "Trafik konisi"],
      ["stoper", "Araç durdurucu"], ["durDur", "Dur levhası"], ["trafik", "Trafik levhası"],
      ["parkTab", "Park levhası"], ["hiz50", "Hız levhası"], ["yonT", "Yön tabelası"], ["durak", "Otobüs durağı"],
      ["telefon", "Ankesörlü telefon"], ["musluk", "Yangın musluğu"], ["posta", "Posta kutusu"],
      ["bin", "Çöp konteyneri"], ["binL", "Yatık konteyner"], ["elektrikKutu", "Elektrik kutusu"], ["klima", "Klima"],
      ["korkuluk", "Korkuluk"], ["citTel", "Tel çit"], ["pompa0", "Benzin pompası"], ["havaU", "Hava pompası"],
      ["totem", "Benzinlik tabelası"], ["ortuluAraba", "Örtülü araba"]]],
  ["LAMBA VE BİNA PARÇALARI",
    [["lamba0", "Masa lambası"], ["tavL", "Tavan lambası 1"], ["tavG0", "Tavan lambası 2"],
      ["tavB0", "Tavan lambası 3"], ["lambaDuvar", "Duvar lambası"], ["perde", "Perde"], ["kepKapi", "Kepenk"],
      ["kepKapiG", "Yazılı kepenk"], ["kepPenA", "Pencere kepengi"], ["kepPenGA", "Yazılı pencere kepengi"],
      ["fbKapi", "Fabrika kapısı"], ["fbGaraj", "Garaj kapısı"], ["fbPen", "Fabrika penceresi"],
      ["apKapiBuyuk", "Bina kapısı"], ["apKapi", "Küçük bina kapısı"], ["apPenBuyuk", "Bina penceresi"],
      ["klimaPas", "Paslı klima"], ["merdivenAlt", "Yangın merdiveni"], ["merdivenDik", "Dik merdiven"],
      ["rogar", "Rögar kapağı"], ["direkA", "Elektrik direği"], ["posDirek", "Direk"], ["dokme", "Döküm soba"],
      ["blok0", "Beton bloklar"]]],
  ["BAHÇE",
    [["piknik", "Piknik masası"], ["mangal", "Mangal"], ["camasirIp", "Çamaşır ipi"], ["salincak", "Salıncak"],
      ["", ""], ["kulube", "Köpek kulübesi"], ["cardak", "Çardak"], ["odunluk", "Odunluk"], ["", ""],
      ["kumes", "Kümes"]]],
  ["ARAÇLAR",
    [["ar_sedan0", "Sedan"], ["", ""], ["ar_van0", "Minibüs"], ["ar_pikap0", "Pikap"], ["", ""], ["", ""],
      ["kont0", "Konteyner"], ["metroGir", "Metro girişi"]]]];
let sergiP = null, sergiY = null;
/* kaba modellerin yerine kaliteli olanlar: aynı ad, aynı ölçü; dosya gelmezse eskisi kalır */
function degisKur(X) {
  for (const n of new Set(Object.keys(X).map(n => n.replace(/_\d+$/, '')).filter(n => /^n_/.test(n)))) {
    lib(n, X, new RegExp('^' + n + '(_[0-9]+)?$'), {s: 1});
    const k = n.slice(2);
    for (const p of LIB[n]) if (p.m.name == 'lambert3') {p.m = mCamI; p.cast = 0}
    LIB[k] = LIB[n];
    delete LIB[n]
  }
  /* çarpma alanı 2 m: araçlar ona uysun */
  for (const [k, x, y]of[['bus0', .84, 1], ['kamyon0', .88, .92], ['kamyon1', .95, .97]])
    for (const p of LIB[k]) p.g.scale(x, y, y);
  LIB.bus1 = LIB.bus0;
  LIB.yerGiysi3 = LIB.yerGiysi1;
  const M = new Set();
  for (const [k, v]of[['bus0', .6], ['kamyon0', .38], ['cocukHavuz', .6], ['buzK', .3], ['tupKafes', .5],
    ['yerYastik', .5], ['patMis', .45], ['yerGiysi0', .5], ['pano', .8]])
    for (const p of LIB[k]) if (p.m != mCamI && !M.has(p.m)) {M.add(p.m); p.m.color.multiplyScalar(v)}
  for (const p of LIB.yerHavlu) p.m.color.setRGB(.16, .34, .42)
} /* yeni modeller yalnız buraya girince iner */
async function sergiYukle() {
  if (!sergiY) sergiY = Promise.all([glb('avmyeni.glb'), glb('araba.glb'), glb('esya2.glb')]).then(([g, g2, g3]) => {
    const X = {...index(g), ...index(g2), ...index(g3)};
    for (const k of new Set(Object.keys(X).map(n => n.replace(/_\d+$/, ''))))
      if (/^(y|ab|e2)_/.test(k)) lib(k, X, new RegExp('^' + k + '(_\\d+)?$'), {s: 1});
    for (const p of LIB.ab_eskiA) p.m.color.setScalar(.55);
    for (const [k, v] of [['market', .5], ['otobus', .6], ['camasir', .6], ['klozet', .7], ['lavabo', .7],
      ['kasaBant', .7], ['depoRaf', .75], ['ocak', .8]])
      for (const p of LIB['e2_' + k]) if (p.m != mCamI) p.m.color.multiplyScalar(v);
    for (const p of LIB.e2_durak) if (p.m.name == 'camx') {p.m = mCamI; p.cast = 0}
  }).catch(e => {sergiY = null; throw e});
  return sergiY
}
/* birkaç modelden kurulan sergi parçaları: [model, x, y, z, dönüş, boy] */
function sergiParca() {
  if (LIB.sg_sera) return;
  const PI = Math.PI, kur = (ad, L) => {
    LIB[ad] = L.flatMap(([k, x = 0, y = 0, z = 0, r = 0, s = 1]) => LIB[k].map(p => ({...p,
      g: p.g.clone().applyMatrix4(new THREE.Matrix4().compose(new V3(x, y, z),
        new THREE.Quaternion().setFromAxisAngle(new V3(0, 1, 0), r), new V3(s, s, s)))})))
  }, tarla = [['tarT1'], ...DIR.map(d => ['tarK', 0, 0, 0, d[2]]),
    ...EKN.mor.flatMap(([a, b], i) => [['e_mor', a, .12, b, i * 1.7], ['m_mor', a, .12, b, i * 1.7]])];
  kur('sg_tas', [[LIB.tasK ? 'tasK': 'kaya1', 0, 0, 0, .6, 1.4]]);
  for (const k in MINR) {kur('sg_' + k, [['ore_' + k + 1, 0, 0, 0, .6, 1.4]]); kur('sg_i' + k, [['i_' + k, 0, 0, 0, 0, .6]]); kur('sg_ik' + k, [['i_k' + k, 0, 0, 0, .4, .6]])}
  kur('sg_eritme', [['eritme'], ['eritmeA']]);
  kur('sg_icam', [['i_cam', 0, 0, 0, .4, .6]]);
  kur('sg_pres', [['pres'], ['presT', ...PRT], ['presA'], ...PRI.map(p => ['presK', p[0], p[1], p[2]])]);
  kur('sg_ihkagit', [['i_hkagit', 0, .02, 0, .4, .6]]);
  kur('sg_ikcam', [['i_kcam', 0, 0, 0, .4, .6]]);
  kur('sg_tarla', tarla);
  kur('sg_sera', [...tarla, ['serC'], ['serY'], ['serY', 0, 0, 0, PI], ['serU'], ['serU', 0, 0, 0, PI],
    ...[-.5, .5].flatMap(a => [-.5, .5].map(b => ['serD', a, 0, b]))]);
  kur('sg_mor', [['e_mor', 0, 0, 0, 0, 1.6], ['m_mor', 0, 0, 0, 0, 1.6]]);
  kur('sg_imor', [['i_mor', 0, .12, 0, 0, .6]]);
  kur('sg_olta', [['i_olta', 0, .05, 0]]);
  kur('sg_balik', [['balikE', 0, .12, 0, PI / 2, 2]]);
  kur('sg_pbalik', [['i_pbalik', 0, .02, 0, 0, .7]]);
  deriModel();
  kur('sg_hderi', [['i_hderi', 0, .5]]);
  kur('sg_tabak', [['tabak'], ['tabakH1']]);
  kur('sg_ceket', [['dAski'], ['ceket']]);
  kur('sg_deldiven', [['dKutu'], ['deldiven', 0, .51, 0, 0, 1.5]]);
  kur('sg_cizme', [['dKutu'], ['cizme', 0, .5]]);
  for (const k of KZL.slice(1)) kur('sg_' + k, [['i_' + k, 0, 0, 0, .5, 1.5]]);
  for (const k of KZS) kur('sg_' + k, [['dAski'], [k, 0, .98]]);
  kur('sg_packd', [['dKutu'], ['i_packd', 0, .72]]);
  kur('sg_tmor', [['i_tmor', 0, 0, 0, .28, .7]])
}
/* yerleşim: boyuna göre yan yana, 56 kare genişlikte sıralar */
function sergiPlan() {
  if (sergiP) return sergiP;
  sergiParca();
  const it = [], bas = [];
  let y = 9, no = 0;
  const box = new THREE.Box3(), v = new V3(), EN = 54;
  for (const [ad, l, n0]of SERGI) {
    const n1 = no;
    if (n0) no = n0 - 1;
    bas.push([ad, y]);
    y += 3;
    let sira = [], x = 0;
    const bitir = () => {
      if (!sira.length) return;
      const d = Math.max(...sira.map(q => q.d)), bos = (EN - x) / 2;
      for (const q of sira) {
        q.x += 3 + bos;
        q.y = y + d - q.d / 2;
        it.push(q)
      }
      y += d + 2.9;
      sira = [];
      x = 0
    };
    for (const [k, n]of l) {
      const L = LIB[k];
      no++;
      if (!k) continue;
      if (!L) {console.warn('sergi yok', k); continue}
      box.makeEmpty();
      for (const p of L) {p.g.computeBoundingBox(); box.union(p.g.boundingBox)}
      box.getSize(v);
      const w = Math.max(2.5, v.x + 1.3), d = Math.max(.9, v.z);
      if (x + w > EN) bitir();
      sira.push({k, n, no, x: x + w / 2, d, w: v.x, cx: (box.min.x + box.max.x) / 2,
        cz: (box.min.z + box.max.z) / 2, h: v.y, yy: .04 + (box.min.y < -.05 ? -box.min.y: 0)});
      x += w
    }
    bitir();
    y += 1.6;
    if (n0) no = n1
  }
  return sergiP = {it, bas, h: Math.ceil(y + 4)}
}
function sergiKur() {
  const {it} = sergiPlan();
  for (const q of it) if (q.w > .55 && q.h > .35 && q.k != 'metroGir') {
    for (let a = Math.floor(q.x - q.w / 2 + .25); a < q.x + q.w / 2 - .25; a++)
      for (let b = Math.floor(q.y - q.d / 2 + .2); b < q.y + q.d / 2 - .2; b++) blk(a, b, 1)
  }
  G.gol = null;
  G.dny = it.filter(q => IT[q.k.slice(3)] && IT[q.k.slice(3)].eq && IT[q.k.slice(3)].eq != 'm' && q.k != 'sg_olta').map(q => ({t: 'dene', k: q.k.slice(3), x: q.x * T, y: q.y * T}));
  for (const q of it) if (q.k == 'golet') {
    q.yy = .04;
    golKoy((q.x - q.cx) * T, (q.y - q.cz) * T, GOLR[0] * T, GOLR[1] * T, q.yy)
  }
  P.x = 30 * T;
  P.y = 5 * T;
  P.ang = P.va = P.ra = 0
}
function sergiSahne(add0) {
  const {it, bas, h} = sergiPlan(), w = G.w, PI = Math.PI;
  const fl = new THREE.PlaneGeometry(w + 60, h + 60).rotateX(-PI / 2).translate(w / 2, 0, h / 2),
    u = fl.attributes.uv;
  for (let i = 0; i < 4; i++) u.setXY(i, u.getX(i) * (w + 60) * .34, u.getY(i) * (h + 60) * .34);
  const fm = sergiSahne.f = sergiSahne.f ||
    MS({map: tAsph.map, normalMap: tAsph.normalMap, roughness: .85, color: new THREE.Color(.3, .31, .33)});
  MATS.add(fm);
  add0(fl, fm, .03);
  /* yol çizgileri */
  const cz = [],
    L4 = (x, y, a, b) =>
      cz.push([new THREE.PlaneGeometry(a, b).rotateX(-PI / 2), new THREE.Matrix4().makeTranslation(x, 0, y)]);
  L4(1.2, h / 2, .16, h);
  L4(w - 1.2, h / 2, .16, h);
  for (let y = 2; y < h; y += 5) {L4(-6, y + 1.2, .16, 2.4); L4(w + 6, y + 1.2, .16, 2.4)}
  L4(-13, h / 2, .16, h + 60);
  L4(w + 13, h / 2, .16, h + 60);
  add0(merge(cz), sergiSahne.c = sergiSahne.c || MS({color: hx('#d8d4c4'), roughness: .9}), .045);
  /* numara ve adlar tek resimde */
  const C = 8, R0 = Math.ceil(it.length / C), B0 = bas.length, CW = 256, CH = 56,
    c = document.createElement('canvas');
  c.width = C * CW;
  c.height = (R0 + Math.ceil(B0 / 2)) * CH;
  const g = c.getContext('2d');
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  const Gm = [], kar = (x, y, a, b, px, py, pw, ph, ry = YAW) => {
    const q = new THREE.PlaneGeometry(a, b).rotateX(-PI / 2).rotateY(ry).translate(x, 0, y), v = q.attributes.uv,
      X = px / c.width, Y = 1 - (py + ph) / c.height, dx = pw / c.width, dy = ph / c.height;
    for (let i = 0; i < 4; i++) v.setXY(i, X + v.getX(i) * dx, Y + v.getY(i) * dy);
    Gm.push([q, new THREE.Matrix4()])
  };
  it.forEach((q, i) => {
    const x = i % C * CW, y = (i / C | 0) * CH;
    g.fillStyle = '#11120f';
    g.fillRect(x, y, CW, CH);
    g.fillStyle = '#ffd24a';
    g.font = '700 38px "Barlow Condensed",sans-serif';
    const n = String(q.no), nw = g.measureText(n).width + 16;
    g.fillRect(x, y, nw, CH);
    g.fillStyle = '#17180f';
    g.fillText(n, x + nw / 2, y + CH / 2 + 2);
    g.fillStyle = '#f1eddd';
    let f = 30;
    do {g.font = '600 ' + f + 'px "Barlow Condensed",sans-serif'; f--} while (g.measureText(q.n).width >
      CW - nw - 14 &&
      f > 14);
    g.fillText(q.n, x + nw + (CW - nw) / 2, y + CH / 2 + 1);
    kar(q.x, q.y + q.d / 2 + .72, 2.2, .48, x, y, CW, CH)
  });
  bas.forEach(([ad, by], i) => {
    const x = i % 2 * CW * 4, y = (R0 + (i >> 1)) * CH;
    g.fillStyle = '#d9c24a';
    g.fillRect(x, y, CW * 4, CH);
    g.fillStyle = '#17180f';
    g.font = '700 44px "Barlow Condensed",sans-serif';
    g.fillText(ad, x + CW * 2, y + CH / 2 + 2);
    for (const X of[10, 30, 50]) kar(X, by + .7, 16, .88, x, y, CW * 4, CH, 0)
  });
  const t = ctex(c);
  t.anisotropy = aniso;
  const m = new THREE.MeshBasicMaterial({map: t, fog: false}), o = add0(merge(Gm), m, .06);
  o.receiveShadow = false;
  G.deco = it.map(q => ({k: q.k, x: q.x - q.cx, z: q.y - q.cz, s: 1, ry: 0, t: WHITE, big: 1, nao: 1, yk: q.yy}))
}
let sergiK = 'metro';
async function sergiCik() {
  if (PER) return;
  if (sergiK != 'home') return depoCik();
  close();
  await perdeyle('Eve dönülüyor…', async() => {home()})
}
async function sergiGit() {
  if (PER) return;
  if (G.kind != 'sergi') sergiK = G.kind;
  S.den = S.den || 0;
  close();
  const g = useGun;
  save();
  await perdeyle('Eşya sergisi hazırlanıyor…', async() => {await sergiYukle(); scene('sergi')});
  useGun = g;
  hud();
  say('Beğenmediğin ya da beğendiğin eşyanın numarasını yaz.', 6)
}
async function depoCik() {
  if (PER) return;
  close();
  await perdeyle('Son Durak…', async() => {
    await metroYukle();
    scene('metro');
    basYer()
  })
}
