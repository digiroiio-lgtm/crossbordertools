# Takip listesi (follow-up)

Son güncelleme: 24 Aralık 2026. İç not, sitede gösterilmez. Yapılacak işler: `docs/TODO.md`. Program ayrıntıları: `docs/affiliate-pipeline.md`.

## 3 Ocak 2027'de GSC'de ölçülecek (26 Aralık başlık değişiklikleri)
- /tools/monday → "monday CRM Pricing, Plans & Alternatives" (sorgu "monday crm pricing", sıra ~23)
- /tools/lovable → "Lovable AI Pricing, Features & Alternatives" (sorgu "lovable ai pricing", sıra ~25)
- /questions/how-much-does-an-employer-of-record-cost → "How Much Does an EOR Cost per Employee per Month?" (sıra 10–14)
- /de/beste/zeiterfassung-software → açıklamada "Microsoft Teams" (sorgu "zeiterfassung mit microsoft teams", sıra 7,4)
- App Growth kategorisi (26 Aralık): ilk gösterimler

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
| doola | Kendi formu | Bekliyor |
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
| BambooHR | Referral partner formu | Bekliyor |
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

## Reditus kampanyaları (24 Aralık 2026)

- Kayıt isteği gönderildi: Mera Work Demo Drive ($25 / tamamlanan demo; 10+ çalışan, kurumsal e-posta; bitiş 15 Oca 2027) ve Audiorista 3 ödeme yapan müşteri ($100; bitiş 31 Oca 2027)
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

## Oğuz'dan beklenenler

- [ ] Payoneer hesabı aç
- [ ] Impact'in Spam'deki e-postasını ilet
- [ ] Werrise Digital Ltd'nin doğru şirket numarası ve adresi
- [ ] Reditus ve Dub'da ödeme bilgisi
- [ ] hello@yourgrowthtools.com için MX kaydı (e-postalar geri dönüyor; Ramp gibi iş e-postası isteyen formlar için de şart)
- [ ] Şifreli hesap isteyen programlara kayıt: Coupler.io, Apify, Snov.io, Smartlead, Quaderno, Make
- [ ] Upstash Redis'i Vercel'de bağla (tıklama sayımı için)
