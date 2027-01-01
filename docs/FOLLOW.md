# Takip listesi (follow-up)

Son güncelleme: 24 Aralık 2026. İç not, sitede gösterilmez. Yapılacak işler: `docs/TODO.md`. Program ayrıntıları: `docs/affiliate-pipeline.md`.

## 3 Ocak 2027'de GSC'de ölçülecek (26 Aralık başlık değişiklikleri)
- /tools/monday → "monday CRM Pricing, Plans & Alternatives" (sorgu "monday crm pricing", sıra ~23)
- /tools/lovable → "Lovable AI Pricing, Features & Alternatives" (sorgu "lovable ai pricing", sıra ~25)
- /questions/how-much-does-an-employer-of-record-cost → "How Much Does an EOR Cost per Employee per Month?" (sıra 10–14)
- /de/beste/zeiterfassung-software → açıklamada "Microsoft Teams" (sorgu "zeiterfassung mit microsoft teams", sıra 7,4)
- App Growth kategorisi (26 Aralık): ilk gösterimler
- 1 Ocak sprint 1 (6–8 Ocak'ta ölç): DE Personio başlığı (Lohnabrechnung), Zoho Books "Pricing & Plans" başlığı + maliyet SSS (EN/DE/ES), DE İK rehberi başlığı "HR-Software im Vergleich", yükleniciler rehberinde "lowest fees" SSS sorusu
- 31 Aralık "en hızlı tıklama" turu (6 Ocak'ta ölç): satış vergisi rehberi (TaxJar + Stripe Tax, yeni başlık ve 2 SSS; önce sıra 9–11), Kinsta ve DE Printify başlıkları, DE harcama rehberi başlığı ("Ausgabenmanagement"), e-ticaret e-posta başlığı, randevu ve DE İK açıklamaları
- 26 Aralık pazar liderleri eklendi: /best/social-media-scheduling-tools (Later, Sprout Social, Metricool; önce sıra ~85), /best/ai-meeting-note-takers (Otter, Fireflies; önce ~80), /best/ecommerce-accounting-software (A2X, Link My Books; önce ~90). Link My Books fiyatı hesaplayıcıda, doğrulanmadı

## GA4 olayları (31 Aralık 2026)
Site artık dataLayer'a şu olayları gönderiyor (onay modu geçerli; e-posta veya arama metni gönderilmez):
- `affiliate_click` (tool, placement, page_type, page_path): her /go/ linki tıklaması
- `finder_submit` (locale, results, answered, preset): araç bulucu sonuç verdiğinde
- `lead_submit` (locale, tools): e-posta plan formu gönderildiğinde
- `coupon_view` (tool): indirim kodu satırı göründüğünde (doola)

Oğuz'un yapacakları:
1. GA4 → Yönetici → YourGrowthTools mülkü → Mülk erişim yönetimi → diğer mülklerin sahibi olan Google hesabını "Görüntüleyici" olarak ekle (raporları çekebilmem için)
2. GTM (GTM-T5JG37MT): Değişkenler → Veri Katmanı Değişkeni olarak `tool`, `placement`, `page_type`, `locale` oluştur → Etiketler → Yeni → "Google Analytics: GA4 Etkinliği", Ölçüm Kimliği G-NT0SNKLGL6, Etkinlik adı `{{Event}}`, parametreler: tool/placement/page_type/locale → Tetikleyici: Özel Etkinlik, normal ifade `affiliate_click|finder_submit|lead_submit|coupon_view` → Gönder/Yayınla
3. GA4 → Yönetici → Etkinlikler: `affiliate_click`, `finder_submit`, `lead_submit` için "Temel etkinlik olarak işaretle"

## IndexNow (25 Aralık 2026)

Bing, Yandex, Seznam, Naver ve Yep'e yeni/değişen sayfaları anında bildirir (Bing, ChatGPT arama ve Copilot'u da besler). Google kullanmaz; Google için sitemap yeterli.

- Anahtar dosyası: `public/ff7c75ba7b25e9af8eb105b76f6f307d.txt` (herkese açık olması normal).
- Her yayından sonra: `node scripts/indexnow.mjs` (son 2 günde değişen sayfalar). Hepsi için `--all`, sadece listelemek için `--dry`.
- Başarılı yanıt: `HTTP 200` veya `HTTP 202`.

## Engel: ödeme altyapısı (24 Aralık 2026)

PayPal Türkiye'de çalışmıyor. Bu yüzden sadece PayPal'la ödeyen programlar UK şirketi kurulana kadar bekliyor.

| Ödeme şekli | Programlar | Türkiye'den şu an |
|---|---|---|
| Sadece PayPal | Kinsta | ❌ UK şirketi + UK PayPal sonrası |
| PayPal veya Stripe | PartnerStack (Firstbase, Quo, Deel…), Sendcloud | ⚠️ PartnerStack PayPal olmayan ülkelere alternatif sunuyor; Türkiye için kontrol edilecek |
| Banka havalesi / diğer | Hostinger, Reditus, Dub | ⚠️ Her birinin ödeme ekranı kontrol edilecek |

Ara çözüm: Payoneer hesabı (Türkiye'de çalışıyor, USD/GBP/EUR alım hesapları).

## Ağlar

| Ağ | Durum | Sonraki adım |
|---|---|---|
| Reditus | 32 aktif ortaklık, hepsi sitede canlı. ~30 bekleyen, 1 ret (rapidmail). Pazar yerinde başvurulmamış 4 program kaldı: Eliminate Wasted Spend (uygun) ve elenen Kosmic AI, Charlie Chat, Moby Tick | Onaylar gelince "Reditus'u güncelle". Ödeme bilgisi ("Add payment details") eksik |
| Dub Partners | Ağ başvurusu "Pending approval" (19 Aralık). Pazar yerinde 77 program var, Apply butonu onaya kadar pasif | Onay gelince: beehiiv, Framer, Heyy, Superhuman, Marblism, Chatbase, Dub, Buffer, Lindy. Payout method bağlı değil |
| PartnerStack | Ağ başvurusu reddedildi (yeniden başvuru 31 Aralık 2026). Marka formları kısmen açık (Quo açıktı, doola kilitliydi) | Firstbase'ten ilk komisyon gelince kilitli formlar açılır |
| Impact | Hesap (ID 8484263) DEVRE DIŞI. Neden e-postası Gmail Spam klasöründe | Oğuz Spam'deki nedeni iletecek; UK şirketi sonrası doğru bilgilerle itiraz veya yeniden başvuru |

## Bekleyen doğrudan başvurular (19 Aralık 2026)

| Program | Nereden | Durum |
|---|---|---|
| Firstbase | PartnerStack | ✅ Onaylı, sitede canlı |
| Deel | PartnerStack | Bekliyor |
| Quo | PartnerStack | Bekliyor |
| doola | Kendi formu | ✅ Onaylı (29 Ara), sitede canlı: partnersps.doola.com/growth-tools-20, kupon GROWTHTOOLS10 (%10). Komisyon ilk satın almanın %30'u. Oğuz PartnerStack davetini ("[doola] Invitation to doola's partner program") kabul edecek; sonra kilitli PartnerStack formları açıldı mı kontrol |
| Mercury | Formstack | Bekliyor |
| Payoneer | Partner formu | Bekliyor |
| Northwest Registered Agent | Kendi formu | Bekliyor |
| SellerApp | Kendi formu | Bekliyor |
| sellerboard | Kendi formu | Bekliyor |
| Webflow | PartnerStack | ❌ Ret (kitle < 1.000) |

## UK şirketi sonrasına park edilenler

- Kinsta (sadece PayPal; form 24 Aralık'ta dolduruldu ama gönderilmedi)
- Hostinger, Cloudways, Zoho (hesap açılması gerekiyor; önce ödeme yöntemleri kontrol edilecek)
- Impact üzerindeki programlar: HubSpot, Airwallex (Impact), NordLayer, Shopify, Helium 10, Namecheap, Revolut Business

## Tekil başvurular, ağ dışı (24 Aralık 2026)

Gönderilenler (e-posta: digiroiio@gmail.com):

| Program | Nereden | Durum |
|---|---|---|
| Hunter | Kendi formu (Typeform) | Bekliyor, 7 gün içinde dönüş |
| BambooHR | Referral partner formu | ❌ Ret (28 Ara; "stratejik kriterler") |
| Weglot | Influencer/medya formu (Tally) | Bekliyor |

Gönderilemeyenler ve nedeni:

| Neden | Programlar | Ne zaman açılır |
|---|---|---|
| PartnerStack hesabı kilitli ("ilk komisyonu kazan"), marka linkiyle gidince de kilit var | ActiveCampaign, ManyChat, Instantly, lemlist, Hubstaff, Xero, Livestorm, PandaDoc, WiseStamp, HiBob, Time Doctor, Brevo, Pipedrive, Sendcloud, KrispCall, Aircall, Jungle Scout | Firstbase'ten ilk komisyon gelince hepsi tek seferde |
| Şifreli hesap açmak gerekiyor (FirstPromoter / Rewardful / ağ hesabı) | Quaderno (şirket no. + adres de istiyor), Coupler.io, Apify, Snov.io, Smartlead, Make (Make hesabı, Wise ile ödeme), DeskTime, Paysera, Wise (Partnerize) | Oğuz şifreyi kendisi girerse hemen |
| İş e-postası istiyor, Gmail'i reddetti | Ramp ($500/müşteri, yalnızca ABD) | hello@yourgrowthtools.com çalışınca |
| Impact (hesap kapalı) | Helium 10, Namecheap, Airwallex | Impact düzelince |
| Affiliate programı yok veya içerik sitesine kapalı | Pleo (financeAds), Payhawk, Personio, Avalara, Anrok (danışman/muhasebeci), WPML (yalnızca müşteri), Taplio (ücretli abonelik şart), Brex (satın alma sonrası askıda) | — |

## Sıradaki başvurular (ödeme yöntemi kontrolünden sonra)

| Program | Komisyon | Kategori | Nereden |
|---|---|---|---|
| Airwallex | $200 / müşteri | Banka / ödemeler | Impact (hesap kapalı, düzeltildi 24 Ara) |
| Brevo | $100 / ödeyen müşteri + $5 / hesap | Pazarlama / CRM | PartnerStack |
| Jungle Scout | %25–30 yinelenen | Amazon araçları | PartnerStack |
| KrispCall | Ömür boyu %30 | İş telefonu | PartnerStack |
| Aircall | $75 / nitelikli lead | İş telefonu | PartnerStack |
| Pipedrive | 12 ay %20 → %30 | CRM | PartnerStack |
| Sendcloud | İlk ayın %100'ü | Lojistik | PartnerStack |
| CloudTalk | Ömür boyu MRR'ın %25'ine kadar | İş telefonu | Kendi formu |
| Eliminate Wasted Spend | 12 ay %10 | Pazarlama | Reditus |

## Yeni başvuru adayları (26 Aralık 2026)

Bu hafta siteye eklenen araçlardan affiliate programı olanlar. Komisyonlar resmi sayfalardan 26 Aralık'ta doğrulandı; "yayınlanmamış" yazanlar başvuruda öğrenilecek. Onay gelince linki bana gönder, araca bağlarım.

**A. Hemen başvurulabilir (engel yok)**

| Sıra | Program | Komisyon | Nereden başvurulur | Not |
|---|---|---|---|---|
| 1 | AppScreens | İlk satışın %50'si, 60 gün çerez | tally.so/r/nPG0KB | Ödeme AUD, Wise ile, min. 100 AUD |
| 2 | Rosie | Tekrarlayan %20 | affiliates.heyrosie.com | Ürün yalnızca ABD/Kanada için; ortak her yerden olabilir |
| 3 | Tolt | Her ödemeli referans için %20 | affiliates.tolt.io | |
| 4 | Better Stack | 1 yıl %25 | betterstack.com hesabından affiliate linki | PayPal, min. $100 |
| 5 | Localazy | 12 ay %20 | Localazy hesabı aç → affiliate formu (localazy.com/community/b2b-partnerships/join-our-affiliate-program) | PayPal, min. $10 |
| 6 | Qonversion | Tekrarlayan (oran yayınlanmamış) | qonversion.io/partners#apply | 2 iş günü içinde dönüş |
| 7 | Smith.ai | Tekrarlayan %10–20 | smith.ai/partners sayfasındaki Calendly görüşmesi | Silver ve üstü sertifika istiyor |
| 8 | FirstPromoter (kendi programı) | 1 yıl %35'e kadar tekrarlayan | firstpromoter.com/affiliate-program | |

**B. FirstPromoter / Rewardful / Dub hesabı gerekiyor (şifreyi Oğuz girer)**

| Program | Komisyon | Platform |
|---|---|---|
| Senja | Ömür boyu %30 | FirstPromoter (senja.io/affiliates) |
| Passion.io | 12 ay %20, 30 gün çerez | FirstPromoter (partners.passion.io) |
| Rewardful | Yayınlanmamış | friends.rewardful.com |
| Testimonial.to | 12 ay %30 (yardım sayfası "abone kaldıkça" diyor) | Dub (partners.dub.co/testimonial/apply), Dub ağ onayından sonra |

**C. PartnerStack (hesap ilk komisyona kadar kilitli)**

| Program | Komisyon |
|---|---|
| Amplitude | Veri kurulumunu tamamlayan hesap başına (oran yayınlanmamış) |
| RevenueCat | Services Partner Program gelir payı; içerik programı davetle |
| Mixpanel | Ajans/danışman referans programı (oran yayınlanmamış) |
| Storylane | %20'ye kadar |
| VWO (Wingify) | İlk yıl sözleşmesinin %10'u |

**D. Programı yok veya değmez:** Adapty, OneSignal, Braze, AppTweak, MobileAction, AppsFlyer, Adjust, Branch, Sensor Tower, Appfigures, Navattic, Hotjar (yalnızca teknoloji ortaklığı), Microsoft Clarity, Pingdom, Trustpilot, Fathom, Outscraper (yalnızca hesap bakiyesi), Uscreen (yalnızca müşterilere), Magical.

**Takip:** Compass (icompass.io) sitesinde SSL sertifika hatası var; link duruyor (Oğuz'un kararı, 26 Ara). 3 Ocak'ta tekrar kontrol.

## Reditus kampanyaları (24 Aralık 2026)

- Kayıt isteği gönderildi: Mera Work Demo Drive ($25 / tamamlanan demo; 10+ çalışan, kurumsal e-posta; bitiş 15 Oca 2027) ve Audiorista 3 ödeme yapan müşteri ($100; bitiş 31 Oca 2027)
- 28 Aralık 11:11: Mera Work "Demo Drive Bounty" gönderimi için **değişiklik istedi**; gerekçe yalnızca Reditus panelinde (Campaigns → Demo Drive Bounty → Revise submission). Oğuz gerekçeyi iletecek
- Çalışan takibi kategorisinde öne çıkan kart 15 Ocak'a kadar Insightful yerine Mera Work; sonra geri değerlendir
- Atlandı: Mera Work içerik kampanyaları ($20, $15) DA/DR 65+ istiyor; Expandi içerikleri ürünü bizzat kullanmayı ve karşılaştırma yapmamayı istiyor; Miro ve Clonable ortağı değiliz; diğer performans kampanyaları 30–1.000 ödeme yapan müşteri istiyor

## Miro – Mermaid kampanyası (bitiş 31 Aralık 2026)

- 24 Aralık: Miro affiliate başvurusu gönderildi (Reditus, "pending review")
- Yazı yayında: /questions/how-to-turn-mermaid-code-into-a-miro-diagram (+ DE). Kaynak: help.miro.com Mermaid makalesi
- Onay gelince: (1) Miro affiliate linkini partner-tools.ts'e bağla, (2) Reditus'ta Google Analytics'i bağla, (3) kampanyaya kaydol ve yazının linkini gönder
- Ödül: DA 0–10 için $25; Miro "tamamen yapay zekâyla yazılmış içerik" kabul etmiyor → Oğuz yazıyı okuyup kendi deneyimiyle düzenlemeli

## Bavnscan – inceleme kampanyası (bitiş 28 Şubat 2027)

- 26 Aralık: Reditus ortaklığı otomatik onaylandı, link sitede (`bavnscan`); "Review Bavn" kampanyasına kayıt isteği gönderildi
- Ödül: onaylanan inceleme için €100; en fazla 5 inceleme kabul ediliyor, ortak başına 1 ödül
- Şart: ürün kendi sistemimizde denenmeli; ne bulduğu ve kullanım deneyimi yazılmalı; ortak olduğumuz belirtilmeli; başkasının sistemi taranmamalı
- "Güvenli yapar", "denetimin/pentestin yerine geçer" denemez; "Bavn", "bavnscan", "rodnet" kelimelerine reklam verilemez
- Bekleyen: Oğuz ücretsiz hesap açıp yourgrowthtools.com'u taratacak, sonra inceleme yazılacak
- 26 Aralık 18:13: Bavnscan "Review Bavn" gönderimi için **değişiklik istedi**; gerekçe yalnızca Reditus panelinde (Campaigns → Review Bavn → Revise submission). Oğuz gerekçeyi iletince inceleme düzeltilip yeniden gönderilecek

## Oğuz'dan beklenenler

- [ ] Payoneer hesabı aç
- [ ] Impact'in Spam'deki e-postasını ilet
- [ ] Werrise Digital Ltd'nin doğru şirket numarası ve adresi
- [ ] Reditus ve Dub'da ödeme bilgisi
- [ ] hello@yourgrowthtools.com için MX kaydı (e-postalar geri dönüyor; Ramp gibi iş e-postası isteyen formlar için de şart)
- [ ] Şifreli hesap isteyen programlara kayıt: Coupler.io, Apify, Snov.io, Smartlead, Quaderno, Make
- [ ] Upstash Redis'i Vercel'de bağla (tıklama sayımı için)
