import React, { useState } from 'react';
import { MarketingShell } from '../../components/MarketingShell.jsx';
import { PageHero } from '../../components/PageHero.jsx';
import { GoldRuleLabel, ContourLines } from '../../components/BrandMotifs.jsx';
import { Icon } from '../../components/Icons.jsx';
import { Link } from '../../router.jsx';

const SERVICE_TABS = [
  {
    id: 'architecture',
    label: 'Architecture',
    icon: 'building',
    title: 'Site-responsive homes, villas & structural design drawn together.',
    desc: 'From plot analysis and municipal approval plans to RCC structural detailing and iconic elevations — engineered under M.Tech Structural expertise.',
    image: '/portfolio/villa-courtyard-facade.jpg',
    bullets: ['Site feasibility, sun-path & Vastu planning', 'Complete RCC structural drawings & load checks', '3D massing & facade elevations', 'Municipal & sanction drawing support'],
    link: '/work',
  },
  {
    id: 'interiors',
    label: 'Interiors',
    icon: 'sparkles',
    title: 'Quiet luxury interiors tailored room by room.',
    desc: 'Furniture layouts, fluted timber joinery, stone finishes, ceiling coves, and layered lighting harmonized as one cohesive home.',
    image: '/portfolio/luxury-kitchen-walnut.jpg',
    bullets: ['Custom kitchen, wardrobe & millwork details', 'Warm 2700K indirect lighting studies', 'Material sample boards & finish schedules', 'Turnkey styling & handover coordination'],
    link: '/work/travertine-culinary-suite',
  },
  {
    id: 'planning',
    label: 'Planning',
    icon: 'floorplan',
    title: 'Space planning & working drawings settled before ground breaks.',
    desc: 'Accurate 2D CAD floor plans, electrical/plumbing coordination, and 3D cutaway walkthroughs prevent costly mid-construction surprises.',
    image: '/portfolio/structural-blueprint-model.jpg',
    bullets: ['Editable 2D/3D spatial layouts in ft & m', 'Circulation & ergonomics checks', 'MEP, lighting & false-ceiling working sheets', 'DXF & PDF drawing delivery packs'],
    link: '/drawings',
  },
  {
    id: 'execution',
    label: 'Execution',
    icon: 'shield',
    title: 'Our own civil & site team building exactly what was drawn.',
    desc: 'Design and build under one accountable name. Regular structural audits, transparent BOQ pricing, and clean milestone handovers.',
    image: '/rooms/room-3-kitchen.jpg',
    bullets: ['End-to-end civil & interior turnkey execution', 'Dedicated site engineer supervision', 'Itemized BOQ & live cost optimization', 'On-time handover with quality sign-offs'],
    link: '/enterprise',
  },
];

export function FeaturesPage() {
  const [active, setActive] = useState(SERVICE_TABS[0].id);
  const current = SERVICE_TABS.find((t) => t.id === active);

  return (
    <MarketingShell>
      <PageHero
        variant="editorial"
        crumb="Services & Process"
        kicker="Our Four Pillars"
        title="Architecture, interiors,"
        accentWord="planning & execution."
        subtitle="Design and build under one accountable studio led by Er. Rushikesh Pandurang Shitole — M.Tech Structure (Pursuing) · B.E. Civil."
        image="/rooms/room-0-entry.jpg"
        actions={
          <>
            <Link to="/contact" className="btn btn-gold btn-lg btn-pill">Start a Brief</Link>
            <Link to="/work" className="btn btn-outline-light btn-lg btn-pill">View Selected Works</Link>
          </>
        }
      />

      <section className="mono-section-tight mono-section-ivory" style={{ position: 'relative', overflow: 'hidden' }}>
        <ContourLines position="top-right" color="#C8A267" opacity={0.16} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>

          <div className="row" style={{ justifyContent: 'center', marginBottom: 32 }}>
            <div className="tabs" style={{ flexWrap: 'wrap', justifyContent: 'center' }}>
              {SERVICE_TABS.map((t) => (
                <button key={t.id} className={`tab ${active === t.id ? 'active' : ''}`} onClick={() => setActive(t.id)}>
                  <Icon name={t.icon} size={15} />
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="card" style={{ padding: 34, borderColor: 'var(--border-default)', boxShadow: 'var(--shadow-sm)' }}>
            <div className="grid-2" style={{ gap: 40, alignItems: 'center' }}>
              <div>
                <span className="badge badge-accent" style={{ marginBottom: 12 }}>{current.label}</span>
                <h2 className="m-h2" style={{ fontSize: 30 }}>{current.title}</h2>
                <p className="m-lead" style={{ fontSize: 15 }}>{current.desc}</p>
                <div className="stack" style={{ marginTop: 22, gap: 10 }}>
                  {current.bullets.map((b) => (
                    <div key={b} className="row">
                      <Icon name="checkCircle" size={16} style={{ color: '#9A3208' }} />
                      <span style={{ fontWeight: 500, fontSize: 13.5 }}>{b}</span>
                    </div>
                  ))}
                </div>
                <Link to={current.link} className="btn btn-accent btn-pill" style={{ marginTop: 26 }}>
                  Explore {current.label}
                  <Icon name="arrowRight" size={15} />
                </Link>
              </div>
              <div className="aspect-16-10" style={{ borderRadius: 16, border: '1px solid var(--border-subtle)' }}>
                <img src={current.image} alt={current.label} className="img-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="m-section-sm">
        <div className="container">
          <div className="grid-3">
            {[
              ['folder', 'Selected Works', 'Browse 08 complete residential, hospitality & commercial case studies.', '/work'],
              ['sun', 'Light & Atmosphere', 'Preview dawn, noon, dusk & 2700K cove grazing across built rooms.', '/lighting'],
              ['palette', 'Materiality & Finishes', 'Compare stone slabs, walnut, limewash plaster, terracotta & brass.', '/materials'],
              ['floorplan', 'Plans & Structure', 'Review basswood massing models, 3D cutaways & GFC drafting sets.', '/drawings'],
              ['compare', 'Before & After', 'Drag dividers to compare raw RCC site shells with finished interiors.', '/showcase'],
              ['creditCard', 'Packages & Fees', 'Explore transparent planning, interior, structural & turnkey scopes.', '/pricing'],
            ].map(([icon, title, desc, to]) => (
              <Link key={title} to={to} className="card card-padded card-interactive stack" style={{ gap: 10 }}>
                <div className="m-dropdown-icon" style={{ width: 40, height: 40, background: 'var(--accent-soft)', color: '#9A3208' }}>
                  <Icon name={icon} size={19} />
                </div>
                <h3 style={{ fontSize: 17 }}>{title}</h3>
                <p className="text-sm">{desc}</p>
                <span className="row text-xs" style={{ fontWeight: 700, color: '#9A3208', marginTop: 'auto' }}>
                  Open tool <Icon name="arrowRight" size={13} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
