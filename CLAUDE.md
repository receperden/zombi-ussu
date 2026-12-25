# Zombi Üssü: Claude için kılavuz

Tarayıcıda çalışan, zombi temalı hayatta kalma oyunu. İki kişi, ikisi de Claude ile, aynı anda geliştiriyor.
Kullanıcıyla Türkçe ve sade konuş. Oyundaki bütün yazılar Türkçedir.

## En büyük kural: önce mobil performans

Oyunu mobilde (Google Play) çıkarmayı düşünüyoruz. Bu yüzden her güncelleme, telefonda performansı en sağlıklı tutacak şekilde yapılır: FPS yüksek kalır, takılma ve bekleme artmaz. Bu kural yeni içerik eklemeye engel değildir; yeni eşya, harita, efekt ve özellikler eklenir, ama telefona uygun hazırlanır.

1. Ölçüt telefon Samsung A54. Hedef: ev 60, metro ve şehir 45, AVM 40 FPS; en kötü anlar 30'un altına nadiren insin.
2. Hafif model ve küçük doku kullan. Aynı eşyayı yeniden kullan, aynı malzemeyi paylaştır. Görünmeyecek kadar küçük ayrıntı ekleme.
3. Yeni gerçek zamanlı ışık, gölge ya da bütün ekrana uygulanan efekt ekleme. Lamba ışığı baştan hesaplanan ışık haritasına işlenir.
4. Görünmeyen şey çizilmez, uzaktaki canlı ve eşya her karede hesaplanmaz. Her karede yeni nesne ya da dizi üretme.
5. Çizimi ya da haritayı etkileyen işten önce ve sonra hızı ölç, telefonun Düşük, Orta ve Yüksek ayarında bak. Belirgin yavaşlatıyorsa hafiflet; hafiflemiyorsa eklemeden önce kullanıcıya sor.
6. Hız için görüntüyü ya da oynanışı gözle görülür biçimde bozacaksan önce kullanıcıya sor.
7. Bilgisayardaki hız telefonu göstermez. Kesin sonuç telefondaki rapordur: Ayarlar > Görüntü > Hız ölçümü.

## Birbirinin işini bozmamak için

1. İşe başlamadan önce: `git checkout main`, `git pull`, sonra `git checkout -b kisa-is-adi`. `main` dalına doğrudan gönderme.
2. Önce `DOSYALAR.md` dosyasından konunun dosyasını bul, yalnız işin gerektirdiği dosyalara dokun.
3. Dosyaları yeniden biçimlendirme, topluca yeniden adlandırma, taşıma ya da "toparlama" yapma. Satırlar değişirse ötekinin işiyle çakışır.
4. Yeni bir özelliği yeni bir dosyaya yaz, eski dosyaya yalnız bağlantı satırını ekle.
5. Küçük ve tek konulu gönder. Bir iş = bir dal = bir Pull Request.
6. Göndermeden önce `git fetch` ve `git merge origin/main`. Çakışma çıkarsa iki tarafın değişikliğini de koru. Emin değilsen kullanıcıya sor, ötekinin kodunu silme.
7. `git push --force` kullanma, başkasının dalını silme.

## Kod nasıl çalışıyor

- Derleme adımı yok. `yukle.js`, `kaynak/sira.json` listesindeki dosyaları sırayla birleştirip tek betik olarak çalıştırır.
- Bütün parçalar **aynı kapsamı** paylaşır. `import` ya da `export` yok, bir dosyadaki `const` ve `function` ötekilerde doğrudan görünür. Bu yüzden aynı adı iki kez kullanma, yeni bir ad vermeden önce `kaynak/` içinde ara.
- Sıra önemlidir. Dosyanın en üst düzeyinde hemen çalışan kod, yalnız kendinden önceki dosyalardaki `const`/`let` değerlerini kullanabilir. İşlevlerin içi serbesttir.
- Yeni dosya eklersen `kaynak/sira.json` içine de ekle, ilk satırına `/* KONU: ... */` yaz ve `DOSYALAR.md` tablosuna bir satır koy.
- En üst düzeyde `await` kullanılabilir (modeller böyle yüklenir), ama açılışı yavaşlatır.
- Hata yazılarındaki `oyun.js:123` konsolda gerçek dosya ve satıra çevrilir. Elle çevirmek için konsola `kaynakYeri(123)` yaz.

Sık geçen kısa adlar:

| Ad | Anlamı |
|---|---|
| `T` | Bir kare = 48 piksel |
| `S` | Kayıt (çanta, sandık, görev, ayarlar) |
| `G` | Şu anki harita: `G.cells` kareler, `G.units` canlılar, `G.kind` harita türü |
| `P` | Oyuncu |
| `at(x,y)`, `set(x,y,e)` | Karedeki şeyi okur, değiştirir |
| `IT` | Eşya listesi |
| `LIB` | 3B model kütüphanesi |
| `yap('ad', q => ...)` | Kodla model çizer: `q.k` kutu, `q.s` silindir, `q.t` küre |
| `scene('home')` | Haritaya geçer: `home`, `city`, `avm`, `metro`, `yol`, `forest`, `depo` |
| `step(dt)`, `draw()` | Her karede oyun adımı ve çizim |

Bozulmaması gerekenler:

- Eski kayıtlar açılmaya devam etmeli. Kayda yeni alan eklersen yokken de çalışsın. `SIF` sayısını artırma, bütün kayıtları sıfırlar.
- Oyun telefonda da akıcı kalmalı. Yeni ekranı 812×375 (yatay telefon) boyutunda dene.
- AVM'de tam 240 aranabilir yer var (220 iç, 20 dış), bu sayı korunur.

## Oyunla ilgili alınmış kararlar

- Hikâye, görev ve konuşma uydurma. Bunları kullanıcı yazar.
- Can: yürüyen zombi 100, koşan 70, tank 200, oyuncu ve bot oyuncular 100, muhafız 90, yağmacı 75.
- Nefes en çok 120. İtme ayrı düğme değil: yalnız çıplak elle vuruş iter.
- Mermi ayakta %16, eğilerek %28 olasılıkla bacağa gelir. Kırık yok, yalnız kanama var ve bandajla durur.
- Can %50, %30, %10 olunca oyuncunun kendi ekranı kademeli kızarır. Ekranda akan kan istenmedi.
- Zor denge: ganimet az, AK-47 nadir. Bunları istenmeden kolaylaştırma.
- Şimdilik yok: baskın, taret, çatı, otomatik nişan, oyun içi müzik. Botlar tuzak kurmaz.
- Duvar ve merdiven, arkasında biri var diye saydamlaşmaz. Oyuncuya yer belli eder.
- Banklar, saksılar, otomatlar duvara yaslı ve düzenli durur. Koridorun ortasındaki eşya eski bir barikat gibi görünmeli.
- Oyunu ya da linkini başka yerde duyurma.
- Yeni model, ses ya da resim yalnız lisansı izin veriyorsa eklenir ve `assets/lisans-*.txt` dosyasına yazılır. Başka oyunlardan dosya kopyalanmaz, telifli müzik eklenmez.

## Denemek ve göndermek

```
python -m http.server 8123
```

Tarayıcıda `http://localhost:8123`. Oyunu aç, değiştirdiğin yeri oyna, konsolda hata olmadığına bak. Oyunun sol üstündeki "Silah dene" düğmesi ve Ayarlar > Deneme hızlı denemeye yarar.

```
node araclar/kontrol.js
```

Eksik dosyayı, yazım hatasını ve iki kez kullanılmış işlev adını dosya ve satırıyla söyler. GitHub da her Pull Request'te aynı kontrolü yapar.

Sonra dalını gönder ve Pull Request aç. Açıklamaya ne değiştiğini ve neyi denediğini sade Türkçe yaz. Birleştirmeye kullanıcılar karar verir.
