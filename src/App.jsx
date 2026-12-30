import React, { useState, useEffect, useCallback } from 'react';
import {
  Home,
  Sparkles,
  FolderKanban,
  Settings,
  Play,
  X,
  Copy,
  Trash2,
  Check,
} from 'lucide-react';
import HomeView from './components/HomeView';
import GeneratorView from './components/GeneratorView';
import LibraryView from './components/LibraryView';
import SettingsView from './components/SettingsView';
import {
  loadSettings,
  saveSettings,
  loadLibrary,
  saveLibrary,
} from './services/storage';
import { TOOL_TYPES } from './services/prompts';

export default function App() {
  const [tab, setTab] = useState('home');
  const [activeTool, setActiveTool] = useState('script');
  const [settings, setSettings] = useState(() => loadSettings());
  const [library, setLibrary] = useState(() => loadLibrary());
  const [selectedItem, setSelectedItem] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  useEffect(() => {
    saveLibrary(library);
  }, [library]);

  const showToast = useCallback((msg) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  function handleOpenTool(toolId) {
    setActiveTool(toolId);
    setTab('generator');
  }

  function handleSaveItem(newItem) {
    setLibrary((prev) => [newItem, ...prev]);
  }

  function handleUpdateItem(id, patch) {
    setLibrary((prev) => prev.map((it) => (it.id === id ? { ...it, ...patch } : it)));
    setSelectedItem((prev) => (prev && prev.id === id ? { ...prev, ...patch } : prev));
  }

  function handleDeleteItem(id) {
    setLibrary((prev) => prev.filter((it) => it.id !== id));
    setSelectedItem(null);
    showToast('İçerik silindi');
  }

  function handleUpdateSettings(patch) {
    setSettings((prev) => ({ ...prev, ...patch }));
  }

  const isLive = Boolean(settings.baseUrl?.trim() && settings.apiKey?.trim()) && !settings.demoMode;
  const statusClass = isLive ? 'live' : settings.demoMode ? 'demo' : 'warn';
  const statusText = isLive ? 'Canlı API' : settings.demoMode ? 'Demo' : 'Ayar Gerekli';

  return (
    <div className="app-viewport">
      <div className="app-shell">
        <header className="app-header">
          <div className="brand">
            <div className="brand-icon">
              <Play size={16} fill="#fff" color="#fff" style={{ marginLeft: 2 }} />
            </div>
            <div className="brand-text">
              <h1>YouTube Automation</h1>
              <span>Assistant • Mobil Stüdyo</span>
            </div>
          </div>

          <button className="status-pill" onClick={() => setTab('settings')}>
            <span className={`status-dot ${statusClass}`} />
            {statusText}
          </button>
        </header>

        <main className="app-main">
          {tab === 'home' && (
            <HomeView
              library={library}
              settings={settings}
              onOpenTool={handleOpenTool}
              onGoTab={setTab}
              onSelectItem={setSelectedItem}
            />
          )}

          {tab === 'generator' && (
            <GeneratorView
              activeTool={activeTool}
              onToolChange={setActiveTool}
              settings={settings}
              onSaveItem={handleSaveItem}
              onOpenSettings={() => setTab('settings')}
              showToast={showToast}
            />
          )}

          {tab === 'library' && (
            <LibraryView library={library} onSelectItem={setSelectedItem} />
          )}

          {tab === 'settings' && (
            <SettingsView
              settings={settings}
              onUpdateSettings={handleUpdateSettings}
              library={library}
              onClearLibrary={() => setLibrary([])}
              showToast={showToast}
            />
          )}
        </main>

        <nav className="bottom-nav">
          <button
            className={`nav-btn ${tab === 'home' ? 'active' : ''}`}
            onClick={() => setTab('home')}
          >
            <Home size={20} />
            <span>Ana Sayfa</span>
          </button>
          <button
            className={`nav-btn ${tab === 'generator' ? 'active' : ''}`}
            onClick={() => setTab('generator')}
          >
            <Sparkles size={20} />
            <span>Üretici</span>
          </button>
          <button
            className={`nav-btn ${tab === 'library' ? 'active' : ''}`}
            onClick={() => setTab('library')}
          >
            <FolderKanban size={20} />
            <span>Kütüphane</span>
          </button>
          <button
            className={`nav-btn ${tab === 'settings' ? 'active' : ''}`}
            onClick={() => setTab('settings')}
          >
            <Settings size={20} />
            <span>Ayarlar</span>
          </button>
        </nav>

        {selectedItem && (
          <div className="modal-backdrop" onClick={() => setSelectedItem(null)}>
            <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <div>
                  <span
                    className="tag-pill"
                    style={{
                      marginBottom: 6,
                      background: `${(TOOL_TYPES.find((t) => t.id === selectedItem.type) || TOOL_TYPES[0]).color}22`,
                      color: (TOOL_TYPES.find((t) => t.id === selectedItem.type) || TOOL_TYPES[0]).color,
                    }}
                  >
                    {(TOOL_TYPES.find((t) => t.id === selectedItem.type) || TOOL_TYPES[0]).label}
                  </span>
                  <h3>{selectedItem.title}</h3>
                </div>
                <button className="icon-btn" onClick={() => setSelectedItem(null)}>
                  <X size={18} />
                </button>
              </div>

              <div className="field-grid-2">
                <div className="field" style={{ marginBottom: 0 }}>
                  <label>Durum</label>
                  <select
                    className="select"
                    value={selectedItem.status}
                    onChange={(e) =>
                      handleUpdateItem(selectedItem.id, { status: e.target.value })
                    }
                  >
                    <option value="draft">Taslak</option>
                    <option value="planned">Planlandı</option>
                    <option value="published">Yayında</option>
                  </select>
                </div>
                <div className="field" style={{ marginBottom: 0 }}>
                  <label>Yayın Tarihi</label>
                  <input
                    type="date"
                    className="input"
                    value={selectedItem.scheduledDate || ''}
                    onChange={(e) =>
                      handleUpdateItem(selectedItem.id, { scheduledDate: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="output-box" style={{ maxHeight: 360 }}>
                {selectedItem.content}
              </div>

              <div style={{ display: 'flex', gap: 10 }}>
                <button
                  className="btn btn-secondary btn-sm"
                  style={{ flex: 1 }}
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(selectedItem.content);
                      showToast('Panoya kopyalandı');
                    } catch {
                      showToast('Kopyalama başarısız');
                    }
                  }}
                >
                  <Copy size={14} />
                  Kopyala
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  style={{ flex: 1 }}
                  onClick={() => handleDeleteItem(selectedItem.id)}
                >
                  <Trash2 size={14} />
                  Sil
                </button>
              </div>
            </div>
          </div>
        )}

        {toast && (
          <div className="toast">
            <Check size={14} color="#34d399" />
            {toast}
          </div>
        )}
      </div>
    </div>
  );
}
