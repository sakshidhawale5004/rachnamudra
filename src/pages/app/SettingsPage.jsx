import React, { useState } from 'react';
import { AppShell } from '../../components/AppShell.jsx';
import { AppPageHero } from '../../components/PageHero.jsx';
import { Icon } from '../../components/Icons.jsx';
import { useWorkspace } from '../../data/workspaceStore.jsx';

export function SettingsPage() {
  const { user, updateUser, units, setUnits, credits, creditsTotal, resetDemoData, toast } = useWorkspace();
  const [tab, setTab] = useState('profile');
  const [form, setForm] = useState({ name: user.name, email: user.email, workspace: user.workspace, role: user.role });
  const [notifs, setNotifs] = useState({ approvals: true, renders: true, budgets: true, digest: false });

  return (
    <AppShell pageTitle="Studio Settings">
      <AppPageHero
        kicker="Workspace Configuration"
        title="Studio Settings & Billing"
        subtitle="Configure profile, measurement units (ft/m), notification rules, API integrations, and invoices."
        image="/rooms/room-4-suite.jpg"
      />

      <div className="tabs" style={{ marginBottom: 22, flexWrap: 'wrap' }}>
        {[
          ['profile', 'Profile & Units'],
          ['billing', 'Plan & Billing'],
          ['api', 'API & Integrations'],
          ['notifs', 'Notifications'],
        ].map(([id, label]) => (
          <button key={id} className={`tab ${tab === id ? 'active' : ''}`} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>

      {tab === 'profile' && (
        <div className="card card-padded stack-lg" style={{ maxWidth: 680 }}>
          <div className="row" style={{ gap: 16 }}>
            <span className="avatar avatar-lg" style={{ background: '#141312' }}>{user.initials}</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{user.name}</div>
              <div className="text-xs muted">{user.workspace} · {user.plan}</div>
            </div>
          </div>
          <div className="grid-2" style={{ gap: 14 }}>
            <div className="field">
              <label className="field-label">Full name</label>
              <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="field">
              <label className="field-label">Email</label>
              <input className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="field">
              <label className="field-label">Workspace Name</label>
              <input className="input" value={form.workspace} onChange={(e) => setForm({ ...form, workspace: e.target.value })} />
            </div>
            <div className="field">
              <label className="field-label">Measurement Units</label>
              <select className="select" value={units} onChange={(e) => setUnits(e.target.value)}>
                <option value="ft">Imperial (ft / sq ft)</option>
                <option value="m">Metric (m / m²)</option>
              </select>
            </div>
          </div>
          <div className="row-between wrap" style={{ gap: 10 }}>
            <button className="btn btn-primary btn-sm" onClick={() => updateUser(form)}>Save Changes</button>
            <button className="btn btn-danger-soft btn-sm" onClick={resetDemoData}>Reset Demo Data</button>
          </div>
        </div>
      )}

      {tab === 'billing' && (
        <div className="stack-lg" style={{ maxWidth: 740 }}>
          <div className="card-dark" style={{ padding: 26, borderRadius: 18 }}>
            <div className="row-between wrap" style={{ gap: 14 }}>
              <div>
                <span className="badge badge-accent">Active Plan</span>
                <h2 style={{ fontSize: 26, marginTop: 8 }}>{user.plan}</h2>
                <p className="text-sm">$64 / month billed annually · 5 collaborator seats included.</p>
              </div>
              <div style={{ minWidth: 200 }}>
                <div className="row-between text-xs" style={{ marginBottom: 6 }}>
                  <span style={{ opacity: 0.72 }}>Credits remaining</span>
                  <span className="tabular">{credits} / {creditsTotal}</span>
                </div>
                <div className="progress" style={{ background: 'rgba(255,255,255,0.14)' }}>
                  <div className="progress-fill accent" style={{ width: `${(credits / creditsTotal) * 100}%` }} />
                </div>
              </div>
            </div>
          </div>
          <div className="card">
            <table className="table">
              <thead>
                <tr><th>Invoice</th><th>Date</th><th>Amount</th><th>Status</th></tr>
              </thead>
              <tbody>
                {[
                  ['INV-2026-12', 'Dec 01, 2026', '$64.00', 'Paid'],
                  ['INV-2026-11', 'Nov 01, 2026', '$64.00', 'Paid'],
                  ['INV-2026-10', 'Oct 01, 2026', '$64.00', 'Paid'],
                ].map(([inv, dt, amt, st]) => (
                  <tr key={inv}>
                    <td className="font-mono text-xs" style={{ fontWeight: 600 }}>{inv}</td>
                    <td className="muted">{dt}</td>
                    <td className="tabular">{amt}</td>
                    <td><span className="badge badge-sage">{st}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'api' && (
        <div className="card card-padded stack-lg" style={{ maxWidth: 680 }}>
          <div>
            <h2 style={{ fontSize: 18 }}>Workspace API Key</h2>
            <p className="text-xs muted">Connect Rachnamudra Studio to ERP vendor feeds, SketchUp plugins, or custom client portals.</p>
          </div>
          <div className="row" style={{ gap: 10 }}>
            <input className="input font-mono text-xs" readOnly value="rs_live_8c41f0b2a9d3e714c9928f1a" />
            <button className="btn btn-secondary btn-sm" onClick={() => { navigator.clipboard?.writeText('rs_live_8c41f0b2a9d3e714c9928f1a'); toast('Copied API key'); }}>
              <Icon name="copy" size={14} /> Copy
            </button>
          </div>
          <div className="divider" />
          <div className="stack-sm">
            {[
              ['Figma Design Plugin', 'Connected'],
              ['Autodesk AutoCAD / DXF Sync', 'Connected'],
              ['Slack Approval Notifications', 'Available'],
              ['Shopify Trade Catalog Feed', 'Available'],
            ].map(([name, status]) => (
              <div key={name} className="row-between card-subtle" style={{ padding: 12 }}>
                <span style={{ fontWeight: 600, fontSize: 13.5 }}>{name}</span>
                <span className={`badge ${status === 'Connected' ? 'badge-sage' : 'badge-neutral'}`}>{status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'notifs' && (
        <div className="card card-padded stack" style={{ maxWidth: 580, gap: 14 }}>
          {[
            ['approvals', 'Client approval & comment alerts'],
            ['renders', '4K render completion emails'],
            ['budgets', 'Lower-cost furniture swap alerts'],
            ['digest', 'Weekly studio velocity summary'],
          ].map(([key, label]) => (
            <label key={key} className="row-between" style={{ padding: '6px 0', cursor: 'pointer' }}>
              <span style={{ fontSize: 14 }}>{label}</span>
              <button
                type="button"
                className={`switch ${notifs[key] ? 'on' : ''}`}
                onClick={() => setNotifs((n) => ({ ...n, [key]: !n[key] }))}
              />
            </label>
          ))}
        </div>
      )}
    </AppShell>
  );
}
