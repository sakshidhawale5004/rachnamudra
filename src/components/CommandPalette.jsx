import React, { useEffect, useState, useMemo } from 'react';
import { Icon } from './Icons.jsx';
import { ALL_PAGES } from '../data/routes.js';
import { CATALOG_ITEMS } from '../data/catalogData.js';
import { useWorkspace } from '../data/workspaceStore.jsx';
import { useNavigate } from '../router.jsx';

export function CommandPalette() {
  const { cmdOpen, setCmdOpen, projects, setActiveProjectId, toast } = useWorkspace();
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
    ).slice(0, 12);
    const projs = projects.filter((p) => !q || p.name.toLowerCase().includes(q) || p.client.toLowerCase().includes(q)).slice(0, 4);
    const items = q
      ? CATALOG_ITEMS.filter((c) => c.name.toLowerCase().includes(q) || c.category.toLowerCase().includes(q)).slice(0, 4)
      : [];
    return { pages, projs, items };
  }, [query, projects]);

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
            placeholder="Jump across all 30 Rachnamudra pages, projects, or materials..."
          />
          <span className="kbd">ESC</span>
        </div>

        <div className="cmd-list">
          {results.pages.length > 0 && (
            <>
              <div className="cmd-group-label">Pages ({results.pages.length})</div>
              {results.pages.map((p) => (
                <button key={p.path} className="cmd-item" onClick={() => go(p.path)}>
                  <Icon name={p.icon} size={16} style={{ color: 'var(--ink-muted)' }} />
                  <span style={{ fontWeight: 500 }}>{p.title}</span>
                  <span className="badge badge-neutral" style={{ marginLeft: 'auto', fontSize: 10.5 }}>
                    {p.group}
                  </span>
                </button>
              ))}
            </>
          )}

          {results.projs.length > 0 && (
            <>
              <div className="cmd-group-label" style={{ marginTop: 6 }}>
                Projects
              </div>
              {results.projs.map((p) => (
                <button
                  key={p.id}
                  className="cmd-item"
                  onClick={() => {
                    setActiveProjectId(p.id);
                    go(`/app/projects/${p.id}`);
                  }}
                >
                  <img
                    src={p.cover}
                    alt=""
                    style={{ width: 26, height: 20, objectFit: 'cover', borderRadius: 4 }}
                  />
                  <span style={{ fontWeight: 500 }}>{p.name}</span>
                  <span className="muted text-xs" style={{ marginLeft: 'auto' }}>
                    {p.client}
                  </span>
                </button>
              ))}
            </>
          )}

          {results.items.length > 0 && (
            <>
              <div className="cmd-group-label" style={{ marginTop: 6 }}>
                Furniture Catalog
              </div>
              {results.items.map((item) => (
                <button
                  key={item.id}
                  className="cmd-item"
                  onClick={() => {
                    toast(`Opened ${item.name} in Catalog`);
                    go('/app/catalog');
                  }}
                >
                  <span
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: 4,
                      background: item.swatch,
                      border: '1px solid rgba(0,0,0,0.1)',
                    }}
                  />
                  <span style={{ fontWeight: 500 }}>{item.name}</span>
                  <span className="tabular text-xs muted" style={{ marginLeft: 'auto' }}>
                    ${item.price.toLocaleString()}
                  </span>
                </button>
              ))}
            </>
          )}

          {!results.pages.length && !results.projs.length && !results.items.length && (
            <div style={{ padding: '28px 12px', textAlign: 'center', color: 'var(--ink-muted)' }}>
              No matches found for “{query}”.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
