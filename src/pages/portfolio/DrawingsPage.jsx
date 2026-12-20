import React from 'react';
import { MarketingShell } from '../../components/MarketingShell.jsx';
import { PageHero } from '../../components/PageHero.jsx';
import { IsometricPavilion3D } from '../../components/Spatial3D.jsx';
import { Reveal } from '../../components/Reveal.jsx';
import { Icon } from '../../components/Icons.jsx';
import { Link } from '../../router.jsx';
import { DRAWING_DELIVERABLES } from '../../data/portfolioData.js';

export function DrawingsPage() {
  return (
    <MarketingShell>
      <PageHero
        variant="architectural"
        crumb="Plans & Structural Studies"
        kicker="Engineering & Drafting"
        title="Plans, sections &"
        accentWord="structural craft."
        subtitle="Every Rachnamudra commission begins with disciplined architectural drafting and M.Tech Structural engineering — resolving column grids, MEP, and cantilevers before ground breaks."
        image="/portfolio/structural-blueprint-model.jpg"
        actions={
          <>
            <Link to="/work" className="btn btn-primary btn-lg btn-pill">
              View Built Works <Icon name="arrowRight" size={15} />
            </Link>
            <Link to="/contact" className="btn btn-secondary btn-lg btn-pill">Request Consultation</Link>
          </>
        }
      />

      {/* Interactive 3D Pavilion Massing Study */}
      <section className="mono-section mono-section-dark mono-grain-dark">
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 0.9fr) minmax(0, 1.2fr)', gap: 48, alignItems: 'center' }} className="draw-split">
            <Reveal className="stack-lg">
              <span className="editorial-kicker" style={{ color: '#E8CFA3' }}>Interactive Model</span>
              <h2 className="mono-h2-serif" style={{ color: '#fdfcfa' }}>
                Explore structural layers in{' '}
                <span className="font-editorial-italic" style={{ color: '#E8CFA3' }}>real-time 3D.</span>
              </h2>
              <p style={{ color: 'rgba(246,243,238,0.72)', fontSize: 15.5, lineHeight: 1.7 }}>
                Orbit the courtyard residence model, inspect <strong>Plan</strong> and <strong>Elevation</strong> angles, separate the concrete roof slab, glazing mullions, interior hearth core, and oak deck in <strong>Exploded</strong> mode, or shift to <strong>Dusk · 2700K</strong>.
              </p>
            </Reveal>
            <Reveal delay={1}>
              <IsometricPavilion3D dark />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3D Cutaway Residence Plate */}
      <section className="mono-section-tight mono-section-surface">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.15fr) minmax(0, 0.85fr)', gap: 48, alignItems: 'center' }} className="draw-split">
            <Reveal>
              <div style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid var(--border-default)', boxShadow: 'var(--shadow-lg)' }}>
                <img src="/generated/floorplan-3d-cutaway.jpg" alt="3D isometric cutaway residence plan" className="img-cover" />
              </div>
              <div className="row-between" style={{ marginTop: 12, fontFamily: 'var(--font-mono)', fontSize: 9.5, letterSpacing: '0.16em', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
                <span>Fig. 01 — Axonometric Spatial Cutaway</span>
                <span>3BHK Residence Study</span>
              </div>
            </Reveal>

            <Reveal delay={1} className="stack-lg">
              <div>
                <span className="editorial-kicker" style={{ color: 'var(--brand-rust)' }}>Pre-Build Clarity</span>
                <h2 className="mono-h2-serif" style={{ marginTop: 12 }}>
                  Zero surprises once site work begins.
                </h2>
              </div>
              <p className="m-lead" style={{ fontSize: 15, marginTop: 0 }}>
                Clients walk through exact furniture proportions, daylight apertures, and structural walls in 3D before signing off Good-for-Construction drawings.
              </p>
              <Link to="/pricing" className="btn btn-primary btn-pill" style={{ alignSelf: 'flex-start' }}>
                Explore Planning Packages
                <Icon name="arrowRight" size={14} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4 GFC Drawing Deliverable Sets */}
      <section className="mono-section-tight mono-section-ivory">
        <div className="container">
          <div style={{ maxWidth: 620, marginBottom: 40 }}>
            <span className="editorial-kicker" style={{ color: 'var(--brand-rust)' }}>Drawing Sets</span>
            <h2 className="mono-h2-serif" style={{ marginTop: 12 }}>From feasibility sketch to GFC site pack.</h2>
          </div>

          <div className="grid-2" style={{ gap: 22 }}>
            {DRAWING_DELIVERABLES.map((item) => (
              <div key={item.num} className="card card-padded stack" style={{ gap: 12 }}>
                <div className="row-between">
                  <span className="font-mono text-xs" style={{ color: 'var(--brand-gold)', letterSpacing: '0.16em' }}>
                    {item.num} · {item.subtitle}
                  </span>
                  <span className="badge badge-neutral font-mono" style={{ fontSize: 10 }}>{item.spec}</span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 27, fontWeight: 400 }}>{item.title}</h3>
                <p className="text-sm" style={{ lineHeight: 1.65 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 960px) {
          .draw-split {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </MarketingShell>
  );
}
