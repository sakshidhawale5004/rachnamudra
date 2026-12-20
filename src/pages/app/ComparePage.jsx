import React, { useState } from 'react';
import { AppShell } from '../../components/AppShell.jsx';
import { BeforeAfterSlider } from '../../components/BeforeAfterSlider.jsx';
import { Icon } from '../../components/Icons.jsx';
import { useWorkspace } from '../../data/workspaceStore.jsx';

const CONCEPTS = [
  { id: 'c-raw', title: 'Original Shell', style: 'Baseline', cost: 0, image: '/generated/before-empty-room.jpg' },
  { id: 'c-min', title: 'Minimalist Concrete', style: 'Minimalist', cost: 14800, image: '/rooms/room-1-living.jpg' },
  { id: 'c-sca', title: 'Scandinavian Oak', style: 'Scandinavian', cost: 11200, image: '/rooms/room-2-dining.jpg' },
  { id: 'c-mid', title: 'Mid-Century Walnut', style: 'Mid-Century', cost: 17900, image: '/generated/style-midcentury.jpg' },
  { id: 'c-jap', title: 'Japandi Sanctuary', style: 'Japandi', cost: 12950, image: '/rooms/room-4-suite.jpg' },
];

export function ComparePage() {
  const { toast } = useWorkspace();
  const [mode, setMode] = useState('split'); // 'split' | 'side' | 'quad'
  const [leftId, setLeftId] = useState('c-raw');
  const [rightId, setRightId] = useState('c-min');
  const [winner, setWinner] = useState('c-min');

  const left = CONCEPTS.find((c) => c.id === leftId) || CONCEPTS[0];
  const right = CONCEPTS.find((c) => c.id === rightId) || CONCEPTS[1];

  return (
    <AppShell pageTitle="Side-by-Side Compare">
      <div className="app-page-header">
        <div>
          <h1 className="app-page-title">Side-by-Side Comparison</h1>
          <p className="app-page-subtitle">Compare baseline photos and style concepts across split slider, dual panel, or quad grid views.</p>
        </div>
        <div className="app-page-actions">
          <div className="tabs">
            <button className={`tab ${mode === 'split' ? 'active' : ''}`} onClick={() => setMode('split')}>Split Slider</button>
            <button className={`tab ${mode === 'side' ? 'active' : ''}`} onClick={() => setMode('side')}>Side-by-Side</button>
            <button className={`tab ${mode === 'quad' ? 'active' : ''}`} onClick={() => setMode('quad')}>Quad Grid</button>
          </div>
          <button className="btn btn-primary btn-sm" onClick={() => toast('Copied client voting link')}>
            <Icon name="share" size={14} /> Share Vote Link
          </button>
        </div>
      </div>

      {mode !== 'quad' && (
        <div className="card card-padded row-between wrap" style={{ marginBottom: 18, padding: '14px 18px', gap: 14 }}>
          <div className="row" style={{ gap: 10 }}>
            <span className="text-xs muted" style={{ fontWeight: 600 }}>Concept A</span>
            <select className="select" style={{ width: 210 }} value={leftId} onChange={(e) => setLeftId(e.target.value)}>
              {CONCEPTS.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
            </select>
          </div>
          <div className="badge badge-neutral tabular">
            Cost Delta: {right.cost - left.cost >= 0 ? '+' : '−'}${Math.abs(right.cost - left.cost).toLocaleString()}
          </div>
          <div className="row" style={{ gap: 10 }}>
            <span className="text-xs muted" style={{ fontWeight: 600 }}>Concept B</span>
            <select className="select" style={{ width: 210 }} value={rightId} onChange={(e) => setRightId(e.target.value)}>
              {CONCEPTS.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
            </select>
          </div>
        </div>
      )}

      {mode === 'split' && (
        <div className="card" style={{ padding: 14 }}>
          <BeforeAfterSlider
            beforeSrc={left.image}
            afterSrc={right.image}
            beforeLabel={left.title}
            afterLabel={right.title}
            aspectRatio="16 / 9"
          />
        </div>
      )}

      {mode === 'side' && (
        <div className="grid-2" style={{ gap: 18 }}>
          {[left, right].map((c) => (
            <div key={c.id} className="card" style={{ padding: 12 }}>
              <div className="aspect-16-10" style={{ borderRadius: 12 }}>
                <img src={c.image} alt={c.title} className="img-cover" />
                {winner === c.id && (
                  <span className="badge badge-sage" style={{ position: 'absolute', top: 12, left: 12 }}>
                    <Icon name="check" size={12} /> Preferred
                  </span>
                )}
              </div>
              <div className="row-between" style={{ padding: '14px 6px 4px' }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{c.title}</div>
                  <div className="text-xs muted tabular">{c.style} · Est. ${c.cost.toLocaleString()}</div>
                </div>
                <button
                  className={`btn btn-sm ${winner === c.id ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => {
                    setWinner(c.id);
                    toast(`Selected ${c.title} as winning concept`);
                  }}
                >
                  {winner === c.id ? 'Selected' : 'Pick Winner'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {mode === 'quad' && (
        <div className="grid-2" style={{ gap: 16 }}>
          {CONCEPTS.slice(1).map((c) => (
            <div key={c.id} className="card" style={{ padding: 10 }}>
              <div className="aspect-16-10" style={{ borderRadius: 12 }}>
                <img src={c.image} alt={c.title} className="img-cover" />
                <span className="badge badge-glass" style={{ position: 'absolute', top: 10, left: 10 }}>{c.style}</span>
              </div>
              <div className="row-between" style={{ padding: '12px 6px 4px' }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{c.title}</div>
                  <div className="text-xs muted tabular">Est. ${c.cost.toLocaleString()}</div>
                </div>
                <button
                  className={`btn btn-xs ${winner === c.id ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => {
                    setWinner(c.id);
                    toast(`Voted for ${c.title}`);
                  }}
                >
                  {winner === c.id ? 'Winner ✓' : 'Select'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </AppShell>
  );
}
