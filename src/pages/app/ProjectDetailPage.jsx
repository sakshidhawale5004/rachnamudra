import React from 'react';
import { AppShell } from '../../components/AppShell.jsx';
import { AppPageHero } from '../../components/PageHero.jsx';
import { Icon } from '../../components/Icons.jsx';
import { Link, useNavigate } from '../../router.jsx';
import { useWorkspace } from '../../data/workspaceStore.jsx';

export function ProjectDetailPage({ params }) {
  const navigate = useNavigate();
  const { projects, setStudioPreset, toast } = useWorkspace();
  const project = projects.find((p) => p.id === params?.id) || projects[0];

  return (
    <AppShell pageTitle={project.name}>
      <AppPageHero
        backTo="/app/projects"
        backLabel="Back to Projects"
        kicker={`${project.style} · ${project.status}`}
        title={project.name}
        subtitle={`${project.client} · ${project.location} · ${project.sqft.toLocaleString()} sq ft`}
        image={project.cover}
        actions={
          <>
            <Link to="/app/floor-plan" className="btn btn-outline-light btn-sm"><Icon name="floorplan" size={14} /> Floor Plan</Link>
            <Link to="/app/compare" className="btn btn-outline-light btn-sm"><Icon name="compare" size={14} /> Compare</Link>
            <button
              className="btn btn-sm btn-pill"
              style={{ background: '#EFA724', color: '#141210', fontWeight: 700 }}
              onClick={() => {
                setStudioPreset({ image: project.cover, style: project.style });
                navigate('/app/studio');
              }}
            >
              <Icon name="sparkles" size={14} /> Open in Studio
            </button>
          </>
        }
      />

      <div className="grid-4" style={{ marginBottom: 22 }}>
        <div className="kpi-card">
          <span className="kpi-label">Total Budget</span>
          <span className="kpi-value">${project.budget.toLocaleString()}</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Allocated Spend</span>
          <span className="kpi-value" style={{ color: 'var(--accent-text)' }}>${project.spent.toLocaleString()}</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Rooms Designed</span>
          <span className="kpi-value">{project.rooms.length}</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Completion</span>
          <span className="kpi-value">{project.progress}%</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.7fr) minmax(280px, 1fr)', gap: 20 }} className="pd-split">
        <div className="card card-padded">
          <div className="row-between" style={{ marginBottom: 16 }}>
            <h2 style={{ fontSize: 17 }}>Rooms &amp; Zones</h2>
            <Link to="/app/generate" className="btn btn-secondary btn-xs"><Icon name="plus" size={12} /> Add Room</Link>
          </div>
          <div className="stack" style={{ gap: 12 }}>
            {project.rooms.map((rm) => (
              <div
                key={rm.id}
                className="row-between wrap"
                style={{
                  padding: 12,
                  borderRadius: 14,
                  border: '1px solid var(--border-subtle)',
                  background: '#faf9f7',
                  gap: 12,
                }}
              >
                <div className="row" style={{ gap: 14 }}>
                  <img src={rm.image} alt={rm.name} style={{ width: 92, height: 64, objectFit: 'cover', borderRadius: 10 }} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14.5 }}>{rm.name}</div>
                    <div className="text-xs muted">{rm.style} · {rm.sqft} sq ft · Est. ${rm.budget.toLocaleString()}</div>
                    <span className={`badge ${rm.status === 'Approved' ? 'badge-sage' : 'badge-accent'}`} style={{ marginTop: 6 }}>
                      {rm.status}
                    </span>
                  </div>
                </div>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setStudioPreset({ image: rm.image, style: rm.style, roomType: rm.name });
                    navigate('/app/studio');
                  }}
                >
                  Open Studio
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="stack" style={{ gap: 18 }}>
          <div className="card card-padded">
            <h2 style={{ fontSize: 16, marginBottom: 14 }}>Project Milestones</h2>
            <div className="stack" style={{ gap: 12 }}>
              {project.milestones.map((m) => (
                <div key={m.title} className="row" style={{ alignItems: 'flex-start', gap: 10 }}>
                  <Icon
                    name={m.done ? 'checkCircle' : 'clock'}
                    size={16}
                    style={{ color: m.done ? 'var(--sage)' : 'var(--ink-muted)', marginTop: 2, flexShrink: 0 }}
                  />
                  <div>
                    <div style={{ fontSize: 13, fontWeight: m.done ? 600 : 500, textDecoration: m.done ? 'none' : 'none' }}>
                      {m.title}
                    </div>
                    <div className="text-xs muted">{m.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card card-padded">
            <h2 style={{ fontSize: 16, marginBottom: 10 }}>Client Delivery</h2>
            <p className="text-xs muted" style={{ marginBottom: 14 }}>Share a live approval portal link with {project.client}.</p>
            <button
              className="btn btn-primary btn-sm"
              style={{ width: '100%' }}
              onClick={() => toast('Copied shareable client portal link')}
            >
              <Icon name="share" size={14} /> Copy Portal Magic Link
            </button>
            <Link to="/app/exports" className="btn btn-secondary btn-sm" style={{ width: '100%', marginTop: 8 }}>
              <Icon name="download" size={14} /> Export Presentation PDF
            </Link>
          </div>
        </div>
      </div>
      <style>{`@media (max-width: 980px) { .pd-split { grid-template-columns: 1fr !important; } }`}</style>
    </AppShell>
  );
}
