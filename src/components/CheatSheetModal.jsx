import { useState } from 'react';
import { X, BookOpen } from 'lucide-react';
import { CHEAT_SECTIONS } from '../data/cheatSheet';

export default function CheatSheetModal({ open, onClose }) {
  const [activeTab, setActiveTab] = useState(CHEAT_SECTIONS[0].id);

  if (!open) return null;

  const section = CHEAT_SECTIONS.find((s) => s.id === activeTab) || CHEAT_SECTIONS[0];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="文法速查卡"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <BookOpen size={21} color="var(--teal-500)" />
            <h2 style={{ fontSize: '1.22rem' }}>P5–P6 文法速查卡</h2>
          </div>
          <button
            id="cheatsheet-close-btn"
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="關閉"
          >
            <X size={17} />
          </button>
        </div>

        <div className="tab-row">
          {CHEAT_SECTIONS.map((sec) => (
            <button
              key={sec.id}
              id={`cheat-tab-${sec.id}`}
              type="button"
              className={`tab-btn ${activeTab === sec.id ? 'active' : ''}`}
              onClick={() => setActiveTab(sec.id)}
            >
              {sec.title}
            </button>
          ))}
        </div>

        <p className="muted" style={{ fontSize: '0.86rem', fontWeight: 600 }}>
          {section.subtitle}
        </p>

        <div style={{ overflowX: 'auto' }}>
          <table className="cheat-table">
            <thead>
              <tr>
                <th style={{ width: '26%' }}>重點</th>
                <th style={{ width: '34%' }}>點用？</th>
                <th style={{ width: '40%' }}>例句 / 記憶法</th>
              </tr>
            </thead>
            <tbody>
              {section.rows.map((row) => (
                <tr key={row.key}>
                  <td style={{ fontWeight: 800, color: 'var(--ink-primary)' }}>{row.key}</td>
                  <td>{row.usage}</td>
                  <td style={{ color: 'var(--teal-600)', fontWeight: 600 }}>{row.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
