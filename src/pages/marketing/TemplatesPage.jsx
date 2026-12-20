import React, { useState } from 'react';
import { MarketingShell } from '../../components/MarketingShell.jsx';
import { Icon } from '../../components/Icons.jsx';
import { useNavigate } from '../../router.jsx';
import { TEMPLATES } from '../../data/projectsData.js';
import { useWorkspace } from '../../data/workspaceStore.jsx';

export function TemplatesPage() {
  const navigate = useNavigate();
  const { addProject, setStudioPreset } = useWorkspace();
  const [roomFilter, setRoomFilter] = useState('All');

  const rooms = ['All', 'Living Room', 'Dining Room', 'Kitchen', 'Bedroom', 'Bathroom', 'Entryway'];
  const items = roomFilter === 'All' ? TEMPLATES : TEMPLATES.filter((t) => t.category === roomFilter);

  return (
    <MarketingShell>
      <section className="m-section" style={{ paddingBottom: 40 }}>
        <div className="container">
          <div className="m-section-head">
            <span className="eyebrow">Starter Blueprints</span>
            <h1 className="m-display" style={{ fontSize: 'clamp(34px, 4.2vw, 54px)', marginTop: 10 }}>
              Launch faster with curated room templates.
            </h1>
            <p className="m-lead">Every template ships with pre-calibrated dimensions, style tokens, lighting presets, and pinned furniture specs ready to clone.</p>
          </div>

          <div className="row wrap" style={{ gap: 8, marginBottom: 26 }}>
            {rooms.map((r) => (
              <button key={r} className={`chip ${roomFilter === r ? 'active' : ''}`} onClick={() => setRoomFilter(r)}>
                {r}
              </button>
            ))}
          </div>

          <div className="grid-4">
            {items.map((tpl) => (
              <div key={tpl.id} className="card card-interactive" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div className="aspect-4-3">
                  <img src={tpl.image} alt={tpl.name} className="img-cover" />
                  <span className="badge badge-glass" style={{ position: 'absolute', top: 10, left: 10 }}>{tpl.style}</span>
                </div>
                <div style={{ padding: 16, display: 'flex', flexDirection: 'column', flex: 1, gap: 6 }}>
                  <div className="text-xs muted">{tpl.category} · {tpl.sqft}</div>
                  <div style={{ fontWeight: 600, fontSize: 14.5 }}>{tpl.name}</div>
                  <div className="text-xs muted">{tpl.items} pinned specs · {tpl.popularity}</div>
                  <div className="row" style={{ gap: 6, marginTop: 'auto', paddingTop: 12 }}>
                    <button
                      className="btn btn-primary btn-xs"
                      style={{ flex: 1 }}
                      onClick={() => {
                        addProject({ name: tpl.name, style: tpl.style, cover: tpl.image, sqft: parseInt(tpl.sqft, 10) || 480 });
                        setStudioPreset({ image: tpl.image, style: tpl.style, roomType: tpl.category });
                        navigate('/app/studio');
                      }}
                    >
                      Use Template
                    </button>
                    <button
                      className="btn btn-secondary btn-xs"
                      onClick={() => navigate('/app/floor-plan')}
                      title="Open Floor Plan"
                    >
                      <Icon name="floorplan" size={13} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
