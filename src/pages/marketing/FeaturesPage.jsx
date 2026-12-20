import React, { useState } from 'react';
import { MarketingShell } from '../../components/MarketingShell.jsx';
import { Icon } from '../../components/Icons.jsx';
import { Link } from '../../router.jsx';

const FEATURE_TABS = [
  {
    id: 'ai',
    label: 'AI Design Engine',
    icon: 'sparkles',
    title: 'Photorealistic transformations that respect real architecture.',
    desc: 'Preserves windows, structural beams, floor sightlines, and ceiling heights while swapping furniture, joinery, textiles, and mood in under 5 seconds.',
    image: '/rooms/room-1-living.jpg',
    bullets: ['Photo, Blueprint & Text Prompt modes', '6 curated interior style engines', 'Live style intensity & creativity controls', '4K editorial upscaling on demand'],
    link: '/app/studio',
  },
  {
    id: 'spatial',
    label: '2D / 3D Floor Plan',
    icon: 'floorplan',
    title: 'Editable CAD-grade spatial mapping in the browser.',
    desc: 'Go beyond flat images with an interactive top-down layout editor and isometric cutaway preview. Snap, rotate, measure, and auto-arrange every room zone.',
    image: '/generated/floorplan-3d-cutaway.jpg',
    bullets: ['Drag, drop & rotate scaled furniture', 'Live feet / meters dimension switching', 'Circulation clearance warnings', 'DXF & PDF blueprint delivery packs'],
    link: '/app/floor-plan',
  },
  {
    id: 'commerce',
    label: 'Shoppable Specs',
    icon: 'sofa',
    title: 'Every pixel pinned directly to real-world FF&E.',
    desc: 'Click interactive pins on any render to inspect dimensions, material specs, vendor lead times, and cheaper look-alike alternatives—synced right to your BOQ cart.',
    image: '/rooms/room-3-kitchen.jpg',
    bullets: ['Interactive hotspot pins on canvas', 'One-click budget swap suggestions', 'Automatic quantity & tax calculations', 'Printable & CSV spec sheet exports'],
    link: '/app/catalog',
  },
  {
    id: 'collab',
    label: 'Client Approvals',
    icon: 'users',
    title: 'Turn messy feedback threads into crisp sign-offs.',
    desc: 'Share white-label portals where homeowners and hospitality groups compare concepts side by side, leave room comments, and approve specs in one click.',
    image: '/rooms/room-7-view.jpg',
    bullets: ['Side-by-side & split slider review', 'Milestone tracking & audit history', 'Role-based team seat permissions', 'PDF deck & GLB model handoff'],
    link: '/app/clients',
  },
];

export function FeaturesPage() {
  const [active, setActive] = useState(FEATURE_TABS[0].id);
  const current = FEATURE_TABS.find((t) => t.id === active);

  return (
    <MarketingShell>
      <section className="m-section" style={{ paddingBottom: 40 }}>
        <div className="container">
          <div className="m-section-head center">
            <span className="eyebrow" style={{ justifyContent: 'center' }}>Platform Capabilities</span>
            <h1 className="m-display" style={{ fontSize: 'clamp(34px, 4.4vw, 56px)', marginTop: 12 }}>
              Every tool an interior studio needs, seamlessly connected.
            </h1>
            <p className="m-lead">
              Stop stitching together five disconnected apps for rendering, CAD, moodboards, spreadsheets, and client sign-offs.
            </p>
          </div>

          <div className="row" style={{ justifyContent: 'center', marginBottom: 32 }}>
            <div className="tabs" style={{ flexWrap: 'wrap', justifyContent: 'center' }}>
              {FEATURE_TABS.map((t) => (
                <button key={t.id} className={`tab ${active === t.id ? 'active' : ''}`} onClick={() => setActive(t.id)}>
                  <Icon name={t.icon} size={15} />
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="card" style={{ padding: 28 }}>
            <div className="grid-2" style={{ gap: 40, alignItems: 'center' }}>
              <div>
                <span className="badge badge-accent" style={{ marginBottom: 12 }}>{current.label}</span>
                <h2 className="m-h2" style={{ fontSize: 32 }}>{current.title}</h2>
                <p className="m-lead" style={{ fontSize: 15 }}>{current.desc}</p>
                <div className="stack" style={{ marginTop: 22, gap: 10 }}>
                  {current.bullets.map((b) => (
                    <div key={b} className="row">
                      <Icon name="checkCircle" size={16} style={{ color: 'var(--sage)' }} />
                      <span style={{ fontWeight: 500, fontSize: 13.5 }}>{b}</span>
                    </div>
                  ))}
                </div>
                <Link to={current.link} className="btn btn-primary btn-pill" style={{ marginTop: 26 }}>
                  Launch {current.label}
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
              ['sun', 'Time-of-Day Lighting', 'Preview dawn, golden hour, and 2700K–6500K fixture shifts before ordering lamps.', '/app/lighting'],
              ['palette', 'Material & Palette Lab', 'Build harmonious palettes from travertine, oak, limewash, bouclé, and brass.', '/app/materials'],
              ['board', 'Interactive Moodboards', 'Curate visual storyboards tied directly to project rooms and annotations.', '/app/moodboards'],
              ['wallet', 'Budget Estimator', 'Compare low, target, and luxury tiers with instant category cost breakdowns.', '/app/budget'],
              ['chart', 'Studio Analytics', 'Measure render velocity, approval turnaround, and client budget savings.', '/app/analytics'],
              ['download', 'Export & Delivery Hub', 'Bundle 4K PNGs, DXF plans, GLB 3D meshes, PDF decks, and CSV specs.', '/app/exports'],
            ].map(([icon, title, desc, to]) => (
              <Link key={title} to={to} className="card card-padded card-interactive stack" style={{ gap: 10 }}>
                <div className="m-dropdown-icon" style={{ width: 40, height: 40 }}>
                  <Icon name={icon} size={19} />
                </div>
                <h3 style={{ fontSize: 17 }}>{title}</h3>
                <p className="text-sm">{desc}</p>
                <span className="row text-xs" style={{ fontWeight: 600, color: 'var(--accent-text)', marginTop: 'auto' }}>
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
