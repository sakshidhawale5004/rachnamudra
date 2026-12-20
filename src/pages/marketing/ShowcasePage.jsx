import React from 'react';
import { MarketingShell } from '../../components/MarketingShell.jsx';
import { PageHero } from '../../components/PageHero.jsx';
import { BeforeAfterSlider } from '../../components/BeforeAfterSlider.jsx';
import { Reveal } from '../../components/Reveal.jsx';
import { Icon } from '../../components/Icons.jsx';
import { Link } from '../../router.jsx';
import { TRANSFORMATION_PAIRS } from '../../data/portfolioData.js';

export function ShowcasePage() {
  return (
    <MarketingShell>
      <PageHero
        variant="editorial"
        crumb="Transformations"
        kicker="Before & After Archive"
        title="Raw shell to"
        accentWord="finished sanctuary."
        subtitle="Drag any divider across completed sites to compare the bare RCC structural frame beside Rachnamudra's finished millwork, stone, and lighting."
        image="/portfolio/boutique-office-studio.jpg"
        actions={
          <Link to="/work" className="btn btn-gold btn-lg btn-pill">
            Selected Works <Icon name="arrowRight" size={15} />
          </Link>
        }
      />

      <section className="mono-section-tight mono-section-ivory">
        <div className="container">
          <div className="grid-2" style={{ gap: 28 }}>
            {TRANSFORMATION_PAIRS.map((item, idx) => (
              <Reveal key={item.id} delay={(idx % 2) + 1}>
                <div className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 16, height: '100%' }}>
                  <BeforeAfterSlider
                    beforeSrc={item.before}
                    afterSrc={item.after}
                    beforeLabel="Site Shell"
                    afterLabel="Completed"
                    aspectRatio="16 / 10"
                    initial={45}
                  />
                  <div style={{ padding: '0 6px 6px' }} className="stack-sm">
                    <div className="row-between wrap" style={{ gap: 8 }}>
                      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 25, fontWeight: 400 }}>{item.title}</h2>
                      <span className="font-mono text-xs muted" style={{ letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                        {item.location}
                      </span>
                    </div>
                    <div className="font-mono text-xs" style={{ color: 'var(--brand-rust)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                      {item.scope}
                    </div>
                    <p className="text-xs" style={{ lineHeight: 1.6, marginTop: 4 }}>{item.note}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
