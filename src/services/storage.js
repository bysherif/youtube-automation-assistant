const SETTINGS_KEY = 'yt_aa_settings_v1';
const LIBRARY_KEY = 'yt_aa_library_v1';

export const DEFAULT_SETTINGS = {
  baseUrl: import.meta.env.VITE_API_BASE_URL || '',
  apiKey: import.meta.env.VITE_API_KEY || '',
  model: import.meta.env.VITE_API_MODEL || 'gpt-4o-mini',
  demoMode: true,
  channelName: '',
  niche: 'Teknoloji & Yapay Zeka',
  audience: '18-34 yaş arası meraklı izleyiciler',
  defaultTone: 'Eğitici ve akıcı',
};

export const SAMPLE_LIBRARY = [
  {
    id: 'sample-1',
    type: 'script',
    title: 'Yapay Zeka ile 2027’de Pasif Gelir Rehberi',
    topic: 'Yapay zeka araçlarıyla YouTube otomasyonu',
    status: 'planned',
    scheduledDate: new Date(Date.now() + 86400000 * 2).toISOString().slice(0, 10),
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    source: 'demo',
    content: `🎯 HOOK (0:00 - 0:20)
"Çoğu kişi yapay zekayı sadece soru sormak için kullanıyor. Oysa sadece 3 ücretsiz araçla haftalık 4 video üreten sistemler kuruluyor."

📌 GİRİŞ (0:20 - 0:50)
Bu videoda kamera karşısına geçmeden, sıfırdan bir YouTube otomasyon akışını nasıl kurabileceğini adım adım göstereceğim.

🎬 ANA BÖLÜMLER
1. Doğru Niş Seçimi (0:50 - 2:30)
   - Yüksek RPM getiren evergreen konular
   - Rekabeti düşük alt kategoriler
2. Senaryo & Seslendirme Otomasyonu (2:30 - 5:00)
   - Kanca (hook) odaklı metin yapısı
   - Doğal tonlama ve tempo ayarları
3. Kurgu & Thumbnail Stratejisi (5:00 - 7:30)
   - İlk 3 saniyede görsel değişim kuralı
   - Tıklanabilir 2-3 kelimelik kapak yazısı

🚀 CTA & KAPANIŞ (7:30 - 8:00)
"Kullandığım şablonları yorumlara sabitliyorum. Bir sonraki videoda canlı vaka analizini kaçırmamak için abone ol!"`,
  },
  {
    id: 'sample-2',
    type: 'seo',
    title: 'YouTube SEO Paketi: Otomasyon Başlangıç',
    topic: 'Yeni başlayanlar için YouTube otomasyonu',
    status: 'draft',
    scheduledDate: '',
    createdAt: new Date(Date.now() - 3600000 * 20).toISOString(),
    source: 'demo',
    content: `🔥 YÜKSEK CTR BAŞLIK ÖNERİLERİ
1. Kamera Olmadan YouTube Kanalı Kurmak (Adım Adım 2027)
2. 30 Günde İlk 1.000 Abone: YouTube Otomasyon Sistemim
3. Yapay Zeka ile YouTube Videosu Üretmek Gerçekten Kazandırıyor mu?
4. Yeni Başlayanların Yaptığı 5 YouTube Hatası (Ve Çözümü)
5. Tek Başına Medya Şirketi Gibi Çalışmanın Yolu

📝 AÇIKLAMA (SEO UYUMLU)
Bu videoda sıfırdan YouTube otomasyon sistemi kurarken dikkat etmen gereken niş seçimi, senaryo yazımı, SEO ve thumbnail stratejilerini paylaşıyorum.

⏱️ BÖLÜMLER
00:00 Giriş & Hook
00:45 Niş Seçimi
02:30 Senaryo Şablonu
05:00 Kurgu İpuçları
07:15 Sonuç

🏷️ ETİKETLER
youtube otomasyonu, yapay zeka youtube, pasif gelir, içerik üreticiliği, youtube seo, kanal büyütme, video senaryo yazma, youtube shorts, youtube para kazanma, otomasyon araçları

#️⃣ HASHTAGLER
#YouTubeOtomasyonu #YapayZeka #YouTubeSEO #İçerikÜretimi #DijitalGirişim`,
  },
];

export function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_SETTINGS, ...parsed };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // ignore storage quota errors
  }
}

export function loadLibrary() {
  try {
    const raw = localStorage.getItem(LIBRARY_KEY);
    if (!raw) return SAMPLE_LIBRARY;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : SAMPLE_LIBRARY;
  } catch {
    return SAMPLE_LIBRARY;
  }
}

export function saveLibrary(items) {
  try {
    localStorage.setItem(LIBRARY_KEY, JSON.stringify(items));
  } catch {
    // ignore storage quota errors
  }
}
