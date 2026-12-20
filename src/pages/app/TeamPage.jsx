import React, { useState } from 'react';
import { AppShell } from '../../components/AppShell.jsx';
import { AppPageHero } from '../../components/PageHero.jsx';
import { Icon } from '../../components/Icons.jsx';
import { TEAM_MEMBERS } from '../../data/projectsData.js';
import { useWorkspace } from '../../data/workspaceStore.jsx';

export function TeamPage() {
  const { toast } = useWorkspace();
  const [members, setMembers] = useState(TEAM_MEMBERS);
  const [modalOpen, setModalOpen] = useState(false);
  const [invite, setInvite] = useState({ name: '', email: '', role: 'Interior Designer' });

  const handleInvite = (e) => {
    e.preventDefault();
    if (!invite.email.trim()) return;
    const ini = (invite.name || invite.email).slice(0, 2).toUpperCase();
    setMembers((prev) => [
      ...prev,
      {
        id: `tm-${Date.now()}`,
        name: invite.name || invite.email.split('@')[0],
        role: invite.role,
        email: invite.email,
        seats: 'Invited',
        projects: 0,
        renders: 0,
        avatar: ini,
        color: '#6A5B4B',
        status: 'Pending',
      },
    ]);
    setModalOpen(false);
    setInvite({ name: '', email: '', role: 'Interior Designer' });
    toast('Team invitation dispatched');
  };

  return (
    <AppShell pageTitle="Studio Team">
      <AppPageHero
        kicker="Rachnamudra Practice"
        title="Team & Permissions"
        subtitle={`${members.length} architects, structural engineers & site leads at Rachnamudra Architectural Design & Build.`}
        image="/rooms/room-0-entry.jpg"
        actions={
          <button className="btn btn-sm btn-pill" style={{ background: '#EFA724', color: '#141210', fontWeight: 700 }} onClick={() => setModalOpen(true)}>
            <Icon name="plus" size={14} /> Invite Member
          </button>
        }
      />

      <div className="card" style={{ marginBottom: 22 }}>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Member</th>
                <th>Role</th>
                <th>Projects</th>
                <th>Renders</th>
                <th>Seat Status</th>
              </tr>
            </thead>
            <tbody>
              {members.map((m) => (
                <tr key={m.id}>
                  <td>
                    <div className="row" style={{ gap: 11 }}>
                      <span className="avatar avatar-md" style={{ background: m.color }}>{m.avatar}</span>
                      <div>
                        <div style={{ fontWeight: 600 }}>{m.name}</div>
                        <div className="text-xs muted">{m.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>{m.role}</td>
                  <td className="tabular">{m.projects}</td>
                  <td className="tabular">{m.renders}</td>
                  <td>
                    <span className={`badge ${m.status === 'Online' ? 'badge-sage' : m.status === 'Pending' ? 'badge-amber' : 'badge-neutral'}`}>
                      {m.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card card-padded">
        <h2 style={{ fontSize: 16, marginBottom: 12 }}>Recent Audit Log</h2>
        <div className="stack-sm text-sm">
          {[
            ['Er. Rushikesh Shitole updated client permissions on Horizon Pavilion', '1h ago'],
            ['Aarav Kulkarni uploaded Horizon_Suite_CAD.dxf', '3h ago'],
            ['Meera Deshmukh published Olive Grove palette v2', 'Yesterday'],
          ].map(([txt, t]) => (
            <div key={txt} className="row-between" style={{ padding: '8px 0', borderBottom: '1px solid var(--border-subtle)' }}>
              <span>{txt}</span>
              <span className="text-xs muted">{t}</span>
            </div>
          ))}
        </div>
      </div>

      {modalOpen && (
        <div className="modal-backdrop" onClick={() => setModalOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 style={{ fontSize: 18 }}>Invite Team Member</h2>
              <button className="btn-icon" onClick={() => setModalOpen(false)}><Icon name="x" size={18} /></button>
            </div>
            <form onSubmit={handleInvite}>
              <div className="modal-body stack" style={{ gap: 14 }}>
                <div className="field">
                  <label className="field-label">Name</label>
                  <input className="input" value={invite.name} onChange={(e) => setInvite({ ...invite, name: e.target.value })} placeholder="Marcus Hale" />
                </div>
                <div className="field">
                  <label className="field-label">Email</label>
                  <input className="input" type="email" required value={invite.email} onChange={(e) => setInvite({ ...invite, email: e.target.value })} placeholder="marcus@studio.com" />
                </div>
                <div className="field">
                  <label className="field-label">Role</label>
                  <select className="select" value={invite.role} onChange={(e) => setInvite({ ...invite, role: e.target.value })}>
                    <option>Interior Designer</option>
                    <option>Lead Architect</option>
                    <option>3D Visualization Artist</option>
                    <option>Procurement Manager</option>
                    <option>Client Viewer</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => setModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary btn-sm">Send Invite</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  );
}
