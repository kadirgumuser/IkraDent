# İkraDent – Ağız ve Diş Sağlığı Polikliniği (Demo Site)

> **Not:** Bu proje bir **portfolyo/demo çalışmasıdır**. İkraDent gerçek bir klinik değildir; adres, telefon, e-posta ve hekim bilgileri hayalidir.

Saf **HTML, CSS ve vanilla JavaScript** ile hazırlanmış, çok sayfalı ve mobil uyumlu bir diş kliniği web sitesi. Framework ve build adımı gerektirmez.

![Anasayfa – masaüstü](docs/ekran-goruntuleri/anasayfa-masaustu.jpg)

| Mobil | Hizmet sayfası (Lacivert tema) |
|---|---|
| <img src="docs/ekran-goruntuleri/anasayfa-mobil.jpg" width="260" alt="Anasayfa mobil görünüm"> | <img src="docs/ekran-goruntuleri/hizmet-sayfasi-lacivert.jpg" width="520" alt="İmplant sayfası lacivert tema"> |

---

## Özellikler

- **Çok sayfalı yapı:** Anasayfa, 6 hizmet sayfası, Hekimlerimiz, Hasta Rehberi (5 yazı) ve özel 404 sayfası
- **Tema değiştirici:** Turkuaz ↔ Lacivert. Seçim `localStorage`'da saklanır ve tüm sayfalarda geçerli olur.
- **Mobil alt bar:** 900px altında "Ara" ve "Randevu Al" kısayolları
- **Menüde aktif bölüm vurgusu:** Anasayfada kaydırdıkça ilgili menü öğesi işaretlenir (scroll-spy); alt sayfalarda aktif sayfa vurgulanır.
- **Randevu formu:**
  - Doğrulama: zorunlu alanlar, Türkiye telefon formatı, geçmiş tarih engeli ve KVKK onayı
  - KVKK aydınlatma metni modalı
  - Demo modunda veri hiçbir yere gönderilmez; isteğe bağlı olarak Formspree ile gerçek gönderim yapılabilir.
- **Demo uyarıları:**
  - Sosyal medya, WhatsApp, telefon ve e-posta bağlantıları tıklanınca "Demo bağlantı" bildirimi gösterir.
  - Kapatılabilir bir demo şeridi her sayfada görünür.
- **SEO:** Sayfaya özel title, description, canonical, Open Graph ve Twitter etiketleri; `lang="tr"`; favicon
- **Performans:**
  - Fontlar siteye dahildir (woff2; Google Fonts isteği yoktur).
  - Görseller lazy loading kullanır; LCP görseli öncelikli yüklenir.
  - Görsellerde width/height tanımlıdır, böylece yükleme sırasında sayfa kaymaz.
- **Erişilebilirlik:**
  - Klavye ile gezilebilir menü ve accordion
  - `aria-*` nitelikleri
  - WCAG AA kontrastı
  - `prefers-reduced-motion` desteği

## Dosya Yapısı

```
İkraDent/
├── index.html               Anasayfa
├── hekimlerimiz.html        Hekim profilleri
├── hasta-rehberi.html       Hasta rehberi (5 yazı)
├── 404.html                 GitHub Pages için özel hata sayfası
├── hizmetler/               6 hizmet sayfası (implant, ortodonti, ...)
├── css/
│   ├── style.css            Tüm stiller (renkler :root değişkenlerinde)
│   └── fonts.css            Yerel @font-face tanımları
├── js/main.js               Tüm etkileşimler + SITE_AYARLARI
├── fonts/                   Inter & Poppins (woff2) + OFL lisansları
├── images/                  Logo, favicon, OG görseli, fotoğraflar, CREDITS.md
├── tools/
│   ├── ortak-guncelle.js    Header/footer eşitleme aracı
│   └── parcalar/            Ortak parçalar (head, header, footer, ...)
└── docs/ekran-goruntuleri/  README görselleri
```

## Nasıl Açılır?

- **En kolay yol:** `index.html` dosyasına çift tıklayın. Site tarayıcıda internet bağlantısı olmadan da çalışır.
- **Yerel sunucu ile (isteğe bağlı):** VS Code'daki "Live Server" eklentisini kullanabilir ya da şu komutu çalıştırabilirsiniz:
  ```bash
  npx serve .
  ```

## GitHub Pages'te Yayınlama

1. Projeyi bir GitHub deposuna yükleyin.
2. **Settings → Pages** bölümünde kaynak olarak `main` dalını ve kök klasörü (`/root`) seçin.
3. Adres `kullanici.github.io/depo-adi/` biçimindeyse (proje sitesi), `404.html` içindeki `GITHUB_PROJE_SITESI` değeri `true` kalmalıdır. Kendi alan adınızı ya da `kullanici.github.io` deposunu kullanıyorsanız bu değeri `false` yapın.
4. Site şu an **https://kadirgumuser.github.io/IkraDent/** adresinde yayında. Adres değişirse tüm sayfalarda bu adresi yenisiyle değiştirin. Adres şu etiketlerde geçer:
   - `canonical`
   - `og:url`
   - `og:image`
   - `twitter:image`

## Özelleştirme

### Renkler ve tema
Tüm renkler `css/style.css` dosyasının başındaki `:root` değişkenlerinde tanımlıdır. Lacivert tema aynı değişkenleri `html[data-theme="lacivert"]` bloğunda yeniden tanımlar. Tema rengini değiştirmek için iki yeri güncellemeniz gerekir:

- `css/style.css` içindeki bu bloğu düzenleyin.
- `js/main.js` içindeki `THEME_COLORS` nesnesini aynı renklerle güncelleyin. Bu değerler mobil tarayıcı çubuğunun rengini belirler.

### Site ayarları (`js/main.js` en üst)

```js
const SITE_AYARLARI = {
  demoModu: true,                 // true: sosyal/WhatsApp/tel/e-posta linkleri "Demo bağlantı" uyarısı verir
  form: {
    gercekGonderim: false,        // true: form verisi aşağıdaki adrese gönderilir
    adres: 'https://formspree.io/f/FORM_KIMLIGINIZ'
  }
};
```

**Gerçek form gönderimini açmak için:**
1. [formspree.io](https://formspree.io) adresinde ücretsiz hesap açın ve yeni bir form oluşturun.
2. Size verilen `https://formspree.io/f/xxxxxxx` adresini `adres` alanına yazın.
3. `gercekGonderim: true` yapın.
4. Gerçek bir klinik için `demoModu: false` yapın. Ardından footer'daki sosyal medya ve WhatsApp bağlantılarına gerçek adresleri yazın ve `data-demo-link` niteliklerini kaldırın.

> ⚠️ **KVKK uyarısı:** Randevu formu sağlık verisi (şikâyet, tedavi türü) içerebilir. Bu verileri yurt dışındaki üçüncü taraf bir servise (Formspree vb.) göndermeden önce bir hukuk danışmanından görüş alın. KVKK aydınlatma metnini de gerçek metinle değiştirin; sitedeki metin örnek amaçlıdır.

## Header / Footer Eşitleme Aracı

Header, footer, ikonlar, demo şeridi ve alt araçlar tüm sayfalarda ortaktır. Bu parçaları tek tek düzenlemek yerine:

1. `tools/parcalar/` içindeki ilgili dosyayı düzenleyin (örn. `header.html`).
2. Proje kökünde şu komutu çalıştırın (Node.js gerekir):
   ```bash
   node tools/ortak-guncelle.js
   ```

Araç her sayfadaki `<!-- ORTAK:X -->` … `<!-- /ORTAK:X -->` işaretleri arasını günceller. Bunu yaparken şunları kendisi düzenler:

- Göreli yolları (`../` gibi)
- Aktif menü öğesini
- Anasayfadaki `#` bağlantılarını

Komutu birden fazla kez çalıştırmak sorun çıkarmaz. Node kurulu değilse araç zorunlu değildir; sayfalar ayrıca elle de düzenlenebilir.

## İçerik Kontrolü

Tıbbi bilgi içeren tüm metinler `<!-- İÇERİK KONTROLÜ GEREKLİ -->` yorumuyla işaretlenmiştir. Gerçek kullanımdan önce bu metinler **bir diş hekimi tarafından gözden geçirilmelidir**. Metinler bilinçli olarak genel bir dille yazılmıştır: kesin süre, başarı oranı veya sonuç vaadi içermez. Site fiyat listesi, hasta yorumu ya da tedavi öncesi/sonrası fotoğrafı da içermez.

İşaretli yerleri bulmak için:
```bash
grep -rn "İÇERİK KONTROLÜ" --include=*.html .
```

## Lighthouse Sonuçları

| Sayfa | Performans | Erişilebilirlik | En İyi Uygulamalar | SEO |
|---|---|---|---|---|
| Anasayfa (mobil) | 92 | 100 | 100 | 100 |
| Hizmet / Rehber / Hekimler (mobil) | 97 | 100 | 100 | 100 |
| Tüm sayfalar (masaüstü) | 100 | 100 | 100 | 100 |

*`404.html`, `noindex` etiketi taşıdığı için SEO puanını bilinçli olarak düşük alır.*

## Lisanslar ve Kaynaklar

- **Fotoğraflar:** [Pexels](https://www.pexels.com) lisansıyla kullanılmıştır. Fotoğrafçı ve kaynak listesi için: [images/CREDITS.md](images/CREDITS.md)
- **Fontlar:** [Inter](https://rsms.me/inter/) ve [Poppins](https://fonts.google.com/specimen/Poppins), SIL Open Font License 1.1. Lisans dosyaları `fonts/` klasöründedir.
- **İkonlar:** Siteye gömülü SVG ikonlardır; harici bir kütüphane kullanılmamıştır.
