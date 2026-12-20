import React, { useState } from 'react';
import { AppShell } from '../../components/AppShell.jsx';
import { Icon } from '../../components/Icons.jsx';
import { useNavigate } from '../../router.jsx';
import { useWorkspace } from '../../data/workspaceStore.jsx';

export function ProjectsPage() {
  const navigate = useNavigate();
  const { projects, addProject, setActiveProjectId } = useWorkspace();
  const [view, setView] = useState('grid');
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [draft, setDraft] = useState({ name: '', client: '', location: 'New York, NY', style: 'Minimalist', sqft: 1850, budget: 55000 });

  const statuses = ['All', 'Drafting', 'In Progress', 'In Review', 'Approved'];
  const filtered = projects.filter((p) => {
    const matchStatus = statusFilter === 'All' || p.status === statusFilter;
    const q = query.trim().toLowerCase();
    const matchQ = !q || p.name.toLowerCase().includes(q) || p.client.toLowerCase().includes(q) || p.style.toLowerCase().includes(q);
    return matchStatus && matchQ;
  });

  const handleCreate = (e) => {
    e.preventDefault();
    const created = addProject(draft);
    setModalOpen(false);
    setDraft({ name: '', client: '', location: 'New York, NY', style: 'Minimalist', sqft: 1850, budget: 55000 });
    navigate(`/app/projects/${created.id}`);
  };

  return (
    <AppShell pageTitle="Projects">
      <div className="app-page-header">
        <div>
          <h1 className="app-page-title">Projects Library</h1>
          <p className="app-page-subtitle">{projects.length} residential and commercial design-build projects in Rachnamudra.</p>
        </div>
        <div className="app-page-actions">
          <div className="tabs">
            <button className={`tab ${view === 'grid' ? 'active' : ''}`} onClick={() => setView('grid')}>
              <Icon name="grid" size={14} /> Grid
            </button>
            <button className={`tab ${view === 'table' ? 'active' : ''}`} onClick={() => setView('table')}>
              <Icon name="list" size={14} /> Table
            </button>
          </div>
          <button className="btn btn-primary btn-sm" onClick={() => setModalOpen(true)}>
            <Icon name="plus" size={14} /> New Project
          </button>
        </div>
      </div>

      <div className="row-between wrap" style={{ marginBottom: 20, gap: 12 }}>
        <div className="row wrap" style={{ gap: 6 }}>
          {statuses.map((st) => (
            <button key={st} className={`chip ${statusFilter === st ? 'active' : ''}`} onClick={() => setStatusFilter(st)}>
              {st}
            </button>
          ))}
        </div>
        <div className="input-with-icon" style={{ minWidth: 240 }}>
          <Icon name="search" size={15} />
          <input className="input" style={{ height: 34 }} placeholder="Search projects or clients..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>

      {view === 'grid' ? (
        <div className="grid-3">
          {filtered.map((p) => (
            <div
              key={p.id}
              className="card card-interactive"
              style={{ overflow: 'hidden', cursor: 'pointer' }}
              onClick={() => {
                setActiveProjectId(p.id);
                navigate(`/app/projects/${p.id}`);
              }}
            >
              <div className="aspect-16-10">
                <img src={p.cover} alt={p.name} className="img-cover" />
                <span
                  className={`badge ${p.status === 'Approved' ? 'badge-sage' : p.status === 'In Review' ? 'badge-accent' : 'badge-glass'}`}
                  style={{ position: 'absolute', top: 12, left: 12 }}
                >
                  {p.status}
                </span>
              </div>
              <div style={{ padding: 18 }}>
                <div className="text-xs muted">{p.style} · {p.location}</div>
                <div style={{ fontWeight: 700, fontSize: 16, marginTop: 4 }}>{p.name}</div>
                <div className="text-xs muted" style={{ marginTop: 2 }}>{p.client} · {p.rooms.length} rooms · {p.sqft.toLocaleString()} sq ft</div>
                <div className="row-between" style={{ marginTop: 14, fontSize: 12.5 }}>
                  <span className="tabular" style={{ fontWeight: 600 }}>${p.budget.toLocaleString()}</span>
                  <span className="muted">Updated {p.updatedAt}</span>
                </div>
                <div className="progress" style={{ marginTop: 8 }}>
                  <div className="progress-fill" style={{ width: `${p.progress}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card">
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Project</th>
                  <th>Client</th>
                  <th>Style</th>
                  <th>Area</th>
                  <th>Budget</th>
                  <th>Status</th>
                  <th>Updated</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr
                    key={p.id}
                    style={{ cursor: 'pointer' }}
                    onClick={() => {
                      setActiveProjectId(p.id);
                      navigate(`/app/projects/${p.id}`);
                    }}
                  >
                    <td>
                      <div className="row">
                        <img src={p.cover} alt="" style={{ width: 42, height: 30, objectFit: 'cover', borderRadius: 6 }} />
                        <span style={{ fontWeight: 600 }}>{p.name}</span>
                      </div>
                    </td>
                    <td>{p.client}</td>
                    <td><span className="badge badge-neutral">{p.style}</span></td>
                    <td className="tabular">{p.sqft.toLocaleString()} sq ft</td>
                    <td className="tabular" style={{ fontWeight: 600 }}>${p.budget.toLocaleString()}</td>
                    <td><span className={`badge ${p.status === 'Approved' ? 'badge-sage' : 'badge-accent'}`}>{p.status}</span></td>
                    <td className="muted">{p.updatedAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {modalOpen && (
        <div className="modal-backdrop" onClick={() => setModalOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 style={{ fontSize: 18 }}>Create New Project</h2>
              <button className="btn-icon" onClick={() => setModalOpen(false)}><Icon name="x" size={18} /></button>
            </div>
            <form onSubmit={handleCreate}>
              <div className="modal-body stack" style={{ gap: 14 }}>
                <div className="field">
                  <label className="field-label">Project name</label>
                  <input className="input" required value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="Villa Solace Courtyard" />
                </div>
                <div className="grid-2" style={{ gap: 12 }}>
                  <div className="field">
                    <label className="field-label">Client</label>
                    <input className="input" value={draft.client} onChange={(e) => setDraft({ ...draft, client: e.target.value })} placeholder="Arjun & Maya" />
                  </div>
                  <div className="field">
                    <label className="field-label">Location</label>
                    <input className="input" value={draft.location} onChange={(e) => setDraft({ ...draft, location: e.target.value })} />
                  </div>
                </div>
                <div className="grid-3" style={{ gap: 10 }}>
                  <div className="field">
                    <label className="field-label">Style</label>
                    <select className="select" value={draft.style} onChange={(e) => setDraft({ ...draft, style: e.target.value })}>
                      <option>Minimalist</option>
                      <option>Scandinavian</option>
                      <option>Japandi</option>
                      <option>Mid-Century</option>
                      <option>Contemporary</option>
                      <option>Biophilic</option>
                    </select>
                  </div>
                  <div className="field">
                    <label className="field-label">Sq ft</label>
                    <input className="input" type="number" value={draft.sqft} onChange={(e) => setDraft({ ...draft, sqft: e.target.value })} />
                  </div>
                  <div className="field">
                    <label className="field-label">Budget ($)</label>
                    <input className="input" type="number" value={draft.budget} onChange={(e) => setDraft({ ...draft, budget: e.target.value })} />
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => setModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary btn-sm">Create Project</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  );
}
