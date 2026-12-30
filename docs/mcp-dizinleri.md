# MCP dizinleri: nasıl çalışıyor?

Son kontrol: 24 Aralık 2026.

**MCP sunucusu nedir?** Claude veya ChatGPT'nin sitemizdeki veriyi doğrudan sorgulamasını sağlayan adres: `https://www.yourgrowthtools.com/api/mcp`. Sadece okur, giriş istemez.

## Dizinler ve gerçek değerleri

| Dizin | Kayıt | Link türü | Karar |
|---|---|---|---|
| Resmî MCP Registry | Otomatik, ücretsiz | Veri servisi, klasik link vermez | **Yap**: diğer dizinler buradan besleniyor |
| Glama | Otomatik: Registry'yi saatlik kopyalıyor | nofollow | **Yap**: görünürlük ve sağlık puanı |
| mcp.so | Tek seferlik $69 veya $99 | Ücretli "dofollow" | **Alma**: ücretli link Google kurallarına aykırı, bizim "link satın alınmaz" kuralımıza da |

Bu kayıtlar doğrudan otorite puanı yükseltmez. Kazanç: yapay zekâ asistanlarında kaynak gösterilmek, marka bilinirliği ve tıklama.

## Otomatik işleyen sistem

1. `server.json` ana dala girince `.github/workflows/mcp-registry.yml` canlı sunucuyu dener, çalışıyorsa Registry'ye kaydeder. Şifre veya anahtar gerekmez.
2. Her pazartesi 10:43'te sunucu ve Registry kaydı kontrol edilir. Sorun varsa GitHub e-posta gönderir.
3. Araç veya veri açıklaması değişince `server.json` içindeki `version` yükseltilir (1.0.0 → 1.0.1). Yeni sürüm kendiliğinden yayınlanır.

## Elle yapılacak tek iş (isteğe bağlı, 2 dakika)

Glama'da kayıt göründükten sonra: glama.ai'ye GitHub hesabıyla gir → YourGrowthTools sayfasını aç → **Claim with GitHub**. Sayfa "Ownership verified" olur.

## Sonucu nereden görürüz?

Analytics → Trafik kaynakları → kaynak `mcp-server`. Asistanların verdiği linkler bu etiketi taşır.
