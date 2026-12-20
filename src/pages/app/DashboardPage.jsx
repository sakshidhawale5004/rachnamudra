import React from 'react';
import { AppShell } from '../../components/AppShell.jsx';
import { AppPageHero } from '../../components/PageHero.jsx';
import { Icon } from '../../components/Icons.jsx';
import { Sparkline } from '../../components/MiniCharts.jsx';
import { Link, useNavigate } from '../../router.jsx';
import { useWorkspace } from '../../data/workspaceStore.jsx';

export function DashboardPage() {
  const navigate = useNavigate();
  const { projects, renders, cartTotal, credits, creditsTotal, user, setActiveProjectId } = useWorkspace();

  const quickActions = [
    { icon: 'camera', title: 'Transform Photo', desc: 'Upload a room snapshot', to: '/app/generate?mode=photo', tone: 'var(--accent-soft)', color: 'var(--accent-text)' },
    { icon: 'floorplan', title: 'Edit Floor Plan', desc: '2D CAD & 3D cutaway', to: '/app/floor-plan', tone: 'var(--blueprint-soft)', color: 'var(--blueprint)' },
    { icon: 'sparkles', title: 'AI Design Studio', desc: 'Prompt & shoppable pins', to: '/app/studio', tone: 'var(--sage-soft)', color: 'var(--sage)' },
    { icon: 'sun', title: 'Lighting Lab', desc: 'Test dusk & Kelvin glow', to: '/app/lighting', tone: 'var(--amber-soft)', color: 'var(--amber)' },
  ];

  return (
    <AppShell pageTitle="Dashboard">
      <AppPageHero
        kicker="Rachnamudra Studio Command"
        title="Good afternoon, Rushikesh."
        subtitle={`${user.workspace} · ${projects.length} active design-build projects · 2 client approvals awaiting review.`}
        image="/rooms/room-7-view.jpg"
        actions={
          <>
            <Link to="/app/floor-plan" className="btn btn-outline-light btn-sm btn-pill">
              <Icon name="floorplan" size={14} /> Open Blueprint
            </Link>
            <Link to="/app/studio" className="btn btn-sm btn-pill" style={{ background: '#EFA724', color: '#141210', fontWeight: 700 }}>
              <Icon name="sparkles" size={14} /> Open Studio
            </Link>
          </>
        }
      />

      {/* Quick Start Actions */}
      <div className="grid-4" style={{ marginBottom: 22 }}>
        {quickActions.map((qa) => (
          <Link key={qa.title} to={qa.to} className="card card-interactive row" style={{ padding: 16, gap: 13 }}>
            <span
              style={{
                width: 40,
                height: 40,
                borderRadius: 11,
                background: qa.tone,
                color: qa.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Icon name={qa.icon} size={18} />
            </span>
            <div>
              <div style={{ fontWeight: 600, fontSize: 13.5 }}>{qa.title}</div>
              <div className="text-xs muted">{qa.desc}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* KPI Cards */}
      <div className="grid-4" style={{ marginBottom: 24 }}>
        <div className="kpi-card">
          <div className="row-between">
            <span className="kpi-label">Active Projects</span>
            <span className="badge badge-sage">+2 this mo</span>
          </div>
          <div className="kpi-value">{projects.length}</div>
          <Sparkline data={[3, 4, 4, 5, 5, 6, projects.length]} color="#2E6651" height={34} />
        </div>
        <div className="kpi-card">
          <div className="row-between">
            <span className="kpi-label">4K AI Renders</span>
            <span className="badge badge-accent">Live</span>
          </div>
          <div className="kpi-value">{renders.length + 140}</div>
          <Sparkline data={[18, 26, 22, 34, 30, 42, 48]} color="#C2653A" height={34} />
        </div>
        <div className="kpi-card">
          <div className="row-between">
            <span className="kpi-label">Spec Sheet Total</span>
            <Link to="/app/shopping-list" className="text-xs" style={{ color: 'var(--accent-text)', fontWeight: 600 }}>View BOQ</Link>
          </div>
          <div className="kpi-value">${cartTotal.toLocaleString()}</div>
          <Sparkline data={[6400, 8200, 9100, 10800, 12100, cartTotal]} color="#285B86" height={34} />
        </div>
        <div className="kpi-card">
          <div className="row-between">
            <span className="kpi-label">Render Credits</span>
            <span className="text-xs muted tabular">{creditsTotal} max</span>
          </div>
          <div className="kpi-value">{credits}</div>
          <div className="progress" style={{ height: 7, marginTop: 14 }}>
            <div className="progress-fill accent" style={{ width: `${(credits / creditsTotal) * 100}%` }} />
          </div>
        </div>
      </div>

      {/* Main Split: Active Projects + Activity Feed */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.8fr) minmax(280px, 1fr)', gap: 20 }} className="dash-split">
        <div className="card card-padded">
          <div className="row-between" style={{ marginBottom: 16 }}>
            <h2 style={{ fontSize: 17 }}>Active Projects</h2>
            <Link to="/app/projects" className="text-xs" style={{ color: 'var(--accent-text)', fontWeight: 600 }}>View all →</Link>
          </div>
          <div className="grid-2" style={{ gap: 14 }}>
            {projects.slice(0, 4).map((p) => (
              <div
                key={p.id}
                className="card card-interactive"
                style={{ overflow: 'hidden', cursor: 'pointer' }}
                onClick={() => {
                  setActiveProjectId(p.id);
                  navigate(`/app/projects/${p.id}`);
                }}
              >
                <div className="aspect-16-9">
                  <img src={p.cover} alt={p.name} className="img-cover" />
                  <span
                    className={`badge ${p.status === 'Approved' ? 'badge-sage' : p.status === 'In Review' ? 'badge-accent' : 'badge-glass'}`}
                    style={{ position: 'absolute', top: 10, left: 10 }}
                  >
                    {p.status}
                  </span>
                </div>
                <div style={{ padding: 14 }}>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{p.name}</div>
                  <div className="text-xs muted" style={{ marginTop: 2 }}>{p.client} · {p.sqft.toLocaleString()} sq ft</div>
                  <div className="row-between" style={{ marginTop: 10, fontSize: 11.5 }}>
                    <span className="muted">Progress</span>
                    <span className="tabular" style={{ fontWeight: 600 }}>{p.progress}%</span>
                  </div>
                  <div className="progress" style={{ marginTop: 4 }}>
                    <div className="progress-fill" style={{ width: `${p.progress}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="stack" style={{ gap: 18 }}>
          <div className="card card-padded">
            <h2 style={{ fontSize: 16, marginBottom: 14 }}>Recent Activity</h2>
            <div className="stack" style={{ gap: 12 }}>
              {[
                ['MM', '#9A3208', 'Maya Mehta approved Living Pavilion v4', '22m ago'],
                ['RS', '#141210', 'Er. Rushikesh exported DXF blueprint Rev 3', '2h ago'],
                ['MD', '#2B6247', 'Meera swapped coffee table (−$880)', '4h ago'],
                ['RJ', '#26567D', 'Rohan upscaled 3 Dusk renders to 4K', 'Yesterday'],
              ].map(([ini, bg, txt, time]) => (
                <div key={txt} className="row" style={{ alignItems: 'flex-start', gap: 10 }}>
                  <span className="avatar avatar-sm" style={{ background: bg }}>{ini}</span>
                  <div>
                    <div style={{ fontSize: 12.5, lineHeight: 1.4 }}>{txt}</div>
                    <div className="text-xs muted">{time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card card-padded">
            <div className="row-between" style={{ marginBottom: 12 }}>
              <h2 style={{ fontSize: 16 }}>Latest Renders</h2>
              <Link to="/app/renders" className="text-xs" style={{ color: 'var(--accent-text)', fontWeight: 600 }}>Gallery →</Link>
            </div>
            <div className="grid-2" style={{ gap: 8 }}>
              {renders.slice(0, 4).map((r) => (
                <Link key={r.id} to="/app/renders" className="aspect-4-3" style={{ borderRadius: 10 }}>
                  <img src={r.image} alt={r.title} className="img-cover" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`@media (max-width: 980px) { .dash-split { grid-template-columns: 1fr !important; } }`}</style>
    </AppShell>
  );
}
