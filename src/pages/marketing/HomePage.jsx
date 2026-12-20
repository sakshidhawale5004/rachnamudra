import React, { useRef, useState } from 'react';
import { MarketingShell } from '../../components/MarketingShell.jsx';
import Walkthrough from '../../components/Walkthrough.jsx';
import { ContourLines, GoldRuleLabel, PosterMonogramLockup } from '../../components/BrandMotifs.jsx';
import { BeforeAfterSlider } from '../../components/BeforeAfterSlider.jsx';
import { IsometricPavilion3D } from '../../components/Spatial3D.jsx';
import { Reveal } from '../../components/Reveal.jsx';
import { Icon } from '../../components/Icons.jsx';
import { Link } from '../../router.jsx';
import { PORTFOLIO_WORKS } from '../../data/portfolioData.js';
import { STUDIO } from '../../data/studio.js';

const DISCIPLINE_PLATES = [
  {
    index: '01',
    title: 'Architecture',
    subtitle: 'Courtyard villas & structural form',
    image: '/portfolio/villa-courtyard-facade.jpg',
    desc: 'Homes, villas, and commercial buildings engineered from plot survey and massing through RCC structural detailing.',
    to: '/work',
  },
  {
    index: '02',
    title: 'Interiors',
    subtitle: 'Materiality, light & custom joinery',
    image: '/portfolio/luxury-kitchen-walnut.jpg',
    desc: 'Vein-cut travertine, fluted Indian walnut, limewash plaster, and concealed 2700K lighting choreographed room by room.',
    to: '/work/travertine-culinary-suite',
  },
  {
    index: '03',
    title: 'Planning & Structure',
    subtitle: 'Working drawings & 3D studies',
    image: '/portfolio/structural-blueprint-model.jpg',
    desc: 'Vastu-aware CAD layouts, scale massing studies, MEP coordination, and certified structural GFC sheets before excavation.',
    to: '/drawings',
  },
  {
    index: '04',
    title: 'Execution',
    subtitle: 'Turnkey civil & finish delivery',
    image: '/portfolio/double-height-foyer.jpg',
    desc: 'Our dedicated engineering and site teams executing every detail exactly as drawn, under one accountable studio.',
    to: '/enterprise',
  },
];

const FEATURED_SLUGS = [
  'kaveri-courtyard-villa',
  'sahayadri-sky-pavilion',
  'vaastu-veranda-dining',
  'aranya-executive-atelier',
];

const SLIDER_PRESETS = [
  { id: 'living', label: 'Living Pavilion', after: '/rooms/room-1-living.jpg' },
  { id: 'kitchen', label: 'Travertine Kitchen', after: '/portfolio/luxury-kitchen-walnut.jpg' },
  { id: 'dining', label: 'Vaulted Dining', after: '/portfolio/restaurant-warm-minimal.jpg' },
  { id: 'office', label: 'Walnut Atelier', after: '/portfolio/boutique-office-studio.jpg' },
];

const CRAFT_LINKS = [
  {
    num: '01',
    title: 'Selected Works Archive',
    desc: 'Browse 08 complete architectural, residential, hospitality & commercial case studies.',
    to: '/work',
  },
  {
    num: '02',
    title: 'Plans & Structural Studies',
    desc: 'Scale models, 3D axonometric cutaways, Vastu planning & GFC drawing standards.',
    to: '/drawings',
  },
  {
    num: '03',
    title: 'Materiality & Finish Library',
    desc: 'Travertine, board-formed concrete, fluted walnut, terracotta jaali & brushed brass.',
    to: '/materials',
  },
  {
    num: '04',
    title: 'Light & Atmosphere Studies',
    desc: 'Interactive solar-angle and 2700K cove-grazing studies across completed spaces.',
    to: '/lighting',
  },
];

export function HomePage() {
  const walkRef = useRef(null);
  const [headerSolid, setHeaderSolid] = useState(false);
  const [activeSlide, setActiveSlide] = useState(SLIDER_PRESETS[0]);
  const featuredWorks = PORTFOLIO_WORKS.filter((w) => FEATURED_SLUGS.includes(w.slug));

  return (
    <MarketingShell transparentHero headerSolid={headerSolid}>
      {/* 1. Continuous Scroll-Driven Dolly-Zoom Walkthrough Hero */}
      <Walkthrough walkRef={walkRef} onHeaderSolidChange={setHeaderSolid} />

      {/* 2. Studio Manifesto & Architectural Identity Band */}
      <section className="mono-section mono-section-ivory">
        <ContourLines position="top-right" color="#C8A267" opacity={0.18} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.45fr) minmax(260px, 0.75fr)', gap: 48, alignItems: 'center' }} className="home-manifesto-grid">
            <Reveal className="stack-lg">
              <div>
                <GoldRuleLabel size={10} color="#7D3317" ruleColor="#C8A267">
                  Architectural Monograph
                </GoldRuleLabel>
              </div>
              <h2 className="mono-display-serif" style={{ color: 'var(--ink-primary)' }}>
                Your space, engineered and crafted —{' '}
                <span className="font-editorial-italic" style={{ color: 'var(--brand-rust)' }}>
                  seamlessly delivered.
                </span>
              </h2>
              <p className="m-lead" style={{ maxWidth: 590, marginTop: 4 }}>
                Rachnamudra unites structural engineering rigor with serene architectural interiors and turnkey civil execution. From initial soil survey to final concealed cove light, every decision lives under one name.
              </p>
              <div className="row wrap" style={{ gap: 12, marginTop: 6 }}>
                <Link to="/work" className="btn btn-primary btn-lg btn-pill">
                  Explore Selected Works
                  <Icon name="arrowRight" size={15} />
                </Link>
                <a
                  href={`https://wa.me/${STUDIO.whatsappNumber}?text=${encodeURIComponent('Hello Rachnamudra, I would like to discuss an architectural design & build project.')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary btn-lg btn-pill"
                >
                  Start a Consultation
                </a>
              </div>
            </Reveal>

            <Reveal delay={1} style={{ display: 'flex', justifyContent: 'center' }}>
              <div
                className="folio-card"
                style={{
                  padding: '44px 34px',
                  width: '100%',
                  maxWidth: 344,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 20,
                  textAlign: 'center',
                }}
              >
                <span className="folio-corner tl" />
                <span className="folio-corner tr" />
                <span className="folio-corner bl" />
                <span className="folio-corner br" />
                <PosterMonogramLockup size={78} />
                <div
                  className="font-mono"
                  style={{ fontSize: 9.5, letterSpacing: '0.18em', color: 'var(--ink-muted)', textTransform: 'uppercase' }}
                >
                  Architecture · Interiors · Civil
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={2}>
            <div className="manifesto-strip">
              {[
                ['08', 'Featured Built Works'],
                ['M.Tech', 'Structural Engineering'],
                ['2700K', 'Warm Light Calibration'],
                ['01', 'Accountable Studio'],
              ].map(([num, label]) => (
                <div key={label} className="manifesto-stat">
                  <span className="manifesto-stat-num">{num}</span>
                  <span className="manifesto-stat-lbl">{label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Four Core Disciplines — Curated Gallery Plates */}
      <section className="mono-section mono-section-surface">
        <div className="container">
          <Reveal>
            <div className="row-between wrap" style={{ gap: 24, marginBottom: 56, alignItems: 'flex-end' }}>
              <div style={{ maxWidth: 620 }}>
                <span className="editorial-kicker" style={{ color: 'var(--brand-rust)' }}>
                  Our Practice
                </span>
                <h2 className="mono-h2-serif" style={{ marginTop: 14 }}>
                  Four disciplines, one{' '}
                  <span className="font-editorial-italic">unbroken line.</span>
                </h2>
              </div>
              <p className="text-sm" style={{ maxWidth: 340, lineHeight: 1.65 }}>
                Architecture, interiors, spatial planning, and on-site civil build drawn together so nothing is lost between concept and construction.
              </p>
            </div>
          </Reveal>

          <div className="plates-grid">
            {DISCIPLINE_PLATES.map((plate, idx) => (
              <Reveal key={plate.index} delay={(idx % 2) + 1}>
                <Link to={plate.to} className="plate-card">
                  <div className="plate-media">
                    <img src={plate.image} alt={plate.title} loading="lazy" />
                    <span className="plate-index-tag">
                      Plate {plate.index} · {plate.subtitle}
                    </span>
                  </div>
                  <div className="plate-meta">
                    <h3 className="plate-title">{plate.title}</h3>
                    <span className="plate-arrow">
                      Explore <Icon name="arrowRight" size={13} />
                    </span>
                  </div>
                  <p className="text-sm" style={{ lineHeight: 1.62, maxWidth: 520 }}>
                    {plate.desc}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Selected Built Works Spotlight (Obsidian Gallery) */}
      <section className="mono-section mono-section-dark mono-grain-dark">
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <Reveal>
            <div className="row-between wrap" style={{ gap: 24, marginBottom: 48, alignItems: 'flex-end' }}>
              <div style={{ maxWidth: 620 }}>
                <span className="editorial-kicker" style={{ color: '#E8CFA3' }}>
                  Featured Commissions
                </span>
                <h2 className="mono-h2-serif" style={{ color: '#fdfcfa', marginTop: 14 }}>
                  Selected built{' '}
                  <span className="font-editorial-italic" style={{ color: '#E8CFA3' }}>
                    works.
                  </span>
                </h2>
              </div>
              <Link to="/work" className="btn btn-gold btn-pill">
                View All 08 Works
                <Icon name="arrowRight" size={14} />
              </Link>
            </div>
          </Reveal>

          <div className="plates-grid">
            {featuredWorks.map((work, idx) => (
              <Reveal key={work.slug} delay={(idx % 2) + 1}>
                <Link to={`/work/${work.slug}`} className="plate-card">
                  <div className="plate-media" style={{ borderColor: 'rgba(200,162,103,0.2)' }}>
                    <img src={work.cover} alt={work.title} loading="lazy" />
                    <span className="plate-index-tag">
                      {work.index} · {work.category} · {work.year}
                    </span>
                  </div>
                  <div className="plate-meta" style={{ borderBottomColor: 'rgba(246,243,238,0.12)' }}>
                    <div>
                      <h3 className="plate-title" style={{ color: '#fdfcfa' }}>{work.title}</h3>
                      <div className="font-mono text-xs" style={{ color: 'rgba(232,207,163,0.72)', letterSpacing: '0.14em', textTransform: 'uppercase', marginTop: 4 }}>
                        {work.location} · {work.area}
                      </div>
                    </div>
                    <span className="plate-arrow" style={{ color: '#E8CFA3' }}>
                      Dossier <Icon name="arrowRight" size={13} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Interactive 3D Architectural Massing Study */}
      <section className="mono-section mono-section-ivory">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 0.92fr) minmax(0, 1.2fr)', gap: 52, alignItems: 'center' }} className="home-3d-grid">
            <Reveal className="stack-lg">
              <span className="editorial-kicker" style={{ color: 'var(--brand-rust)' }}>
                3D Spatial Massing
              </span>
              <h2 className="mono-h2-serif">
                Inspect structure, light &amp; form in{' '}
                <span className="font-editorial-italic" style={{ color: 'var(--brand-rust)' }}>
                  real-time 3D.
                </span>
              </h2>
              <p className="m-lead" style={{ fontSize: 15.5, marginTop: 0, maxWidth: 460 }}>
                Switch seamlessly between <strong>Iso</strong>, <strong>Plan</strong>, and <strong>Elevation</strong>, inspect the three-layer assembly in <strong>Exploded</strong> view, or shift between Daylight and warm <strong>2700K Dusk</strong> illumination — rendered in photorealistic architectural detail.
              </p>
              <div className="row wrap" style={{ gap: 12, marginTop: 4 }}>
                <Link to="/drawings" className="btn btn-primary btn-lg btn-pill">
                  Plans &amp; Structure
                  <Icon name="arrowRight" size={15} />
                </Link>
                <Link to="/enterprise" className="btn btn-secondary btn-lg btn-pill">
                  Turnkey Process
                </Link>
              </div>
            </Reveal>

            <Reveal delay={1}>
              <IsometricPavilion3D dark />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. Raw Shell to Finished Space — Gallery Transformation Slider */}
      <section className="mono-section mono-section-surface">
        <div className="container">
          <Reveal>
            <div className="row-between wrap" style={{ gap: 20, marginBottom: 30, alignItems: 'flex-end' }}>
              <div>
                <span className="editorial-kicker" style={{ color: 'var(--brand-rust)' }}>
                  Built Transformations
                </span>
                <h2 className="mono-h2-serif" style={{ marginTop: 12 }}>
                  From raw RCC shell to{' '}
                  <span className="font-editorial-italic">living sanctuary.</span>
                </h2>
              </div>
              <div className="row wrap" style={{ gap: 6 }}>
                {SLIDER_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    className={`chip ${activeSlide.id === p.id ? 'active' : ''}`}
                    onClick={() => setActiveSlide(p)}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={1}>
            <div
              style={{
                padding: 12,
                borderRadius: 18,
                background: '#161412',
                border: '1px solid rgba(200, 162, 103, 0.22)',
                boxShadow: 'var(--shadow-lg)',
              }}
            >
              <BeforeAfterSlider
                beforeSrc="/generated/before-empty-room.jpg"
                afterSrc={activeSlide.after}
                beforeLabel="Raw Site Shell"
                afterLabel={activeSlide.label}
                aspectRatio="16 / 8.6"
              />
            </div>
            <div className="row-between wrap" style={{ marginTop: 16 }}>
              <span className="font-mono text-xs muted" style={{ letterSpacing: '0.14em', textTransform: 'uppercase' }}>
                Drag divider to compare site shell with completed interior
              </span>
              <Link to="/showcase" className="row text-xs" style={{ color: 'var(--brand-rust)', fontWeight: 600 }}>
                Explore full Before &amp; After archive <Icon name="arrowRight" size={13} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. The Principal & Studio Ethos */}
      <section className="mono-section mono-section-ivory">
        <ContourLines position="bottom-left" color="#C8A267" opacity={0.16} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.05fr)', gap: 58, alignItems: 'center' }} className="home-principal-grid">
            <Reveal className="stack-lg">
              <span className="editorial-kicker" style={{ color: 'var(--brand-rust)' }}>
                The Principal
              </span>
              <h2 className="mono-display-serif" style={{ fontSize: 'clamp(36px, 4.4vw, 60px)' }}>
                Precision of a structural engineer.{' '}
                <span className="font-editorial-italic" style={{ color: 'var(--brand-rust)' }}>
                  Eye of an architect.
                </span>
              </h2>
              <p className="m-lead" style={{ fontSize: 15.5, marginTop: 0 }}>
                Founded and personally led by <strong>{STUDIO.leadName}</strong>, Rachnamudra resolves column grids, false ceilings, stone slabs, and concealed lighting as a single coherent architecture — eliminating friction between design drawings and site execution.
              </p>

              <div
                style={{
                  padding: '22px 0',
                  borderTop: '1px solid var(--border-default)',
                  borderBottom: '1px solid var(--border-default)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 28, fontWeight: 500, color: 'var(--ink-primary)', lineHeight: 1.1 }}>
                  {STUDIO.leadName}
                </div>
                <div className="font-mono" style={{ fontSize: 10.5, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--brand-rust)', marginTop: 2 }}>
                  M.Tech Structure (Pursuing) · B.E. Civil
                </div>
              </div>

              <div className="row wrap" style={{ gap: 10 }}>
                <Link to="/about" className="btn btn-primary btn-pill">About the Practice</Link>
                <Link to="/pricing" className="btn btn-secondary btn-pill">Packages &amp; Fees</Link>
              </div>
            </Reveal>

            <Reveal delay={1}>
              <div className="principal-mosaic">
                <div className="principal-photo-main">
                  <img src="/rooms/room-4-suite.jpg" alt="Primary suite with warm oak joinery" className="img-cover" loading="lazy" />
                </div>
                <div className="principal-photo-inset">
                  <img src="/rooms/room-6-bath.jpg" alt="Honed limestone sanctuary bath" className="img-cover" loading="lazy" />
                </div>
              </div>
              <div className="row-between" style={{ marginTop: 14, fontFamily: 'var(--font-mono)', fontSize: 9.5, letterSpacing: '0.16em', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
                <span>Fig. 05 — Primary Suite</span>
                <span>Fig. 06 — Limestone Bath</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. Materiality & Portfolio Archive Index */}
      <section className="mono-section mono-section-surface">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.02fr) minmax(0, 1fr)', gap: 56, alignItems: 'center' }} className="home-portal-grid">
            <Reveal>
              <div style={{ borderRadius: 12, overflow: 'hidden', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-md)', aspectRatio: '16 / 10' }}>
                <img src="/portfolio/material-stone-craft.jpg" alt="Travertine, fluted teak, terracotta, brass, limewash and concrete sample study" className="img-cover" loading="lazy" />
              </div>
              <div className="row-between" style={{ marginTop: 12, fontFamily: 'var(--font-mono)', fontSize: 9.5, letterSpacing: '0.16em', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
                <span>Material Specimen Board</span>
                <span>Travertine · Teak · Terracotta · Brass</span>
              </div>
            </Reveal>

            <Reveal delay={1} className="stack-lg">
              <div>
                <span className="editorial-kicker" style={{ color: 'var(--brand-rust)' }}>
                  Archive &amp; Craft
                </span>
                <h2 className="mono-h2-serif" style={{ marginTop: 14 }}>
                  Explore our work, drawings &amp;{' '}
                  <span className="font-editorial-italic">material craft.</span>
                </h2>
              </div>

              <div>
                {CRAFT_LINKS.map((cap) => (
                  <Link key={cap.num} to={cap.to} className="capability-row">
                    <span className="capability-num">{cap.num}</span>
                    <div>
                      <div style={{ fontFamily: 'var(--font-serif)', fontSize: 23, fontWeight: 400, lineHeight: 1.15, color: 'var(--ink-primary)' }}>
                        {cap.title}
                      </div>
                      <div className="text-xs muted" style={{ marginTop: 4, lineHeight: 1.55 }}>
                        {cap.desc}
                      </div>
                    </div>
                    <span className="capability-row-arrow">
                      <Icon name="arrowRight" size={14} />
                    </span>
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 9. Private Consultation Folio Card */}
      <section className="mono-section-tight mono-section-ivory" style={{ paddingBottom: 'clamp(76px, 8vw, 118px)' }}>
        <div className="container">
          <Reveal>
            <div className="folio-card">
              <span className="folio-corner tl" />
              <span className="folio-corner tr" />
              <span className="folio-corner bl" />
              <span className="folio-corner br" />
              <ContourLines position="top-left" color="#C8A267" opacity={0.14} />
              <ContourLines position="bottom-right" color="#C8A267" opacity={0.14} />

              <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: 660, margin: '0 auto' }} className="stack-lg">
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <PosterMonogramLockup size={54} showSub={false} />
                </div>
                <div>
                  <GoldRuleLabel size={10} color="#7D3317" ruleColor="#C8A267">
                    Private Consultation
                  </GoldRuleLabel>
                  <h2 className="mono-display-serif" style={{ marginTop: 16, fontSize: 'clamp(36px, 4.6vw, 62px)' }}>
                    Begin a quiet conversation{' '}
                    <span className="font-editorial-italic" style={{ color: 'var(--brand-rust)' }}>
                      about your site.
                    </span>
                  </h2>
                </div>

                <div
                  className="row wrap"
                  style={{
                    justifyContent: 'center',
                    gap: '12px 28px',
                    fontSize: 13.5,
                    color: 'var(--ink-secondary)',
                    paddingTop: 4,
                  }}
                >
                  <a href={STUDIO.instagramUrl} target="_blank" rel="noreferrer" className="row" style={{ gap: 8 }}>
                    <Icon name="globe" size={15} style={{ color: 'var(--brand-rust)' }} /> {STUDIO.instagramHandle}
                  </a>
                  <a href="tel:+919623816826" className="row" style={{ gap: 8 }}>
                    <Icon name="phone" size={15} style={{ color: 'var(--brand-rust)' }} /> 9623816826 / 9119421762
                  </a>
                  <a href={`mailto:${STUDIO.email}`} className="row" style={{ gap: 8 }}>
                    <Icon name="mail" size={15} style={{ color: 'var(--brand-rust)' }} /> {STUDIO.email}
                  </a>
                </div>

                <div className="row wrap" style={{ justifyContent: 'center', gap: 12, marginTop: 6 }}>
                  <a
                    href={`https://wa.me/${STUDIO.whatsappNumber}?text=${encodeURIComponent('Hello Rachnamudra, I saw your website and would like to discuss a project.')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary btn-lg btn-pill"
                  >
                    Chat on WhatsApp
                    <Icon name="arrowRight" size={15} />
                  </a>
                  <Link to="/contact" className="btn btn-secondary btn-lg btn-pill">
                    Book Site Visit
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <style>{`
        @media (max-width: 960px) {
          .home-manifesto-grid,
          .home-3d-grid,
          .home-principal-grid,
          .home-portal-grid {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
          }
        }
      `}</style>
    </MarketingShell>
  );
}
