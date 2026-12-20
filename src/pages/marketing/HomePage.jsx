import React, { useState } from 'react';
import { MarketingShell } from '../../components/MarketingShell.jsx';
import { BeforeAfterSlider } from '../../components/BeforeAfterSlider.jsx';
import { Icon } from '../../components/Icons.jsx';
import { Link, useNavigate } from '../../router.jsx';
import { STYLES } from '../../data/projectsData.js';
import { CATALOG_ITEMS } from '../../data/catalogData.js';
import { useWorkspace } from '../../data/workspaceStore.jsx';

const HERO_PRESETS = [
  { id: 'Minimalist', after: '/rooms/room-1-living.jpg', label: 'Warm Minimalist', cost: '$14,800', time: '3.8s' },
  { id: 'Scandinavian', after: '/rooms/room-2-dining.jpg', label: 'Scandinavian Oak', cost: '$11,200', time: '4.1s' },
  { id: 'Japandi', after: '/rooms/room-4-suite.jpg', label: 'Japandi Suite', cost: '$12,950', time: '3.6s' },
  { id: 'Contemporary', after: '/rooms/room-7-view.jpg', label: 'Coastal Glass', cost: '$18,400', time: '4.4s' },
];

export function HomePage() {
  const navigate = useNavigate();
  const { setStudioPreset, addToCart } = useWorkspace();
  const [heroStyle, setHeroStyle] = useState(HERO_PRESETS[0]);
  const [inputMode, setInputMode] = useState('photo');
  const [promptInput, setPromptInput] = useState(
    'Warm concrete living room with low cream bouclé sofa, travertine plinth table, smoked oak joinery, soft afternoon light'
  );

  const launchStudio = () => {
    setStudioPreset({
      style: heroStyle.id,
      image: heroStyle.after,
      prompt: promptInput,
    });
    navigate('/app/studio');
  };

  return (
    <MarketingShell>
      {/* Hero */}
      <section style={{ padding: '60px 0 40px' }}>
        <div className="container">
          <div style={{ maxWidth: 880, margin: '0 auto', textAlign: 'center' }}>
            <div className="row" style={{ justifyContent: 'center', marginBottom: 20 }}>
              <span className="badge badge-neutral" style={{ padding: '5px 12px', gap: 8 }}>
                <span className="badge-dot" style={{ color: 'var(--accent)' }} />
                RoomSketch 3.4 · AI Interior Design &amp; Spatial Engine
                <Icon name="arrowRight" size={12} />
              </span>
            </div>

            <h1 className="m-display">
              Reimagine every room,{' '}
              <span className="font-serif-italic" style={{ color: 'var(--accent-text)', fontWeight: 400 }}>
                from sketch to shoppable reality.
              </span>
            </h1>
            <p className="m-lead" style={{ maxWidth: 640, margin: '20px auto 0' }}>
              Upload a snapshot, architectural floor plan, or simple prompt. Generate photorealistic interiors, reposition furniture on an editable 2D/3D map, and source every piece with live budget swaps.
            </p>

            <div className="row" style={{ justifyContent: 'center', marginTop: 30, gap: 12, flexWrap: 'wrap' }}>
              <Link to="/app/studio" className="btn btn-primary btn-lg btn-pill">
                <Icon name="sparkles" size={17} />
                Open AI Design Studio
              </Link>
              <Link to="/app/floor-plan" className="btn btn-secondary btn-lg btn-pill">
                <Icon name="floorplan" size={17} />
                Try 2D / 3D Floor Plan
              </Link>
            </div>
          </div>

          {/* Interactive Hero Showcase Frame */}
          <div
            style={{
              marginTop: 48,
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 28,
              padding: 14,
              boxShadow: 'var(--shadow-lg)',
            }}
          >
            <div className="row-between wrap" style={{ padding: '8px 12px 14px', gap: 12 }}>
              <div className="row wrap" style={{ gap: 6 }}>
                {HERO_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    className={`chip ${heroStyle.id === preset.id ? 'active' : ''}`}
                    onClick={() => setHeroStyle(preset)}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              <div className="row" style={{ gap: 14, fontSize: 12.5 }}>
                <span className="muted">
                  Est. FF&amp;E: <strong className="tabular" style={{ color: 'var(--ink-primary)' }}>{heroStyle.cost}</strong>
                </span>
                <span className="badge badge-sage">Rendered in {heroStyle.time}</span>
              </div>
            </div>

            <BeforeAfterSlider
              beforeSrc="/generated/before-empty-room.jpg"
              afterSrc={heroStyle.after}
              beforeLabel="Raw Concrete Room"
              afterLabel={heroStyle.label}
              initial={46}
              aspectRatio="16 / 8.8"
            />
          </div>

          {/* Studio Metrics Strip */}
          <div
            className="grid-4"
            style={{
              marginTop: 44,
              padding: '24px 0',
              borderTop: '1px solid var(--border-subtle)',
              borderBottom: '1px solid var(--border-subtle)',
            }}
          >
            {[
              ['2.8M+', 'Interiors rendered in 4K'],
              ['38,400', 'Design studios & architects'],
              ['32%', 'Average FF&E budget savings'],
              ['4.2 sec', 'Median concept generation'],
            ].map(([val, label]) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, fontWeight: 700, letterSpacing: '-0.03em' }} className="tabular">
                  {val}
                </div>
                <div className="text-sm muted" style={{ marginTop: 4 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Multi-Modal AI Input Showcase */}
      <section className="m-section">
        <div className="container">
          <div className="grid-2" style={{ gap: 48, alignItems: 'center' }}>
            <div>
              <span className="eyebrow">01 · Multi-Modal Input</span>
              <h2 className="m-h2" style={{ marginTop: 10 }}>Start from a photo, blueprint, or sentence.</h2>
              <p className="m-lead" style={{ fontSize: 15 }}>
                RoomSketch eliminates blank-canvas friction. Drop in an unfinished room snapshot, trace an architectural plan, or describe the mood you want—the spatial engine keeps proportions, glazing, and light direction honest.
              </p>

              <div className="card card-padded" style={{ marginTop: 26 }}>
                <div className="tabs" style={{ marginBottom: 16 }}>
                  {[
                    ['photo', 'camera', 'Room Photo'],
                    ['blueprint', 'floorplan', 'Floor Plan'],
                    ['prompt', 'wand', 'Text Prompt'],
                  ].map(([id, icon, label]) => (
                    <button key={id} className={`tab ${inputMode === id ? 'active' : ''}`} onClick={() => setInputMode(id)}>
                      <Icon name={icon} size={14} />
                      {label}
                    </button>
                  ))}
                </div>

                {inputMode === 'photo' && (
                  <div className="stack">
                    <div
                      className="card-subtle row-between"
                      style={{ padding: 14, border: '1px dashed var(--border-strong)' }}
                    >
                      <div className="row">
                        <img
                          src="/generated/before-empty-room.jpg"
                          alt="Sample room"
                          style={{ width: 64, height: 44, objectFit: 'cover', borderRadius: 8 }}
                        />
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 13 }}>living-raw-shell.jpg</div>
                          <div className="text-xs muted">4032 × 2520 · Perspective detected</div>
                        </div>
                      </div>
                      <span className="badge badge-sage">Ready</span>
                    </div>
                  </div>
                )}

                {inputMode === 'blueprint' && (
                  <div className="card-subtle row" style={{ padding: 14, gap: 14 }}>
                    <img
                      src="/generated/floorplan-3d-cutaway.jpg"
                      alt="Blueprint sample"
                      style={{ width: 84, height: 52, objectFit: 'cover', borderRadius: 8 }}
                    />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>Horizon_Suite_CAD.dxf</div>
                      <div className="text-xs muted">5 rooms · 2,410 sq ft · Walls &amp; doors calibrated</div>
                    </div>
                  </div>
                )}

                {inputMode === 'prompt' && (
                  <textarea
                    className="textarea"
                    value={promptInput}
                    onChange={(e) => setPromptInput(e.target.value)}
                    rows={3}
                  />
                )}

                <button className="btn btn-primary" style={{ width: '100%', marginTop: 14 }} onClick={launchStudio}>
                  <Icon name="sparkles" size={16} />
                  Generate Concept in Studio
                </button>
              </div>
            </div>

            <div className="card" style={{ overflow: 'hidden', padding: 12 }}>
              <div className="aspect-16-10" style={{ borderRadius: 12 }}>
                <img src="/generated/material-flatlay.jpg" alt="Architectural material moodboard flatlay" className="img-cover" />
              </div>
              <div className="row-between" style={{ padding: '14px 8px 6px' }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>Automatic Material &amp; Finish Extraction</div>
                  <div className="text-xs muted">Travertine, fluted oak, bouclé wool &amp; brushed brass matched automatically.</div>
                </div>
                <Link to="/app/materials" className="btn btn-secondary btn-sm">Open Lab</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editable 2D / 3D Floor Plan */}
      <section className="m-section" style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div className="grid-2" style={{ gap: 48, alignItems: 'center' }}>
            <div style={{ borderRadius: 24, overflow: 'hidden', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-md)', background: '#f6f5f2' }}>
              <img src="/generated/floorplan-3d-cutaway.jpg" alt="Isometric 3D cutaway floor plan" className="img-cover" />
            </div>
            <div>
              <span className="eyebrow">02 · Spatial Intelligence</span>
              <h2 className="m-h2" style={{ marginTop: 10 }}>No black-box renders. Edit the actual floor plan.</h2>
              <p className="m-lead" style={{ fontSize: 15 }}>
                Switch seamlessly from a photorealistic render into an editable 2D blueprint or 3D isometric cutaway. Drag seating, rotate dining tables, verify 36-inch circulation paths, and toggle feet/meters live.
              </p>
              <div className="stack" style={{ marginTop: 24, gap: 12 }}>
                {[
                  ['Snap-to-grid furniture blocks', 'Reposition sofas, islands, rugs, and beds with instant clearance alerts.'],
                  ['Live room area & dimension readouts', 'Calculate sq ft / m² per zone and export DXF/PDF blueprints.'],
                  ['Synced to AI perspectives', 'Layout changes carry directly back into Studio renders and BOQ lists.'],
                ].map(([t, d]) => (
                  <div key={t} className="row" style={{ alignItems: 'flex-start', gap: 12 }}>
                    <span
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        background: 'var(--accent-soft)',
                        color: 'var(--accent-text)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        marginTop: 2,
                      }}
                    >
                      <Icon name="check" size={13} strokeWidth={2.2} />
                    </span>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{t}</div>
                      <div className="text-sm muted">{d}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="row" style={{ marginTop: 28, gap: 10 }}>
                <Link to="/app/floor-plan" className="btn btn-primary btn-pill">
                  Open Floor Plan Editor
                  <Icon name="arrowRight" size={15} />
                </Link>
                <Link to="/templates" className="btn btn-secondary btn-pill">Browse Blueprints</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shoppable Interiors */}
      <section className="m-section">
        <div className="container">
          <div className="row-between wrap" style={{ marginBottom: 32, gap: 16 }}>
            <div>
              <span className="eyebrow">03 · Contextual E-Commerce</span>
              <h2 className="m-h2" style={{ marginTop: 10 }}>Shoppable rooms with instant budget swaps.</h2>
            </div>
            <Link to="/app/catalog" className="btn btn-secondary btn-pill">
              Explore full catalog (24+)
              <Icon name="arrowRight" size={15} />
            </Link>
          </div>

          <div className="grid-4">
            {CATALOG_ITEMS.slice(0, 4).map((item) => {
              const alt = CATALOG_ITEMS.find((c) => c.id === item.swapId);
              return (
                <div key={item.id} className="card card-interactive" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                  <div className="aspect-4-3">
                    <img src={item.image} alt={item.name} className="img-cover" />
                    <span
                      className={`badge ${item.tier === 'Budget' ? 'badge-sage' : 'badge-glass'}`}
                      style={{ position: 'absolute', top: 10, left: 10 }}
                    >
                      {item.tier}
                    </span>
                  </div>
                  <div style={{ padding: 16, display: 'flex', flexDirection: 'column', flex: 1, gap: 6 }}>
                    <div className="text-xs muted">{item.brand} · {item.category}</div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{item.name}</div>
                    <div className="row-between" style={{ marginTop: 'auto', paddingTop: 10 }}>
                      <strong className="tabular" style={{ fontSize: 15 }}>${item.price.toLocaleString()}</strong>
                      <button className="btn btn-primary btn-xs" onClick={() => addToCart(item.id)}>
                        <Icon name="plus" size={12} /> Spec
                      </button>
                    </div>
                    {alt && alt.price < item.price && (
                      <div className="text-xs" style={{ color: 'var(--sage)', fontWeight: 500, marginTop: 4 }}>
                        Swap saves ${(item.price - alt.price).toLocaleString()}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Curated Styles Strip */}
      <section className="m-section-sm">
        <div className="container">
          <div className="m-section-head center">
            <span className="eyebrow" style={{ justifyContent: 'center' }}>Signature Styles</span>
            <h2 className="m-h2" style={{ marginTop: 10 }}>Six curated architectural directions.</h2>
          </div>
          <div className="grid-3">
            {STYLES.map((st) => (
              <Link
                key={st.id}
                to="/app/studio"
                onClick={() => setStudioPreset({ style: st.id, image: st.image })}
                className="card card-interactive"
                style={{ overflow: 'hidden' }}
              >
                <div className="aspect-16-10">
                  <img src={st.image} alt={st.label} className="img-cover" />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to top, rgba(20,19,18,0.68), transparent 55%)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'flex-end',
                      padding: 18,
                      color: '#fff',
                    }}
                  >
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 18 }}>{st.label}</div>
                    <div style={{ fontSize: 12.5, opacity: 0.84 }}>{st.desc}</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Closing CTA */}
      <section className="m-section-sm">
        <div className="container">
          <div
            className="card-dark"
            style={{
              padding: '64px 36px',
              textAlign: 'center',
              borderRadius: 28,
              background: 'radial-gradient(circle at 80% 20%, rgba(194,101,58,0.22), transparent 45%), #141312',
            }}
          >
            <h2 className="m-h2" style={{ color: '#f6f5f2', maxWidth: 640, margin: '0 auto' }}>
              Explore all 30 workspace tools inside RoomSketch.
            </h2>
            <p style={{ color: 'rgba(246,245,242,0.72)', maxWidth: 520, margin: '14px auto 28px', fontSize: 15 }}>
              From AI rendering and lighting simulation to BOQ spec sheets, client approvals, and DXF exports — everything lives under one calm roof.
            </p>
            <div className="row" style={{ justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
              <Link to="/app" className="btn btn-inverse btn-lg btn-pill">Enter Workspace Dashboard</Link>
              <Link to="/pricing" className="btn btn-outline-light btn-lg btn-pill">Compare Plans</Link>
            </div>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
