import React, { useState } from 'react';
import { MarketingShell } from '../../components/MarketingShell.jsx';
import { PageHero } from '../../components/PageHero.jsx';
import { Reveal } from '../../components/Reveal.jsx';
import { Icon } from '../../components/Icons.jsx';
import { Link } from '../../router.jsx';
import { MATERIAL_SPECIMENS, MATERIAL_PALETTES } from '../../data/portfolioData.js';
import { useWorkspace } from '../../data/workspaceStore.jsx';

export function MaterialsGalleryPage() {
  const { toast } = useWorkspace();
  const [activePalette, setActivePalette] = useState(MATERIAL_PALETTES[0]);
  const [cat, setCat] = useState('All');

  const cats = ['All', 'Stone', 'Structure', 'Timber', 'Clay & Masonry', 'Metal', 'Wall Finish', 'Textile'];
  const list = cat === 'All' ? MATERIAL_SPECIMENS : MATERIAL_SPECIMENS.filter((m) => m.category === cat);

  return (
    <MarketingShell>
      <PageHero
        variant="diagonal"
        crumb="Materiality"
        kicker="Honest Materials"
        title="Stone, timber, clay &"
        accentWord="patinated brass."
        subtitle="We favor tactile, enduring finishes that age with grace in Indian light and climate — curated side by side before every site specification."
        image="/portfolio/material-stone-craft.jpg"
        actions={
          <Link to="/work" className="btn btn-primary btn-lg btn-pill">
            See Materials In Situ <Icon name="arrowRight" size={15} />
          </Link>
        }
      />

      {/* Interactive Palette Harmony Strip */}
      <section className="mono-section-tight mono-section-surface">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.05fr) minmax(0, 0.95fr)', gap: 48, alignItems: 'center' }} className="mat-split">
            <Reveal>
              <div style={{ borderRadius: 12, overflow: 'hidden', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-md)', aspectRatio: '16 / 10' }}>
                <img src="/generated/material-flatlay.jpg" alt="Travertine, walnut, terracotta and brass swatch board" className="img-cover" />
              </div>
            </Reveal>

            <Reveal delay={1} className="stack-lg">
              <div>
                <span className="editorial-kicker" style={{ color: 'var(--brand-rust)' }}>Curated Harmonies</span>
                <h2 className="mono-h2-serif" style={{ marginTop: 12 }}>{activePalette.name}</h2>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
                {activePalette.colors.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(hex);
                      toast(`Copied swatch ${hex}`);
                    }}
                    style={{ textAlign: 'left' }}
                  >
                    <div
                      style={{
                        height: 82,
                        borderRadius: 10,
                        background: hex,
                        border: '1px solid rgba(18,16,14,0.1)',
                      }}
                    />
                    <div className="font-mono text-xs muted" style={{ marginTop: 6 }}>{hex}</div>
                  </button>
                ))}
              </div>

              <div className="row wrap" style={{ gap: 6 }}>
                {MATERIAL_PALETTES.map((p) => (
                  <button
                    key={p.id}
                    className={`chip ${activePalette.id === p.id ? 'active' : ''}`}
                    onClick={() => setActivePalette(p)}
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Specimen Library */}
      <section className="mono-section-tight mono-section-ivory">
        <div className="container">
          <div className="row wrap" style={{ gap: 8, marginBottom: 32 }}>
            {cats.map((c) => (
              <button key={c} className={`chip ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>
                {c}
              </button>
            ))}
          </div>

          <div className="grid-4" style={{ gap: 20 }}>
            {list.map((m) => (
              <div key={m.id} className="card mat-specimen-card" style={{ overflow: 'hidden' }}>
                <div
                  style={{
                    aspectRatio: '3 / 2',
                    background: m.tone,
                    position: 'relative',
                    overflow: 'hidden',
                    borderBottom: '1px solid var(--border-subtle)',
                  }}
                >
                  <img
                    src={m.image}
                    alt={`${m.name} — ${m.finish}`}
                    className="img-cover mat-specimen-img"
                    loading="lazy"
                  />
                  <span className="badge badge-glass" style={{ position: 'absolute', top: 12, left: 12, fontSize: 10 }}>
                    {m.category}
                  </span>
                </div>
                <div style={{ padding: 18 }} className="stack-sm">
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: 22, color: 'var(--ink-primary)', lineHeight: 1.15 }}>
                    {m.name}
                  </div>
                  <div className="text-xs muted">{m.finish}</div>
                  <div className="divider" style={{ margin: '6px 0' }} />
                  <div className="row-between">
                    <span className="text-xs" style={{ color: 'var(--ink-secondary)' }}>{m.use}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .mat-specimen-img {
          transition: transform 600ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .mat-specimen-card:hover .mat-specimen-img {
          transform: scale(1.05);
        }
        @media (max-width: 960px) {
          .mat-split {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </MarketingShell>
  );
}
