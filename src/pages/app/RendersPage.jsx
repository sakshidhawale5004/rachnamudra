import React, { useState } from 'react';
import { AppShell } from '../../components/AppShell.jsx';
import { AppPageHero } from '../../components/PageHero.jsx';
import { Icon } from '../../components/Icons.jsx';
import { Link, useNavigate } from '../../router.jsx';
import { useWorkspace } from '../../data/workspaceStore.jsx';

export function RendersPage() {
  const navigate = useNavigate();
  const { renders, toggleRenderLike, deleteRender, setStudioPreset, addExport, toast } = useWorkspace();
  const [filter, setFilter] = useState('All');

  const styles = ['All', 'Favorites', 'Minimalist', 'Scandinavian', 'Japandi', 'Mid-Century', 'Contemporary', 'Biophilic'];
  const list = renders.filter((r) => {
    if (filter === 'All') return true;
    if (filter === 'Favorites') return r.liked;
    return r.style === filter;
  });

  return (
    <AppShell pageTitle="Renders Archive">
      <AppPageHero
        kicker="4K Visual Library"
        title="Renders & Version History"
        subtitle={`${renders.length} generated architectural views archived across active projects.`}
        image="/rooms/room-1-living.jpg"
        actions={
          <Link to="/app/studio" className="btn btn-sm btn-pill" style={{ background: '#EFA724', color: '#141210', fontWeight: 700 }}>
            <Icon name="sparkles" size={14} /> New Render
          </Link>
        }
      />

      <div className="row wrap" style={{ gap: 6, marginBottom: 20 }}>
        {styles.map((s) => (
          <button key={s} className={`chip ${filter === s ? 'active' : ''}`} onClick={() => setFilter(s)}>
            {s}
          </button>
        ))}
      </div>

      <div className="grid-4">
        {list.map((r) => (
          <div key={r.id} className="card card-interactive" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div className="aspect-4-3">
              <img src={r.image} alt={r.title} className="img-cover" />
              <span className="badge badge-glass" style={{ position: 'absolute', top: 10, left: 10 }}>
                {r.version} · {r.resolution}
              </span>
              <button
                onClick={() => toggleRenderLike(r.id)}
                className="btn-icon"
                style={{
                  position: 'absolute',
                  top: 8,
                  right: 8,
                  width: 30,
                  height: 30,
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.9)',
                }}
              >
                <Icon
                  name="heart"
                  size={14}
                  fill={r.liked ? '#c2653a' : 'none'}
                  style={{ color: r.liked ? '#c2653a' : 'var(--ink-primary)' }}
                />
              </button>
            </div>
            <div style={{ padding: 14, display: 'flex', flexDirection: 'column', flex: 1, gap: 4 }}>
              <div style={{ fontWeight: 600, fontSize: 13.5 }}>{r.title}</div>
              <div className="text-xs muted">{r.project} · {r.time}</div>
              <div className="row" style={{ gap: 6, marginTop: 'auto', paddingTop: 12 }}>
                <button
                  className="btn btn-secondary btn-xs"
                  style={{ flex: 1 }}
                  onClick={() => {
                    setStudioPreset({ image: r.image, style: r.style, roomType: r.room });
                    navigate('/app/studio');
                  }}
                >
                  Open
                </button>
                <button
                  className="btn btn-secondary btn-xs"
                  title="Upscale & Export 4K"
                  onClick={() =>
                    addExport({
                      name: `${r.title.replace(/[^a-z0-9]+/gi, '_')}_4K.png`,
                      type: '4K Render',
                      project: r.project,
                      size: '12.4 MB',
                    })
                  }
                >
                  <Icon name="download" size={12} />
                </button>
                <button
                  className="btn btn-ghost btn-xs"
                  style={{ color: 'var(--danger)' }}
                  onClick={() => deleteRender(r.id)}
                  title="Delete"
                >
                  <Icon name="trash" size={12} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {!list.length && (
        <div className="card card-padded" style={{ textAlign: 'center', padding: 48 }}>
          <p className="muted">No renders match this filter yet.</p>
          <button className="btn btn-secondary btn-sm" style={{ marginTop: 12 }} onClick={() => setFilter('All')}>
            Show all renders
          </button>
        </div>
      )}
    </AppShell>
  );
}
