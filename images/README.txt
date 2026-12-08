images/ klasörü
================
- logo.svg    : Tam logo (ikon + "İkraDent" yazısı). Sosyal medya, kartvizit vb. için kullanılabilir.
- favicon.svg : Tarayıcı sekmesindeki küçük ikon.
- apple-touch-icon.png : iPhone/iPad "Ana Ekrana Ekle" ikonu (180x180).
- og-image.png : WhatsApp/sosyal medyada link paylaşılınca çıkan önizleme görseli (1200x630).

İleride gerçek fotoğraflar (klinik içi, hekim fotoğrafları) eklenecekse buraya koyun
ve index.html içinde ilgili <div class="avatar"> alanlarını <img src="images/..."> ile değiştirin.
Not: Sayfadaki ikonlar index.html'in başındaki SVG "sprite" içinde tanımlıdır, ayrı dosya gerektirmez.

FOTOĞRAFLAR (şu an Pexels'ten indirilmiş görseller kullanılıyor; kaynak ve
fotoğrafçı bilgileri CREDITS.md dosyasında. Bir görseli değiştirirseniz
CREDITS.md'yi de güncelleyin.)
---------------------------------------------------------
Dosya adları birebir aynı olmalı (küçük harf, Türkçe karakter yok):
- hero.jpg       : 1000 x 1250 px (dikey, 4:5)  - Ana sayfa üstündeki büyük görsel
- hakkimizda.jpg : 1200 x  900 px (yatay, 4:3)  - Hakkımızda bölümündeki görsel
Farklı boyutta görsel koyarsanız da çalışır; kutuya sığacak şekilde ortadan kırpılır.
Her biri ideal olarak 300 KB'ın altında olsun (sıkıştırma için: squoosh.app).
Görsel yokken sayfada dosya adını ve boyutu gösteren turkuaz bir yer tutucu görünür.

HİZMET SAYFASI GÖRSELLERİ (images/hizmetler/ klasörüne)
-------------------------------------------------------
Hepsi 1200 x 900 px (yatay, 4:3):
- hizmetler/implant.jpg
- hizmetler/ortodonti.jpg
- hizmetler/dis-beyazlatma.jpg
- hizmetler/kanal-tedavisi.jpg
- hizmetler/cocuk-dis-hekimligi.jpg
- hizmetler/estetik-dis-hekimligi.jpg
