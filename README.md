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
| `index.html` | Ekran düzeni, düğmeler, stiller |
| `game.js` | Oyunun tamamı: haritalar, düşmanlar, eşyalar, çizim |
| `assets/` | Modeller, kaplamalar, sesler, simgeler |
| `harita/` | Alışveriş merkezinin taktik haritası |

## Yardım etmek istersen

Yeni bir dal aç, değişikliğini yap, sonra Pull Request gönder:

```
git checkout -b benim-degisikligim
git commit -am "Ne değiştirdiğini yaz"
git push -u origin benim-degisikligim
```

Göndermeden önce oyunu açıp evi, metroyu, şehri ve alışveriş merkezini bir kez gez. Hata bulursan ya da fikrin varsa **Issues** bölümüne yazabilirsin.

## Kullanılan kaynaklar

- Karakterler ve hareketler: Microsoft Rocketbox (MIT), `assets/lisans-rocketbox.txt`
- Araba ve eşya modelleri: Sketchfab, yapımcıları `assets/lisans-modeller.txt` dosyasında (CC BY 4.0)
- Sesler: `assets/lisans-sesler.txt`
- 3B çizim: three.js r128 (MIT)
