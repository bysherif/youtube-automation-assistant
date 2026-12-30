export function buildMockOutput({ type, topic, duration, tone, extraNotes }) {
  const cleanTopic = topic.trim() || 'YouTube İçerik Otomasyonu';
  const noteSuffix = extraNotes?.trim() ? `\n\n📌 Notunuz dikkate alındı: "${extraNotes.trim()}"` : '';

  if (type === 'script') {
    return `🎯 HOOK (0:00 - 0:20)
"${cleanTopic}" konusunda çoğu kişinin gözden kaçırdığı çok kritik bir detay var. İlk 30 saniyeyi sonuna kadar izlersen saatlerini kurtaracak yöntemi göreceksin.

📌 GİRİŞ (0:20 - 0:50)
Selam! Bu videoda (${duration}, ${tone.toLowerCase()} ton) ${cleanTopic} konusunu sıfırdan, en pratik ve uygulanabilir haliyle ele alıyoruz.

🎬 ANA BÖLÜMLER
1. Büyük Hata ve Gerçek (0:50 - 2:15)
   - En sık yapılan 2 hata ve neden sonuç alınamadığı
   - B-roll ipucu: Ekranda hızlı karşılaştırma grafiği göster

2. Adım Adım Uygulama Planı (2:15 - 5:10)
   - Adım 1: Temel hazırlık ve doğru kaynak seçimi
   - Adım 2: Süreci tekrarlanabilir bir şablona dönüştürme
   - Adım 3: İlk test ve ölçümleme kriterleri

3. Hızlı Sonuç İçin 3 İpucu (5:10 - 7:15)
   - Tutarlılık > Mükemmellik kuralı
   - İlk 30 saniyede tempo düşürmeme
   - Veriye bakarak bir sonraki videoyu optimize etme

🚀 CTA & KAPANIŞ (7:15 - 8:00)
"Bu yöntemlerden en çok hangisi işine yarayacak? Yorumlara yaz, bir sonraki videoda detaylandıralım. Kanalı takip etmeyi unutma!"

💡 BONUS DEVAM FİKRİ
"${cleanTopic}: 30 Gün Sonra Gerçek Sonuçlarım" (Takip videosu olarak yüksek izlenme potansiyeli)${noteSuffix}`;
  }

  if (type === 'seo') {
    return `🔥 YÜKSEK CTR BAŞLIK ÖNERİLERİ
1. ${cleanTopic}: Bilmeniz Gereken 5 Kritik Sır
2. Sıfırdan ${cleanTopic} (2027 Güncel Rehber)
3. ${cleanTopic} Hakkında Herkesin Yanıldığı Nokta!
4. 7 Günde ${cleanTopic} Sonuçları: Gerçekten İşe Yarıyor mu?
5. Yeni Başlayanlar İçin En Hızlı ${cleanTopic} Stratejisi

📝 AÇIKLAMA
${cleanTopic} konusunda sıfırdan başlayıp hızlı sonuç almak isteyenler için adım adım rehber hazırladım. Videoda pratik taktikleri, kaçınılması gereken hataları ve uygulanabilir kontrol listesini bulabilirsiniz.

⏱️ BÖLÜMLER
00:00 Giriş & Hook
00:45 Temel Mantık
02:15 Adım Adım Uygulama
05:00 En Sık Yapılan Hatalar
07:00 Özet & Sonuç

🏷️ ETİKETLER
${cleanTopic.toLowerCase()}, youtube otomasyonu, içerik üretimi, youtube rehberi, yeni başlayanlar, seo taktikleri, kanal büyütme, video stratejisi, dijital üretkenlik, pratik rehber, türkçe eğitim, youtube ipuçları, algoritma, tıklama oranı, izlenme artırma

#️⃣ HASHTAGLER
#YouTube #İçerikÜretimi #YouTubeSEO #Otomasyon #Rehber${noteSuffix}`;
  }

  if (type === 'thumbnail') {
    return `🎨 KONSEPT 1: Merak & Kontrast
- Görsel Kompozisyon: Solda şaşkın/odaklanmış yüz ifadesi veya ana nesne, sağda büyük kırmızı ok ile işaret edilen çarpıcı sonuç.
- Kapak Yazısı: "BU HATA!"
- Renk Paleti: Koyu siyah arka plan (#0F0F11), parlak sarı (#FFD60A) ve YouTube kırmızısı (#FF2E4C).
- AI Görsel Prompt (EN):
"Dramatic high-contrast YouTube thumbnail background for ${cleanTopic}, dark moody studio lighting, glowing crimson and electric yellow rim lights, crisp depth of field, clean negative space on the left for bold text, ultra detailed, 16:9"

🎨 KONSEPT 2: Önce / Sonra (Split Screen)
- Görsel Kompozisyon: Ortadan çapraz bölünmüş ekran. Sol taraf soluk ve karmaşık, sağ taraf parlak, düzenli ve başarılı.
- Kapak Yazısı: "ÖNCE vs SONRA"
- Renk Paleti: Soğuk gri/mavi vs canlı yeşil/altın sarısı.
- AI Görsel Prompt (EN):
"Split screen before and after YouTube thumbnail concept representing ${cleanTopic}, left side desaturated messy low contrast, right side vibrant golden clean futuristic glow, bold lighting separation line in the center, photorealistic, 16:9"

🎨 KONSEPT 3: Minimal & Otoriter
- Görsel Kompozisyon: Ortada tek güçlü ikon/obje, arka planda yumuşak neon hale, temiz ve profesyonel görünüm.
- Kapak Yazısı: "2027 REHBERİ"
- Renk Paleti: Koyu lacivert (#0A0E1A), elektrik mavisi (#3B82F6), beyaz.
- AI Görsel Prompt (EN):
"Minimalist sleek YouTube thumbnail visual about ${cleanTopic}, centered glowing 3D object floating above dark matte desk, soft blue ambient neon backlight, studio product photography aesthetic, uncluttered background, 16:9"${noteSuffix}`;
  }

  return `⚡ SHORT #1: Şok Gerçek Kancası (35 sn)
- 🎯 Kanca (0-2 sn): "${cleanTopic} yaparken 10 kişiden 9'u aynı hataya düşüyor." (Ekran yazısı: "BUNU BIRAK!")
- 🎙️ Metin: "Çoğu kişi ilk adımda karmaşık araçlara dalıyor. Oysa ihtiyacın olan tek şey basit ama tutarlı bir sistem. Önce hedefini netleştir, sonra tek bir şablonla her hafta tekrar et."
- 🎥 Kurgu: Her 2 saniyede zoom in/out + büyük sarı altyazı.
- 🔁 CTA: "Tam rehber için profildeki videoya göz at."

⚡ SHORT #2: 3 Maddelik Hızlı Liste (45 sn)
- 🎯 Kanca (0-2 sn): "Sadece 3 adımda ${cleanTopic}:" (Ekran yazısı: "3 ALTIN KURAL")
- 🎙️ Metin: "Bir: İlk 3 saniyede sonucu söyle. İki: Gereksiz giriş cümlelerini sil. Üç: Her videonun sonunda tek bir net aksiyon iste. Bu üçü bile izlenmeyi ciddi artırır."
- 🎥 Kurgu: Ekranda 1-2-3 şeklinde dinamik sayaç animasyonu.
- 🔁 CTA: "Hangisini ilk uygulayacaksın? Yorumlara yaz!"

⚡ SHORT #3: Hikaye / Dönüşüm (40 sn)
- 🎯 Kanca (0-2 sn): "Başladığımda saatler sürüyordu, şimdi 20 dakikada bitiyor."
- 🎙️ Metin: "${cleanTopic} sürecinde tek değiştirdiğim şey doğaçlama çalışmayı bırakıp hazır bloklarla ilerlemek oldu. Hem kalite arttı hem de stres azaldı."
- 🎥 Kurgu: Başta hızlı B-roll kesmeleri, sonda sakin net kapanış.
- 🔁 Loop: "Ve işte bu yüzden..." (başa bağlanır)${noteSuffix}`;
}
