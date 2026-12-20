import React, { useState } from 'react';
import { MarketingShell } from '../../components/MarketingShell.jsx';
import { Icon } from '../../components/Icons.jsx';
import { Link } from '../../router.jsx';

export function EnterprisePage() {
  const [seats, setSeats] = useState(18);
  const hoursSaved = seats * 14;
  const annualSavings = hoursSaved * 12 * 85;

  return (
    <MarketingShell>
      <section className="m-section" style={{ paddingBottom: 40 }}>
        <div className="container">
          <div className="grid-2" style={{ gap: 48, alignItems: 'center' }}>
            <div>
              <span className="eyebrow">RoomSketch Enterprise</span>
              <h1 className="m-display" style={{ fontSize: 'clamp(34px, 4.4vw, 56px)', marginTop: 10 }}>
                Designed for multi-office architecture &amp; retail teams.
              </h1>
              <p className="m-lead">
                Deploy private vendor SKU libraries, white-label client approval domains, SAML SSO, and automated FF&amp;E procurement APIs across your entire practice.
              </p>
              <div className="row" style={{ marginTop: 26, gap: 10 }}>
                <Link to="/contact" className="btn btn-primary btn-lg btn-pill">Book Enterprise Demo</Link>
                <Link to="/app/analytics" className="btn btn-secondary btn-lg btn-pill">View Analytics</Link>
              </div>
            </div>
            <div className="aspect-16-10" style={{ borderRadius: 24, boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border-subtle)' }}>
              <img src="/generated/style-midcentury.jpg" alt="Mid-century architectural lounge" className="img-cover" />
            </div>
          </div>

          <div className="grid-3" style={{ marginTop: 56 }}>
            {[
              ['shield', 'SOC 2 Type II & SSO', 'Okta, Azure AD, Google Workspace SAML SSO, granular workspace roles, and immutable audit logs.'],
              ['globe', 'White-Label Client Portals', 'Present renders, floor plans, and BOQ sign-offs under your own studio domain and typography.'],
              ['key', 'Private Catalog & API', 'Ingest ERP inventory, custom trade pricing, and vendor lead times directly into Studio hotspot pins.'],
            ].map(([icon, title, desc]) => (
              <div key={title} className="card card-padded stack" style={{ gap: 10 }}>
                <div className="m-dropdown-icon" style={{ width: 42, height: 42 }}>
                  <Icon name={icon} size={20} />
                </div>
                <h3 style={{ fontSize: 18 }}>{title}</h3>
                <p className="text-sm">{desc}</p>
              </div>
            ))}
          </div>

          {/* ROI Calculator */}
          <div className="card-dark" style={{ marginTop: 48, padding: 36, borderRadius: 24 }}>
            <div className="grid-2" style={{ gap: 40, alignItems: 'center' }}>
              <div>
                <span className="eyebrow" style={{ color: '#e69b75' }}>Interactive ROI Calculator</span>
                <h2 className="m-h2" style={{ fontSize: 30, marginTop: 8 }}>Estimate annual studio efficiency gains.</h2>
                <p className="text-sm" style={{ marginTop: 8 }}>Based on 14 visualization &amp; specification hours saved per designer each month.</p>
                <div style={{ marginTop: 22 }}>
                  <div className="row-between" style={{ marginBottom: 8 }}>
                    <span>Design &amp; visualization seats</span>
                    <strong className="tabular">{seats} designers</strong>
                  </div>
                  <input type="range" min={5} max={100} value={seats} onChange={(e) => setSeats(Number(e.target.value))} className="range" />
                </div>
              </div>
              <div className="grid-2" style={{ gap: 14 }}>
                <div style={{ padding: 20, borderRadius: 16, background: 'rgba(255,255,255,0.06)', border: '1px solid var(--border-dark)' }}>
                  <div className="text-xs" style={{ opacity: 0.65 }}>Hours saved / month</div>
                  <div className="kpi-value tabular" style={{ color: '#fff', marginTop: 6 }}>{hoursSaved.toLocaleString()} hrs</div>
                </div>
                <div style={{ padding: 20, borderRadius: 16, background: 'rgba(194,101,58,0.16)', border: '1px solid rgba(194,101,58,0.35)' }}>
                  <div className="text-xs" style={{ opacity: 0.85 }}>Est. annual value</div>
                  <div className="kpi-value tabular" style={{ color: '#fff', marginTop: 6 }}>${Math.round(annualSavings / 1000)}k</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
