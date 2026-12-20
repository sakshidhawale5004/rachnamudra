import React, { useState } from 'react';
import { AppShell } from '../../components/AppShell.jsx';
import { AppPageHero } from '../../components/PageHero.jsx';
import { Icon } from '../../components/Icons.jsx';
import { CLIENTS } from '../../data/projectsData.js';
import { useWorkspace } from '../../data/workspaceStore.jsx';

export function ClientsPage() {
  const { toast } = useWorkspace();
  const [clients, setClients] = useState(CLIENTS);
  const [filter, setFilter] = useState('All');

  const updateStatus = (id, status) => {
    setClients((prev) => prev.map((c) => (c.id === id ? { ...c, status, lastActivity: 'Just now' } : c)));
    toast(`Client status updated to ${status}`);
  };

  const list = filter === 'All' ? clients : clients.filter((c) => c.status === filter);

  return (
    <AppShell pageTitle="Clients & Approvals">
      <AppPageHero
        kicker="Client Relations"
        title="Clients & Approval Portals"
        subtitle="Manage stakeholder sign-offs, shared review links, and room comments in one calm queue."
        image="/rooms/room-7-view.jpg"
        actions={
          <button className="btn btn-sm btn-pill" style={{ background: '#EFA724', color: '#141210', fontWeight: 700 }} onClick={() => toast('Created new client portal invite')}>
            <Icon name="plus" size={14} /> Share Portal Link
          </button>
        }
      />

      <div className="row wrap" style={{ gap: 6, marginBottom: 18 }}>
        {['All', 'Pending Approval', 'In Review', 'Feedback Sent', 'Approved'].map((st) => (
          <button key={st} className={`chip ${filter === st ? 'active' : ''}`} onClick={() => setFilter(st)}>
            {st}
          </button>
        ))}
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Client</th>
                <th>Project</th>
                <th>Budget</th>
                <th>Comments</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {list.map((c) => (
                <tr key={c.id}>
                  <td>
                    <div className="row" style={{ gap: 11 }}>
                      <span className="avatar avatar-md" style={{ background: c.color }}>{c.avatar}</span>
                      <div>
                        <div style={{ fontWeight: 600 }}>{c.name}</div>
                        <div className="text-xs muted">{c.company}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontWeight: 500 }}>{c.project}</td>
                  <td className="tabular">{c.budget}</td>
                  <td>
                    <span className="row text-xs muted" style={{ gap: 4 }}>
                      <Icon name="message" size={13} /> {c.comments}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${c.status === 'Approved' ? 'badge-sage' : c.status === 'Pending Approval' ? 'badge-accent' : 'badge-neutral'}`}>
                      {c.status}
                    </span>
                  </td>
                  <td>
                    <div className="row" style={{ gap: 6 }}>
                      <button className="btn btn-secondary btn-xs" onClick={() => updateStatus(c.id, 'Approved')}>
                        Approve
                      </button>
                      <button className="btn btn-ghost btn-xs" onClick={() => toast(`Copied magic link for ${c.name}`)}>
                        <Icon name="share" size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
}
