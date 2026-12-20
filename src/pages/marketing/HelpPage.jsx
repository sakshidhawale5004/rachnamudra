import React, { useState } from 'react';
import { MarketingShell } from '../../components/MarketingShell.jsx';
import { PageHero } from '../../components/PageHero.jsx';
import { Icon } from '../../components/Icons.jsx';
import { Link } from '../../router.jsx';

const GUIDES = [
  ['sparkles', 'Getting Started with AI Studio', 'Upload a room snapshot, pick your style direction, and inspect shoppable hotspots.', '/app/studio'],
  ['floorplan', '2D / 3D Floor Plan Basics', 'Snap furniture blocks, rotate angles, measure clearances, and switch to isometric view.', '/app/floor-plan'],
  ['sun', 'Calibrating Time-of-Day Lighting', 'Balance north glazing with 2700K indirect oak wash fixtures before procurement.', '/app/lighting'],
  ['receipt', 'Building Shoppable Spec Sheets', 'Swap expensive SKUs for curated look-alikes and export clean BOQ CSV tables.', '/app/shopping-list'],
];

const SHORTCUTS = [
  [['⌘', 'K'], 'Open global Command Palette (jump across all 30 pages)'],
  [['G', 'S'], 'Open AI Design Studio'],
  [['R'], 'Rotate selected furniture item 90° in Floor Plan'],
  [['←', '→'], 'Adjust Before / After comparison slider'],
  [['ESC'], 'Close active modal, drawer, or search palette'],
];

export function HelpPage() {
  const [query, setQuery] = useState('');
  const filtered = GUIDES.filter(
    (g) => !query || g[1].toLowerCase().includes(query.toLowerCase()) || g[2].toLowerCase().includes(query.toLowerCase())
  );

  return (
    <MarketingShell>
      <PageHero
        variant="spotlight"
        crumb="Client Guide & FAQ"
        kicker="Documentation"
        title="How can we guide"
        accentWord="your project?"
        subtitle="Explore our studio portal tools, floor plan workflow, lighting studies, BOQ exports, and quick keyboard shortcuts."
        actions={
          <div className="input-with-icon" style={{ width: 'min(480px, 88vw)' }}>
            <Icon name="search" size={16} />
            <input
              className="input"
              style={{ height: 48, borderRadius: 99, paddingLeft: 42, background: '#fff' }}
              placeholder="Search guides, floor plans, exports..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        }
      />
      <section className="m-section" style={{ paddingTop: 40, paddingBottom: 40 }}>
        <div className="container">

          <div className="grid-2" style={{ gap: 18 }}>
            {filtered.map(([icon, title, desc, to]) => (
              <Link key={title} to={to} className="card card-padded card-interactive row" style={{ alignItems: 'flex-start', gap: 16 }}>
                <div className="m-dropdown-icon" style={{ width: 42, height: 42 }}>
                  <Icon name={icon} size={19} />
                </div>
                <div>
                  <h3 style={{ fontSize: 16.5 }}>{title}</h3>
                  <p className="text-sm" style={{ marginTop: 4 }}>{desc}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="card card-padded" style={{ marginTop: 36 }}>
            <h2 style={{ fontSize: 20, marginBottom: 16 }}>Keyboard Shortcuts</h2>
            <div className="stack" style={{ gap: 10 }}>
              {SHORTCUTS.map(([keys, label]) => (
                <div key={label} className="row-between" style={{ padding: '8px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                  <span style={{ fontSize: 13.5 }}>{label}</span>
                  <div className="row" style={{ gap: 4 }}>
                    {keys.map((k) => (
                      <span key={k} className="kbd">{k}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
