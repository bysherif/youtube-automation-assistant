import React, { useState } from 'react';
import {
  FileText,
  Search,
  Image as ImageIcon,
  Zap,
  Sparkles,
  Copy,
  BookmarkPlus,
  RefreshCw,
  Loader2,
  AlertTriangle,
  CalendarPlus,
} from 'lucide-react';
import { TOOL_TYPES, DURATION_OPTIONS, TONE_OPTIONS } from '../services/prompts';
import { generateContent } from '../services/api';

const ICONS = {
  script: FileText,
  seo: Search,
  thumbnail: ImageIcon,
  shorts: Zap,
};

export default function GeneratorView({
  activeTool,
  onToolChange,
  settings,
  onSaveItem,
  onOpenSettings,
  showToast,
}) {
  const [topic, setTopic] = useState('');
  const [duration, setDuration] = useState(DURATION_OPTIONS[2]);
  const [tone, setTone] = useState(settings.defaultTone || TONE_OPTIONS[0]);
  const [extraNotes, setExtraNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const toolInfo = TOOL_TYPES.find((t) => t.id === activeTool) || TOOL_TYPES[0];
  const isLiveMode = Boolean(settings.baseUrl?.trim() && settings.apiKey?.trim()) && !settings.demoMode;

  async function handleGenerate(e) {
    if (e) e.preventDefault();
    if (!topic.trim()) {
      setError('Lütfen bir video konusu veya fikri girin.');
      return;
    }

    setError('');
    setLoading(true);
    try {
      const output = await generateContent({
        settings,
        type: activeTool,
        topic,
        duration,
        tone,
        extraNotes,
      });
      setResult({
        ...output,
        type: activeTool,
        topic: topic.trim(),
        createdAt: new Date().toISOString(),
      });
    } catch (err) {
      setError(err.message || 'İçerik üretilirken bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  }

  async function handleCopy() {
    if (!result?.text) return;
    try {
      await navigator.clipboard.writeText(result.text);
      showToast('Panoya kopyalandı');
    } catch {
      showToast('Kopyalama başarısız');
    }
  }

  function handleSave(asPlanned = false) {
    if (!result?.text) return;
    const prefix = toolInfo.shortLabel;
    const cleanTitle = result.topic.length > 52 ? `${result.topic.slice(0, 52)}...` : result.topic;
    onSaveItem({
      id: `item-${Date.now()}`,
      type: result.type,
      title: `${prefix}: ${cleanTitle}`,
      topic: result.topic,
      content: result.text,
      status: asPlanned ? 'planned' : 'draft',
      scheduledDate: asPlanned ? new Date(Date.now() + 86400000 * 3).toISOString().slice(0, 10) : '',
      createdAt: result.createdAt,
      source: result.source,
    });
    showToast(asPlanned ? 'Takvime eklendi' : 'Kütüphaneye kaydedildi');
  }

  return (
    <div>
      <div className="chip-row">
        {TOOL_TYPES.map((tool) => {
          const Icon = ICONS[tool.id];
          return (
            <button
              key={tool.id}
              className={`chip ${activeTool === tool.id ? 'active' : ''}`}
              onClick={() => {
                onToolChange(tool.id);
                setError('');
              }}
            >
              <Icon size={14} />
              {tool.shortLabel}
            </button>
          );
        })}
      </div>

      {!isLiveMode && (
        <div className="notice warn">
          <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
          <div>
            <strong>Demo Modu aktif.</strong> Gerçek API yanıtı almak için{' '}
            <button
              className="link-btn"
              style={{ padding: 0, textDecoration: 'underline', color: '#fde68a' }}
              onClick={onOpenSettings}
            >
              Ayarlar
            </button>
            ’dan Base URL ve API anahtarınızı girip Demo Modu’nu kapatın.
          </div>
        </div>
      )}

      <form className="card" onSubmit={handleGenerate}>
        <div style={{ marginBottom: 12 }}>
          <h3 style={{ margin: '0 0 4px', fontSize: 16 }}>{toolInfo.label} Üretici</h3>
          <p style={{ margin: 0, fontSize: 12, color: 'var(--text-secondary)' }}>
            {toolInfo.description}
          </p>
        </div>

        <div className="field">
          <label>Video Konusu / Ana Fikir *</label>
          <textarea
            className="textarea"
            placeholder={toolInfo.placeholder}
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
        </div>

        <div className="field-grid-2">
          {activeTool === 'script' ? (
            <div className="field">
              <label>Hedef Süre</label>
              <select
                className="select"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              >
                {DURATION_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div className="field">
              <label>Kanal Nişi</label>
              <input
                className="input"
                value={settings.niche || ''}
                readOnly
                style={{ opacity: 0.75 }}
              />
            </div>
          )}

          <div className="field">
            <label>Anlatım Tonu</label>
            <select className="select" value={tone} onChange={(e) => setTone(e.target.value)}>
              {TONE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="field">
          <label>Ek Notlar (Opsiyonel)</label>
          <input
            className="input"
            placeholder="Örn: Sponsor geçişi ekle, başlangıç seviyesine anlat..."
            value={extraNotes}
            onChange={(e) => setExtraNotes(e.target.value)}
          />
        </div>

        {error && (
          <div className="notice error">
            <AlertTriangle size={15} style={{ flexShrink: 0, marginTop: 1 }} />
            <span>{error}</span>
          </div>
        )}

        <button className="btn btn-primary btn-block" type="submit" disabled={loading}>
          {loading ? (
            <>
              <Loader2 size={16} className="spin" />
              Üretiliyor...
            </>
          ) : (
            <>
              <Sparkles size={16} />
              {toolInfo.label} Oluştur
            </>
          )}
        </button>
      </form>

      {result && (
        <div className="card">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 10,
            }}
          >
            <h4 style={{ margin: 0, fontSize: 14 }}>Üretilen Çıktı</h4>
            <span
              className="tag-pill"
              style={{
                background:
                  result.source === 'live'
                    ? 'rgba(16, 185, 129, 0.16)'
                    : 'rgba(245, 158, 11, 0.16)',
                color: result.source === 'live' ? '#34d399' : '#fbbf24',
              }}
            >
              {result.source === 'live' ? `Canlı • ${result.model}` : 'Demo Çıktısı'}
            </span>
          </div>

          <div className="output-box">{result.text}</div>

          <div className="action-bar">
            <button className="btn btn-secondary btn-sm" onClick={handleCopy}>
              <Copy size={14} />
              Kopyala
            </button>
            <button className="btn btn-secondary btn-sm" onClick={() => handleSave(false)}>
              <BookmarkPlus size={14} />
              Kaydet
            </button>
            <button className="btn btn-ghost btn-sm" onClick={() => handleSave(true)}>
              <CalendarPlus size={14} />
              Takvime Ekle
            </button>
            <button className="btn btn-ghost btn-sm" onClick={handleGenerate} disabled={loading}>
              <RefreshCw size={14} />
              Yeniden Üret
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
