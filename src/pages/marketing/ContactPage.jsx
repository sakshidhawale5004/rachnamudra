import React, { useState } from 'react';
import { MarketingShell } from '../../components/MarketingShell.jsx';
import { ContourLines, GoldRuleLabel, PosterMonogramLockup } from '../../components/BrandMotifs.jsx';
import { Icon } from '../../components/Icons.jsx';
import { STUDIO, buildWhatsAppUrl } from '../../data/studio.js';
import { useWorkspace } from '../../data/workspaceStore.jsx';

export function ContactPage() {
  const { toast } = useWorkspace();
  const [form, setForm] = useState({ name: '', phone: '', service: 'Complete design & build', roomRef: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    toast('Inquiry prepared — open WhatsApp to send directly to Rachnamudra');
  };

  return (
    <MarketingShell>
      <section className="m-section" style={{ position: 'relative', overflow: 'hidden', paddingBottom: 48 }}>
        <ContourLines position="top-left" color="#EFA724" opacity={0.32} />
        <ContourLines position="bottom-right" color="#EFA724" opacity={0.28} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="grid-2" style={{ gap: 48, alignItems: 'start' }}>
            <div className="stack-lg">
              <div>
                <GoldRuleLabel size={11} color="#9A3208">Follow &amp; Connect</GoldRuleLabel>
                <h1 className="rm-chapter-title" style={{ marginTop: 12, color: '#9A3208' }}>
                  LET&apos;S BUILD <span style={{ color: '#141210' }}>YOUR SPACE.</span>
                </h1>
                <p className="m-lead" style={{ fontSize: 15.5 }}>
                  Speak directly with <strong>{STUDIO.leadName}</strong> ({STUDIO.credentials}) for site visits, architectural planning, interior design, or turnkey execution.
                </p>
              </div>

              <div className="card card-padded stack" style={{ gap: 16, borderTop: '3px solid #EFA724' }}>
                <div className="row" style={{ gap: 14 }}>
                  <span className="m-dropdown-icon" style={{ background: 'var(--accent-soft)', color: '#9A3208', width: 42, height: 42 }}>
                    <Icon name="phone" size={18} />
                  </span>
                  <div>
                    <div className="text-xs muted">Call / WhatsApp</div>
                    <div style={{ fontWeight: 700, fontSize: 15.5 }}>
                      <a href="tel:+919623816826">9623816826</a> / <a href="tel:+919119421762">9119421762</a>
                    </div>
                  </div>
                </div>
                <div className="row" style={{ gap: 14 }}>
                  <span className="m-dropdown-icon" style={{ background: 'var(--accent-soft)', color: '#9A3208', width: 42, height: 42 }}>
                    <Icon name="mail" size={18} />
                  </span>
                  <div>
                    <div className="text-xs muted">Email</div>
                    <a href={`mailto:${STUDIO.email}`} style={{ fontWeight: 700, fontSize: 14.5 }}>{STUDIO.email}</a>
                  </div>
                </div>
                <div className="row" style={{ gap: 14 }}>
                  <span className="m-dropdown-icon" style={{ background: 'var(--accent-soft)', color: '#9A3208', width: 42, height: 42 }}>
                    <Icon name="globe" size={18} />
                  </span>
                  <div>
                    <div className="text-xs muted">Instagram</div>
                    <a href={STUDIO.instagramUrl} target="_blank" rel="noreferrer" style={{ fontWeight: 700, fontSize: 14.5 }}>
                      {STUDIO.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>

              <div className="row" style={{ gap: 16, alignItems: 'center' }}>
                <PosterMonogramLockup size={54} showSub={false} />
                <div className="text-sm">
                  <strong style={{ color: '#9A3208' }}>{STUDIO.leadName}</strong>
                  <div className="muted text-xs">{STUDIO.credentials}</div>
                </div>
              </div>
            </div>

            <div className="card" style={{ padding: 30, borderTop: '4px solid #9A3208', boxShadow: 'var(--shadow-md)' }}>
              {sent ? (
                <div className="stack" style={{ textAlign: 'center', padding: '32px 10px', gap: 14 }}>
                  <span
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: '50%',
                      background: 'var(--sage-soft)',
                      color: 'var(--sage)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto',
                    }}
                  >
                    <Icon name="check" size={26} />
                  </span>
                  <h2 style={{ fontSize: 22 }}>Ready to send on WhatsApp</h2>
                  <p className="text-sm muted">Click below to share your brief straight to +91 96238 16826.</p>
                  <a
                    href={buildWhatsAppUrl(form)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-accent btn-lg btn-pill"
                  >
                    Open WhatsApp Message
                  </a>
                  <button className="btn btn-secondary btn-sm" onClick={() => setSent(false)}>Edit Brief</button>
                </div>
              ) : (
                <form className="stack" style={{ gap: 16 }} onSubmit={handleSubmit}>
                  <h2 style={{ fontSize: 21, fontFamily: 'var(--font-display)', fontWeight: 800, color: '#9A3208' }}>
                    START YOUR PROJECT BRIEF
                  </h2>
                  <div className="grid-2" style={{ gap: 12 }}>
                    <div className="field">
                      <label className="field-label">Your Name</label>
                      <input className="input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" />
                    </div>
                    <div className="field">
                      <label className="field-label">Phone / WhatsApp</label>
                      <input className="input" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 ..." />
                    </div>
                  </div>
                  <div className="field">
                    <label className="field-label">Service Needed</label>
                    <select className="select" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}>
                      {STUDIO.serviceOptions.map((opt) => (
                        <option key={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label className="field-label">Plot / Flat Details &amp; Requirements</label>
                    <textarea
                      className="textarea"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Location, approximate sq ft, timeline, style preferences..."
                    />
                  </div>
                  <button type="submit" className="btn btn-accent btn-lg btn-pill">
                    Continue to WhatsApp <Icon name="arrowRight" size={16} />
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
