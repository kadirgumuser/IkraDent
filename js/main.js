/* ==========================================================
   İkraDent - Ana JavaScript Dosyası (tüm sayfalarda ortak)
   İçindekiler:
   0. Demo şeridi (kapatma)
   1. Menü: kaydırınca gölge
   2. Hamburger menü (mobil)
   3. Kaydırma animasyonları (bölümlerin belirmesi)
   4. SSS accordion
   5. Randevu formu doğrulama (KVKK onayı dahil) — sadece anasayfa
   6. KVKK modal — sadece anasayfa
   7. Görsel bulunamazsa yer tutucu
   8. Footer yılı
   Not: Dosya <head> içinde "defer" ile yüklendiği için
   sayfa HTML'i hazır olduktan sonra çalışır.
   Her bölüm, ilgili öğe sayfada yoksa sessizce atlanır; böylece
   aynı dosya form olmayan sayfalarda da hatasız çalışır.
   Ek bölümler: 9. Demo bağlantı uyarısı, 10. Tema değiştirici,
   11. Menüde aktif bölüm (anasayfa)
   ========================================================== */


/* ----------------------------------------------------------
   SİTE AYARLARI — siteyi gerçek bir kliniğe uyarlarken buradan değiştirin
   ---------------------------------------------------------- */
const SITE_AYARLARI = {
  // true: sosyal medya, WhatsApp, telefon ve e-posta linklerine tıklanınca
  //       "Demo bağlantı" uyarısı gösterilir (hayali bilgiler açılmaz).
  // false: linkler normal çalışır (gerçek bilgileri yazdıktan sonra).
  demoModu: true,

  form: {
    // false: form hiçbir yere gönderilmez, sadece başarı mesajı gösterilir (DEMO).
    // true:  form aşağıdaki adrese gerçekten gönderilir.
    gercekGonderim: false,
    // Formspree (https://formspree.io) ücretsiz hesap → yeni form → size verilen adres.
    // Örn: 'https://formspree.io/f/abcdwxyz'. Kurulum adımları README.md'de.
    adres: 'https://formspree.io/f/FORM_KIMLIGINIZ'
  }
};


/* ----------------------------------------------------------
   0. DEMO ŞERİDİ
   × butonuna basınca şerit gizlenir ve tarayıcı oturumu boyunca
   (sekme/pencere kapanana kadar) diğer sayfalarda da gizli kalır.
   ---------------------------------------------------------- */
const demoBannerClose = document.getElementById('demoBannerClose');

if (demoBannerClose) {
  demoBannerClose.addEventListener('click', function () {
    document.documentElement.classList.add('demo-closed');
    try { sessionStorage.setItem('demoBannerClosed', '1'); } catch (e) { /* gizli modda depolama kapalı olabilir */ }
  });
}


/* ----------------------------------------------------------
   1. MENÜ: KAYDIRINCA GÖLGE
   Sayfa biraz aşağı kaydırılınca header'a "scrolled" sınıfı eklenir.
   ---------------------------------------------------------- */
const header = document.getElementById('header');

function updateHeaderShadow() {
  header.classList.toggle('scrolled', window.scrollY > 10);
}

if (header) {
  window.addEventListener('scroll', updateHeaderShadow, { passive: true });
  updateHeaderShadow(); // Sayfa ortadan açılırsa da doğru görünsün
}


/* ----------------------------------------------------------
   2. HAMBURGER MENÜ (MOBİL)
   Butona basınca menü açılır/kapanır.
   Bir linke tıklanınca veya menü dışına tıklanınca kapanır.
   ---------------------------------------------------------- */
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

function setMenu(isOpen) {
  nav.classList.toggle('open', isOpen);
  hamburger.classList.toggle('active', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
  hamburger.setAttribute('aria-label', isOpen ? 'Menüyü kapat' : 'Menüyü aç');
}

if (hamburger && nav) {
  hamburger.addEventListener('click', function () {
    setMenu(!nav.classList.contains('open'));
  });

  // Menüdeki herhangi bir linke tıklanınca menüyü kapat
  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      setMenu(false);
    });
  });

  // Menü dışına tıklanınca kapat
  document.addEventListener('click', function (event) {
    if (nav.classList.contains('open') && !header.contains(event.target)) {
      setMenu(false);
    }
  });

  // Esc tuşu ile kapat
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') setMenu(false);
  });
}


/* ----------------------------------------------------------
   3. KAYDIRMA ANİMASYONLARI
   IntersectionObserver, bir öğenin ekrana girip girmediğini izler.
   Ekrana giren ".reveal" öğesine "visible" sınıfı eklenir (CSS'te animasyon).
   Animasyon bitince sınıflar kaldırılır; böylece kartların
   hover efektleri normal şekilde çalışmaya devam eder.
   ---------------------------------------------------------- */
const revealItems = document.querySelectorAll('.reveal');

function finishReveal(element) {
  element.classList.remove('reveal', 'visible');
  element.style.transitionDelay = ''; // Gecikme hover efektlerini yavaşlatmasın
}

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;

      const element = entry.target;
      element.classList.add('visible');
      observer.unobserve(element); // Her öğe sadece bir kez animasyon yapar

      // Animasyon bitince (veya en geç 1 sn sonra) temizle
      element.addEventListener('transitionend', function () { finishReveal(element); }, { once: true });
      setTimeout(function () { finishReveal(element); }, 1000);
    });
  }, {
    threshold: 0.12,                 // Öğenin %12'si görününce tetikle
    rootMargin: '0px 0px -40px 0px'  // Ekranın altına biraz yaklaşınca
  });

  // Aynı satırdaki kartlar sırayla belirsin diye küçük gecikme ver
  revealItems.forEach(function (item) {
    const siblings = Array.from(item.parentElement.children).filter(function (el) {
      return el.classList.contains('reveal');
    });
    const index = siblings.indexOf(item);
    if (siblings.length > 2 && index > 0) {
      item.style.transitionDelay = (index % 3) * 0.12 + 's';
    }
    observer.observe(item);
  });
} else {
  // Çok eski tarayıcılar: animasyonsuz göster
  revealItems.forEach(finishReveal);
}


/* ----------------------------------------------------------
   4. SSS ACCORDION
   Bir soruya tıklayınca cevabı açılır; açık olan diğer soru kapanır.
   max-height değeri, cevabın gerçek yüksekliğine (scrollHeight) ayarlanır.
   ---------------------------------------------------------- */
const accordionItems = document.querySelectorAll('.accordion-item');

function closeItem(item) {
  item.classList.remove('active');
  item.querySelector('.accordion-button').setAttribute('aria-expanded', 'false');
  item.querySelector('.accordion-panel').style.maxHeight = null;
}

function openItem(item) {
  const panel = item.querySelector('.accordion-panel');
  item.classList.add('active');
  item.querySelector('.accordion-button').setAttribute('aria-expanded', 'true');
  panel.style.maxHeight = panel.scrollHeight + 'px';
}

accordionItems.forEach(function (item) {
  item.querySelector('.accordion-button').addEventListener('click', function () {
    const isOpen = item.classList.contains('active');

    // Önce hepsini kapat
    accordionItems.forEach(closeItem);

    // Tıklanan kapalıysa aç (açıksa kapalı kalır)
    if (!isOpen) openItem(item);
  });
});

// Pencere boyutu değişince açık panelin yüksekliğini güncelle
window.addEventListener('resize', function () {
  const active = document.querySelector('.accordion-item.active');
  if (active) openItem(active);
});


/* ----------------------------------------------------------
   5. RANDEVU FORMU DOĞRULAMA (sadece anasayfada var)
   Form gerçek bir sunucuya GÖNDERİLMEZ.
   Alanlar kontrol edilir; hepsi geçerliyse başarı mesajı gösterilir.
   ---------------------------------------------------------- */
const form = document.getElementById('appointmentForm');

// Bugünün tarihini "YYYY-AA-GG" biçiminde döndürür (yerel saatle)
function todayString() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

/* Telefon kontrolü:
   - Boşluk, tire, parantez serbest: "0532 000 00 00", "(0216) 000-00-00"
   - +90 ile başlayabilir
   - Baştaki 0 hariç 10 haneli olmalı ve 0 ile başlamamalı */
function isValidPhone(value) {
  let digits = value.replace(/[\s\-()]/g, '');
  if (!/^\+?\d+$/.test(digits)) return false;   // Harf vb. içermesin
  digits = digits.replace(/^\+/, '');
  if (digits.startsWith('90') && digits.length === 12) digits = digits.slice(2);
  if (digits.startsWith('0')) digits = digits.slice(1);
  return /^[1-9]\d{9}$/.test(digits);
}

/* Her alan için kural: değer geçersizse hata mesajı döndürür,
   geçerliyse boş metin ("") döndürür. */
const rules = {
  name: function (value) {
    if (!value) return 'Lütfen adınızı ve soyadınızı yazın.';
    if (value.length < 3) return 'Ad soyad en az 3 karakter olmalıdır.';
    return '';
  },
  phone: function (value) {
    if (!value) return 'Lütfen telefon numaranızı yazın.';
    if (!isValidPhone(value)) return 'Geçerli bir telefon numarası girin (örn. 0532 000 00 00).';
    return '';
  },
  date: function (value) {
    if (!value) return 'Lütfen bir tarih seçin.';
    if (value < todayString()) return 'Geçmiş bir tarih seçilemez.';
    return '';
  },
  service: function (value) {
    if (!value) return 'Lütfen bir hizmet seçin.';
    return '';
  },
  message: function (value) {
    if (!value) return 'Lütfen kısa bir mesaj yazın.';
    return '';
  },
  // Onay kutusu: value burada true/false (işaretli mi?)
  kvkk: function (checked) {
    if (!checked) return 'Devam etmek için KVKK Aydınlatma Metni\'ni onaylamanız gerekir.';
    return '';
  }
};

// Alanın değerini döndürür: onay kutusu için işaretli mi, diğerleri için yazı
function getValue(field) {
  return field.type === 'checkbox' ? field.checked : field.value.trim();
}

// Tek bir alanı kontrol eder, hatayı ekrana yazar, sonucu döndürür
function validateField(field) {
  const message = rules[field.name](getValue(field));
  const group = field.closest('.form-group');
  group.classList.toggle('invalid', message !== '');
  group.querySelector('.error-msg').textContent = message;
  field.setAttribute('aria-invalid', String(message !== ''));
  return message === '';
}

if (form) {
  const successBox = document.getElementById('formSuccess');

  // Takvimde geçmiş günler seçilemesin
  document.getElementById('date').min = todayString();

  /* Hizmet sayfasından gelindiyse hizmeti önceden seç.
     Örn. hizmetler/implant.html'deki "Randevu Al" → index.html?hizmet=implant#iletisim */
  const selectedService = new URLSearchParams(window.location.search).get('hizmet');
  const serviceSelect = form.elements.service;
  if (selectedService && serviceSelect.querySelector('option[value="' + selectedService + '"]')) {
    serviceSelect.value = selectedService;
  }

  const fields = Object.keys(rules).map(function (name) {
    return form.elements[name];
  });

  // Kullanıcı hatalı alanı düzeltirken hata anında kaybolsun
  fields.forEach(function (field) {
    const usesChange = field.tagName === 'SELECT' || field.type === 'date' || field.type === 'checkbox';
    field.addEventListener(usesChange ? 'change' : 'input', function () {
      if (field.closest('.form-group').classList.contains('invalid')) {
        validateField(field);
      }
    });
    // Alandan çıkınca (dolu ise) kontrol et — onay kutusu hariç
    if (field.type === 'checkbox') return;
    field.addEventListener('blur', function () {
      if (field.value.trim() !== '') validateField(field);
    });
  });

  const errorBox = document.getElementById('formError');
  const submitButton = form.querySelector('button[type="submit"]');

  // Başarı mesajını göster, formu temizle
  function showSuccess() {
    form.reset();
    successBox.hidden = false;
    // 6 saniye sonra mesajı gizle
    clearTimeout(form.successTimer);
    form.successTimer = setTimeout(function () {
      successBox.hidden = true;
    }, 6000);
  }

  /* Gerçek gönderim (SITE_AYARLARI.form.gercekGonderim = true ise).
     fetch ile Formspree'ye JSON gönderilir; sayfa yenilenmez. */
  function sendForm() {
    const data = {
      'Ad Soyad': form.elements.name.value.trim(),
      'Telefon': form.elements.phone.value.trim(),
      'Tarih': form.elements.date.value,
      'Hizmet': form.elements.service.options[form.elements.service.selectedIndex].text,
      'Mesaj': form.elements.message.value.trim(),
      'KVKK onayı': 'Evet'
    };

    submitButton.disabled = true;
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Gönderiliyor...';

    fetch(SITE_AYARLARI.form.adres, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    })
      .then(function (response) {
        if (!response.ok) throw new Error('Sunucu hatası: ' + response.status);
        showSuccess();
      })
      .catch(function () {
        errorBox.hidden = false;
      })
      .finally(function () {
        submitButton.disabled = false;
        submitButton.textContent = originalText;
      });
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault(); // Sayfanın yenilenmesini engelle
    successBox.hidden = true;
    errorBox.hidden = true;

    // Tüm alanları kontrol et (every yerine map: hepsinin hatası görünsün)
    const results = fields.map(validateField);
    const allValid = results.every(Boolean);

    if (!allValid) {
      // İlk hatalı alana odaklan
      fields[results.indexOf(false)].focus();
      return;
    }

    if (SITE_AYARLARI.form.gercekGonderim) {
      sendForm();       // Gerçek gönderim
    } else {
      showSuccess();    // DEMO: hiçbir yere gönderilmez
    }
  });
}


/* ----------------------------------------------------------
   6. KVKK MODAL (sadece anasayfada var)
   "KVKK Aydınlatma Metni" linkine tıklanınca <dialog> açılır.
   "Okudum, onaylıyorum" butonu onay kutusunu da işaretler.
   Esc tuşu ve arka plana tıklama modalı kapatır.
   ---------------------------------------------------------- */
const kvkkModal = document.getElementById('kvkkModal');

if (kvkkModal) {
  const kvkkCheckbox = document.getElementById('kvkk');

  const openKvkk = function () {
    if (typeof kvkkModal.showModal === 'function') {
      kvkkModal.showModal();
    } else {
      kvkkModal.setAttribute('open', ''); // <dialog> desteklemeyen eski tarayıcılar
    }
    kvkkModal.querySelector('.modal-body').scrollTop = 0;
  };

  const closeKvkk = function () {
    if (typeof kvkkModal.close === 'function') {
      kvkkModal.close();
    } else {
      kvkkModal.removeAttribute('open');
    }
  };

  document.getElementById('kvkkOpen').addEventListener('click', openKvkk);
  document.getElementById('kvkkClose').addEventListener('click', closeKvkk);
  document.getElementById('kvkkCancel').addEventListener('click', closeKvkk);

  document.getElementById('kvkkAccept').addEventListener('click', function () {
    kvkkCheckbox.checked = true;
    validateField(kvkkCheckbox); // Varsa hata mesajını kaldır
    closeKvkk();
  });

  // Karartılmış arka plana tıklanınca kapat
  // (modalın içi tamamen içerikle dolu olduğu için hedef "dialog"un kendisiyse arka plandır)
  kvkkModal.addEventListener('click', function (event) {
    if (event.target === kvkkModal) closeKvkk();
  });
}


/* ----------------------------------------------------------
   7. GÖRSEL BULUNAMAZSA YER TUTUCU
   images/ klasörüne henüz görsel koyulmadıysa bozuk resim ikonu
   yerine dosya adını ve önerilen boyutu gösteren kutu görünür.
   ---------------------------------------------------------- */
document.querySelectorAll('.media-frame img').forEach(function (img) {
  function markMissing() {
    img.classList.add('is-missing');
  }
  // Script çalışmadan önce yükleme zaten başarısız olduysa
  if (img.complete && img.naturalWidth === 0) {
    markMissing();
  } else {
    img.addEventListener('error', markMissing);
  }
});


/* ----------------------------------------------------------
   8. FOOTER YILI
   Telif satırındaki yıl otomatik güncellenir.
   ---------------------------------------------------------- */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();


/* ----------------------------------------------------------
   9. DEMO BAĞLANTI UYARISI
   Demo modunda; sosyal medya, WhatsApp (data-demo-link),
   telefon (tel:) ve e-posta (mailto:) linkleri hayali bilgilere
   gideceği için açılmaz, altta kısa bir uyarı gösterilir.
   ---------------------------------------------------------- */
let toastTimer;

function showToast(message) {
  let toast = document.getElementById('toast');
  // Bildirim kutusu ilk kullanımda oluşturulur
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#icon-alert"></use></svg><span></span>';
    document.body.appendChild(toast);
  }
  toast.querySelector('span').textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove('show');
  }, 3500);
}

if (SITE_AYARLARI.demoModu) {
  document.addEventListener('click', function (event) {
    const link = event.target.closest('[data-demo-link], a[href^="tel:"], a[href^="mailto:"]');
    if (!link) return;
    event.preventDefault();
    showToast('Demo bağlantı: Bu site bir portfolyo çalışmasıdır, bu bağlantı aktif değildir.');
  });
}


/* ----------------------------------------------------------
   10. TEMA DEĞİŞTİRİCİ (Turkuaz ↔ Lacivert)
   Seçilen tema <html data-theme="..."> olarak uygulanır ve
   localStorage'da saklanır; diğer sayfalarda ve sonraki ziyarette
   <head>'deki küçük script onu sayfa çizilmeden önce uygular.
   Renk değerleri css/style.css içindeki "1b. LACİVERT TEMA" bölümünde.
   ---------------------------------------------------------- */
const THEME_COLORS = { turkuaz: '#0f766e', lacivert: '#1d4ed8' }; // adres çubuğu rengi
const themeButtons = document.querySelectorAll('.theme-option');

function applyTheme(theme) {
  if (theme === 'lacivert') {
    document.documentElement.setAttribute('data-theme', 'lacivert');
  } else {
    document.documentElement.removeAttribute('data-theme');
    theme = 'turkuaz';
  }
  themeButtons.forEach(function (button) {
    button.setAttribute('aria-pressed', String(button.dataset.themeValue === theme));
  });
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', THEME_COLORS[theme]);
  return theme;
}

// Sayfa açılınca mevcut temayı butonlara yansıt
applyTheme(document.documentElement.getAttribute('data-theme') || 'turkuaz');

themeButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    const theme = applyTheme(button.dataset.themeValue);
    try { localStorage.setItem('ikradentTema', theme); } catch (e) { /* depolama kapalı olabilir */ }
  });
});


/* ----------------------------------------------------------
   11. MENÜDE AKTİF BÖLÜM (sadece anasayfa)
   Kaydırırken ekranın ortasındaki bölüm hangisiyse menüdeki
   karşılığı (data-spy="bölüm-id") vurgulanır.
   ---------------------------------------------------------- */
const spyLinks = document.querySelectorAll('.nav-link[data-spy]');
const isHomePage = document.getElementById('anasayfa') && document.getElementById('appointmentForm');

if (isHomePage && spyLinks.length && 'IntersectionObserver' in window) {
  const linkFor = {};
  spyLinks.forEach(function (link) { linkFor[link.dataset.spy] = link; });

  const setActive = function (id) {
    spyLinks.forEach(function (link) {
      link.classList.toggle('active', link.dataset.spy === id);
    });
  };

  // Ekranın ortasındaki ince bir şerit ile kesişen bölüm "aktif" sayılır
  const spyObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) setActive(linkFor[entry.target.id] ? entry.target.id : null);
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  document.querySelectorAll('main section[id]').forEach(function (section) {
    spyObserver.observe(section);
  });
}
