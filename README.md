# Cep(hane)

*Cebindeki kitaplık, etrafındaki halka.*

**Atatürk'ün okuduğu kitapları, onun altını çizdiği satırlarla birlikte bir okuma halkasında okuyan mobil web uygulaması.**

🔗 **Canlı uygulama:** https://edatici25-sanat.github.io/cephane/
📱 Telefona uygulama olarak yüklenebilir (PWA). Ayrıntı için aşağıdaki *Kullanım* bölümüne bakın.

İSTİKLAL'26 · *Topluluk • Toplum • Toplanmak* · Proje Geliştiren Katılımcı başvurusu

<p>
<img src="docs/2-ana-sayfa.png" width="200" alt="Ana sayfa">
<img src="docs/4-ataturk-notu.png" width="200" alt="Atatürk'ün altını çizdiği satır">
<img src="docs/8-halka.png" width="200" alt="Okuma halkası">
</p>

---

## İçindekiler
1. [Projenin amacı](#1-projenin-amacı)
2. [Çalışma mantığı](#2-çalışma-mantığı)
3. [Kullanılan teknolojiler](#3-kullanılan-teknolojiler)
4. [Kurulum](#4-kurulum)
5. [Kullanım](#5-kullanım)
6. [Ekran görüntüleri](#6-ekran-görüntüleri)
7. [Güvenlik ve gizlilik](#7-güvenlik-ve-gizlilik)
8. [Kaynaklar ve telif](#8-kaynaklar-ve-telif)
9. [Sınırlamalar ve yol haritası](#9-sınırlamalar-ve-yol-haritası)

---

## 1. Projenin amacı

### Problem
Atatürk okuduğu kitapların pek çok satırının altını çizmiş, kenarlarına işaretler koymuştur. Anıtkabir Derneği bu sayfaları **"Atatürk'ün Okuduğu Kitaplar"** adıyla 24 cilt olarak yayımladı (2001) ve dijital erişime açtı. Ama bu değerli arşiv büyük PDF'lerin içinde, tek başına okunan, üzerine konuşulmayan bir kaynak olarak kalıyor.

Öte yandan okumak çoğu zaman yalnız yapılan bir iş. Kitap kulüpleri ve okuma halkaları ise insanları bir araya getirmenin en eski yollarından biri.

### Çözüm
**Cep(hane)** bu arşivi bir **okuma halkasına** dönüştürür:

- Kitabın gerçek sayfasını okursun, **Atatürk'ün altını çizdiği satırlar kırmızıyla** görünür.
- Sen de altını çizersin. Atatürk'le aynı satırı çizersen uygulama bunu sana söyler.
- Satırlar hakkında yorum yazarsın, **herkes görür** ve beğenir.
- İlindeki okuma halkalarına katılır ya da kendi halkanı kurarsın, arkadaşlarını davet eder, **buluşmaya gidersin**.

Adı da buradan geliyor: **cep**teki kitaplık, **hane**ni (çevreni) büyüten halka. *Cephane* ise eski anlamıyla bilgi deposu.

### Tema ile bağlantısı

| Tema | Uygulamada |
|---|---|
| **Topluluk** | Okuma halkaları: gerçek üyeler, ortak yorumlar, en çok beğenilen satırlar |
| **Toplum** | Okunan metinler yurttaşlık ve toplum üzerine: *"Başkalarına dayanmaklığımız"*, *"bütün derslerin hayat ve cemiyet mihveri etrafında… toplu olarak tedrisi"*, *"Türkiyede hâkimiyet mutlak surette milletindir"* |
| **Toplanmak** | Her halkanın gerçek bir buluşma yeri, günü ve tarihi var (huzurevi, muhtarlık, kütüphane…). "Katılıyorum" diyenler herkesin ekranında görünür, davet linkiyle yeni üyeler katılır |

---

## 2. Çalışma mantığı

```
           ┌──────────────────────────── Kullanıcı ────────────────────────────┐
           │                                                                     │
     Okuma ekranı                     Okuma halkası                         Profil
   (kitap + Atatürk'ün               (üyeler, buluşma,                  (görünüm, gizlilik,
     işaretleri)                       davet linki)                       okuma özeti)
           │                                 │                                   │
           ▼                                 ▼                                   ▼
   Yorumlar ─────────────► Firebase Firestore ◄───────────── Halkalar, üyeler, gelenler
   (herkese açık,          (canlı dinleme: biri yazınca            (herkes sadece kendini
    canlı güncellenir)      herkesin ekranı güncellenir)            ekleyip çıkarabilir)
           ▲
   Hesap (e-posta veya Google) ─► Firebase Authentication
```

### Kitaplar ve Atatürk'ün işaretleri
- Kitap metinleri **cümle cümle** tutulur. Her cümlenin kimliği `blok-cümle` biçimindedir (örn. `3-0`).
- Atatürk'ün altını çizdiği cümleler ve kenar çizgileri bu kimliklerle işaretlenir.
- Her cümlenin **orijinal yazımı** (1930'lar Türkçesi) ve **günümüz Türkçesi** vardır, kullanıcı ikisi arasında geçiş yapar.
- Yorumlar ve altı çizilen satırlar **kitap kitap** ayrılır.

### Katmanlar
Okuma ekranında üç katman açılıp kapanır:
- **Ata'nın:** Atatürk'ün altını çizdiği satırlar (kırmızı çizgi) ve kenar işaretleri
- **Topluluk:** En çok beğenilen satırlar (sarı tonlar; ne kadar beğenildiyse o kadar koyu) ve öne çıkan yorumlar
- **Benim:** Senin altını çizdiklerin (mavi) ve senin yorumların

### Halkalar
- Her halka Firestore'da bir belgedir: adı, ili, buluşma yeri, günü, saati, kitabı, üyeleri ve buluşmaya gelenler.
- Uygulama, kullanıcının üye olduğu halkaları **canlı dinler** (`onSnapshot`). Biri katılınca ya da "Katılıyorum" deyince herkesin ekranı sayfa yenilenmeden güncellenir.
- **Davet linki** (`?halka=Halkanın Adı`): Linki açan kişi hesap oluşturduğunda ya da giriş yaptığında otomatik olarak o halkaya katılır.
- İldeki hazır halkalar (huzurevi, üniversite, lise, mahalle, köy kütüphaneleri) ilk kişi katıldığında oluşturulur.

### Ekranlar
Tek sayfalık uygulamadır. `giris`, `lib` (ana sayfa), `kitaplar`, `halka`, `profil` ve `read` (okuma) ekranları `go()` fonksiyonuyla değişir.

---

## 3. Kullanılan teknolojiler

| Katman | Teknoloji | Ne için |
|---|---|---|
| Ön yüz | **HTML, CSS, JavaScript** (çerçevesiz, tek dosya) | Bütün arayüz ve uygulama mantığı |
| Kimlik | **Firebase Authentication** | E-posta/şifre ve Google ile giriş, e-posta doğrulama, şifre yenileme |
| Veritabanı | **Firebase Cloud Firestore** | Profiller, paylaşılan yorumlar, halkalar; canlı güncelleme |
| Güvenlik | **Firestore Security Rules** | Kim neyi okuyup yazabilir (bkz. bölüm 7) |
| Yerel kayıt | **localStorage** | Altını çizdiklerin, beğeniler, kaldığın yer, görünüm ayarları |
| Mobil | **PWA** (`manifest.json` + service worker) | Ana ekrana yükleme, tam ekran açılma, internetsiz son sürüm |
| Yayın | **GitHub Pages** | Her commit'te otomatik güncellenen canlı site |
| Yazı tipleri | Google Fonts: Lora, Inter, Caveat, Courier Prime, Dancing Script | Okuma ekranında 6 yazı tipi seçeneği |

**Dosyalar**
```
index.html            → uygulamanın tamamı (HTML + CSS + JavaScript)
manifest.json         → PWA kimlik kartı (ad, renk, simgeler)
sw.js                 → service worker: önce internetten dener, yoksa son kopyayı açar
ata.png               → başlıklardaki soluk Atatürk portresi
icon-192.png, icon-512.png, apple-touch-icon.png → ana ekran simgeleri
docs/                 → README ekran görüntüleri
```

---

## 4. Kurulum

Uygulama canlı olarak yayında, kurulum gerekmez: **https://edatici25-sanat.github.io/cephane/**

Kendi bilgisayarında çalıştırmak istersen:

1. Depoyu indir:
   ```bash
   git clone https://github.com/edatici25-sanat/cephane.git
   ```
2. Klasörü **VS Code**'da aç ve **Live Server** eklentisini kur.
3. `index.html`'e sağ tıkla → **Open with Live Server**.
4. Tarayıcıda `http://localhost:5500` adresini kullan.
   - Dosyayı çift tıklayarak açınca (`file://`) Firebase girişi çalışmaz.
   - `127.0.0.1` yerine `localhost` kullan; Firebase'de izinli adres `localhost`.

**Kendi Firebase projenle çalıştırmak için**
1. [Firebase Console](https://console.firebase.google.com)'da yeni proje oluştur, bir **Web uygulaması** ekle.
2. **Authentication → Sign-in method**'dan **E-posta/Şifre** ve **Google** girişlerini aç.
3. **Firestore Database** oluştur, **Rules** sekmesine bölüm 7'deki kuralları yapıştır.
4. `index.html` içindeki `firebaseConfig` bloğunu kendi projenin bilgileriyle değiştir.
5. **Authentication → Settings → Authorized domains**'e kendi alan adını ekle (örn. GitHub Pages adresin).

---

## 5. Kullanım

### Jüri için 2 dakikalık tur
1. **Canlı uygulamayı aç** ve **Google ile devam et**'e bas. Sadece ilini seçmen yeterli.
   > Yorum yazmak için doğrulanmış e-posta gerekir (spam'e karşı). Google hesapları zaten doğrulanmış sayıldığı için **Google ile girerseniz hemen yorum yazabilirsiniz.** E-posta ile kayıt olursanız gelen doğrulama linkine tıklamanız gerekir. Hesapsız denemek için **misafir olarak göz at** da var.
2. **Ana sayfa → Kaldığın yerden devam et** ile kitabı aç.
3. **"Başkalarına dayanmaklığımız."** satırına dokun: Atatürk'ün bu satırın altını çizdiğini gör. **Altını çiz**'e bas: *"Atatürk de bu satırın altını çizmiş!"*
4. **Günümüz Türkçesi**'ne geç, aynı sayfayı bugünün diliyle oku.
5. **Kitaplar** sekmesinden ikinci kitabı, *İlkmektep Müfredat Programı (1930)*, aç. Atatürk'ün "hayat ve cemiyet" ile "hâkimiyet milletindir" satırlarını gör.
6. **Halka** sekmesinde ilindeki bir halkaya **Katıl**, sonra **Katılıyorum**'a bas.
7. **Kendi halkanı kur** ve davet linkini başka bir tarayıcıda ya da gizli pencerede aç: ikinci hesap **aynı halkaya** katılır, üye listesinde ikiniz de görünürsünüz.
8. **Profil → Görünüm**'den koyu modu ve farklı yazı tiplerini dene.

### Telefona yükleme
- **iPhone (Safari):** Paylaş (veya ••• → Paylaş) → **Ana Ekrana Ekle** → **Ekle**
- **Android (Chrome):** ⋮ → **Uygulamayı yükle** ya da **Ana ekrana ekle**

### Özellikler

**Okuma**
- İki gerçek kitap: *Meseleler Vasıtasile Yurtdaşlık* ve *İlkmektep Müfredat Programı (Maarif Vekâleti, 1930)*
- Orijinal metin / Günümüz Türkçesi
- Ata'nın, Topluluk ve Benim katmanları
- Atatürk'ün kenar çizgisiyle işaretlediği bölümler
- "Kaldığın yerden devam et": en son açtığın kitapta kaldığın satıra döner
- Arşivin tamamı: 24 ciltlik serinin **resmî PDF'lerine** bağlantı

**Topluluk**
- Paylaşılan yorumlar: yazdığın yorum herkesin ekranında canlı belirir
- Yorum beğenme, kendi yorumunu silme
- İline göre okuma halkaları, kendi halkanı kurma, WhatsApp ile davet
- Her halkanın kendi buluşma kartı (yer, gün, tarih) ve gerçek katılımcı sayısı
- Halkalar arası geçiş, uygulama içi onayla halkadan ayrılma

**Hesap ve gizlilik**
- E-posta/şifre veya **Google ile tek tıkla giriş**, Türkçe hata mesajları, şifre yenileme
- Yorum yazmak için e-posta doğrulaması (Google hesapları otomatik doğrulanmış sayılır)
- Yaş bilgisi istenmez. Yorumlarda ve halkalarda soyadının yalnızca baş harfi görünür
- İlerlemeni halkayla paylaşıp paylaşmamak senin elinde

**Görünüm ve erişilebilirlik**
- Açık / koyu tema
- 5 kademeli yazı boyutu, 6 yazı tipi (Klasik, İtalik, El yazısı, Zarif, Daktilo, Modern)
- Telefona yüklenebilir (PWA), internet yokken son açılan sürümü gösterir

---

## 6. Ekran görüntüleri

| | | | |
|---|---|---|---|
| <img src="docs/1-giris.png" width="180"><br>Giriş | <img src="docs/2-ana-sayfa.png" width="180"><br>Ana sayfa | <img src="docs/3-okuma.png" width="180"><br>Okuma: orijinal metin | <img src="docs/4-ataturk-notu.png" width="180"><br>Atatürk'ün çizdiği satır |
| <img src="docs/5-ayni-satir.png" width="180"><br>"Atatürk de bu satırın altını çizmiş!" | <img src="docs/6-kitaplar.png" width="180"><br>Kitaplar ve 24 cilt | <img src="docs/7-ikinci-kitap.png" width="180"><br>İkinci kitap: günümüz Türkçesi | <img src="docs/8-halka.png" width="180"><br>Okuma halkası: gerçek üyeler |
| <img src="docs/9-halka-kur.png" width="180"><br>Halka kur ve davet et | <img src="docs/10-koyu-mod.png" width="180"><br>Koyu mod | <img src="docs/11-gorunum.png" width="180"><br>Görünüm ayarları | |

---

## 7. Güvenlik ve gizlilik

- Başkalarının yazdığı her metin ekrana basılmadan önce `kacis()` fonksiyonuyla zararsız hâle getirilir (XSS koruması).
- Koddaki Firebase `apiKey` herkese açık olacak şekilde tasarlanmıştır, gizli bir anahtar değildir. Verileri aşağıdaki kurallar korur.

**Firestore güvenlik kuralları**
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Profil: herkes sadece kendi profilini okur ve yazar
    match /kullanicilar/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }

    // Yorumlar: herkes okur; sadece doğrulanmış kullanıcı kendi adına yazar
    match /yorumlar/{id} {
      allow read: if true;
      allow create: if request.auth != null
        && request.auth.token.email_verified == true
        && request.resource.data.uid == request.auth.uid
        && request.resource.data.t is string
        && request.resource.data.t.size() > 0
        && request.resource.data.t.size() <= 500
        && request.resource.data.kitap in ["meseleler", "ilkmektep"]
        && request.resource.data.ad is string
        && request.resource.data.ad.size() <= 40;
      allow delete: if request.auth != null && resource.data.uid == request.auth.uid;
      allow update: if false;
    }

    // Halkalar: giriş yapan herkes görür; herkes sadece KENDİNİ ekler, çıkarır ya da buluşmaya yazar
    match /halkalar/{hid} {
      allow read: if request.auth != null;
      allow create: if request.auth != null
        && request.resource.data.uyeIdleri == [request.auth.uid]
        && request.resource.data.uyeler.keys().hasOnly([request.auth.uid])
        && request.resource.data.ad is string
        && request.resource.data.ad.size() > 0
        && request.resource.data.ad.size() <= 60;
      allow update: if request.auth != null
        && request.resource.data.diff(resource.data).affectedKeys().hasOnly(["uyeIdleri", "uyeler", "gelenler"])
        && request.resource.data.uyeIdleri.toSet().difference(resource.data.uyeIdleri.toSet()).hasOnly([request.auth.uid])
        && resource.data.uyeIdleri.toSet().difference(request.resource.data.uyeIdleri.toSet()).hasOnly([request.auth.uid])
        && request.resource.data.uyeler.diff(resource.data.uyeler).affectedKeys().hasOnly([request.auth.uid])
        && request.resource.data.get("gelenler", {}).diff(resource.data.get("gelenler", {})).affectedKeys().hasOnly([request.auth.uid]);
      allow delete: if false;
    }
  }
}
```

Kısaca:
- Profillerin (tam ad, il, meslek) yalnızca sahibi tarafından okunabilir.
- Yorumu yalnızca e-postası doğrulanmış kişi, kendi adına yazabilir. Herkes sadece kendi yorumunu silebilir.
- Halkalarda kimse başkasını ekleyemez, çıkaramaz ya da onun adına "buluşmaya geliyorum" diyemez.

---

## 8. Kaynaklar ve telif

- **Kitap metinleri ve Atatürk'ün işaretleri:** *Atatürk'ün Okuduğu Kitaplar*, Anıtkabir Derneği Yayınları, Ankara 2001.
  - *Meseleler Vasıtasile Yurtdaşlık (I)*, Sayfa 1 ve 3
  - *İlkmektep Müfredat Programı*, T.C. Maarif Vekâleti, Devlet Matbaası, İstanbul 1930. **Cilt 9**, Sayfa 3 ve 86
- Seri, kitapların tamamını değil **yalnızca Atatürk'ün işaretlediği sayfaları** yayımlar. Uygulama da bu sayfaları okutur.
- **24 cilt:** Uygulama PDF'leri kopyalamaz. Anıtkabir Derneği'nin kendi sitesindeki resmî dosyalara bağlantı verir (`anitkabir.com.tr/Files/Kitaplar/…`).
- **"Günümüz Türkçesi"** metinleri uygulama ekibinin sadeleştirmesidir, aslı değildir.
- **Örnek yorumlar** (Ayşe Teyze, Hüseyin Amca vb.) uygulamanın nasıl kullanıldığını göstermek için yazılmış demo içeriktir. Gerçek kullanıcıların yorumları ve halkalar Firestore'dan gelir.
- **Atatürk portresi:** siyah beyaz arşiv fotoğrafı; arayüzde yalnızca soluk bir arka plan süsü olarak kullanılmıştır.

---

## 9. Sınırlamalar ve yol haritası

Bu sürüm bir prototiptir. Bilerek dürüst olmak istedik:

- Şu an **iki kitabın** işaretli sayfaları uygulama içinde okunuyor. Diğer kitaplar için resmî PDF bağlantısı var. Yeni kitap eklemek için yalnızca veri eklemek yetiyor, kod hazır.
- **PDF'ler neden uygulamanın içinde değil?**
  - **Telif:** Serinin yayın hakları Anıtkabir Derneği'ne aittir. PDF'leri kopyalayıp yeniden yayımlamak yerine resmî kaynağa bağlantı veriyoruz.
  - **Teknik:** PDF'lerde sayfalar görüntü olarak yer alıyor. Satıra dokunma, altını çizme ve yorum yazma için metnin satır satır aktarılması ve Atatürk'ün işaretlerinin tek tek eşleştirilmesi gerekiyor. Bu yüzden prototipte iki kitapla sınırlı kaldık.
  - **İçerik:** Seri kitapların tamamını değil, yalnızca Atatürk'ün işaretlediği sayfaları içerir.
- İlindeki hazır halkaların buluşma yerleri ve saatleri örnektir. Gerçek kurumlarla (huzurevi, kütüphane, okul) anlaşma yapılmamıştır.
- **Gerçeğe dönüştürürken ilk adım: Anıtkabir Derneği'nden izin.** Uygulama yaygınlaşmadan önce dernekten 24 cildin metinlerini uygulamada gösterme izni ve mümkünse metin hâlinde veri (taranmış değil) istenecek. Derneğin olumlu bakabileceğini düşünüyoruz:
  - Arşivi zaten herkese açık ve ücretsiz olarak dijital ortamda paylaşıyor; amacı bu mirası tanıtmak.
  - Uygulama ticari değil, kaynağı her sayfada açıkça gösteriyor ve okuru resmî PDF'lere yönlendiriyor.
  - Halkalar sayesinde arşiv yalnızca okunmakla kalmayıp birlikte konuşulan bir kaynağa dönüşüyor.
  - İzin çıkmazsa uygulama bugünkü gibi yalnızca bağlantı vererek ve dernekten ayrıca izin alınan sayfalarla devam eder.
- **Yol haritası:**
  - Anıtkabir Derneği ve kütüphanelerle iş birliği; telifi dolmuş eserlerin tam metinleri
  - Halka kurucusunun buluşma yerini ve tarihini değiştirebilmesi, halka içi duyurular
  - Yorumlar için şikâyet ve moderasyon
  - KVKK aydınlatma metni ve gizlilik politikası
  - Gerçek bir pilot: örneğin bir huzurevi ya da üniversite kulübüyle okuma halkası

---

## Geliştirici

**Eda Atıcı** · Bilecik Şeyh Edebali Üniversitesi, Bilgisayar Mühendisliği 2. sınıf

Uygulama adım adım geliştirildi. Her özellik ayrı bir commit olarak [commit geçmişinde](https://github.com/edatici25-sanat/cephane/commits/main) görülebilir.
