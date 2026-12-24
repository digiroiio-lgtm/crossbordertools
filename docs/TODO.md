# Yapılacaklar ve yol haritası

Son güncelleme: 24 Aralık 2026. Sitede gösterilmez, iç notlar.

## Karar: önce katalog, sonra yeni diller

Yeni dile (Fransızca, İspanyolca…) katalog oturmadan başlanmaz. Gerekçe: katalog, kategoriler ve karşılaştırmalar daha çok değişecek. Şimdi çevrilen her sayfa tekrar çevrilmek zorunda kalır. Dil altyapısı hazır (Almancada kuruldu), yeni bir dil 1–2 çalışma oturumunda eklenebilir.

## 0. Ödeme altyapısı ve UK şirketi (ENGEL, 24 Aralık 2026)

PayPal Türkiye'de çalışmıyor. Bazı programlar sadece PayPal'la ödüyor; Impact hesabı da şirket doğrulamasına takılmış olabilir. Takip ve durum: `docs/FOLLOW.md`.

- [ ] Oğuz: Payoneer hesabı aç (Türkiye'de çalışıyor; USD/GBP/EUR alım hesapları). Banka havalesiyle ödeyen programlar için ara çözüm
- [ ] Her programın ödeme yöntemini başvurudan ÖNCE kontrol et (PayPal / Stripe / banka / Payoneer); Türkiye'den ödeme alınamayanı UK şirketi sonrasına bırak
- [ ] UK şirketi kurulunca (İngiltere Limited üzerinden):
  - [ ] Şirket numarası ve adresini siteye ve partner profillerine (Reditus, Dub, PartnerStack) işle
  - [ ] UK PayPal Business hesabı aç → Kinsta ve diğer PayPal'lı programlar
  - [ ] Şirket adına UK banka hesabı aç
  - [ ] Impact'e doğru şirket bilgileriyle yeniden başvur veya itiraz et (support@impact.com)
- [ ] Werrise Digital Ltd Companies House'ta bulunamıyor: doğru şirket numarası ve adres netleşmeli

## 1. Katalog büyütme (öncelik 1)

- [ ] Yeni affiliate platformlarından araç ekle (Reditus, Dub Partners, Impact ve diğerleri). Durumlar: `docs/affiliate-pipeline.md`
- [ ] Bekleyen programların onaylarını takip et, onaylananların linklerini bağla
- [ ] Yeni kategoriler ekle. Her kategori için:
  - kategori sayfası
  - eşleştirme kelimeleri (`lib/match/vocab.ts`)
  - "En iyi X" rehberi
- [ ] Yeni karşılaştırma (compare) ve alternatif sayfaları ekle
- [ ] Her yeni aracın fiyat, ülke ve özelliklerini resmî siteden doğrula; doğrulanmayan bilgi yazılmaz
- [ ] Hedef: aktif affiliate link oranı en az %90

## 2. Ölçüm (öncelik 1, kısa iş)

- [ ] Upstash Redis'i bağla. Adımlar:
  1. Vercel'de yourgrowthtools projesini aç ve Storage sekmesine geç.
  2. Upstash Redis'i seç ve Connect'e bas.
  3. Siteyi Redeploy ile yeniden yayınla.

  Bundan sonra `/admin` panelinde tıklamalar ve ülkeler görünür.
- [ ] Google Search Console'u kur ve sitemap'i gönder
- [ ] 4–8 hafta ülke bazlı tıklama ve gösterim verisi topla

## 3. Diller

| Dil | Durum |
|---|---|
| İngilizce | Ana dil |
| Almanca | Yayında, **donduruldu**: yeni Almanca sayfa açılmaz, mevcut sayfalar güncel tutulur |
| Fransızca | Kapı kriterleri sağlanınca 1. sırada |
| İspanyolca | 2. sırada (önce İspanya, Latin Amerika verisi sonra) |
| İtalyanca | Opsiyonel |
| Türkçe, Arapça, Japonca, Portekizce | Şimdilik yok |

### Kapı kriterleri (hepsi sağlanınca yeni dile başla)

- [ ] Katalog büyümesi yavaşladı: ayda %10'dan az yeni araç
- [ ] Aktif affiliate link oranı en az %90
- [ ] En az 4 hafta ülke verisi var
- [ ] Hedef dilde arama hacmi doğrulandı (Semrush kredisi veya Google Keyword Planner)

### Almanca bakım (ayda bir)

Yeni eklenen araçların Almanca metni eksik olabilir. Bu yayını engellemez: Almanca sayfalar o araç için kısa tanıtım ve artıları göstermez, İngilizce metin de göstermez.

1. `npm run de:missing`: Almanca metni eksik araçları `de-missing.json` dosyasına çıkarır.
2. Dosyayı Almancaya çevirt. Anahtarlar ve liste uzunlukları aynı kalmalı. Sayılar Alman biçiminde yazılmalı: "29,95 $", "6.000 $", "0,23 %".
3. `npm run de:merge -- cevrilmis.json`: çeviriyi siteye ekler.
4. `npm test` çalıştır: Almanca metindeki her fiyat ve yüzde İngilizce veriyle karşılaştırılır.

## "İhtiyacını anlayan rehber" — Faz 1 (Aralık 2026)
- [x] A. Finder'da "Planın tek bakışta" reçete kutusu (EN + DE)
- [x] B. Araç sayfaları: "Sana uygun mu?", "Yanında ne kullanılır?", entegrasyonlar, "Emin değil misin?"
- [x] C. 6 durum rehberi (/playbooks), menü, ana sayfa, sitemap, llms.txt
- [x] D. "Where to next?" bloğu: rehber, karşılaştırma, alternatif, kategori ve soru sayfalarında
- [x] E. Ses rehberi (docs/voice.md), ana sayfa ve Finder giriş metinleri
- [ ] Kategori sayfası giriş metinlerini docs/voice.md tonuna göre yeniden yaz
- [ ] Oneflow fiyatı EUR: fromMonthlyUsd doğrulanınca durum rehberinde bütçe karşılaştırması eklenebilir

## Faz 2 (katalog büyürken)
- [ ] F. "Yapay zekâ ile çalışır" (MCP / Zapier / Make): her araç için resmî sitede doğrula, `aiConnect` alanı + tarih
- [ ] G. /updates: fiyat ve ülke kuralı değişiklikleri, tarihli
- [ ] H. Kaydettiklerim / planım sayfası (cihazda)
- [ ] I. Durum rehberlerini 6 → 20 (Search Console ve /admin verisine göre)

## Rehber hissini ölçmek (Aralık 2026)
- [x] "Bu işine yaradı mı?" (👍/👎 + "Ne eksikti?") reçete kutusunda ve durum rehberlerinde; /admin'de görünür
- [x] Durum rehberlerine tipik ekip + bütçe (sayfada yazıyor)
- [x] Reçete cümlesine ihtiyaca göre empati satırı (EN + DE)
- [ ] Oğuz: Upstash'i bağla (Vercel → Storage → Upstash Redis → Connect → Redeploy) — bağlanmadan oylar kaydedilmez
- [ ] Ana sayfaya "Neden varız" bloğu (metin Oğuz'un onayıyla)
- [ ] 5 kişiyle senaryo testi: "Seni anladı mı? Güvendin mi? Tıklar mıydın?"

## Ödül platformları, rozetler ve backlink (BAŞLADI 21 Aralık 2026 — güncel plan ve takip: docs/backlinks.md)

Örnek: Post Affiliate Pro'nun ödül sayfası (postaffiliatepro.com/awards, incelendi 19 Aralık 2026). Ödüllerin çoğu yazılım listeleme sitelerinden geliyor ve oralardaki **gerçek kullanıcı yorumlarına** dayanıyor:

| Platform | Post Affiliate Pro'nun aldığı rozetler | Sıklık |
|---|---|---|
| SourceForge (+ Slashdot, aynı şirket) | Kategori lideri: Winter, Spring, Summer ve Fall | Yılda 4 kez |
| Capterra (Gartner; GetApp ve Software Advice da aynı aile) | En kolay kullanım (Best Ease of Use) | Yıllık |
| Crozdesk | Quality Choice, Trusted Vendor, Happiest Users, User Experience Excellence | Yıllık |
| Tekpon | Top 10 | Yıllık |
| SaaSworthy | Top 3 / Top 5 (en popüler, en hızlı büyüyen, en yüksek puanlı) | Yıllık |

Başlama koşulu: aktif affiliate link oranı oturmuş olmalı (hedef %90). Böylece platformlardan gelen ziyaretçi gelir getirir.

### Adımlar
- [x] **Uygunluğu kontrol et.** (21 Aralık: SaaSworthy ve Tekpon atlandı, ayrıntı docs/backlinks.md) Bu siteler yazılım ürünlerini listeliyor. Biz "ücretsiz araç bulucu / karşılaştırma aracı" olarak başvuracağız (Finder, Stack, hesaplayıcılar). Her platformun kategori ve kabul koşulunu başvurmadan önce oku; kabul etmeyen platformu atla.
- [ ] **Ücretsiz profil aç veya talep et** (her biri profil sayfasından backlink verir). Sıra: SourceForge (Slashdot'a da düşer) → Crozdesk → SaaSworthy → Tekpon → Capterra (tek başvuru GetApp ve Software Advice'ı da kapsar) → G2.
- [ ] Her profilde aynı bilgiler: ad, logo, kısa açıklama (docs/voice.md tonu), kategori, ekran görüntüleri, "ücretsiz" fiyat bilgisi ve site linki.
- [ ] **Gerçek kullanıcı yorumu topla.** Finder'ı kullanan kişilerden ve partner firmalardan iste. Sahte yorum, karşılığında ödeme veya ödül ile yorum yok: hem platform kurallarına aykırı, hem de sitenin güvenilirliğine zarar verir.
- [ ] Rozet takvimini takip et: SourceForge ödülleri yılda 4 kez veriliyor (Ocak, Nisan, Temmuz, Ekim). Her platformun rozet kriterini (en az yorum sayısı, ortalama puan) profili açınca not et.
- [ ] Kazanılan rozetleri **yalnızca /about sayfasında** "Recognition" bölümüne koy; footer'a değil (E-E-A-T notu: karşılıklı footer linkleri bağımsızlık algısını zedeler).
- [ ] Her yeni profil ve backlink'i Search Console'da (Bağlantılar raporu) 4–6 hafta sonra kontrol et.

İlgili: kendi rozet sistemimiz `/badges` (araç üreticileri bize link veriyor). Backlink planı: `/tmp/claude-0/s/526471835211/scratchpad/backlink-plani.md` (geçici dosya, kalıcı kopyası bu bölüm).
