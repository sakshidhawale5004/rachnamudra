import React, { useState } from 'react';
import { MarketingShell } from '../../components/MarketingShell.jsx';
import { PageHero } from '../../components/PageHero.jsx';
import { Icon } from '../../components/Icons.jsx';
import { Link } from '../../router.jsx';
import { PORTFOLIO_WORKS } from '../../data/portfolioData.js';

export function TemplatesPage() {
  const [filter, setFilter] = useState('All');
  const cats = ['All', 'Architecture', 'Interiors', 'Hospitality', 'Commercial', 'Turnkey'];
  const items = filter === 'All' ? PORTFOLIO_WORKS : PORTFOLIO_WORKS.filter((w) => w.category === filter || w.tags.includes(filter));

  return (
    <MarketingShell>
      <PageHero
        variant="architectural"
        crumb="Spatial Typologies"
        kicker="Layout Library"
        title="Curated residential &"
        accentWord="spatial typologies."
        subtitle="Explore proven architectural plans, structural systems, and room proportions across completed commissions — ready to tailor to your plot."
        image="/generated/floorplan-3d-cutaway.jpg"
        actions={
          <Link to="/drawings" className="btn btn-primary btn-lg btn-pill">
            Plans &amp; Structure <Icon name="arrowRight" size={15} />
          </Link>
        }
      />

      <section className="mono-section-tight mono-section-ivory">
        <div className="container">
          <div className="row wrap" style={{ gap: 8, marginBottom: 30 }}>
            {cats.map((c) => (
              <button key={c} className={`chip ${filter === c ? 'active' : ''}`} onClick={() => setFilter(c)}>
                {c}
              </button>
            ))}
          </div>

          <div className="grid-4" style={{ gap: 20 }}>
            {items.map((w) => (
              <Link key={w.slug} to={`/work/${w.slug}`} className="card card-interactive" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div className="aspect-4-3">
                  <img src={w.cover} alt={w.title} className="img-cover" />
                  <span className="badge badge-glass" style={{ position: 'absolute', top: 10, left: 10, fontSize: 10 }}>{w.category}</span>
                </div>
                <div style={{ padding: 16, display: 'flex', flexDirection: 'column', flex: 1, gap: 6 }}>
                  <div className="font-mono text-xs muted" style={{ letterSpacing: '0.1em' }}>{w.area} · {w.year}</div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: 21, lineHeight: 1.15 }}>{w.title}</div>
                  <div className="text-xs muted">{w.location}</div>
                  <span className="row text-xs" style={{ marginTop: 'auto', paddingTop: 10, color: 'var(--brand-rust)', fontWeight: 600 }}>
                    Open Dossier <Icon name="arrowRight" size={12} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
