import React from 'react';
import { MarketingShell } from '../../components/MarketingShell.jsx';
import { PageHero } from '../../components/PageHero.jsx';
import { TiltCard3D } from '../../components/Spatial3D.jsx';
import { ContourLines, GoldRuleLabel, PosterMonogramLockup } from '../../components/BrandMotifs.jsx';
import { Icon } from '../../components/Icons.jsx';
import { Link } from '../../router.jsx';
import { STUDIO } from '../../data/studio.js';

export function AboutPage() {
  return (
    <MarketingShell>
      <section className="rm-chapter-band" style={{ borderTop: 'none', padding: '72px 0' }}>
        <ContourLines position="top-right" color="#EFA724" opacity={0.34} />
        <ContourLines position="bottom-left" color="#EFA724" opacity={0.22} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="grid-2" style={{ gap: 48, alignItems: 'center' }}>
            <div className="stack-lg">
              <div>
                <h1 className="rm-chapter-title" style={{ color: '#141210' }}>A NEW NAME.</h1>
                <h1 className="rm-chapter-title" style={{ color: '#9A3208' }}>A NEW CHAPTER.</h1>
              </div>
              <p className="m-lead" style={{ marginTop: 0 }}>
                <strong>Rachnamudra Architectural Design &amp; Build</strong> is an integrated architectural, interior design, civil planning, and turnkey execution practice founded by <strong>{STUDIO.leadName}</strong>.
              </p>
              <div
                className="card"
                style={{
                  padding: '22px 26px',
                  borderLeft: '4px solid #9A3208',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, color: '#9A3208' }}>
                  {STUDIO.leadName.toUpperCase()}
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#141210', marginTop: 4 }}>
                  M.TECH STRUCTURE (PURSUING)
                </div>
                <div style={{ marginTop: 6 }}>
                  <GoldRuleLabel size={12}>B.E. CIVIL</GoldRuleLabel>
                </div>
                <p className="text-sm" style={{ marginTop: 12 }}>
                  Combining advanced structural engineering discipline with refined residential &amp; commercial spatial craftsmanship — so every drawing is both inspiring and structurally sound.
                </p>
              </div>
              <div className="row wrap" style={{ gap: 10 }}>
                <Link to="/contact" className="btn btn-accent btn-pill">Schedule Consultation</Link>
                <a href={STUDIO.instagramUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-pill">
                  Follow {STUDIO.instagramHandle}
                </a>
              </div>
            </div>

            <div className="stack" style={{ alignItems: 'center', gap: 18 }}>
              <TiltCard3D intensity={8}>
                <div className="rm-logo-tile" style={{ padding: '42px 52px' }}>
                  <PosterMonogramLockup size={118} />
                </div>
              </TiltCard3D>
              <div className="grid-2" style={{ width: '100%', gap: 12 }}>
                <img src="/brand/poster-contact.jpg" alt="Rachnamudra Contact Sheet" style={{ borderRadius: 16, border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-sm)' }} />
                <img src="/brand/poster-services.jpg" alt="Rachnamudra Four Pillars" style={{ borderRadius: 16, border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-sm)' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="m-section-sm">
        <div className="container">
          <div className="grid-4">
            {[
              ['building', 'Architecture', 'Context-driven residences, villas & commercial buildings.'],
              ['sparkles', 'Interiors', 'Tactile concrete, honey oak, stone & warm concealed light.'],
              ['floorplan', 'Planning', 'Clean 2D CAD, Vastu zoning, MEP & approval drawings.'],
              ['shield', 'Execution', 'On-site structural QA & turnkey delivery under one name.'],
            ].map(([icon, title, desc]) => (
              <div key={title} className="card card-padded stack" style={{ gap: 10, borderTop: '3px solid #EFA724' }}>
                <span className="m-dropdown-icon" style={{ background: 'var(--accent-soft)', color: '#9A3208' }}>
                  <Icon name={icon} size={18} />
                </span>
                <h3 style={{ fontSize: 17 }}>{title}</h3>
                <p className="text-xs">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
