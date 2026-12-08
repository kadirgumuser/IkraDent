/* ==========================================================
   ORTAK PARÇA GÜNCELLEME ARACI
   ----------------------------------------------------------
   Ne işe yarar?
   Header, footer, ikonlar, demo şeridi gibi TÜM sayfalarda aynı olan
   blokları tek yerden (tools/parcalar/ klasörü) yönetmenizi sağlar.

   Nasıl kullanılır?
   1. tools/parcalar/ içindeki ilgili .html dosyasını düzenleyin
      (örn. menüye link eklemek için header.html).
   2. Proje klasöründe terminale şunu yazın:
        node tools/ortak-guncelle.js
   3. Araç, tüm sayfalardaki <!-- ORTAK:XXX --> ... <!-- /ORTAK:XXX -->
      işaretleri arasını günceller. Sayfaya özel içeriğe dokunmaz.

   Gereksinim: Node.js (https://nodejs.org). Site çalışmak için Node'a
   İHTİYAÇ DUYMAZ; bu araç sadece düzenleme kolaylığı içindir.

   Parçalardaki yer tutucular:
   {{KOK}}               → sayfanın kök klasöre göre yolu ('' veya '../')
   {{AKTIF:anahtar}}     → bulunulan sayfa bu anahtarsa ' active" aria-current="page'
   {{AKTIF-HIZMET:slug}} → bulunulan hizmet sayfası bu ise ' class="active" aria-current="page"'
   ========================================================== */

const fs = require('fs');
const path = require('path');

const KOK_KLASOR = path.join(__dirname, '..');
const PARCA_KLASOR = path.join(__dirname, 'parcalar');

// İşaret adı → parça dosyası
const BLOKLAR = {
  HEAD: 'head.html',
  IKONLAR: 'ikonlar.html',
  'DEMO-SERIT': 'demo-serit.html',
  HEADER: 'header.html',
  FOOTER: 'footer.html',
  'ALT-ARACLAR': 'alt-araclar.html'
};

// Proje içindeki tüm .html sayfalarını bul (tools ve node_modules hariç).
// Göreli yol, gezinirken biriktirilir (path.relative kullanılmaz; klasör adında
// "İ" gibi harfler farklı Unicode biçimlerinde gelirse yanlış sonuç verebiliyor).
function sayfalariBul(klasor, goreliKlasor = '', sonuc = []) {
  for (const ad of fs.readdirSync(klasor)) {
    if (ad === 'tools' || ad === 'node_modules' || ad.startsWith('.')) continue;
    const tam = path.join(klasor, ad);
    const goreli = goreliKlasor ? goreliKlasor + '/' + ad : ad;
    if (fs.statSync(tam).isDirectory()) sayfalariBul(tam, goreli, sonuc);
    else if (ad.endsWith('.html')) sonuc.push({ tam, goreli });
  }
  return sonuc;
}

// Sayfanın türünü (menüde hangisi aktif olacak) yolundan belirle
function sayfaBilgisi(goreliYol) {
  const derinlik = goreliYol.split('/').length - 1;
  const bilgi = { kok: '../'.repeat(derinlik), aktif: null, hizmet: null, anasayfa: false };
  if (goreliYol === 'index.html') { bilgi.aktif = 'anasayfa'; bilgi.anasayfa = true; }
  else if (goreliYol === 'hasta-rehberi.html') bilgi.aktif = 'rehber';
  else if (goreliYol === 'hekimlerimiz.html') bilgi.aktif = 'hekimler';
  else if (goreliYol.startsWith('hizmetler/')) {
    bilgi.aktif = 'hizmetler';
    bilgi.hizmet = path.basename(goreliYol, '.html');
  }
  return bilgi;
}

// Parçadaki yer tutucuları sayfaya göre doldur
function doldur(sablon, bilgi) {
  let html = sablon
    .replace(/\{\{KOK\}\}/g, bilgi.kok)
    .replace(/\{\{AKTIF:([\w-]+)\}\}/g, (_, k) => (k === bilgi.aktif ? ' active" aria-current="page' : ''))
    .replace(/\{\{AKTIF-HIZMET:([\w-]+)\}\}/g, (_, s) => (s === bilgi.hizmet ? ' class="active" aria-current="page"' : ''));

  // Anasayfada kendi bölümlerine giden linkler sayfayı yeniden yüklemesin
  if (bilgi.anasayfa) {
    html = html
      .replace(/href="index\.html#/g, 'href="#')
      .replace(/href="index\.html"/g, 'href="#anasayfa"');
  }
  return html.replace(/\s+$/, '');
}

const parcalar = {};
for (const [ad, dosya] of Object.entries(BLOKLAR)) {
  parcalar[ad] = fs.readFileSync(path.join(PARCA_KLASOR, dosya), 'utf8');
}

let toplam = 0;
for (const { tam: tamYol, goreli } of sayfalariBul(KOK_KLASOR)) {
  const bilgi = sayfaBilgisi(goreli);
  let html = fs.readFileSync(tamYol, 'utf8');
  const guncellenen = [];

  for (const ad of Object.keys(BLOKLAR)) {
    const desen = new RegExp(`(<!-- ORTAK:${ad} -->)[\\s\\S]*?(\\s*<!-- /ORTAK:${ad} -->)`);
    if (!desen.test(html)) continue;
    // replace'e fonksiyon veriyoruz ki parçadaki "$" karakterleri özel anlam taşımasın
    html = html.replace(desen, (_, bas, son) => `${bas}\n${doldur(parcalar[ad], bilgi)}\n  ${son.trim()}`);
    guncellenen.push(ad);
  }

  if (guncellenen.length) {
    fs.writeFileSync(tamYol, html);
    toplam++;
    console.log(`✔ ${goreli.padEnd(38)} ${guncellenen.join(', ')}`);
  } else {
    console.log(`– ${goreli.padEnd(38)} (ORTAK işareti yok, atlandı)`);
  }
}
console.log(`\n${toplam} sayfa güncellendi.`);
