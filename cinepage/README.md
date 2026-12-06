# CinePage — Kitaplar için sinematik tanıtım videoları

Bir kitabın kapağından yola çıkıp, sayfaları açılan ve içindeki dünyayı canlandıran kısa,
dikey (9:16) tanıtım videoları üretir. Videolar kitaplara basılan bir QR kodla ya da sosyal
medyada paylaşılmak için tasarlandı.

Bütün üretim [fal.ai](https://fal.ai) üzerinden yapılır. Görseller için Nano Banana Pro,
video için Veo 3.1, seslendirme için ElevenLabs kullanılır. Birleştirme, kırpma ve ses
karıştırma bilgisayarda ffmpeg ile yapılır.

## İki yöntem

**1. Kare + video (şiir ve sakin anlatım için).** Önce kitabın üç anahtar karesi görsel olarak
üretilir ve onaylanır: kapalı kitap, açık kitabın üstünde yükselen sahne, ikinci sahne. Sonra
Veo'nun ilk kare–son kare modu kareler arasındaki hareketi üretir. Başı ve sonu bizim
karelerimiz olduğu için kapak bozulmaz, kamera kaymaz.

- `orhan_veli`: *İstanbul'u Dinliyorum*. Kâğıt pop-up dünya, Boğaz gecesi, tek anlatıcının
  okuduğu dizeler. 24 saniye.
- `babil`: kâğıt ve gümüş dünya, 18 saniye (deneme sürümü).

**2. Fragman (Percy Jackson tarzı, roman için).** Gerçek kapak, karanlık bir arka planın
ortasına dosya tarafından yerleştirilir. Bu görüntü videonun ilk ve son karesi olur, böylece
kapak harfi harfine korunur. Arada kitap açılır, kamera sayfaların içine dalar ve hikâye tam
ekran oynar.

- `babil`: 24 saniye, 3 parça (Kanton → Oxford ve sarsılan kule → yarılan kule ve kapanış).
- `katabasis`: 8 saniye.

## Kurulum

Bilgisayarında Python 3 kurulu olmalı.

```bash
python3 -m pip install --user -r requirements.txt
```

fal.ai key'ini yalnızca terminalde tanımla, **hiçbir dosyaya yazma**:

```bash
export FAL_KEY='key in tamamı'
```

Kapak görsellerini bu klasöre kitabın adıyla koy: `orhan_veli.jpg`, `babil.jpg`,
`katabasis.jpg`. Kapaklar ve üretilen videolar `.gitignore` ile repodan dışarıda tutulur.

## Komutlar

| Komut | Ne yapar | Yaklaşık maliyet |
| --- | --- | --- |
| `python3 fal_video.py kareler orhan_veli` | K1, K2, K3 karelerini üretir | 0,45 $ |
| `python3 fal_video.py kareler orhan_veli K3` | Yalnızca K3'ü yeniden üretir | 0,15 $ |
| `python3 fal_video.py kareler orhan_veli yeniden` | Üç kareyi birden yeniden üretir | 0,45 $ |
| `python3 fal_video.py video orhan_veli` | 24 sn film + tek anlatıcı | 9,7 $ |
| `python3 fal_video.py ses orhan_veli George` | Yalnızca dış sesi başka anlatıcıyla okutur | birkaç sent |
| `python3 fal_video.py fragman babil` | 24 sn fragman (3 parça) | 9,6 $ |
| `python3 fal_video.py fragman katabasis` | 8 sn fragman | 3,2 $ |

Fiyatlar fal.ai'ın Aralık 2026 fiyatlarıyla hesaplandı ve değişebilir. Bir komut yarıda
kesilirse tekrar çalıştırmak yeterli: Biten dosyalar yeniden üretilmez, para boşa gitmez.

Önerilen çalışma sırası: Önce kareleri üret ve kontrol et. Videoda ilk parça indiğinde izle,
kötü gidiyorsa `Ctrl + C` ile durdurup kalan parçalara para harcama.

## Yeni bir kitap eklemek

`fal_video.py` içinde her kitap birkaç sabitten oluşur:

- **Kare yöntemi:** Bir `*_FRAMES` listesi (dosya adı, görsel promptu, referans kareler), bir
  `*_SEGMENTS` listesi (dosya, ilk kare, son kare, video promptu) ve bir istenmeyenler listesi.
  Sonra kitabı `BOOKS` sözlüğüne ekle.
- **Fragman yöntemi:** `FRAGMAN` sözlüğüne 8 saniyelik bir prompt, istersen `FRAGMAN_UZUN`
  sözlüğüne 3 parçalı bir prompt listesi ekle.

İşe yarayan kurallar:

- Prompt başına en fazla 2.500 karakter (dosya göndermeden önce kontrol ediyor).
- Video modelleri "yapma" denen şeyi bazen tam tersine çiziyor. İstenmeyenleri promptun
  içine değil, `negative_prompt` alanına yaz.
- Kapaktaki yazıyı modele ürettirme, gerçek kapağı ilk ve son kare olarak kullan.
- Ekrandaki dizeleri ve başlıkları videoya ürettirme, kurguda yazı katmanı olarak ekle.
  Modeller Türkçe harfleri bozabiliyor.
- Kamera açısını her karede aynı tarif et (bkz. `FRAMING`), yoksa video kayar.

## Haklar

- Orhan Veli 1950'de öldü. Şiirleri FSEK'e göre 1 Ocak 2021'den beri kamu malı.
- Kapak tasarımları ve illüstrasyonlar yayınevlerine ait. Videolar herkese açık
  paylaşılmadan önce ilgili yayınevinin (Babil ve Katabasis için İthaki) izni alınmalı.
- Kullanılan fal.ai modellerinin ticari kullanım koşullarını kontrol et.

## Güvenlik

- fal.ai key'ini repoya, bir dosyaya ya da bir sohbete yazma. Yanlışlıkla paylaşıldıysa
  fal.ai panelinden silip yenisini oluştur.
- Her istek ücretlidir. Key'in sahibi olan hesabın kredisi kullanılır.
