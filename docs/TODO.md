# Yapılacaklar ve yol haritası

Son güncelleme: 18 Aralık 2026. Sitede gösterilmez, iç notlar.

## Karar: önce katalog, sonra yeni diller

Yeni dile (Fransızca, İspanyolca…) katalog oturmadan başlanmaz. Gerekçe: katalog, kategoriler ve karşılaştırmalar daha çok değişecek. Şimdi çevrilen her sayfa tekrar çevrilmek zorunda kalır. Dil altyapısı hazır (Almancada kuruldu), yeni bir dil 1–2 çalışma oturumunda eklenebilir.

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
