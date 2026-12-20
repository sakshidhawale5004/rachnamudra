import React from 'react';
import { MarketingShell } from '../../components/MarketingShell.jsx';
import { PageHero } from '../../components/PageHero.jsx';
import { ContourLines, GoldRuleLabel, PosterMonogramLockup } from '../../components/BrandMotifs.jsx';
import { Reveal } from '../../components/Reveal.jsx';
import { Icon } from '../../components/Icons.jsx';
import { Link } from '../../router.jsx';
import { STUDIO } from '../../data/studio.js';

export function AboutPage() {
  return (
    <MarketingShell>
      <PageHero
        variant="diagonal"
        crumb="About"
        kicker="The Practice"
        title="A new name."
        accentWord="A new chapter."
        subtitle="Integrated architectural design, structural engineering, serene interiors, and turnkey site execution founded by Er. Rushikesh Pandurang Shitole."
        image="/portfolio/villa-courtyard-facade.jpg"
        actions={
          <>
            <Link to="/work" className="btn btn-primary btn-pill">View Selected Works</Link>
            <Link to="/contact" className="btn btn-secondary btn-pill">Schedule Consultation</Link>
          </>
        }
      />

      <section className="mono-section mono-section-surface">
        <ContourLines position="top-right" color="#C8A267" opacity={0.16} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="grid-2" style={{ gap: 56, alignItems: 'center' }}>
            <Reveal className="stack-lg">
              <span className="editorial-kicker" style={{ color: 'var(--brand-rust)' }}>Principal</span>
              <h2 className="mono-h2-serif">{STUDIO.leadName}</h2>
              <div className="font-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: 'var(--brand-rust)', textTransform: 'uppercase' }}>
                M.Tech Structure (Pursuing) · B.E. Civil
              </div>
              <p className="m-lead" style={{ fontSize: 15.5, marginTop: 4 }}>
                Combining advanced structural engineering discipline with refined residential and commercial spatial craftsmanship — so every drawing is inspiring, structurally sound, and faithfully built on site.
              </p>

              <div className="folio-card" style={{ padding: '28px 32px', display: 'flex', alignItems: 'center', gap: 24 }}>
                <span className="folio-corner tl" />
                <span className="folio-corner br" />
                <PosterMonogramLockup size={48} showSub={false} />
                <div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: 22, color: 'var(--ink-primary)' }}>
                    Design &amp; Build Under One Name
                  </div>
                  <div className="text-xs muted" style={{ marginTop: 4, lineHeight: 1.55 }}>
                    No fragmented handoffs between structural consultants, interior studios, and contractors.
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={1}>
              <div className="principal-mosaic">
                <div className="principal-photo-main">
                  <img src="/rooms/room-2-dining.jpg" alt="Rachnamudra dining courtyard" className="img-cover" />
                </div>
                <div className="principal-photo-inset">
                  <img src="/generated/material-flatlay.jpg" alt="Rachnamudra tactile material palette" className="img-cover" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mono-section-tight mono-section-ivory">
        <div className="container">
          <div style={{ marginBottom: 32 }}>
            <GoldRuleLabel size={10} color="#7D3317" ruleColor="#C8A267">Four Pillars</GoldRuleLabel>
          </div>
          <div className="grid-4" style={{ gap: 20 }}>
            {[
              ['01', 'building', 'Architecture', 'Context-driven residences, villas & commercial buildings drawn from the site up.'],
              ['02', 'sparkles', 'Interiors', 'Tactile concrete, honey oak, travertine & warm 2700K concealed light.'],
              ['03', 'floorplan', 'Planning', 'Clean 2D CAD, Vastu zoning, MEP coordination & approval drawings.'],
              ['04', 'shield', 'Execution', 'On-site structural QA & turnkey delivery under one accountable name.'],
            ].map(([num, icon, title, desc]) => (
              <div key={title} className="card card-padded stack" style={{ gap: 12 }}>
                <div className="row-between">
                  <span className="font-mono text-xs" style={{ color: 'var(--brand-gold)', letterSpacing: '0.16em' }}>{num}</span>
                  <Icon name={icon} size={17} style={{ color: 'var(--brand-rust)' }} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 25, fontWeight: 400 }}>{title}</h3>
                <p className="text-xs" style={{ lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
