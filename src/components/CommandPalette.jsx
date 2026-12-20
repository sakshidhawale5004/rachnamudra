import React, { useEffect, useState, useMemo } from 'react';
import { Icon } from './Icons.jsx';
import { ALL_PAGES } from '../data/routes.js';
import { PORTFOLIO_WORKS } from '../data/portfolioData.js';
import { useWorkspace } from '../data/workspaceStore.jsx';
import { useNavigate } from '../router.jsx';

export function CommandPalette() {
  const { cmdOpen, setCmdOpen } = useWorkspace();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setCmdOpen]);

  useEffect(() => {
    if (!cmdOpen) setQuery('');
  }, [cmdOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pages = ALL_PAGES.filter(
      (p) =>
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.group.toLowerCase().includes(q) ||
        p.keywords.toLowerCase().includes(q) ||
        p.path.toLowerCase().includes(q)
    ).slice(0, 10);
    const works = PORTFOLIO_WORKS.filter(
      (w) =>
        !q ||
        w.title.toLowerCase().includes(q) ||
        w.category.toLowerCase().includes(q) ||
        w.location.toLowerCase().includes(q) ||
        w.subtitle.toLowerCase().includes(q)
    ).slice(0, 6);
    return { pages, works };
  }, [query]);

  if (!cmdOpen) return null;

  const go = (path) => {
    setCmdOpen(false);
    navigate(path);
  };

  return (
    <div className="cmd-backdrop" onClick={() => setCmdOpen(false)}>
      <div className="cmd-box" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Quick navigation">
        <div className="cmd-input-row">
          <Icon name="search" size={18} style={{ color: 'var(--ink-muted)' }} />
          <input
            autoFocus
            className="cmd-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search selected works, drawings, materials, or pages..."
          />
          <span className="kbd">ESC</span>
        </div>

        <div className="cmd-list">
          {results.works.length > 0 && (
            <>
              <div className="cmd-group-label">Selected Works ({results.works.length})</div>
              {results.works.map((w) => (
                <button key={w.slug} className="cmd-item" onClick={() => go(`/work/${w.slug}`)}>
                  <img
                    src={w.cover}
                    alt=""
                    style={{ width: 32, height: 22, objectFit: 'cover', borderRadius: 4, flexShrink: 0 }}
                  />
                  <span style={{ fontWeight: 500 }}>{w.title}</span>
                  <span className="muted text-xs" style={{ marginLeft: 'auto' }}>
                    {w.category} · {w.year}
                  </span>
                </button>
              ))}
            </>
          )}

          {results.pages.length > 0 && (
            <>
              <div className="cmd-group-label" style={{ marginTop: 6 }}>Pages ({results.pages.length})</div>
              {results.pages.map((p) => (
                <button key={p.path} className="cmd-item" onClick={() => go(p.path)}>
                  <Icon name={p.icon} size={16} style={{ color: 'var(--ink-muted)' }} />
                  <span style={{ fontWeight: 500 }}>{p.title}</span>
                  <span className="badge badge-neutral" style={{ marginLeft: 'auto', fontSize: 10 }}>
                    {p.group}
                  </span>
                </button>
              ))}
            </>
          )}

          {!results.pages.length && !results.works.length && (
            <div style={{ padding: '28px 12px', textAlign: 'center', color: 'var(--ink-muted)' }}>
              No matches found for “{query}”.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
