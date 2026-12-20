import React, { useEffect, useState } from 'react';
import { MarketingShell } from '../../components/MarketingShell.jsx';
import { ContourLines, GoldRuleLabel } from '../../components/BrandMotifs.jsx';
import { Reveal } from '../../components/Reveal.jsx';
import { Icon } from '../../components/Icons.jsx';
import { Link } from '../../router.jsx';
import { PORTFOLIO_WORKS } from '../../data/portfolioData.js';
import { STUDIO } from '../../data/studio.js';

export function WorkDetailPage({ params }) {
  const slug = params?.slug;
  const currentIndex = PORTFOLIO_WORKS.findIndex((w) => w.slug === slug);
  const work = currentIndex >= 0 ? PORTFOLIO_WORKS[currentIndex] : PORTFOLIO_WORKS[0];
  const prevWork = PORTFOLIO_WORKS[(currentIndex - 1 + PORTFOLIO_WORKS.length) % PORTFOLIO_WORKS.length];
  const nextWork = PORTFOLIO_WORKS[(currentIndex + 1) % PORTFOLIO_WORKS.length];

  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    setLightboxIdx(null);
  }, [slug]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i + 1) % work.gallery.length);
      if (e.key === 'ArrowLeft') setLightboxIdx((i) => (i - 1 + work.gallery.length) % work.gallery.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, work.gallery.length]);

  const activePlate = lightboxIdx !== null ? work.gallery[lightboxIdx] : null;

  return (
    <MarketingShell>
      {/* Full-bleed Case Study Hero */}
      <section className="ph-wrap ph-editorial" style={{ minHeight: 'clamp(460px, 68vh, 660px)' }}>
        <img src={work.heroImage} alt={work.title} className="ph-editorial-bg" style={{ opacity: 0.76 }} />
        <div className="ph-editorial-scrim" />
        <ContourLines position="top-right" color="#C8A267" opacity={0.16} />
        <div className="container" style={{ position: 'relative', zIndex: 3 }}>
          <div className="ph-crumb" style={{ color: '#E8CFA3' }}>
            <Link to="/">Rachnamudra</Link>
            <span>/</span>
            <Link to="/work">Selected Works</Link>
            <span>/</span>
            <span>{work.index}</span>
          </div>
          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(42px, 6vw, 84px)',
              fontWeight: 400,
              lineHeight: 0.96,
              letterSpacing: '-0.025em',
              maxWidth: 920,
            }}
          >
            {work.title}
          </h1>
          <p style={{ color: 'rgba(246,243,238,0.84)', fontSize: 17, marginTop: 16, maxWidth: 620, lineHeight: 1.6 }}>
            {work.subtitle} — {work.location} ({work.year})
          </p>
        </div>
      </section>

      {/* Architectural Spec Ledger */}
      <section className="mono-section-surface" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div className="spec-ledger">
            {[
              ['Typology', work.category],
              ['Built-up Area', work.area],
              ['Location', work.location],
              ['Year & Status', `${work.year} · ${work.status}`],
              ['Scope', work.scope],
            ].map(([label, val]) => (
              <div key={label} className="spec-ledger-cell">
                <span className="font-mono text-xs muted" style={{ letterSpacing: '0.16em', textTransform: 'uppercase' }}>{label}</span>
                <span style={{ fontFamily: 'var(--font-serif)', fontSize: 20, color: 'var(--ink-primary)', lineHeight: 1.2 }}>{val}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Narrative & Structural System */}
      <section className="mono-section-tight mono-section-ivory">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.3fr) minmax(260px, 0.7fr)', gap: 56, alignItems: 'start' }} className="detail-split">
            <Reveal className="stack-lg">
              <div>
                <span className="editorial-kicker" style={{ color: 'var(--brand-rust)' }}>Project Narrative</span>
                <h2 className="mono-h2-serif" style={{ marginTop: 14 }}>The Brief &amp; Spatial Response</h2>
              </div>
              <p className="m-lead" style={{ marginTop: 0, fontSize: 16, lineHeight: 1.75 }}>{work.brief}</p>
              <p style={{ fontSize: 15, lineHeight: 1.78, color: 'var(--ink-secondary)' }}>{work.solution}</p>
              <div
                style={{
                  padding: '20px 24px',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-default)',
                  borderRadius: 12,
                }}
              >
                <div className="font-mono text-xs" style={{ color: 'var(--brand-rust)', letterSpacing: '0.16em', textTransform: 'uppercase' }}>
                  Structural System
                </div>
                <div style={{ marginTop: 6, fontSize: 14.5, color: 'var(--ink-primary)', lineHeight: 1.55 }}>
                  {work.structuralSystem}
                </div>
              </div>
            </Reveal>

            <Reveal delay={1} className="stack-lg">
              <div>
                <GoldRuleLabel size={10} color="#7D3317" ruleColor="#C8A267">Material Palette</GoldRuleLabel>
              </div>
              <div className="stack" style={{ gap: 12 }}>
                {work.materials.map((m) => (
                  <div
                    key={m.name}
                    className="row"
                    style={{
                      gap: 14,
                      padding: '12px 14px',
                      borderRadius: 10,
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <span
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 8,
                        background: m.hex,
                        border: '1px solid rgba(18,16,14,0.1)',
                        flexShrink: 0,
                      }}
                    />
                    <div>
                      <div style={{ fontWeight: 500, fontSize: 13.5, color: 'var(--ink-primary)' }}>{m.name}</div>
                      <div className="font-mono text-xs muted">{m.hex}</div>
                    </div>
                  </div>
                ))}
              </div>
              <a
                href={`https://wa.me/${STUDIO.whatsappNumber}?text=${encodeURIComponent(`Hello Rachnamudra, I loved "${work.title}" and would like to discuss a similar project.`)}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-lg btn-pill"
                style={{ width: '100%' }}
              >
                Inquire About Similar Work
                <Icon name="arrowRight" size={15} />
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Editorial Multi-Plate Gallery (Click any plate for Fullscreen Lightbox) */}
      <section className="mono-section-tight mono-section-surface">
        <div className="container">
          <div className="row-between wrap" style={{ gap: 14, marginBottom: 32 }}>
            <div>
              <span className="editorial-kicker" style={{ color: 'var(--brand-rust)' }}>Photography Monograph</span>
              <h2 className="mono-h2-serif" style={{ marginTop: 10 }}>
                Curated plates ({String(work.gallery.length).padStart(2, '0')})
              </h2>
            </div>
            <span className="font-mono text-xs muted" style={{ letterSpacing: '0.14em', textTransform: 'uppercase' }}>
              Click any plate to enlarge
            </span>
          </div>

          <div className="stack-lg" style={{ gap: 28 }}>
            {work.gallery.map((plate, i) => (
              <Reveal key={plate.src}>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(i)}
                  style={{ width: '100%', textAlign: 'left', display: 'block', cursor: 'zoom-in' }}
                >
                  <div
                    style={{
                      borderRadius: 12,
                      overflow: 'hidden',
                      border: '1px solid var(--border-subtle)',
                      boxShadow: 'var(--shadow-md)',
                      aspectRatio: i === 0 ? '21 / 10' : '16 / 9.4',
                      background: '#161412',
                    }}
                  >
                    <img
                      src={plate.src}
                      alt={plate.caption}
                      className="img-cover"
                      style={{ transition: 'transform 700ms var(--ease-out)' }}
                    />
                  </div>
                  <div
                    className="row-between"
                    style={{
                      marginTop: 10,
                      fontFamily: 'var(--font-mono)',
                      fontSize: 10,
                      letterSpacing: '0.16em',
                      color: 'var(--ink-muted)',
                      textTransform: 'uppercase',
                    }}
                  >
                    <span>{plate.caption}</span>
                    <span>Enlarge ↗</span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Previous / Next Monograph Navigation */}
      <section className="mono-section-tight mono-section-ivory" style={{ borderBottom: 'none' }}>
        <div className="container">
          <div className="grid-2" style={{ gap: 20 }}>
            <Link to={`/work/${prevWork.slug}`} className="card card-interactive card-padded stack-sm">
              <span className="font-mono text-xs muted" style={{ letterSpacing: '0.16em', textTransform: 'uppercase' }}>
                ← Previous Work
              </span>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: 28, color: 'var(--ink-primary)' }}>
                {prevWork.title}
              </span>
              <span className="text-xs muted">{prevWork.category} · {prevWork.location}</span>
            </Link>
            <Link to={`/work/${nextWork.slug}`} className="card card-interactive card-padded stack-sm" style={{ textAlign: 'right' }}>
              <span className="font-mono text-xs muted" style={{ letterSpacing: '0.16em', textTransform: 'uppercase' }}>
                Next Work →
              </span>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: 28, color: 'var(--ink-primary)' }}>
                {nextWork.title}
              </span>
              <span className="text-xs muted">{nextWork.category} · {nextWork.location}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox */}
      {activePlate && (
        <div
          className="modal-backdrop"
          style={{ background: 'rgba(12, 10, 8, 0.94)', padding: '24px 32px' }}
          onClick={() => setLightboxIdx(null)}
          role="dialog"
          aria-label="Fullscreen gallery plate"
        >
          <div
            style={{ width: '100%', maxWidth: 1220, display: 'flex', flexDirection: 'column', gap: 14 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="row-between" style={{ color: '#f6f3ee' }}>
              <span className="font-mono text-xs" style={{ letterSpacing: '0.16em', textTransform: 'uppercase', color: '#E8CFA3' }}>
                {activePlate.caption}
              </span>
              <button
                type="button"
                className="btn-icon"
                style={{ color: '#f6f3ee', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '50%' }}
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
              >
                <Icon name="x" size={18} />
              </button>
            </div>
            <div style={{ borderRadius: 12, overflow: 'hidden', maxHeight: '78vh', background: '#0e0c0a' }}>
              <img
                src={activePlate.src}
                alt={activePlate.caption}
                style={{ width: '100%', maxHeight: '78vh', objectFit: 'contain', display: 'block' }}
              />
            </div>
            <div className="row-between">
              <button
                type="button"
                className="btn btn-outline-light btn-sm btn-pill"
                onClick={() => setLightboxIdx((lightboxIdx - 1 + work.gallery.length) % work.gallery.length)}
              >
                <Icon name="chevronLeft" size={14} /> Previous
              </button>
              <span className="font-mono text-xs" style={{ color: 'rgba(246,243,238,0.68)', letterSpacing: '0.16em' }}>
                {String(lightboxIdx + 1).padStart(2, '0')} / {String(work.gallery.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                className="btn btn-outline-light btn-sm btn-pill"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % work.gallery.length)}
              >
                Next <Icon name="chevronRight" size={14} />
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .spec-ledger {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
        }
        .spec-ledger-cell {
          padding: 24px 20px;
          border-right: 1px solid var(--border-subtle);
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .spec-ledger-cell:last-child {
          border-right: none;
        }
        @media (max-width: 980px) {
          .spec-ledger {
            grid-template-columns: repeat(2, 1fr);
          }
          .spec-ledger-cell {
            border-bottom: 1px solid var(--border-subtle);
          }
          .detail-split {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
          }
        }
      `}</style>
    </MarketingShell>
  );
}
