# Zombi Üssü

Tarayıcıda çalışan, zombi temalı hayatta kalma oyunu. Üssünü kur, şehirde ve alışveriş merkezinde eşya topla, silahlı gruplardan ve zombilerden sağ kurtul. Yapım aşamasındadır.

![Alışveriş merkezi haritası](harita/avm_taktik_harita.png)

## Hemen oyna

Tarayıcıdan: **https://receperden.github.io/zombi-ussu/** (telefonda yan çevir)

Ya da bilgisayarına indir:

1. [Releases](../../releases/latest) sayfasından **Zombi-ussu.zip** dosyasını indir.
2. Zip'e sağ tıkla, **Tümünü ayıkla** de.
3. İçindeki `Zombi-ussu.html` dosyasını Chrome ya da Edge ile aç.

Kurulum gerekmez. Oyun tek kişiliktir, kayıt kendi tarayıcında tutulur.

## Kodla çalış

```
git clone https://github.com/receperden/zombi-ussu.git
cd zombi-ussu
python -m http.server 8123
```

Sonra tarayıcıda `http://localhost:8123` adresini aç. `index.html` dosyasına çift tıklamak yetmez, tarayıcı oyun dosyalarını böyle yüklemez. İlk açılışta internet gerekir (three.js ve yazı tipi internetten gelir).

| Dosya | İçinde ne var |
|---|---|
| `index.html` | Ekran düzeni ve düğmeler |
| `stil.css` | Ekranların görünüşü |
| `kaynak/` | Oyunun kodu, konu konu ayrılmış. Liste: [DOSYALAR.md](DOSYALAR.md) |
| `yukle.js` | `kaynak/` içindeki parçaları sırayla açar |
| `araclar/kontrol.js` | Göndermeden önce kodu kontrol eder |
| `assets/` | Modeller, kaplamalar, sesler, simgeler |
| `harita/` | Alışveriş merkezinin taktik haritası |

## Yardım etmek istersen

**Claude ile:** depoyu bilgisayarına indir, o klasörde Claude Code'u aç ve ne istediğini yaz. Claude kuralları [CLAUDE.md](CLAUDE.md) dosyasından kendisi okur. İşin bitince "Pull Request aç" de.

**Elle:** yeni bir dal aç, değişikliğini yap, sonra Pull Request gönder:

```
git checkout main
git pull
git checkout -b benim-degisikligim
node araclar/kontrol.js
git add -A
git commit -m "Ne değiştirdiğini yaz"
git push -u origin benim-degisikligim
```

Göndermeden önce oyunu açıp evi, metroyu, şehri ve alışveriş merkezini bir kez gez. Hata bulursan ya da fikrin varsa **Issues** bölümüne yazabilirsin.

## Kullanılan kaynaklar

- Karakterler ve hareketler: Microsoft Rocketbox (MIT), `assets/lisans-rocketbox.txt`
- Araba ve eşya modelleri: Sketchfab, yapımcıları `assets/lisans-modeller.txt` dosyasında (CC BY 4.0)
- Kazma: Poly Haven, Dennis Halbeck (CC0), https://polyhaven.com/a/picke_dirty_01
- Maden kayaları: Poly Haven, Rico Cilliers, Jenelle van Heerden, Dario Barresi (CC0), damarları sonradan işlendi
- Sesler: `assets/lisans-sesler.txt`
- 3B çizim: three.js r128 (MIT)
