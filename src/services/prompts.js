export const TOOL_TYPES = [
  {
    id: 'script',
    label: 'Senaryo',
    shortLabel: 'Senaryo',
    description: 'Hook, bölümler ve CTA içeren hazır video senaryosu',
    placeholder: 'Örn: Yapay zeka araçlarıyla haftada 5 saat kazanma yöntemleri',
    color: '#ff3b5c',
  },
  {
    id: 'seo',
    label: 'SEO Paketi',
    shortLabel: 'SEO',
    description: '5 başlık, SEO açıklama, bölüm şablonu ve etiketler',
    placeholder: 'Örn: Evde kahve demleme rehberi (V60 vs French Press)',
    color: '#3b82f6',
  },
  {
    id: 'thumbnail',
    label: 'Thumbnail',
    shortLabel: 'Kapak',
    description: 'Görsel konseptler, kapak metinleri ve AI görsel promptu',
    placeholder: 'Örn: 2027’de Öğrenilmesi Gereken En İyi Yazılım Dilleri',
    color: '#f59e0b',
  },
  {
    id: 'shorts',
    label: 'Shorts / Reels',
    shortLabel: 'Shorts',
    description: 'Uzun fikir veya metni 3 viral dikey video senaryosuna çevir',
    placeholder: 'Örn: Uzun video fikrini veya ana fikri buraya yapıştırın...',
    color: '#10b981',
  },
];

export const DURATION_OPTIONS = [
  '45-60 sn (Shorts)',
  '3-5 dk',
  '8-12 dk',
  '15+ dk',
];

export const TONE_OPTIONS = [
  'Eğitici ve akıcı',
  'Enerjik ve eğlenceli',
  'Hikaye anlatıcısı',
  'Profesyonel ve net',
  'Merak uyandırıcı',
];

export function buildSystemPrompt(settings) {
  const channelParts = [];
  if (settings.channelName) channelParts.push(`Kanal Adı: ${settings.channelName}`);
  if (settings.niche) channelParts.push(`Niş/Kategori: ${settings.niche}`);
  if (settings.audience) channelParts.push(`Hedef Kitle: ${settings.audience}`);
  if (settings.defaultTone) channelParts.push(`Varsayılan Ton: ${settings.defaultTone}`);

  const profile = channelParts.length > 0 ? `\n\nKanal Profili:\n${channelParts.join('\n')}` : '';

  return `Sen deneyimli bir YouTube içerik stratejisti, senarist ve SEO uzmanısın. Tüm yanıtlarını Türkçe, net, okunabilir, mobil ekranda rahat taranabilen emojili başlıklarla ve doğrudan kopyalanıp kullanılabilecek formatta üret.${profile}`;
}

export function buildUserPrompt({ type, topic, duration, tone, extraNotes }) {
  const noteLine = extraNotes?.trim() ? `\nEk notlar: ${extraNotes.trim()}` : '';

  switch (type) {
    case 'script':
      return `Aşağıdaki konu için YouTube video senaryosu hazırla.
Konu: ${topic}
Hedef süre: ${duration}
Ton: ${tone}${noteLine}

Format:
1. 🎯 HOOK (İlk 15-20 saniye, izleyiciyi tutan güçlü giriş)
2. 📌 GİRİŞ (Videonun vaadi ve neden izlenmesi gerektiği)
3. 🎬 ANA BÖLÜMLER (Zaman damgalı, madde madde konuşma metni ve görsel/B-roll ipuçları)
4. 🚀 CTA & KAPANIŞ (Abone olma, yorum ve sonraki videoya yönlendirme)
5. 💡 1 adet bonus video devam fikri`;

    case 'seo':
      return `Aşağıdaki video konusu için eksiksiz YouTube SEO ve metadata paketi hazırla.
Konu: ${topic}
Ton: ${tone}${noteLine}

Format:
1. 🔥 YÜKSEK CTR BAŞLIK ÖNERİLERİ (5 adet, merak uyandırıcı ve 65 karakteri geçmeyen)
2. 📝 AÇIKLAMA (İlk 2 satırı arama odaklı, doğal anahtar kelimelerle)
3. ⏱️ BÖLÜM ŞABLONU (Zaman damgaları)
4. 🏷️ ETİKETLER (Virgülle ayrılmış 15 adet SEO etiketi)
5. #️⃣ HASHTAGLER (5 adet)`;

    case 'thumbnail':
      return `Aşağıdaki video konusu için 3 farklı yüksek tıklama oranlı (CTR) thumbnail konsepti oluştur.
Konu: ${topic}
Ton: ${tone}${noteLine}

Her konsept için şunları ver:
- Konsept Adı
- Görsel Kompozisyon (ne görünüyor, yüz ifadesi / odak nesne / arka plan)
- Kapak Yazısı (en fazla 2-3 vurucu kelime)
- Renk Paleti (yüksek kontrastlı)
- AI Görsel Üretim Promptu (İngilizce, 16:9, detaylı, doğrudan Midjourney/Flux/Imagen'e yapıştırılabilir)`;

    case 'shorts':
      return `Aşağıdaki konu veya metni 3 farklı viral YouTube Shorts / Reels / TikTok senaryosuna dönüştür.
İçerik/Konu: ${topic}
Ton: ${tone}${noteLine}

Her Short (30-50 sn) için:
- 🎯 İlk 2 Saniye Kanca (sözlü + ekranda görünecek yazı)
- 🎙️ Kısa ve tempolu konuşma metni
- 🎥 Görsel / Kurgu / Altyazı İpucu
- 🔁 Döngü (Loop) veya CTA kapanışı`;

    default:
      return topic;
  }
}
