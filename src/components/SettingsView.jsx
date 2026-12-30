import React, { useState } from 'react';
import {
  Eye,
  EyeOff,
  PlugZap,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Download,
  Trash2,
  ShieldAlert,
} from 'lucide-react';
import { testApiConnection } from '../services/api';
import { TONE_OPTIONS } from '../services/prompts';

export default function SettingsView({
  settings,
  onUpdateSettings,
  library,
  onClearLibrary,
  showToast,
}) {
  const [showKey, setShowKey] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState(null);

  async function handleTest() {
    setTesting(true);
    setTestResult(null);
    const res = await testApiConnection(settings);
    setTestResult(res);
    setTesting(false);
  }

  function handleExport() {
    const blob = new Blob([JSON.stringify(library, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `youtube-assistant-yedek-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('JSON yedeği indirildi');
  }

  function handleClear() {
    if (window.confirm('Tüm kayıtlı içerikler silinecek. Emin misiniz?')) {
      onClearLibrary();
      showToast('Kütüphane temizlendi');
    }
  }

  return (
    <div>
      <div className="notice info">
        <ShieldAlert size={16} style={{ flexShrink: 0, marginTop: 1 }} />
        <div>
          Güvenlik için API anahtarınız kaynak koduna gömülmez; yalnızca cihazınızın yerel
          depolamasında (`localStorage`) saklanır.
        </div>
      </div>

      <div className="card">
        <h3 style={{ margin: '0 0 12px', fontSize: 15 }}>API Bağlantısı (OpenAI Uyumlu)</h3>

        <div className="switch-row" style={{ marginBottom: 10 }}>
          <div>
            <h4>Demo Modu</h4>
            <p>Açıkken API çağrısı yapmadan yerel şablonlarla çalışır</p>
          </div>
          <button
            type="button"
            className={`switch ${settings.demoMode ? 'on' : ''}`}
            onClick={() => onUpdateSettings({ demoMode: !settings.demoMode })}
            aria-label="Demo Modu"
          >
            <div className="switch-knob" />
          </button>
        </div>

        <div className="field">
          <label>Base URL</label>
          <input
            className="input"
            placeholder="Örn: https://api.openai.com/v1"
            value={settings.baseUrl}
            onChange={(e) => onUpdateSettings({ baseUrl: e.target.value })}
          />
        </div>

        <div className="field">
          <label>API Anahtarı</label>
          <div className="input-with-icon">
            <input
              className="input"
              type={showKey ? 'text' : 'password'}
              placeholder="sk-..."
              value={settings.apiKey}
              onChange={(e) => onUpdateSettings({ apiKey: e.target.value })}
            />
            <button
              type="button"
              className="input-icon-btn"
              onClick={() => setShowKey((s) => !s)}
              aria-label="Anahtarı göster/gizle"
            >
              {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        <div className="field">
          <label>Model Adı</label>
          <input
            className="input"
            placeholder="gpt-4o-mini"
            value={settings.model}
            onChange={(e) => onUpdateSettings({ model: e.target.value })}
          />
        </div>

        {testResult && (
          <div className={`notice ${testResult.ok ? 'success' : 'error'}`}>
            {testResult.ok ? (
              <CheckCircle2 size={15} style={{ flexShrink: 0, marginTop: 1 }} />
            ) : (
              <AlertCircle size={15} style={{ flexShrink: 0, marginTop: 1 }} />
            )}
            <span>{testResult.message}</span>
          </div>
        )}

        <button
          className="btn btn-secondary btn-block"
          type="button"
          onClick={handleTest}
          disabled={testing}
        >
          {testing ? <Loader2 size={15} className="spin" /> : <PlugZap size={15} />}
          Bağlantıyı Test Et
        </button>
      </div>

      <div className="card">
        <h3 style={{ margin: '0 0 12px', fontSize: 15 }}>Kanal Profili</h3>
        <p style={{ margin: '-6px 0 12px', fontSize: 12, color: 'var(--text-muted)' }}>
          Bu bilgiler üretilen senaryo ve SEO promptlarına otomatik eklenir.
        </p>

        <div className="field">
          <label>Kanal Adı</label>
          <input
            className="input"
            placeholder="Örn: Dijital Stüdyo TR"
            value={settings.channelName}
            onChange={(e) => onUpdateSettings({ channelName: e.target.value })}
          />
        </div>

        <div className="field">
          <label>Niş / Kategori</label>
          <input
            className="input"
            placeholder="Örn: Teknoloji, Finans, Eğitim..."
            value={settings.niche}
            onChange={(e) => onUpdateSettings({ niche: e.target.value })}
          />
        </div>

        <div className="field">
          <label>Hedef Kitle</label>
          <input
            className="input"
            placeholder="Örn: 18-34 yaş arası girişimciler"
            value={settings.audience}
            onChange={(e) => onUpdateSettings({ audience: e.target.value })}
          />
        </div>

        <div className="field" style={{ marginBottom: 0 }}>
          <label>Varsayılan Ton</label>
          <select
            className="select"
            value={settings.defaultTone}
            onChange={(e) => onUpdateSettings({ defaultTone: e.target.value })}
          >
            {TONE_OPTIONS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="card">
        <h3 style={{ margin: '0 0 12px', fontSize: 15 }}>Veri Yönetimi</h3>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-secondary btn-sm" style={{ flex: 1 }} onClick={handleExport}>
            <Download size={14} />
            Yedeği İndir
          </button>
          <button className="btn btn-danger btn-sm" style={{ flex: 1 }} onClick={handleClear}>
            <Trash2 size={14} />
            Kütüphaneyi Sil
          </button>
        </div>
      </div>
    </div>
  );
}
