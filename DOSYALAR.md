# Hangi konu hangi dosyada

Bütün yollar `kaynak/` klasörünün içindedir.

## Oyunun temeli (`temel/`)

| Dosya | İçinde ne var |
|---|---|
| `baslangic.js` | Kısa yardımcılar (T=48 piksel bir kare, R rastgele, dist uzaklık), malzeme adları ve simgeleri |
| `ayarlar.js` | Can, hasar, maliyet ve denge sayıları: duvarlar, birimler, gidilebilen yerler |
| `durum.js` | Kayıt (S), sahne (G), oyuncu (P) ve diğer ortak değişkenler |
| `kayit.js` | Oyunu kaydetme ve kaldığın yerden başlama |
| `sahne.js` | Bir haritaya geçiş (scene) ve zemin boyama |
| `oyun-adimi.js` | Her karede çalışan oyun adımı (step) |
| `acilis.js` | Yükleme perdesi, ana döngü ve oyunun başlaması |

## Eşyalar ve çanta (`esya/`)

| Dosya | İçinde ne var |
|---|---|
| `esya-listesi.js` | Bütün eşyalar (IT): ad, boyut, ağırlık, açıklama |
| `canta.js` | Kıyafetler, çanta ve sandık kutuları, ağırlık, eşya ekleme ve çıkarma |
| `ganimet.js` | Hangi dolaptan ne çıkar, ne kadar çıkar |
| `simgeler.js` | Çanta simgeleri ve eşya resimleri |

## Silahlar (`silah/`)

| Dosya | İçinde ne var |
|---|---|
| `silah-ozellikleri.js` | Silah kaydı, aşınma, sapma, şarjör doldurma, ateş etme |
| `namlu-ve-yere-dusen.js` | Silah değiştirme, kan izi, parçacıklar, silah sesleri |
| `hasar.js` | Nişan, hasar verme (hurt), ölüm sonucu |
| `vurus-efektleri.js` | Kovan, dağılan eşya, mermi izi, ekran sarsıntısı |
| `dovus.js` | Vuruşun etkisi: zombinin sendelemesi, bacaktan vurma, itme |
| `mermi.js` | Mermi atma, gürültü, görüş hattı |
| `tuzaklar.js` | Ayı kapanı ve telli bomba |

## Ev ve inşa (`ev/`)

| Dosya | İçinde ne var |
|---|---|
| `arazi.js` | Ev arsasındaki ağaç, kaya, çalı, yerdeki odun ve taş; birim oluşturma (unit), kare okuma (at, set) |
| `tarla-su-radyo.js` | Su sebili, tarla, tohum, radyo |
| `eve-donus-baskin.js` | Eve dönüş ve kapalı duran baskın kodu |
| `insa-planlama.js` | Neyin nereye kurulabileceği |
| `ev-cizimi.js` | Eve özel çizimler: halı, sera, tavuk, yağmur |
| `ocak-kumes-posta.js` | Yemek pişirme, yumurta, lamba, posta kutusu |
| `ocak-ekrani.js` | Ocak penceresi: yemek kağıdı, alev, odun, pişen yemek |
| `deneme-evi.js` | Ayarlar > Deneme evi: ayrı kayıtlı hazır ev, Malzeme ver düğmesi, deri işlerini açıp kapama (`deriAc`) |
| `mor-yaprak.js` | Mor yaprağın düşen satış fiyatı |
| `insa-yerlestirme.js` | Yapı koyma, taşıma, döndürme |
| `insa-katalogu.js` | İnşa kataloğu, hızlı çubuk, yapı menüsü |

## Şehir haritası (`sehir/`)

| Dosya | İçinde ne var |
|---|---|
| `sehir-plani.js` | Şehir haritasının yerleşimi: yollar, binalar, düşmanlar, ganimet |
| `sehir-haritasi.js` | Şehrin harita ekranı |
| `bina-planlari.js` | Şehir binalarının oda planları ve iç kurulumu |
| `villalar.js` | Villaların planları ve bahçeleri |
| `bina-gorunusu.js` | Şehir binalarının dışı ve şehrin çizimi |
| `bina-ici-cizim.js` | Bina içi duvarları, pencere, afiş ve mobilya çizimi |
| `villa-gorunusu.js` | Villa cephesi, çatısı, bahçesi |
| `yollar.js` | Sokaklar, şeritler, park yerleri |

## Oyuncunun hareketleri (`mekanik/`)

| Dosya | İçinde ne var |
|---|---|
| `carpisma.js` | Neye çarpılır, nereden geçilir, tıklanan yere yürüme |
| `kutle.js` | Eşya ve araçların gerçek şekli: yürüme, mermi, fener ve görüş buna göre kesilir |
| `atlama.js` | Engelden atlama ve tırmanma, çömelme |
| `toplama-ve-kullanma.js` | Ağaç ve kaya kırma, vurma, arama, kullan düğmesi |
| `balik.js` | Balık tutma: oltayı at, şamandıra batınca çek, dengeyi tut |
| `deri.js` | Deri: ham deri, tabaklama tezgâhı, deri kıyafet ve çanta, sergide giyip deneme. `DERI` anahtarı `ayarlar.js` içinde |
| `kazma.js` | Bakır, demir, gümüş, altın kazma: hangi kazma hangi madeni kırar |
| `zirh.js` | Kurşun geçirmez zırhın dört seviyesi (25, 50, 75, 100 mavi), mavi bar ve tamir bedeli |
| `maden.js` | Mineraller (bakır, demir, altın) ve haritadaki yerleri (`MINS`, şimdilik boş) |
| `yetenek.js` | Seviye sistemi: altı yetenek, XP, her seviyenin kazancı |
| `makine.js` | Eritme fırını ve kağıt presi: tarifler (`ERM`), süre, ortak pencere |
| `bandaj.js` | Bandaj ve ilk yardım sarma: süre, yarıda kesilme, sarma hareketi |
| `kanama.js` | Kanama: bandaj sarana kadar can azalır |
| `olum.js` | Ölünce ne olur |
| `fener.js` | El feneri, karanlık, ışığın duvarda kesilmesi |

## Deneme alanları (`depo/`)

| Dosya | İçinde ne var |
|---|---|
| `depo-plani.js` | Karanlık silah deneme deposunun yerleşimi ve asılı lambalar |
| `isik.js` | Deponun ışığı |
| `merdiven.js` | Deponun üst katı ve siyah ekransız çıkılan merdiven |
| `esya-sergisi.js` | Bütün dekorların dizildiği deneme yolu |

## Alışveriş merkezi (`avm/`)

| Dosya | İçinde ne var |
|---|---|
| `isik.js` | AVM'nin karanlığı ve lambaları |
| `dukkan-listesi.js` | AVM ölçüleri, dükkân adları, türleri, satılanlar |
| `kat-planlari.js` | Üç katın planı: koridorlar, dükkânlar, odalar |
| `merdiven-bagla.js` | AVM merdivenlerinin yerleri ve siyah ekransız kat değiştirmesi |
| `modeller.js` | Yürüyen merdiven, bariyer, asansör, bowling modelleri |
| `kurulum.js` | AVM dünyasının kurulması, dış alan, merdiven geçişleri |
| `kapilar.js` | Açılıp kapanan kapılar: hangileri, çizimi, zombinin kırması |
| `koridor-ve-siperler.js` | Koridor eşyaları ve barikatlar |
| `oda-modelleri-1.js` | Tuvalet, giyim, ayakkabı, elektronik, müzik, optik modelleri |
| `oda-modelleri-2.js` | Kuyumcu, spor, oyuncak, eczane, lokanta, ofis, av modelleri |
| `oda-yerlesimi.js` | Dükkânların içine eşya dizme, tuvalet, bowling |
| `ganimet-ve-dusman.js` | AVM ganimeti (toplam 240 yer) ve düşmanları |
| `gorunus.js` | AVM'nin çizimi |
| `harita-ekrani.js` | AVM harita ekranı |

## Düşman ve bot davranışı (`dusman/`)

| Dosya | İçinde ne var |
|---|---|
| `ortak.js` | Düşmanların ortak ayarları |
| `yol-bulma.js` | Hangi kareden geçilir, en kısa yol |
| `hareket.js` | Yürüme, dönme, engelden kaçınma |
| `yer-secme.js` | Saklanacak, kaçılacak ve dolaşılacak yer seçme |
| `duyular.js` | Görme, duyma, fark etme, yer arama |
| `suru.js` | Sürüler, devriye, boşta gezinme |
| `zombi.js` | Zombilerin davranışı |
| `hayvanlar.js` | Köpek ve domuzun davranışı |
| `silahli-adamlar.js` | Muhafız ve yağmacılar: siper, taktik, geri çekilme |
| `bot-oyuncular.js` | Haritadaki 7 bot oyuncu: savaş, ganimet, kaçış |

## 3B çizim ve ışık (`cizim/`)

| Dosya | İçinde ne var |
|---|---|
| `isik-sistemi.js` | Işık haritası, fener gölgesi, bakılan yerin açılması |
| `motor.js` | 3B motoru ve dosya yükleme |
| `toplu-cizim.js` | Aynı malzemeli modelleri tek emirle çizer (telefon hızı) |
| `ekran-karti-onbellegi.js` | Aynı veriyi ekran kartına yeniden göndermez (telefon hızı) |
| `malzemeler.js` | Ortak kaplamalar ve model kütüphanesi (LIB) |
| `hafif-bitki.js` | Ev ve AVM için hafif ot, eğrelti ve çalı modelleri |
| `orneklem-ve-zemin.js` | Aynı modelin toplu çizimi, zemin yüksekliği |
| `hava-ve-lamba.js` | Gündüz, gece, sis, ateş, duman, toz |
| `ic-duvar-ve-tabela.js` | İç duvar malzemeleri, oda zeminleri, afiş ve tabelalar |
| `sokak-kaplamalari.js` | Asfalt, kaldırım, çatı ve cephe resimleri |
| `sahne-kurma.js` | Bir haritanın 3B sahnesini kurma (scene3) |
| `kareler.js` | Haritadaki her karenin çizimi, sarı kenar ışığı |
| `gorunen-yer.js` | Duvar arkasındaki efektleri (ateş, kovan, kan, ceset) gizleme |
| `goruntu-efektleri.js` | Renk, parlama, görüş karartması, ekran boyutu |
| `kare-cizimi.js` | Her karede 3B çizim (draw) ve ekrana yazılan 2B işaretler |

## Modeller (`model/`)

| Dosya | İçinde ne var |
|---|---|
| `duvar-ve-sandik.js` | Dört seviye duvar, çit, parke, depo eşyaları |
| `sehir-esyalari.js` | Tabela, sokak eşyaları, şehir parçaları |
| `mobilya.js` | Koltuk, yatak, raf, mutfak ve banyo modelleri |
| `ev-esyalari.js` | Sandık, kitaplık, radyo, pencere, tarla bitkileri |
| `arastirma-masasi.js` | Araştırma masasının modeli |
| `malzeme-tezgahi.js` | Malzeme tezgâhının modeli |
| `balik-esyalari.js` | Olta, balık ve şamandıra modelleri |
| `kagit-presi.js` | Kağıt presi modeli: bisikletli merdane, dönen teker, geçen kağıt, ipe asılan kağıtlar |
| `kazma.js` | Kazma modelleri ve başlarının rengi |
| `maden.js` | Taş ve maden kayaları (tek şekil, madene göre boyanır), ham maden parçaları |
| `eritme-firini.js` | Eritme fırını (tuğla kubbe, `assets/firin.*`), ateşi, külçe ve cam modelleri |
| `deri-esyalari.js` | Ham deri, tabaklama tezgâhı, deri çanta modelleri, deri kıyafetlerin boyası |
| `ev-yapilari.js` | Tel, varil, sera, ocak, kümes, halı, lamba, posta kutusu |
| `cati-ve-dukkan-esyalari.js` | Çatı, bitki, ofis, kafe ve oyun salonu eşyaları |
| `villa-esyalari.js` | Villa ve bahçe eşyaları, trafik tabelaları |
| `arabalar.js` | Araba modelleri |
| `kan.js` | Kan izlerinin resmi: sıçrama, fışkırma, göl |
| `yer-ve-ayak.js` | Yer karoları, ayak ve tezgâh parçaları |
| `golet.js` | Gölet: dalgalı su, çamurlu kıyı, kaya ve otlar |

## Metro istasyonu (`metro/`)

| Dosya | İçinde ne var |
|---|---|
| `istasyon-yapisi.js` | Metro istasyonunun duvarları, tabelaları, dükkânları |
| `vagon.js` | Tren vagonları ve sürücü kabini |
| `sahne.js` | Metronun ışığı ve sahneye konması |
| `halk.js` | İstasyondaki insanlar ve davranışları |
| `konusma-ve-takas.js` | Konuşma ve takas ekranları |
| `noktalar.js` | Jeneratör, pano, yatak ve görev işaretleri |
| `tren.js` | Tren yolculuğu |
| `sesler.js` | İstasyon sesleri |
| `poligon.js` | Atış poligonu |

## Karakter görünüşü (`karakter/`)

| Dosya | İçinde ne var |
|---|---|
| `hareketler.js` | İskelet, yürüme ve silah tutma hareketleri |
| `zombi-kiyafet.js` | Zombilerin kıyafet, ten, saç, yara, boy çeşitleri ve meslekleri |
| `zombi-gorunusu.js` | Zombi türlerinin görünüşü |
| `hayvan-gorunusu.js` | Köpek ve domuzun modeli |
| `karakter-cizimi.js` | İnsan ve zombi çizimi (unit3) |

## Görevler (`gorev/`)

| Dosya | İçinde ne var |
|---|---|
| `gorevler.js` | Fiyatlar, itibar, görevler ve ödüller |
| `ilk-acilis.js` | İlk açılış ve başlangıç yeri |
| `baslangic-gorevi.js` | Komutan, silahçı ve poligon görevi |

## Ekranlar ve düğmeler (`ekran/`)

| Dosya | İçinde ne var |
|---|---|
| `dunya-haritasi.js` | Makinistle açılan dünya haritası |
| `silah-deneme.js` | "Silah dene" düğmesi |
| `ana-menu.js` | Açılış menüsü ve menü müziği |
| `kanama-ekrani.js` | Can azalınca ve kanarken ekranın kızarması |
| `otomatik-test.js` | Çizimin parçalarını sırayla kapatıp hangisinin yorduğunu ölçer |
| `olcum.js` | Hız ölçümü ve kopyalanabilen rapor (Ayarlar > Görüntü) |
| `his.js` | Ekran sarsıntısı, telefon titreşimi, alınan eşyanın uçması |
| `gostergeler.js` | Can, nefes, görev yazısı, paneller |
| `yetenek-ekrani.js` | Yetenekler ekranı, XP çubuğu, Yetenekler düğmesi |
| `kontroller.js` | Fare, dokunma ve klavye |
| `envanter.js` | Çanta ve sandık ekranı |

## Giriş yolu haritası (`yol/`)

| Dosya | İçinde ne var |
|---|---|
| `modeller.js` | Benzinlik, tabela, kamp, kontrol noktası modelleri |
| `yerlesim.js` | Giriş yolunun yerleşimi ve harap villalar |
| `yolculuk.js` | Yoldaki ilerleme, çizim ve yazılar |
| `harap-catilar.js` | Çökük çatılar, ilk silah, yolun bitişi |

## Yeraltı sığınağı (`siginak/`)

| Dosya | İçinde ne var |
|---|---|
| `plan.js` | Sığınağın oda planı, eşyaları, ganimet türleri ve zombileri |
| `modeller.js` | Laboratuvar tezgâhı, numune dolabı, muayene masası, kantin masası modelleri |
| `hangar-kapisi.js` | Düğmeyle ağır ağır açılan hangar kapıları |
| `hapishane.js` | Hapishane hücreleri, demir parmaklıklar, hücrelerdeki kalıntıların yeri |
| `deney-ve-kalinti.js` | Deney tüpleri ve içindekiler, iskelet, kemik ve kese modelleri |
| `tehlikeli-kapi.js` | Girilemeyen DANGER kapısı, arkasından gelen vurmalar ve sesler |
| `kese.js` | Şişman zombinin gövdesinden kese koparıp fırlatması |
| `isik-ve-zemin.js` | Sığınağın ışığı, lambaları, yerdeki yazılar, sahnesi |

## Üretim ve araştırma (`uretim/`)

| Dosya | İçinde ne var |
|---|---|
| `tarifler.js` | Üretim tarifleri ve üretme kuralları |
| `tezgah-modelleri.js` | Tezgâh ekranındaki 3B modeller |
| `arastirma-agaci.js` | Araştırma ağacı |
| `tezgah-ekrani.js` | Çalışma masası ekranı, silah parçası takma, ayarlar paneli |
| `tezgah-listesi.js` | Tezgahta eşya seçme listesi: resim, ad, durum, sıra |
| `silah-ekrani.js` | Silah parçası ekranı: ortada silah, köşelerde yuva kartları, çizgiler, parça seçme ve etkileri |

## Sesler (`ses/`)

| Dosya | İçinde ne var |
|---|---|
| `sesler.js` | Bütün oyun sesleri |
