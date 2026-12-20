import React, { useState } from 'react';
import { MarketingShell } from '../../components/MarketingShell.jsx';
import { Icon } from '../../components/Icons.jsx';
import { Link } from '../../router.jsx';

const PLANS = [
  {
    name: 'Starter',
    monthly: 0,
    annual: 0,
    desc: 'Explore RoomSketch on personal room refreshes.',
    credits: '20 AI renders / mo',
    features: ['Photo & prompt redesigns', '1 active project', 'Standard 1K export', 'Read-only 2D floor plan', 'Public catalog browsing'],
    cta: 'Start Free',
    to: '/app',
  },
  {
    name: 'Pro',
    monthly: 29,
    annual: 24,
    desc: 'For homeowners, stylists & solo decorators.',
    credits: '150 AI renders / mo',
    features: ['Everything in Starter', 'Unlimited active projects', '4K editorial upscaling', 'Editable 2D/3D floor plan', 'Shoppable pins & budget swaps', 'Before/after comparisons'],
    cta: 'Start 14-Day Trial',
    to: '/login',
  },
  {
    name: 'Studio',
    monthly: 79,
    annual: 64,
    featured: true,
    desc: 'Built for interior design studios & architects.',
    credits: '500 AI renders / mo',
    features: ['Everything in Pro', '5 team collaborator seats', 'Client approval portals', 'CAD/DXF & GLB 3D exports', 'Lighting & Kelvin simulator', 'Custom BOQ PDF decks'],
    cta: 'Launch Studio Plan',
    to: '/login',
  },
  {
    name: 'Enterprise',
    monthly: 240,
    annual: 195,
    desc: 'Multi-office firms, retailers & hospitality groups.',
    credits: 'Unlimited team pool',
    features: ['Everything in Studio', 'White-label client domain', 'Private vendor SKU catalog', 'SAML SSO & audit logs', 'Dedicated procurement API', 'Named solutions architect'],
    cta: 'Contact Sales',
    to: '/contact',
  },
];

const FAQS = [
  ['Do unused render credits roll over?', 'On Pro and Studio plans, up to 100 unused monthly credits roll into the following billing cycle automatically.'],
  ['Can I export editable CAD/DXF files?', 'Yes — Studio and Enterprise plans export clean layered DXF floor plans, GLB 3D scenes, PDF decks, and CSV bills of quantities.'],
  ['How accurate are furniture swaps and pricing?', 'Every catalog item links to verified vendor dimensions, finishes, lead times, and curated look-alike budget alternatives.'],
  ['Can clients review designs without a paid seat?', 'Absolutely. Share unlimited read-and-approve magic links with clients at zero additional seat cost.'],
];

export function PricingPage() {
  const [annual, setAnnual] = useState(true);
  const [rooms, setRooms] = useState(8);
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <MarketingShell>
      <section className="m-section" style={{ paddingBottom: 40 }}>
        <div className="container">
          <div className="m-section-head center">
            <span className="eyebrow" style={{ justifyContent: 'center' }}>Transparent Pricing</span>
            <h1 className="m-display" style={{ fontSize: 'clamp(34px, 4.4vw, 56px)', marginTop: 12 }}>
              Plans scaled to every studio size.
            </h1>
            <p className="m-lead">Start free, generate your first photorealistic interiors today, and upgrade only when client projects scale.</p>
            <div className="row" style={{ justifyContent: 'center', marginTop: 26, gap: 12 }}>
              <div className="tabs">
                <button className={`tab ${!annual ? 'active' : ''}`} onClick={() => setAnnual(false)}>Monthly</button>
                <button className={`tab ${annual ? 'active' : ''}`} onClick={() => setAnnual(true)}>
                  Annual <span className="badge badge-sage" style={{ marginLeft: 4 }}>Save 20%</span>
                </button>
              </div>
            </div>
          </div>

          <div className="grid-4" style={{ alignItems: 'stretch' }}>
            {PLANS.map((plan) => {
              const price = annual ? plan.annual : plan.monthly;
              return (
                <div
                  key={plan.name}
                  className={plan.featured ? 'card-dark' : 'card'}
                  style={{
                    padding: 26,
                    display: 'flex',
                    flexDirection: 'column',
                    borderRadius: 20,
                    position: 'relative',
                    boxShadow: plan.featured ? 'var(--shadow-lg)' : 'var(--shadow-xs)',
                  }}
                >
                  {plan.featured && (
                    <span className="badge badge-accent" style={{ position: 'absolute', top: 18, right: 18 }}>
                      Most Popular
                    </span>
                  )}
                  <h3 style={{ fontSize: 19 }}>{plan.name}</h3>
                  <p className="text-sm" style={{ marginTop: 6, minHeight: 38 }}>{plan.desc}</p>
                  <div style={{ margin: '22px 0 6px', display: 'flex', alignItems: 'baseline', gap: 4 }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: 40, fontWeight: 700, letterSpacing: '-0.04em' }} className="tabular">
                      ${price}
                    </span>
                    <span style={{ fontSize: 13, opacity: 0.65 }}>/ month</span>
                  </div>
                  <div className="text-xs" style={{ color: plan.featured ? '#e69b75' : 'var(--accent-text)', fontWeight: 600, marginBottom: 18 }}>
                    {plan.credits}
                  </div>
                  <Link
                    to={plan.to}
                    className={`btn ${plan.featured ? 'btn-inverse' : 'btn-primary'} btn-pill`}
                    style={{ width: '100%' }}
                  >
                    {plan.cta}
                  </Link>
                  <div className="stack" style={{ marginTop: 22, gap: 10 }}>
                    {plan.features.map((f) => (
                      <div key={f} className="row" style={{ gap: 9, fontSize: 13 }}>
                        <Icon name="check" size={14} style={{ color: plan.featured ? '#7cc8a5' : 'var(--sage)', flexShrink: 0 }} />
                        <span style={{ opacity: 0.88 }}>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Credit Estimator */}
          <div className="card card-padded" style={{ marginTop: 36, padding: 30 }}>
            <div className="grid-2" style={{ alignItems: 'center', gap: 36 }}>
              <div>
                <span className="eyebrow">Estimator</span>
                <h3 style={{ fontSize: 22, marginTop: 6 }}>Estimate your monthly render credits</h3>
                <p className="text-sm muted" style={{ marginTop: 6 }}>
                  Drag to match active client rooms per month (assuming 6 concept explorations + 2 final 4K renders per room).
                </p>
                <div style={{ marginTop: 20 }}>
                  <div className="row-between" style={{ marginBottom: 8 }}>
                    <span style={{ fontWeight: 600 }}>Active rooms / month</span>
                    <span className="badge badge-dark tabular">{rooms} rooms</span>
                  </div>
                  <input type="range" min={1} max={40} value={rooms} onChange={(e) => setRooms(Number(e.target.value))} className="range" />
                </div>
              </div>
              <div className="grid-2" style={{ gap: 12 }}>
                <div className="card-subtle" style={{ padding: 18 }}>
                  <div className="text-xs muted">Estimated credits</div>
                  <div className="kpi-value tabular" style={{ marginTop: 4 }}>{rooms * 10}</div>
                </div>
                <div className="card-subtle" style={{ padding: 18 }}>
                  <div className="text-xs muted">Recommended tier</div>
                  <div className="kpi-value" style={{ marginTop: 4, color: 'var(--accent-text)' }}>
                    {rooms <= 2 ? 'Starter' : rooms <= 15 ? 'Pro' : rooms <= 35 ? 'Studio' : 'Enterprise'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div style={{ maxWidth: 740, margin: '64px auto 0' }}>
            <h2 className="m-h2" style={{ fontSize: 28, textAlign: 'center', marginBottom: 24 }}>Frequently asked questions</h2>
            {FAQS.map(([q, a], i) => (
              <div key={q} className="accordion-item">
                <button className="accordion-trigger" onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                  <span>{q}</span>
                  <Icon name={openFaq === i ? 'minus' : 'plus'} size={17} />
                </button>
                {openFaq === i && <div className="accordion-body">{a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
