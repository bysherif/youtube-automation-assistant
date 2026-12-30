import React from 'react';
import {
  FileText,
  Search,
  Image as ImageIcon,
  Zap,
  Sparkles,
  Calendar,
  ArrowRight,
} from 'lucide-react';
import { TOOL_TYPES } from '../services/prompts';

const ICONS = {
  script: FileText,
  seo: Search,
  thumbnail: ImageIcon,
  shorts: Zap,
};

export default function HomeView({ library, settings, onOpenTool, onGoTab, onSelectItem }) {
  const totalCount = library.length;
  const plannedCount = library.filter((i) => i.status === 'planned').length;
  const publishedCount = library.filter((i) => i.status === 'published').length;
  const recent = library.slice(0, 3);

  const isLiveReady = Boolean(settings.baseUrl?.trim() && settings.apiKey?.trim()) && !settings.demoMode;

  return (
    <div>
      <div className="hero-card">
        <div className="hero-badge">
          <Sparkles size={13} />
          {isLiveReady ? 'Canlı API Aktif' : 'Demo & Hazır Şablon Modu'}
        </div>
        <h2>İçerik üretimini tek ekrandan otomatikleştir.</h2>
        <p>
          {settings.channelName
            ? `${settings.channelName} için dakikalar içinde senaryo, SEO paketi, kapak fikri ve Shorts üret.`
            : 'Senaryo, SEO başlık/etiket, thumbnail promptu ve viral Shorts metinlerini saniyeler içinde oluştur.'}
        </p>
        <button className="btn btn-primary btn-block" onClick={() => onOpenTool('script')}>
          <Sparkles size={16} />
          Yeni Video Senaryosu Üret
          <ArrowRight size={16} />
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{totalCount}</div>
          <div className="stat-label">Kayıtlı İçerik</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{plannedCount}</div>
          <div className="stat-label">Planlanan</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{publishedCount}</div>
          <div className="stat-label">Yayında</div>
        </div>
      </div>

      <div className="section-title-row">
        <h3 className="section-title">Hızlı Üretim Araçları</h3>
      </div>

      <div className="tool-grid">
        {TOOL_TYPES.map((tool) => {
          const Icon = ICONS[tool.id];
          return (
            <button key={tool.id} className="tool-card" onClick={() => onOpenTool(tool.id)}>
              <div
                className="tool-icon"
                style={{ background: `${tool.color}22`, color: tool.color }}
              >
                <Icon size={18} />
              </div>
              <h3>{tool.label}</h3>
              <p>{tool.description}</p>
            </button>
          );
        })}
      </div>

      <div className="section-title-row">
        <h3 className="section-title">Son Kaydedilenler</h3>
        <button className="link-btn" onClick={() => onGoTab('library')}>
          Tümünü Gör
        </button>
      </div>

      {recent.length === 0 ? (
        <div className="card empty-state">
          <h4>Henüz kayıtlı içerik yok</h4>
          <p>Yukarıdaki araçlardan biriyle ilk içeriğini üretip kütüphaneye ekleyebilirsin.</p>
        </div>
      ) : (
        recent.map((item) => {
          const tool = TOOL_TYPES.find((t) => t.id === item.type) || TOOL_TYPES[0];
          return (
            <div key={item.id} className="item-card" onClick={() => onSelectItem(item)}>
              <div className="item-card-top">
                <span
                  className="tag-pill"
                  style={{ background: `${tool.color}20`, color: tool.color }}
                >
                  {tool.shortLabel}
                </span>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                  {item.status === 'published'
                    ? 'Yayında'
                    : item.status === 'planned'
                    ? 'Planlandı'
                    : 'Taslak'}
                </span>
              </div>
              <h4 className="item-card-title">{item.title}</h4>
              <p className="item-card-preview">{item.content}</p>
              {item.scheduledDate && (
                <div className="item-meta-row">
                  <Calendar size={12} />
                  <span>Yayın: {item.scheduledDate}</span>
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}
