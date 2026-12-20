import React, { useState } from 'react';
import { MarketingShell } from '../../components/MarketingShell.jsx';
import { GoldRuleLabel } from '../../components/BrandMotifs.jsx';
import { Icon } from '../../components/Icons.jsx';
import { Link } from '../../router.jsx';
import { STUDIO } from '../../data/studio.js';

const PACKAGES = [
  {
    name: 'Planning Only',
    rate: '2D + Vastu',
    desc: 'Ideal for plots needing clear layouts, elevations & sanction drawings.',
    badge: 'Layout & Drawings',
    features: ['Site measurement & brief study', '2D architectural floor plans', 'Vastu-compliant zoning options', 'Front & side 3D elevation', 'Municipal drawing coordination'],
    cta: 'Request Quote',
    to: '/contact',
  },
  {
    name: 'Interior Design',
    rate: '3D + Working',
    desc: 'Complete room-by-room interiors for apartments, villas & offices.',
    badge: 'Most Requested',
    featured: true,
    features: ['3D photorealistic room views', 'False ceiling & lighting plan', 'Kitchen & wardrobe joinery drawings', 'Material, stone & paint palette', 'Itemized BOQ & finish schedule'],
    cta: 'Start Interior Project',
    to: '/contact',
  },
  {
    name: 'Architecture + Structure',
    rate: 'Design Package',
    desc: 'Full architectural & RCC structural design engineered together.',
    badge: 'M.Tech Structural',
    features: ['Everything in Planning Only', 'Complete RCC structural drawings', 'Column, beam & slab detailing', 'MEP & drainage coordination', 'Periodic site stage inspections'],
    cta: 'Book Consultation',
    to: '/contact',
  },
  {
    name: 'Turnkey Build',
    rate: 'End-to-End',
    desc: 'Design and execution under one name — site handover ready.',
    badge: 'Design & Build',
    features: ['Architecture + Interiors + Structure', 'Dedicated site execution team', 'Transparent milestone billing', 'Material sourcing & QA checks', 'Single point of accountability'],
    cta: 'Talk on WhatsApp',
    to: `https://wa.me/${STUDIO.whatsappNumber}?text=${encodeURIComponent('Hello Rachnamudra, I want a quote for a Turnkey Design & Build project.')}`,
  },
];

export function PricingPage() {
  const [area, setArea] = useState(2200);
  const [scope, setScope] = useState('Interiors');
  const rate = scope === 'Planning' ? 28 : scope === 'Interiors' ? 85 : scope === 'Architecture' ? 115 : 1850;
  const est = area * rate;

  return (
    <MarketingShell>
      <section className="m-section" style={{ paddingBottom: 40 }}>
        <div className="container">
          <div className="m-section-head center">
            <GoldRuleLabel size={11} color="#9A3208">Engagement Packages</GoldRuleLabel>
            <h1 className="rm-chapter-title" style={{ marginTop: 12, color: '#141210' }}>
              CLEAR SCOPES. <span style={{ color: '#9A3208' }}>HONEST DELIVERY.</span>
            </h1>
            <p className="m-lead">Flexible design consultancy or complete turnkey design-and-build tailored to your plot, flat, or commercial space.</p>
          </div>

          <div className="grid-4" style={{ alignItems: 'stretch' }}>
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.name}
                className={pkg.featured ? 'card-dark' : 'card'}
                style={{
                  padding: 26,
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: 20,
                  background: pkg.featured ? 'linear-gradient(160deg, #9A3208 0%, #551304 100%)' : undefined,
                  borderTop: pkg.featured ? '3px solid #EFA724' : '3px solid rgba(154,50,8,0.18)',
                  boxShadow: pkg.featured ? 'var(--shadow-lg)' : 'var(--shadow-xs)',
                }}
              >
                <span className={`badge ${pkg.featured ? 'badge-glass' : 'badge-accent'}`} style={{ alignSelf: 'flex-start', marginBottom: 12 }}>
                  {pkg.badge}
                </span>
                <h3 style={{ fontSize: 19, color: pkg.featured ? '#fff' : undefined }}>{pkg.name}</h3>
                <p className="text-sm" style={{ marginTop: 6, minHeight: 40, color: pkg.featured ? 'rgba(255,255,255,0.82)' : undefined }}>
                  {pkg.desc}
                </p>
                <div style={{ margin: '18px 0', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 24, color: pkg.featured ? '#F4C185' : '#9A3208' }}>
                  {pkg.rate}
                </div>
                <Link
                  to={pkg.to}
                  className={`btn ${pkg.featured ? 'btn-inverse' : 'btn-accent'} btn-pill`}
                  style={{ width: '100%' }}
                >
                  {pkg.cta}
                </Link>
                <div className="stack" style={{ marginTop: 20, gap: 10 }}>
                  {pkg.features.map((f) => (
                    <div key={f} className="row" style={{ gap: 9, fontSize: 13 }}>
                      <Icon name="check" size={14} style={{ color: pkg.featured ? '#EFA724' : '#9A3208', flexShrink: 0 }} />
                      <span style={{ opacity: 0.92 }}>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Built-up Area Estimator */}
          <div className="card card-padded" style={{ marginTop: 36, padding: 30, borderLeft: '4px solid #9A3208' }}>
            <div className="grid-2" style={{ alignItems: 'center', gap: 36 }}>
              <div>
                <GoldRuleLabel size={10.5} color="#9A3208">Quick Estimate</GoldRuleLabel>
                <h3 style={{ fontSize: 22, marginTop: 8 }}>Estimate indicative project budget (INR)</h3>
                <div className="row wrap" style={{ gap: 6, marginTop: 14 }}>
                  {['Planning', 'Interiors', 'Architecture', 'Turnkey Build'].map((s) => (
                    <button key={s} className={`chip ${scope === s ? 'active' : ''}`} onClick={() => setScope(s)}>{s}</button>
                  ))}
                </div>
                <div style={{ marginTop: 18 }}>
                  <div className="row-between" style={{ marginBottom: 8 }}>
                    <span style={{ fontWeight: 600 }}>Carpet / Built-up Area</span>
                    <span className="badge badge-dark tabular">{area.toLocaleString()} sq ft</span>
                  </div>
                  <input type="range" min={500} max={8000} step={100} value={area} onChange={(e) => setArea(Number(e.target.value))} className="range" />
                </div>
              </div>
              <div className="grid-2" style={{ gap: 12 }}>
                <div className="card-subtle" style={{ padding: 20 }}>
                  <div className="text-xs muted">Selected Scope</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, marginTop: 6, color: '#9A3208' }}>{scope}</div>
                </div>
                <div className="card-subtle" style={{ padding: 20 }}>
                  <div className="text-xs muted">Indicative Estimate</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 24, marginTop: 6 }} className="tabular">
                    ₹{(est / 100000).toFixed(1)} L
                  </div>
                  <div className="text-xs muted">Subject to site &amp; specs</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
