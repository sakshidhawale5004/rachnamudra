import React, { useState } from 'react';
import { MarketingShell } from '../../components/MarketingShell.jsx';
import { PageHero } from '../../components/PageHero.jsx';
import { Reveal } from '../../components/Reveal.jsx';
import { Icon } from '../../components/Icons.jsx';
import { Link } from '../../router.jsx';
import { PORTFOLIO_WORKS } from '../../data/portfolioData.js';

const FILTERS = ['All', 'Architecture', 'Interiors', 'Hospitality', 'Commercial', 'Turnkey'];

export function WorkPage() {
  const [filter, setFilter] = useState('All');

  const works =
    filter === 'All'
      ? PORTFOLIO_WORKS
      : PORTFOLIO_WORKS.filter((w) => w.category === filter || w.tags.includes(filter));

  return (
    <MarketingShell>
      <PageHero
        variant="editorial"
        crumb="Selected Works"
        kicker="Portfolio Archive"
        title="Built works &"
        accentWord="spatial studies."
        subtitle="A curated monograph of courtyard residences, cantilevered pavilions, bespoke interiors, hospitality halls, and turnkey builds executed by Rachnamudra."
        image="/portfolio/villa-courtyard-facade.jpg"
        actions={
          <>
            <Link to="/drawings" className="btn btn-gold btn-lg btn-pill">
              Plans &amp; Structural Studies
              <Icon name="arrowRight" size={15} />
            </Link>
            <Link to="/contact" className="btn btn-outline-light btn-lg btn-pill">
              Commission a Project
            </Link>
          </>
        }
      />

      <section className="mono-section-tight mono-section-ivory">
        <div className="container">
          <div className="row-between wrap" style={{ gap: 16, marginBottom: 42, paddingBottom: 22, borderBottom: '1px solid var(--border-subtle)' }}>
            <div className="row wrap" style={{ gap: 8 }}>
              {FILTERS.map((cat) => (
                <button
                  key={cat}
                  className={`chip ${filter === cat ? 'active' : ''}`}
                  onClick={() => setFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            <span className="font-mono text-xs muted" style={{ letterSpacing: '0.16em', textTransform: 'uppercase' }}>
              Showing {String(works.length).padStart(2, '0')} Works
            </span>
          </div>

          <div className="work-archive-grid">
            {works.map((work, idx) => {
              const isWide = filter === 'All' && work.featured;
              return (
                <Reveal
                  key={work.slug}
                  delay={(idx % 2) + 1}
                  className={isWide ? 'work-card-wide' : ''}
                >
                  <Link to={`/work/${work.slug}`} className="plate-card" style={{ height: '100%' }}>
                    <div
                      className="plate-media"
                      style={{ aspectRatio: isWide ? '21 / 10' : '16 / 10' }}
                    >
                      <img src={work.cover} alt={work.title} loading={idx < 2 ? 'eager' : 'lazy'} />
                      <span className="plate-index-tag">
                        {work.index} · {work.category} · {work.year}
                      </span>
                    </div>

                    <div className="plate-meta">
                      <div>
                        <h2 className="plate-title" style={{ fontSize: isWide ? 'clamp(30px, 3vw, 42px)' : 'clamp(24px, 2.2vw, 31px)' }}>
                          {work.title}
                        </h2>
                        <div className="font-mono text-xs muted" style={{ letterSpacing: '0.14em', textTransform: 'uppercase', marginTop: 6 }}>
                          {work.location} · {work.area} · {work.scope}
                        </div>
                      </div>
                      <span className="plate-arrow">
                        View Case Study <Icon name="arrowRight" size={13} />
                      </span>
                    </div>

                    <p className="text-sm" style={{ lineHeight: 1.65, maxWidth: isWide ? 720 : 540 }}>
                      {work.excerpt}
                    </p>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mono-section-tight mono-section-dark mono-grain-dark">
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="row-between wrap" style={{ gap: 28, alignItems: 'center' }}>
            <div style={{ maxWidth: 600 }}>
              <span className="editorial-kicker" style={{ color: '#E8CFA3' }}>Next Step</span>
              <h2 className="mono-h2-serif" style={{ color: '#fdfcfa', marginTop: 12 }}>
                Have a plot, flat, or{' '}
                <span className="font-editorial-italic" style={{ color: '#E8CFA3' }}>commercial brief?</span>
              </h2>
            </div>
            <div className="row wrap" style={{ gap: 12 }}>
              <Link to="/showcase" className="btn btn-outline-light btn-lg btn-pill">Before &amp; After Archive</Link>
              <Link to="/contact" className="btn btn-gold btn-lg btn-pill">
                Start a Conversation <Icon name="arrowRight" size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .work-archive-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 44px 32px;
        }
        .work-card-wide {
          grid-column: 1 / -1;
        }
        @media (max-width: 860px) {
          .work-archive-grid {
            grid-template-columns: 1fr;
            gap: 36px;
          }
          .work-card-wide {
            grid-column: auto;
          }
        }
      `}</style>
    </MarketingShell>
  );
}
