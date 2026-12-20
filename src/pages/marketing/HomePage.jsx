import React, { useRef, useState } from 'react';
import { MarketingShell } from '../../components/MarketingShell.jsx';
import Walkthrough from '../../components/Walkthrough.jsx';
import { ContourLines, GoldRuleLabel, PosterMonogramLockup } from '../../components/BrandMotifs.jsx';
import { BeforeAfterSlider } from '../../components/BeforeAfterSlider.jsx';
import { IsometricPavilion3D, TiltCard3D } from '../../components/Spatial3D.jsx';
import { Icon } from '../../components/Icons.jsx';
import { Link } from '../../router.jsx';
import { STUDIO } from '../../data/studio.js';

const DISCIPLINE_CARDS = [
  {
    title: 'ARCHITECTURE',
    image: '/rooms/room-0-entry.jpg',
    desc: 'Homes, villas & commercial structures engineered from site survey to elevation.',
    to: '/features',
    dir: 'right',
  },
  {
    title: 'INTERIORS',
    image: '/rooms/room-1-living.jpg',
    desc: 'Bespoke furniture, warm joinery, lighting coves & curated natural finishes.',
    to: '/app/studio',
    dir: 'left',
  },
  {
    title: 'PLANNING',
    image: '/generated/floorplan-3d-cutaway.jpg',
    desc: 'Space planning, Vastu-aware 2D/3D layouts & working drawings before site work.',
    to: '/app/floor-plan',
    dir: 'right',
  },
  {
    title: 'EXECUTION',
    image: '/rooms/room-3-kitchen.jpg',
    desc: 'Our own civil & site team building exactly what was drawn, seamlessly delivered.',
    to: '/enterprise',
    dir: 'left',
  },
];

const SLIDER_PRESETS = [
  { id: 'living', label: 'Living Pavilion', after: '/rooms/room-1-living.jpg' },
  { id: 'dining', label: 'Courtyard Dining', after: '/rooms/room-2-dining.jpg' },
  { id: 'suite', label: 'Primary Suite', after: '/rooms/room-4-suite.jpg' },
  { id: 'study', label: 'Walnut Lounge', after: '/generated/style-midcentury.jpg' },
];

export function HomePage() {
  const walkRef = useRef(null);
  const [headerSolid, setHeaderSolid] = useState(false);
  const [activeSlide, setActiveSlide] = useState(SLIDER_PRESETS[0]);

  return (
    <MarketingShell transparentHero headerSolid={headerSolid}>
      {/* 1. Continuous Scroll-Driven Dolly-Zoom Walkthrough Hero (video.mp4 style) */}
      <Walkthrough walkRef={walkRef} onHeaderSolidChange={setHeaderSolid} />

      {/* 2. Poster-3 Diagonal Rust & Gold Signature Disciplines Section */}
      <section className="rm-hero">
        <ContourLines position="top-left" color="#EFA724" opacity={0.32} />
        <ContourLines position="bottom-left" color="#EFA724" opacity={0.38} />
        <div className="rm-hero-diagonal" />

        <div className="container">
          <div className="rm-hero-grid">
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
              <div className="rm-logo-tile">
                <PosterMonogramLockup size={92} />
              </div>
              <div className="row" style={{ gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
                <span className="badge badge-neutral" style={{ background: 'rgba(255,255,255,0.92)', fontWeight: 600 }}>
                  ARCHITECTURE | INTERIORS | PLANNING
                </span>
              </div>
            </div>

            <div style={{ color: '#fff' }}>
              <div className="rm-gold-bar" />
              <h2 className="rm-poster-headline">
                YOUR SPACE.
                <br />
                <span className="warm">OUR EXPERTISE.</span>
                <br />
                SEAMLESSLY
                <br />
                <span className="warm">DELIVERED.</span>
              </h2>
              <p style={{ color: 'rgba(250,248,245,0.88)', marginTop: 18, maxWidth: 480, fontSize: 15.5, lineHeight: 1.6 }}>
                End-to-end architectural design, civil structural engineering, bespoke interiors, and on-site turnkey execution — under one name.
              </p>
              <div className="row wrap" style={{ marginTop: 26, gap: 12 }}>
                <a
                  href={`https://wa.me/${STUDIO.whatsappNumber}?text=${encodeURIComponent('Hello Rachnamudra, I would like to discuss a design & build project.')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-lg btn-pill"
                  style={{ background: '#EFA724', color: '#141210', fontWeight: 700 }}
                >
                  <Icon name="phone" size={16} />
                  Start a Project
                </a>
                <Link to="/app" className="btn btn-outline-light btn-lg btn-pill">
                  Open Design Studio
                  <Icon name="arrowRight" size={16} />
                </Link>
              </div>
            </div>
          </div>

          <div className="rm-service-grid">
            {DISCIPLINE_CARDS.map((card) => (
              <TiltCard3D key={card.title} intensity={6}>
                <Link to={card.to} className="rm-service-card" style={{ height: '100%' }}>
                  <div className="aspect-16-10" style={{ borderRadius: 8 }}>
                    <img src={card.image} alt={card.title} className="img-cover" />
                  </div>
                  <div className="rm-service-card-label">
                    {card.dir === 'left' && (
                      <span className="rm-service-arrow">
                        <Icon name="chevronLeft" size={16} />
                        <Icon name="chevronLeft" size={16} style={{ marginLeft: -10 }} />
                      </span>
                    )}
                    <span>{card.title}</span>
                    {card.dir === 'right' && (
                      <span className="rm-service-arrow">
                        <Icon name="chevronRight" size={16} />
                        <Icon name="chevronRight" size={16} style={{ marginLeft: -10 }} />
                      </span>
                    )}
                  </div>
                  <p className="text-xs muted" style={{ padding: '0 8px' }}>{card.desc}</p>
                </Link>
              </TiltCard3D>
            ))}
          </div>
        </div>
      </section>

      {/* 2b. Interactive 3D Architectural Massing Explorer */}
      <section className="m-section" style={{ background: 'linear-gradient(155deg, #26120c 0%, #4a1507 52%, #180d09 100%)', color: '#faf8f5' }}>
        <div className="container">
          <div className="grid-2" style={{ gap: 48, alignItems: 'center' }}>
            <div className="stack-lg">
              <GoldRuleLabel size={11} color="#f4c185">3D Spatial Massing</GoldRuleLabel>
              <h2 className="m-h2" style={{ color: '#fff' }}>
                Inspect structure, light &amp; form in{' '}
                <span className="font-editorial-italic" style={{ color: '#f4c185', fontWeight: 500, fontSize: '1.14em' }}>
                  interactive 3D.
                </span>
              </h2>
              <p style={{ color: 'rgba(250,248,245,0.82)', fontSize: 15.5, lineHeight: 1.65 }}>
                Drag to orbit the architectural pavilion, jump between <strong>Isometric</strong>, <strong>Top Plan</strong>, and <strong>Elevation</strong>, or trigger <strong>Exploded</strong> view to examine the blueprint grid, oak floor deck, rust structural core, glazing envelope, and louvered roof slab.
              </p>
              <div className="row wrap" style={{ gap: 10 }}>
                <Link to="/app/floor-plan" className="btn btn-lg btn-pill" style={{ background: '#EFA724', color: '#141210', fontWeight: 700 }}>
                  Open 2D / 3D Planner
                </Link>
                <Link to="/enterprise" className="btn btn-outline-light btn-lg btn-pill">
                  Explore Structural Process
                </Link>
              </div>
            </div>
            <IsometricPavilion3D dark />
          </div>
        </div>
      </section>

      {/* 3. Poster-1 "A New Name. A New Chapter." Band */}
      <section className="rm-chapter-band">
        <ContourLines position="top-right" color="#EFA724" opacity={0.34} />
        <ContourLines position="bottom-left" color="#EFA724" opacity={0.22} />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="grid-2" style={{ gap: 48, alignItems: 'center' }}>
            <div className="stack-lg">
              <div>
                <h2 className="rm-chapter-title" style={{ color: '#141210' }}>A NEW NAME.</h2>
                <h2 className="rm-chapter-title" style={{ color: '#9A3208' }}>A NEW CHAPTER.</h2>
              </div>
              <p className="m-lead" style={{ fontSize: 16, marginTop: 0 }}>
                Led personally by <strong>{STUDIO.leadName}</strong>, Rachnamudra unites structural engineering rigor with serene, timeless spatial design. Every column grid, false ceiling, stone slab, and lighting wash is resolved together before execution begins.
              </p>

              <div
                className="card-subtle"
                style={{
                  padding: '20px 24px',
                  borderLeft: '4px solid #9A3208',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, color: '#9A3208', letterSpacing: '0.01em' }}>
                  {STUDIO.leadName.toUpperCase()}
                </div>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: '#141210', letterSpacing: '0.04em' }}>
                  M.TECH STRUCTURE (PURSUING)
                </div>
                <div>
                  <GoldRuleLabel size={11.5}>B.E. CIVIL</GoldRuleLabel>
                </div>
              </div>

              <div className="row wrap" style={{ gap: 10 }}>
                <Link to="/about" className="btn btn-primary btn-pill">About the Studio</Link>
                <Link to="/pricing" className="btn btn-secondary btn-pill">View Packages &amp; Fees</Link>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
              <div
                style={{
                  width: '100%',
                  maxWidth: 420,
                  borderRadius: 24,
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-lg)',
                  border: '1px solid var(--border-subtle)',
                  background: '#fff',
                }}
              >
                <img src="/brand/poster-chapter.jpg" alt="Rachnamudra — A New Name, A New Chapter" className="img-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Before / After Transformation Slider */}
      <section className="m-section" style={{ paddingTop: 56, paddingBottom: 36 }}>
        <div className="container">
          <div className="card" style={{ padding: 18, borderRadius: 24, boxShadow: 'var(--shadow-md)' }}>
            <div className="row-between wrap" style={{ padding: '4px 8px 16px', gap: 12 }}>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 19, color: '#9A3208' }}>
                  FROM RAW SHELL TO FINISHED SPACE
                </div>
                <div className="text-xs muted">Drag the divider to compare bare RCC site shell with completed Rachnamudra interiors.</div>
              </div>
              <div className="row wrap" style={{ gap: 6 }}>
                {SLIDER_PRESETS.map((p) => (
                  <button key={p.id} className={`chip ${activeSlide.id === p.id ? 'active' : ''}`} onClick={() => setActiveSlide(p)}>
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
            <BeforeAfterSlider
              beforeSrc="/generated/before-empty-room.jpg"
              afterSrc={activeSlide.after}
              beforeLabel="Site Shell"
              afterLabel={activeSlide.label}
              aspectRatio="16 / 8.8"
            />
          </div>
        </div>
      </section>

      {/* 5. Digital Studio Capabilities Strip */}
      <section className="m-section-sm">
        <div className="container">
          <div className="m-section-head center">
            <GoldRuleLabel size={11} color="#9A3208">Interactive Studio Portal</GoldRuleLabel>
            <h2 className="m-h2" style={{ marginTop: 12 }}>30 connected pages for clients &amp; site teams.</h2>
            <p className="m-lead" style={{ fontSize: 15 }}>Review 2D/3D floor plans, swap finishes, compare revisions side-by-side, inspect BOQ estimates, and approve drawings in one workspace.</p>
          </div>
          <div className="grid-4">
            {[
              ['sparkles', 'Design Studio Canvas', 'Interactive room concepting with clickable material & furniture swaps.', '/app/studio'],
              ['floorplan', '2D / 3D Floor Plan', 'Drag-and-drop layouts, dimensions in ft/m, and isometric cutaway view.', '/app/floor-plan'],
              ['sun', 'Lighting Study', 'Simulate morning, dusk, and 2700K indirect cove glow across rooms.', '/app/lighting'],
              ['receipt', 'BOQ & Spec Sheet', 'Live quantity schedule, budget swap savings & CSV procurement export.', '/app/shopping-list'],
            ].map(([icon, title, desc, to]) => (
              <Link key={title} to={to} className="card card-padded card-interactive stack" style={{ gap: 10 }}>
                <span className="m-dropdown-icon" style={{ background: 'var(--accent-soft)', color: 'var(--brand-rust)', width: 42, height: 42 }}>
                  <Icon name={icon} size={19} />
                </span>
                <h3 style={{ fontSize: 16 }}>{title}</h3>
                <p className="text-xs">{desc}</p>
                <span className="row text-xs" style={{ fontWeight: 700, color: '#9A3208', marginTop: 'auto' }}>
                  Open Tool <Icon name="arrowRight" size={13} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Poster-2 Direct Connect / Follow Us Band */}
      <section className="m-section-sm">
        <div className="container">
          <div
            style={{
              position: 'relative',
              overflow: 'hidden',
              borderRadius: 28,
              background: 'linear-gradient(135deg, #FFFFFF 0%, #FAF5EC 100%)',
              border: '1.5px solid rgba(154,50,8,0.16)',
              padding: '48px 36px',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <ContourLines position="top-left" color="#EFA724" opacity={0.28} />
            <ContourLines position="bottom-right" color="#EFA724" opacity={0.28} />
            <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: 680, margin: '0 auto' }} className="stack">
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <PosterMonogramLockup size={64} showSub={false} />
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 32, color: '#9A3208', letterSpacing: '0.02em' }}>
                FOLLOW &amp; CONNECT WITH US
              </div>
              <div style={{ height: 2, background: '#EFA724', width: 220, margin: '0 auto' }} />

              <div className="stack-sm" style={{ alignItems: 'center', fontSize: 15, fontWeight: 600, color: '#141210', marginTop: 8 }}>
                <a href={STUDIO.instagramUrl} target="_blank" rel="noreferrer" className="row" style={{ gap: 10 }}>
                  <Icon name="globe" size={18} style={{ color: '#9A3208' }} /> RACHNAMUDRA_DESIGNS
                </a>
                <a href="tel:+919623816826" className="row" style={{ gap: 10 }}>
                  <Icon name="phone" size={18} style={{ color: '#9A3208' }} /> 9623816826 / 9119421762
                </a>
                <a href={`mailto:${STUDIO.email}`} className="row" style={{ gap: 10 }}>
                  <Icon name="mail" size={18} style={{ color: '#9A3208' }} /> RACHNAMUDRADESIGNS@GMAIL.COM
                </a>
              </div>

              <div className="row wrap" style={{ justifyContent: 'center', marginTop: 14, gap: 12 }}>
                <a
                  href={`https://wa.me/${STUDIO.whatsappNumber}?text=${encodeURIComponent('Hello Rachnamudra, I saw your website and want to discuss a project.')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-accent btn-lg btn-pill"
                >
                  Chat on WhatsApp
                </a>
                <Link to="/contact" className="btn btn-secondary btn-lg btn-pill">
                  Book Site Visit
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
