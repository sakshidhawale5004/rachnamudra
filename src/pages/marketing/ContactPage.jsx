import React, { useState } from 'react';
import { MarketingShell } from '../../components/MarketingShell.jsx';
import { Icon } from '../../components/Icons.jsx';
import { useWorkspace } from '../../data/workspaceStore.jsx';

export function ContactPage() {
  const { toast } = useWorkspace();
  const [form, setForm] = useState({ name: '', email: '', company: '', topic: 'Studio Demo', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.email.trim()) return;
    setSent(true);
    toast('Demo request sent — we reply within 4 business hours');
  };

  return (
    <MarketingShell>
      <section className="m-section" style={{ paddingBottom: 40 }}>
        <div className="container">
          <div className="grid-2" style={{ gap: 48, alignItems: 'start' }}>
            <div>
              <span className="eyebrow">Contact &amp; Sales</span>
              <h1 className="m-display" style={{ fontSize: 'clamp(34px, 4.2vw, 52px)', marginTop: 10 }}>
                Let&apos;s tailor RoomSketch for your studio.
              </h1>
              <p className="m-lead">
                Book a live 20-minute walkthrough covering private SKU catalogs, white-label portals, CAD imports, and team seat onboarding.
              </p>

              <div className="stack" style={{ marginTop: 32, gap: 16 }}>
                {[
                  ['mail', 'Email our studio team', 'hello@roomsketch.app'],
                  ['phone', 'Enterprise Desk', '+1 (415) 890-2410'],
                  ['pin', 'Studios', 'San Francisco · Copenhagen · Bengaluru'],
                ].map(([icon, label, val]) => (
                  <div key={label} className="row" style={{ gap: 14 }}>
                    <div className="m-dropdown-icon" style={{ width: 42, height: 42 }}>
                      <Icon name={icon} size={18} />
                    </div>
                    <div>
                      <div className="text-xs muted">{label}</div>
                      <div style={{ fontWeight: 600, fontSize: 14.5 }}>{val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card" style={{ padding: 30 }}>
              {sent ? (
                <div style={{ textAlign: 'center', padding: '40px 10px' }} className="stack">
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: '50%',
                      background: 'var(--sage-soft)',
                      color: 'var(--sage)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto',
                    }}
                  >
                    <Icon name="check" size={24} strokeWidth={2.2} />
                  </div>
                  <h2 style={{ fontSize: 22 }}>Request received</h2>
                  <p className="text-sm">Our solutions architect will reach out to <strong>{form.email}</strong> shortly with calendar slots.</p>
                  <button className="btn btn-secondary btn-sm" style={{ margin: '8px auto 0' }} onClick={() => setSent(false)}>
                    Send another message
                  </button>
                </div>
              ) : (
                <form className="stack" style={{ gap: 16 }} onSubmit={handleSubmit}>
                  <h2 style={{ fontSize: 21 }}>Book a live demo</h2>
                  <div className="grid-2" style={{ gap: 12 }}>
                    <div className="field">
                      <label className="field-label">Full name</label>
                      <input className="input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Elena Rostova" />
                    </div>
                    <div className="field">
                      <label className="field-label">Work email</label>
                      <input className="input" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="elena@studio.com" />
                    </div>
                  </div>
                  <div className="grid-2" style={{ gap: 12 }}>
                    <div className="field">
                      <label className="field-label">Studio / Firm</label>
                      <input className="input" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="Atelier Rostova" />
                    </div>
                    <div className="field">
                      <label className="field-label">Topic</label>
                      <select className="select" value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })}>
                        <option>Studio Demo</option>
                        <option>Enterprise &amp; SSO</option>
                        <option>Private Vendor Catalog</option>
                        <option>API Partnership</option>
                      </select>
                    </div>
                  </div>
                  <div className="field">
                    <label className="field-label">Tell us about your projects</label>
                    <textarea className="textarea" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Number of designers, active projects, CAD tools..." />
                  </div>
                  <button type="submit" className="btn btn-primary btn-lg">
                    Request Walkthrough
                    <Icon name="arrowRight" size={16} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
