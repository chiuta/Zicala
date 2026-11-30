# ZICALA — Rumen atasözleri

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı · **Çevrimdışı:** tam (ağ isteği yok)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Tek bir HTML dosyasında 550 Rumen atasözü ve deyimden oluşan bir koleksiyon: günün atasözü, rastgele seçim, arama, sık kullanılanlar ve SWOT / TOWS yorumları.

**Canlı:** https://chiuta.github.io/Zicala/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

ZICALA, çevrimdışı çalışan ("sınırsız", trade-free) bir uygulamadır: hesap yok, izleme yok, ağ çağrısı yok. Atasözleri 13 kategoride toplanmıştır (11 konu kategorisi, "Hințescu koleksiyonundan (seçki)" ve "Diğer çevrimiçi koleksiyonlar (seçki)").

## Özellikler

- **Günün oyunu (2.0.0):** 550 atasözünden her gün üretilen bir eşleştirme oyunu ve bir bulmaca; **akrabalıklar** (aynı düşüncenin diğer 7 dildeki karşılığı ve çevirilerden otomatik bulunan, editoryal yorum olarak işaretlenmiş yakın atasözleri); yazdırılabilir kartlar; isteğe bağlı yerel günlük bildirim.
- Günün atasözü: yerel tarihe göre belirlenimci biçimde seçilir; 550 günlük bir döngü içinde hiçbiri tekrarlanmaz.
- "Rastgele çek": tüm atasözlerini rastgele sırayla dolaşır (Fisher–Yates karıştırması), turlar bitene kadar tekrar yoktur; "Kopyala" düğmesi.
- **Konuya göre arama (2.1.0):** arama kutusu, 11 konu kategorisi için *konunun adıyla* da (Rumence ve arayüz dilinde) eşleşir: "patience", "family" veya "răbdare" yazmak, hem o konunun atasözlerini hem de bu sözcüğü içerenleri listeler. Kategori listesi ve "Akrabalıklar" paneli (aynı düşüncenin diğer 7 dildeki karşılığı) zaten vardı.
- **Koleksiyona göre arama (2.2.0):** kutu, iki kaynak koleksiyonun adlarıyla da eşleşir: "hintescu" yazmak tam olarak Hințescu koleksiyonundan seçkiyi, "culegeri online" (veya İngilizce "collection") "Diğer çevrimiçi koleksiyonlar" seçkisini listeler. Arama ipucu artık "bir sözcük, bir konu veya bir koleksiyon" diyor.
- Sözcük araması (tüm sözcükler bulunmalı), aksan işaretlerine ve harf büyüklüğüne duyarsız: "tacerea", "Tăcerea"yı bulur.
- Kategoriye ve sık kullanılanlara göre süzme; liste kademeli gösterilir (60 satır, "Daha fazla göster").
- Sık kullanılanlar (★) ve kendi atasözleriniz (ekle/sil), yerel olarak kaydedilir.
- Sık kullanılanların ve eklemelerin bir metin dosyasına dışa aktarılması ve aynı dosyanın içe aktarılması (ekler, yerine koymaz).
- Listedeki her atasözünde "Kopyala"; metin boyutu A− / A+ (4 adım, yerel olarak hatırlanır); klavye kısayolları: arama için `/`, "Rastgele çek" için `R` (bir alana yazarken tetiklenmez).
- Yazdırma: "Listeyi yazdır" (veya Ctrl/Cmd+P) o anda süzülmüş listenin tamamını (örneğin yalnızca sık kullanılanları) düğmesiz, siyah-beyaz yazdırır.
- Her atasözü için bir "SWOT / TOWS" paneli (editoryal yorum, aşağıya bakın).

## Atasözlerinin kaynakları (bibliyografik kayıt)

- **Hințescu kategorisi:** I. C. Hințescu, *Proverbele româniloru*, Sibiu, Editura și tiparulu tipografiei eredei de Closius, 1877, VIII + 210 s. (Cluj Merkez Üniversite Kütüphanesi dijital deposu kaydı, https://dspace.bcucluj.ro/handle/123456789/78917, 2026-10-27 tarihinde kontrol edildi). Uygulamadaki metin ro.wikisource.org'dan güncellenmiş yazımla alınmıştır; **bu çevriyazının hangi baskıyı izlediği denetlenmedi** (doğrulanacak).
- **"Diğer çevrimiçi koleksiyonlar" kategorisi:** her atasözünün kesin kaynağı kaydedilmemiştir (genel kaynaklar: ppli.ie, digitalpedia.ro, Enciclopedia comunei Șerbănești, proverbesicitate.blogspot.com, adevarul.ro). Hiçbir baskı veya yazar atfedilmemiştir.
- **İlk 11 kategori:** sözlü gelenekten temel bir koleksiyon; hiçbir kaynak atfedilmemiştir. Halk atasözleri anonimdir.
- Aynı kayıt uygulamada da yer alır ("Kaynaklar, haklar ve bir uyarı…", 8 dil).

## Kullanım kılavuzu

1. Sayfayı açın; "Günün atasözü" en üstte görünür.
2. Rastgele bir atasözü için "Rastgele çek"e basın; "Sık kullanılan" onu kaydeder.
3. "Ara" alanına bir veya daha fazla sözcük yazın; listelerden kategoriyi veya "Sık kullanılanlar"ı seçin.
4. Yorumu açmak veya kapatmak için bir atasözünün yanındaki "SWOT / TOWS"a basın.
5. "Kendi atasözünüzü ekleyin" alanına bir atasözü yazıp "Ekle"ye basın (veya Enter); "Sil" yalnızca kendi atasözlerinizde görünür.
6. "Sık kullanılanları ve eklemeleri dışa aktar" `zicala-export.txt` dosyasını indirir; "İçe aktar (dışa aktarılan dosya)" onu yeniden yükler (örneğin başka bir tarayıcıda).
7. "Kopyala" bir atasözünü kopyalar; A− / A+ metin boyutunu değiştirir; "Listeyi yazdır" sayfayı yazıcıya hazırlar (yalnızca sık kullanılanları yazdırmak için önce "Sık kullanılanlar"ı seçin).

## Gizlilik ve ağ

- Depolama: `localStorage` (sık kullanılanlar için `zicala.zf`, eklenen atasözleri için `zicala.zm`, metin boyutu için `zicala.zs` anahtarları), tarayıcı izin veriyorsa; aksi hâlde uygulama çalışır ancak verileri saklamaz ve sizi uyarır. Çerez, `sessionStorage` veya IndexedDB kullanılmaz.
- Ağ: dış çağrı yok. Sayfada, her türlü dış bağlantıyı veya kaynağı engelleyen bir CSP ilkesi vardır (`default-src 'none'`, betikler yalnızca karma ile, betikler için `'unsafe-inline'` yok). "Kaynaklar" bölümündeki sitelerin adları bağlantı değil, düz metindir.
- Tarayıcı izinleri: yok.

## Sınırlar ve uyarılar

- Atasözlerinin kendisi özgün Rumence olarak verilmiştir. SWOT / TOWS yorumları 8 dilin hepsinde mevcuttur (549 analizin tamamı çevrilmiştir); çeviriler otomatiktir, **anadili konuşurlarca doğrulanmamıştır**; para, sağlık, çocuk güvenliği veya alkole değinen yorumlar (ve ölüm veya yasla ilgili birkaçı) **uzman incelemesi gerektirir**; uygulama hiçbir tavsiye eklemez.
- **SWOT / TOWS editoryal yorumlardır**, bir düşünme alıştırması olarak yapay zekâ desteğiyle üretilmiştir. Paremiyolojik veya tarihsel kaynak değildir; anlam, köken ("İncil'e ait", "Latince") ve atıflar hatalı olabilir. Tıbbi, hukuki veya mali tavsiyenin yerini tutmazlar.
- Koleksiyon kapsamlı değildir. "Diğer çevrimiçi koleksiyonlar" kategorisinde her atasözünün kesin kaynağı kaydedilmemiştir (genel kaynaklar: ppli.ie, digitalpedia.ro, Enciclopedia comunei Șerbănești, proverbesicitate.blogspot.com, adevarul.ro). "Hințescu" kategorisi I. C. Hințescu'nun *Proverbele românilor* eserinden gelir (ro.wikisource.org aracılığıyla, güncellenmiş yazım).
- Halk atasözleri anonimdir, sözlü gelenekten gelir; bazı modern koleksiyonların yorumları ve düzenlemeleri korunuyor olabilir. Düzeltme veya kaldırma için: alexio@trom.tf.
- Bazı eski atasözleri basmakalıp yargılar veya eskimiş bir dil içerir; dilin belgeleri olarak korunmuştur, öğüt olarak değil.

## Yerelde / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve bir tarayıcıda açın; sunucuya veya internete gerek yoktur.

## Lisans

Bu proje **MIT Lisansı** ile yayımlanmıştır (bkz. `LICENSE` dosyası). Atasözü metinleri, kaynaklar bölümünde açıklandığı gibi derlenmiştir.

## Geçmiş / Değişiklik günlüğü

Tam değişiklik günlüğü: [`CHANGELOG.md`](CHANGELOG.md).

### 2.1.0 — 2026-10-27 (önceki: v2.0.0)
- Yeni: konuya göre arama; "Kaynaklar" bölümünde Hințescu koleksiyonunun bibliyografik kaydı (8 dil); arama yer tutucusu güncellendi.

- 1.2.8 — 2026-10-23: denetim: arayüz dili artık `zicala.lang` altında saklanıyor (aynı `chiuta.github.io` kaynağındaki tüm uygulamaların paylaştığı, önek içermeyen `lang` anahtarını kullanıyordu); mevcut bir `lang` değeri yedek olarak bir kez okunur ve silinmez. `zicala.zf`, `zicala.zm` ve `zicala.lang` artık `storageKeys` içinde bildirilmiştir.
- 1.2.7 — 2026-10-23: fff-kit 1.2.0: tarayıcı anahtarları artık `zicala.` önekini taşıyor (`zf` → `zicala.zf`, `zm` → `zicala.zm`, `zs` → `zicala.zs`); eskileri başlangıçta otomatik olarak taşınır (eski bir .fff.json yedeği içe aktarıldıktan sonra da), böylece sık kullanılanlar, eklenen atasözleri ve metin boyutu korunur. Artık kullanılmayan erişilebilirlik sınama anahtarı `z` yazılmıyor (varsa silinir). Rumence sözlükte artık `edRo` iletisi de var (sözlükler 8 dilin hepsinde simetriktir).
- 1.2.5 — 2026-10-22: fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu; dokunma hedefleri/metin düzeltildi
- 1.2.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama sahteciliği (clickjacking) koruması.
- 1.2.3 — 2026-10-22: **düzeltme**: "Kopyala" düğmesi artık seçili dili izliyor.
- 1.2.2 — 2026-10-19: 549 SWOT / TOWS analizinin tamamı en, fr, it, es, pt, de, hu dillerine çevrildi; notlar artık geri kalanın Rumence kaldığını söylemiyor. Atasözleri Rumence kalır.

- 1.1.0 — 2026-10-14: Yedekleme ve veri etiketleme (fff-kit).

- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösteriliyor (numaralı ilk sürüm; listenin altındaki bilgi kartında).

Tur 7:
- **İçe aktarma:** "İçe aktar (dışa aktarılan dosya)" düğmesi `zicala-export.txt` dosyasını (`FAVORITE` ve `ADĂUGATE DE MINE` bölümleri) okur ve sık kullanılanları (yalnızca koleksiyonda bulunan veya yeni içe aktarılan atasözleri için) ve kendi yeni atasözlerinizi **ekler**; hiçbir şeyi silmez, yinelenenleri yok sayar, sınırlara uyar (8–300 karakter, dosya ≤ 200 KB) ve kaç tanesinin eklendiğini/atlandığını gösterir. Önceden dışa aktarım yeniden yüklenemiyordu (veriler tarayıcılar arasında taşınamıyordu). CSP karması yeniden hesaplandı; axe-core = 1280 ve 360 px'te 0 ihlal.
- İçerik (atasözleri, SWOT/TOWS) değiştirilmedi.

Tur 6:
- Yeni: her satırda "Kopyala", A− / A+, `/` ve `R` kısayolları, yazdırma stilli "Listeyi yazdır". CSP: betiğe artık `'unsafe-inline'` yerine karma ile izin veriliyor. SWOT/TOWS panelleri `h3` kullanır (doğru başlık sırası); kategori listesi büyütülmüş metinle 360 px ekrana artık taşmıyor. Ekran görüntüsü yenilendi.
- Rutin denetim: axe-core = 1280 ve 360 px'te 0 ihlal, 0 JS hatası, yatay taşma yok; günün atasözü yerel tarihten hesaplandığı için güncelleme gerektirmez. Kod değişikliği yok.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf

## Özet

ZICALA, 550 Rumen atasözünden oluşan, tek dosyalı, çevrimdışı bir koleksiyondur: günün atasözü, rastgele seçim (Fisher–Yates), aksan işaretlerine duyarsız arama, sık kullanılanlar ve kullanıcının eklediği atasözleri (localStorage, düzgün bir yedek davranışla). Ağ isteği yapmaz (sıkı CSP) ve hiçbir izin istemez. Atasözü başına SWOT/TOWS panelleri editoryal, yapay zekâ destekli yorumlardır, bilimsel kaynak değildir. Kaynak atfı geneldir; öğe başına kaynak kaydedilmemiştir. Henüz lisans belirtilmemiştir.
