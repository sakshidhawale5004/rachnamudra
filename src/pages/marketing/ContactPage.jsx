import React, { useState } from 'react';
import { MarketingShell } from '../../components/MarketingShell.jsx';
import { PageHero } from '../../components/PageHero.jsx';
import { ContourLines, PosterMonogramLockup } from '../../components/BrandMotifs.jsx';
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
      <PageHero
        variant="architectural"
        crumb="Contact"
        kicker="Private Consultation"
        title="Let's begin"
        accentWord="your space."
        subtitle="Speak directly with Er. Rushikesh Pandurang Shitole (M.Tech Structure pursuing · B.E. Civil) for site visits, architectural plans, interiors, or turnkey builds."
        image="/rooms/room-2-dining.jpg"
      />
      <section className="mono-section-tight mono-section-surface" style={{ position: 'relative', overflow: 'hidden' }}>
        <ContourLines position="top-left" color="#C8A267" opacity={0.14} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="grid-2" style={{ gap: 52, alignItems: 'start' }}>
            <div className="stack-lg">
              <div className="folio-card" style={{ padding: '32px 30px' }}>
                <span className="folio-corner tl" />
                <span className="folio-corner br" />
                <div className="stack" style={{ gap: 20 }}>
                  <div className="row" style={{ gap: 14 }}>
                    <span className="m-dropdown-icon" style={{ background: 'var(--accent-soft)', color: 'var(--brand-rust)', width: 42, height: 42 }}>
                      <Icon name="phone" size={17} />
                    </span>
                    <div>
                      <div className="font-mono text-xs muted" style={{ letterSpacing: '0.14em', textTransform: 'uppercase' }}>Call / WhatsApp</div>
                      <div style={{ fontWeight: 500, fontSize: 15.5, marginTop: 2 }}>
                        <a href="tel:+919623816826">9623816826</a> / <a href="tel:+919119421762">9119421762</a>
                      </div>
                    </div>
                  </div>
                  <div className="divider" />
                  <div className="row" style={{ gap: 14 }}>
                    <span className="m-dropdown-icon" style={{ background: 'var(--accent-soft)', color: 'var(--brand-rust)', width: 42, height: 42 }}>
                      <Icon name="mail" size={17} />
                    </span>
                    <div>
                      <div className="font-mono text-xs muted" style={{ letterSpacing: '0.14em', textTransform: 'uppercase' }}>Email</div>
                      <a href={`mailto:${STUDIO.email}`} style={{ fontWeight: 500, fontSize: 14.5, marginTop: 2, display: 'inline-block' }}>{STUDIO.email}</a>
                    </div>
                  </div>
                  <div className="divider" />
                  <div className="row" style={{ gap: 14 }}>
                    <span className="m-dropdown-icon" style={{ background: 'var(--accent-soft)', color: 'var(--brand-rust)', width: 42, height: 42 }}>
                      <Icon name="globe" size={17} />
                    </span>
                    <div>
                      <div className="font-mono text-xs muted" style={{ letterSpacing: '0.14em', textTransform: 'uppercase' }}>Instagram</div>
                      <a href={STUDIO.instagramUrl} target="_blank" rel="noreferrer" style={{ fontWeight: 500, fontSize: 14.5, marginTop: 2, display: 'inline-block' }}>
                        {STUDIO.instagramHandle}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="row" style={{ gap: 16, alignItems: 'center', padding: '0 4px' }}>
                <PosterMonogramLockup size={46} showSub={false} />
                <div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: 21, color: 'var(--ink-primary)' }}>{STUDIO.leadName}</div>
                  <div className="font-mono text-xs muted" style={{ letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: 2 }}>
                    {STUDIO.credentials}
                  </div>
                </div>
              </div>
            </div>

            <div className="card" style={{ padding: 34, boxShadow: 'var(--shadow-md)', borderColor: 'var(--border-default)' }}>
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
                    <Icon name="check" size={24} />
                  </span>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 30, fontWeight: 400 }}>Ready to send on WhatsApp</h2>
                  <p className="text-sm muted">Click below to share your brief directly with +91 96238 16826.</p>
                  <a
                    href={buildWhatsAppUrl(form)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary btn-lg btn-pill"
                  >
                    Open WhatsApp Message
                  </a>
                  <button className="btn btn-secondary btn-sm btn-pill" onClick={() => setSent(false)}>Edit Brief</button>
                </div>
              ) : (
                <form className="stack" style={{ gap: 18 }} onSubmit={handleSubmit}>
                  <div>
                    <span className="editorial-kicker" style={{ color: 'var(--brand-rust)' }}>Project Brief</span>
                    <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 32, fontWeight: 400, marginTop: 8 }}>
                      Tell us about your site
                    </h2>
                  </div>
                  <div className="grid-2" style={{ gap: 14 }}>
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
                  <button type="submit" className="btn btn-primary btn-lg btn-pill">
                    Continue to WhatsApp <Icon name="arrowRight" size={15} />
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
