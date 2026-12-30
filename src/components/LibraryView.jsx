import React, { useState } from 'react';
import { Calendar, Search, FolderOpen } from 'lucide-react';
import { TOOL_TYPES } from '../services/prompts';

const STATUS_LABELS = {
  draft: { label: 'Taslak', color: '#a1a1aa' },
  planned: { label: 'Planlandı', color: '#3b82f6' },
  published: { label: 'Yayında', color: '#10b981' },
};

export default function LibraryView({ library, onSelectItem }) {
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = library.filter((item) => {
    if (typeFilter !== 'all' && item.type !== typeFilter) return false;
    if (statusFilter !== 'all' && item.status !== statusFilter) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        item.content.toLowerCase().includes(q) ||
        (item.topic || '').toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div>
      <div className="field" style={{ position: 'relative' }}>
        <Search
          size={16}
          style={{
            position: 'absolute',
            left: 12,
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--text-muted)',
          }}
        />
        <input
          className="input"
          style={{ paddingLeft: 38 }}
          placeholder="Senaryo, başlık veya içerik ara..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="chip-row">
        <button
          className={`chip ${typeFilter === 'all' ? 'active' : ''}`}
          onClick={() => setTypeFilter('all')}
        >
          Tümü ({library.length})
        </button>
        {TOOL_TYPES.map((t) => (
          <button
            key={t.id}
            className={`chip ${typeFilter === t.id ? 'active' : ''}`}
            onClick={() => setTypeFilter(t.id)}
          >
            {t.shortLabel}
          </button>
        ))}
      </div>

      <div className="chip-row" style={{ marginTop: -4 }}>
        {[
          { id: 'all', label: 'Tüm Durumlar' },
          { id: 'draft', label: 'Taslak' },
          { id: 'planned', label: 'Planlandı' },
          { id: 'published', label: 'Yayında' },
        ].map((st) => (
          <button
            key={st.id}
            className={`chip ${statusFilter === st.id ? 'active' : ''}`}
            style={{
              padding: '5px 10px',
              fontSize: 11.5,
              ...(statusFilter === st.id ? { background: '#2d2d37', borderColor: '#454554' } : {}),
            }}
            onClick={() => setStatusFilter(st.id)}
          >
            {st.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="card empty-state">
          <FolderOpen size={28} />
          <h4>Eşleşen içerik bulunamadı</h4>
          <p>Filtreleri değiştirin veya Üretici sekmesinden yeni içerik ekleyin.</p>
        </div>
      ) : (
        filtered.map((item) => {
          const tool = TOOL_TYPES.find((t) => t.id === item.type) || TOOL_TYPES[0];
          const st = STATUS_LABELS[item.status] || STATUS_LABELS.draft;
          return (
            <div key={item.id} className="item-card" onClick={() => onSelectItem(item)}>
              <div className="item-card-top">
                <span
                  className="tag-pill"
                  style={{ background: `${tool.color}20`, color: tool.color }}
                >
                  {tool.shortLabel}
                </span>
                <span
                  className="tag-pill"
                  style={{ background: `${st.color}20`, color: st.color }}
                >
                  {st.label}
                </span>
              </div>
              <h4 className="item-card-title">{item.title}</h4>
              <p className="item-card-preview">{item.content}</p>
              <div className="item-meta-row">
                {item.scheduledDate && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <Calendar size={12} />
                    {item.scheduledDate}
                  </span>
                )}
                <span>{new Date(item.createdAt).toLocaleDateString('tr-TR')}</span>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
