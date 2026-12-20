import React, { useState } from 'react';
import { AppShell } from '../../components/AppShell.jsx';
import { AppPageHero } from '../../components/PageHero.jsx';
import { Icon } from '../../components/Icons.jsx';
import { MATERIALS_LIBRARY, PALETTES } from '../../data/projectsData.js';
import { useWorkspace } from '../../data/workspaceStore.jsx';

export function MaterialsPage() {
  const { toast } = useWorkspace();
  const [cat, setCat] = useState('All');
  const [activePalette, setActivePalette] = useState(PALETTES[0]);

  const cats = ['All', 'Stone', 'Wood', 'Textile', 'Wall Finish', 'Metal', 'Ceramic'];
  const list = cat === 'All' ? MATERIALS_LIBRARY : MATERIALS_LIBRARY.filter((m) => m.category === cat);

  return (
    <AppShell pageTitle="Materials & Finishes">
      <AppPageHero
        kicker="Tactile Finish Studio"
        title="Materials & Palette Lab"
        subtitle="Curate architectural stone, timber, plaster, and textile specifications for your project."
        image="/generated/material-flatlay.jpg"
        actions={
          <button className="btn btn-sm btn-pill" style={{ background: '#EFA724', color: '#141210', fontWeight: 700 }} onClick={() => toast(`Applied "${activePalette.name}" palette to active project`)}>
            Apply Active Palette
          </button>
        }
      />

      {/* Hero Flatlay + Active Harmony */}
      <div className="card" style={{ padding: 16, marginBottom: 24 }}>
        <div className="grid-2" style={{ gap: 24, alignItems: 'center' }}>
          <div className="aspect-16-9" style={{ borderRadius: 14 }}>
            <img src="/generated/material-flatlay.jpg" alt="Material flatlay study" className="img-cover" />
          </div>
          <div className="stack" style={{ gap: 14 }}>
            <span className="eyebrow">Active Harmony</span>
            <h2 style={{ fontSize: 24 }}>{activePalette.name}</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8 }}>
              {activePalette.colors.map((hex) => (
                <button
                  key={hex}
                  onClick={() => {
                    navigator.clipboard?.writeText(hex);
                    toast(`Copied ${hex}`);
                  }}
                  style={{ textAlign: 'left' }}
                >
                  <div style={{ height: 68, borderRadius: 10, background: hex, border: '1px solid rgba(0,0,0,0.08)' }} />
                  <div className="font-mono text-xs muted" style={{ marginTop: 5 }}>{hex}</div>
                </button>
              ))}
            </div>
            <div className="row wrap" style={{ gap: 6, marginTop: 4 }}>
              {PALETTES.map((p) => (
                <button
                  key={p.id}
                  className={`chip ${activePalette.id === p.id ? 'active' : ''}`}
                  onClick={() => setActivePalette(p)}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="row wrap" style={{ gap: 6, marginBottom: 18 }}>
        {cats.map((c) => (
          <button key={c} className={`chip ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </div>

      <div className="grid-4">
        {list.map((m) => (
          <div key={m.id} className="card card-interactive" style={{ overflow: 'hidden' }}>
            <div
              style={{
                height: 112,
                background: `linear-gradient(145deg, ${m.tone}, ${m.tone}dd)`,
                position: 'relative',
                borderBottom: '1px solid var(--border-subtle)',
              }}
            >
              <span className="badge badge-glass" style={{ position: 'absolute', top: 10, left: 10 }}>{m.category}</span>
              <span className="badge badge-sage" style={{ position: 'absolute', top: 10, right: 10 }}>Eco {m.sustainability}</span>
            </div>
            <div style={{ padding: 15 }}>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{m.name}</div>
              <div className="text-xs muted" style={{ marginTop: 2 }}>{m.origin} · {m.sheen}</div>
              <div className="row-between" style={{ marginTop: 12 }}>
                <span className="tabular" style={{ fontWeight: 600 }}>${m.priceSqft}/sq ft</span>
                <button
                  className="btn btn-secondary btn-xs"
                  onClick={() => {
                    navigator.clipboard?.writeText(m.tone);
                    toast(`Copied swatch ${m.name} (${m.tone})`);
                  }}
                >
                  <Icon name="copy" size={11} /> {m.tone}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
