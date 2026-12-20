import React, { useState, useRef } from 'react';
import { AppShell } from '../../components/AppShell.jsx';
import { Icon } from '../../components/Icons.jsx';
import { Link } from '../../router.jsx';
import { INITIAL_FLOOR_ITEMS } from '../../data/projectsData.js';
import { useWorkspace } from '../../data/workspaceStore.jsx';

const FURNITURE_PALETTE = [
  { name: 'Lounge Chair', kind: 'chair', w: 56, h: 56, color: '#B4794E', room: 'Living' },
  { name: 'Side Table', kind: 'table', w: 40, h: 40, color: '#D7CFC2', room: 'Living' },
  { name: 'Credenza 72"', kind: 'island', w: 124, h: 36, color: '#6E5541', room: 'Living' },
  { name: 'Olive Planter', kind: 'plant', w: 46, h: 46, color: '#7D9268', room: 'Dining' },
  { name: 'Accent Rug', kind: 'rug', w: 180, h: 120, color: '#EAE5DC', room: 'Suite', isRug: true },
];

export function FloorPlanPage() {
  const { floorItems, setFloorItems, units, setUnits, addExport, toast } = useWorkspace();
  const [viewMode, setViewMode] = useState('2d'); // '2d' | '3d'
  const [selectedId, setSelectedId] = useState(floorItems[0]?.id || null);
  const [showDims, setShowDims] = useState(true);
  const [snap, setSnap] = useState(true);
  const [history, setHistory] = useState([]);
  const svgRef = useRef(null);
  const dragRef = useRef(null);

  const selected = floorItems.find((i) => i.id === selectedId);
  const fmtDim = (px) => {
    const feet = px / 16;
    return units === 'ft' ? `${feet.toFixed(1)} ft` : `${(feet * 0.3048).toFixed(2)} m`;
  };

  const pushHistory = () => {
    setHistory((h) => [...h.slice(-15), floorItems]);
  };

  const undo = () => {
    if (!history.length) return;
    setFloorItems(history[history.length - 1]);
    setHistory((h) => h.slice(0, -1));
  };

  const onPointerDownItem = (e, item) => {
    e.stopPropagation();
    setSelectedId(item.id);
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const scaleX = 820 / rect.width;
    const scaleY = 580 / rect.height;
    pushHistory();
    dragRef.current = {
      id: item.id,
      offsetX: (e.clientX - rect.left) * scaleX - item.x,
      offsetY: (e.clientY - rect.top) * scaleY - item.y,
    };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMoveSvg = (e) => {
    if (!dragRef.current || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const scaleX = 820 / rect.width;
    const scaleY = 580 / rect.height;
    let nx = (e.clientX - rect.left) * scaleX - dragRef.current.offsetX;
    let ny = (e.clientY - rect.top) * scaleY - dragRef.current.offsetY;
    if (snap) {
      nx = Math.round(nx / 8) * 8;
      ny = Math.round(ny / 8) * 8;
    }
    nx = Math.max(46, Math.min(730, nx));
    ny = Math.max(46, Math.min(500, ny));
    setFloorItems((items) =>
      items.map((it) => (it.id === dragRef.current.id ? { ...it, x: nx, y: ny } : it))
    );
  };

  const onPointerUpSvg = () => {
    dragRef.current = null;
  };

  const rotateSelected = () => {
    if (!selected) return;
    pushHistory();
    setFloorItems((items) => items.map((it) => (it.id === selected.id ? { ...it, r: (it.r + 90) % 360 } : it)));
  };

  const deleteSelected = () => {
    if (!selected) return;
    pushHistory();
    setFloorItems((items) => items.filter((it) => it.id !== selected.id));
    setSelectedId(null);
    toast('Removed item from plan');
  };

  const addItem = (tpl) => {
    pushHistory();
    const created = {
      ...tpl,
      id: `fi-${Date.now().toString(36)}`,
      x: 240,
      y: 220,
      r: 0,
    };
    setFloorItems((items) => [...items, created]);
    setSelectedId(created.id);
    toast(`Placed ${tpl.name}`);
  };

  const sortedItems = [...floorItems].sort((a, b) => (a.isRug ? -1 : b.isRug ? 1 : 0));

  return (
    <AppShell flush pageTitle="2D / 3D Floor Plan">
      <div className="fp-layout">
        {/* Left Palette Rail */}
        <aside className="studio-panel">
          <div
            style={{
              padding: '16px 18px',
              background: 'linear-gradient(135deg, #26120c 0%, #7a2306 100%)',
              color: '#fff',
              borderBottom: '2px solid #EFA724',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, letterSpacing: '0.16em', color: '#F4C185', textTransform: 'uppercase' }}>
              Spatial CAD Engine
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16, marginTop: 2 }}>
              2D Blueprint &amp; 3D Cutaway
            </div>
          </div>
          <div className="studio-panel-section">
            <div className="row-between" style={{ marginBottom: 10 }}>
              <span style={{ fontWeight: 700, fontSize: 13.5 }}>View Mode</span>
              <button
                className="chip"
                style={{ height: 24, fontSize: 11 }}
                onClick={() => setUnits(units === 'ft' ? 'm' : 'ft')}
              >
                {units === 'ft' ? 'ft / sq ft' : 'm / m²'}
              </button>
            </div>
            <div className="tabs" style={{ width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
              <button className={`tab ${viewMode === '2d' ? 'active' : ''}`} style={{ justifyContent: 'center' }} onClick={() => setViewMode('2d')}>
                <Icon name="floorplan" size={14} /> 2D Plan
              </button>
              <button className={`tab ${viewMode === '3d' ? 'active' : ''}`} style={{ justifyContent: 'center' }} onClick={() => setViewMode('3d')}>
                <Icon name="box3d" size={14} /> 3D Cutaway
              </button>
            </div>
          </div>

          <div className="studio-panel-section">
            <div className="field-label" style={{ marginBottom: 10 }}>Add Furniture Block</div>
            <div className="stack-sm">
              {FURNITURE_PALETTE.map((tpl) => (
                <button
                  key={tpl.name}
                  className="row-between"
                  style={{
                    padding: '9px 11px',
                    borderRadius: 10,
                    border: '1px solid var(--border-subtle)',
                    background: '#faf9f7',
                  }}
                  onClick={() => addItem(tpl)}
                >
                  <div className="row" style={{ gap: 9 }}>
                    <span style={{ width: 14, height: 14, borderRadius: 4, background: tpl.color, border: '1px solid rgba(0,0,0,0.12)' }} />
                    <span style={{ fontSize: 12.5, fontWeight: 600 }}>{tpl.name}</span>
                  </div>
                  <Icon name="plus" size={14} style={{ color: 'var(--ink-muted)' }} />
                </button>
              ))}
            </div>
          </div>

          <div className="studio-panel-section">
            <div className="field-label" style={{ marginBottom: 10 }}>Blueprint Layers</div>
            <div className="stack" style={{ gap: 10 }}>
              <label className="row-between" style={{ fontSize: 12.5, cursor: 'pointer' }}>
                <span>Show Dimensions</span>
                <button type="button" className={`switch ${showDims ? 'on' : ''}`} onClick={() => setShowDims((v) => !v)} />
              </label>
              <label className="row-between" style={{ fontSize: 12.5, cursor: 'pointer' }}>
                <span>Snap to Grid</span>
                <button type="button" className={`switch ${snap ? 'on' : ''}`} onClick={() => setSnap((v) => !v)} />
              </label>
            </div>
          </div>

          <div style={{ padding: 14, marginTop: 'auto' }} className="stack-sm">
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setFloorItems(INITIAL_FLOOR_ITEMS);
                toast('Reset floor plan to starter layout');
              }}
            >
              Reset Layout
            </button>
            <button
              className="btn btn-primary btn-sm"
              onClick={() =>
                addExport({
                  name: 'Horizon_Floorplan_Rev4.dxf',
                  type: 'CAD / DXF',
                  project: 'Horizon Pavilion',
                  size: '3.9 MB',
                })
              }
            >
              <Icon name="download" size={14} /> Export DXF
            </button>
          </div>
        </aside>

        {/* Interactive Canvas */}
        <div
          className={viewMode === '2d' ? 'blueprint-grid' : ''}
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
            overflow: 'auto',
            background: viewMode === '3d' ? '#f6f5f2' : undefined,
          }}
        >
          {viewMode === '3d' ? (
            <div style={{ maxWidth: 940, width: '100%', textAlign: 'center' }}>
              <div
                style={{
                  borderRadius: 22,
                  overflow: 'hidden',
                  border: '1px solid var(--border-subtle)',
                  boxShadow: 'var(--shadow-lg)',
                  background: '#f6f5f2',
                }}
              >
                <img src="/generated/floorplan-3d-cutaway.jpg" alt="Isometric 3D floor plan cutaway" className="img-cover" />
              </div>
              <div className="row" style={{ justifyContent: 'center', marginTop: 16, gap: 10 }}>
                <span className="badge badge-sage">Synced with {floorItems.length} furniture items</span>
                <button className="btn btn-secondary btn-sm" onClick={() => setViewMode('2d')}>Back to 2D Editor</button>
                <Link to="/app/studio" className="btn btn-primary btn-sm">Render Perspective</Link>
              </div>
            </div>
          ) : (
            <svg
              ref={svgRef}
              viewBox="0 0 820 580"
              style={{
                width: '100%',
                maxWidth: 880,
                height: 'auto',
                background: 'rgba(255,255,255,0.86)',
                borderRadius: 16,
                border: '1px solid #d7e2ec',
                boxShadow: 'var(--shadow-md)',
                touchAction: 'none',
              }}
              onPointerMove={onPointerMoveSvg}
              onPointerUp={onPointerUpSvg}
              onPointerCancel={onPointerUpSvg}
              onPointerDown={() => setSelectedId(null)}
            >
              {/* Outer Walls */}
              <rect x="44" y="44" width="732" height="492" fill="#fbfaf8" stroke="#1e2a36" strokeWidth="7" />

              {/* Interior Partition Walls */}
              <line x1="44" y1="340" x2="360" y2="340" stroke="#1e2a36" strokeWidth="5" />
              <line x1="360" y1="340" x2="360" y2="536" stroke="#1e2a36" strokeWidth="5" />
              <line x1="450" y1="44" x2="450" y2="180" stroke="#1e2a36" strokeWidth="4" />
              <line x1="450" y1="240" x2="450" y2="340" stroke="#1e2a36" strokeWidth="4" />
              <line x1="360" y1="340" x2="520" y2="340" stroke="#1e2a36" strokeWidth="4" />
              <line x1="600" y1="340" x2="776" y2="340" stroke="#1e2a36" strokeWidth="4" />

              {/* Window Glazing Highlights */}
              <line x1="120" y1="44" x2="360" y2="44" stroke="#6aa0cc" strokeWidth="5" />
              <line x1="510" y1="44" x2="720" y2="44" stroke="#6aa0cc" strokeWidth="5" />

              {/* Zone Labels */}
              <text x="64" y="76" fontSize="11" fontWeight="700" fill="#7c8792" letterSpacing="1.2">LIVING PAVILION</text>
              <text x="470" y="76" fontSize="11" fontWeight="700" fill="#7c8792" letterSpacing="1.2">DINING &amp; KITCHEN</text>
              <text x="64" y="366" fontSize="11" fontWeight="700" fill="#7c8792" letterSpacing="1.2">PRIMARY SUITE</text>
              <text x="380" y="366" fontSize="11" fontWeight="700" fill="#7c8792" letterSpacing="1.2">LIMESTONE BATH</text>

              {/* Outer Dimensions */}
              {showDims && (
                <g fill="#285b86" fontSize="11" fontFamily="JetBrains Mono, monospace">
                  <line x1="44" y1="24" x2="776" y2="24" stroke="#285b86" strokeWidth="1" />
                  <text x="410" y="18" textAnchor="middle">{units === 'ft' ? "45.8'" : '13.9m'}</text>
                  <text x="18" y="290" textAnchor="middle" transform="rotate(-90 18 290)">
                    {units === 'ft' ? "30.7'" : '9.4m'}
                  </text>
                </g>
              )}

              {/* Furniture Blocks */}
              {sortedItems.map((item) => {
                const isSel = item.id === selectedId;
                const cx = item.x + item.w / 2;
                const cy = item.y + item.h / 2;
                return (
                  <g
                    key={item.id}
                    transform={`rotate(${item.r} ${cx} ${cy})`}
                    style={{ cursor: 'grab' }}
                    onPointerDown={(e) => onPointerDownItem(e, item)}
                  >
                    <rect
                      x={item.x}
                      y={item.y}
                      width={item.w}
                      height={item.h}
                      rx={item.kind === 'plant' ? item.w / 2 : item.kind === 'tub' ? 22 : 6}
                      fill={item.color}
                      fillOpacity={item.isRug ? 0.55 : 0.96}
                      stroke={isSel ? '#c2653a' : item.isRug ? '#c9c1b4' : '#3a3530'}
                      strokeWidth={isSel ? 2.6 : 1.2}
                      strokeDasharray={item.isRug ? '5 4' : undefined}
                    />
                    {!item.isRug && (
                      <text
                        x={cx}
                        y={cy + 3}
                        textAnchor="middle"
                        fontSize="9.5"
                        fontWeight="600"
                        fill="#1e1c1a"
                        pointerEvents="none"
                      >
                        {item.name.split(' ')[0]}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          )}

          {/* Top Floating Actions */}
          <div
            style={{
              position: 'absolute',
              top: 16,
              right: 20,
              display: 'flex',
              gap: 6,
              background: 'rgba(255,255,255,0.9)',
              backdropFilter: 'blur(10px)',
              padding: 5,
              borderRadius: 12,
              border: '1px solid var(--border-subtle)',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <button className="btn-icon" style={{ width: 30, height: 30 }} onClick={undo} disabled={!history.length} title="Undo">
              <Icon name="undo" size={15} />
            </button>
            <button className="btn-icon" style={{ width: 30, height: 30 }} onClick={rotateSelected} disabled={!selected} title="Rotate 90°">
              <Icon name="rotateCw" size={15} />
            </button>
            <button className="btn-icon" style={{ width: 30, height: 30, color: 'var(--danger)' }} onClick={deleteSelected} disabled={!selected} title="Delete">
              <Icon name="trash" size={15} />
            </button>
          </div>
        </div>

        {/* Right Properties Inspector */}
        <aside className="studio-panel right">
          <div className="studio-panel-section">
            <h2 style={{ fontSize: 14.5 }}>Spatial Inspector</h2>
            <p className="text-xs muted" style={{ marginTop: 2 }}>Drag any piece on the blueprint to adjust coordinates.</p>
          </div>

          {selected ? (
            <div className="studio-panel-section stack" style={{ gap: 12 }}>
              <div className="row-between">
                <strong style={{ fontSize: 14 }}>{selected.name}</strong>
                <span className="badge badge-neutral">{selected.room}</span>
              </div>
              <div className="grid-2" style={{ gap: 10 }}>
                <div className="card-subtle" style={{ padding: 10 }}>
                  <div className="text-xs muted">Width</div>
                  <div className="font-mono text-sm" style={{ fontWeight: 600 }}>{fmtDim(selected.w)}</div>
                </div>
                <div className="card-subtle" style={{ padding: 10 }}>
                  <div className="text-xs muted">Depth</div>
                  <div className="font-mono text-sm" style={{ fontWeight: 600 }}>{fmtDim(selected.h)}</div>
                </div>
                <div className="card-subtle" style={{ padding: 10 }}>
                  <div className="text-xs muted">Coord X / Y</div>
                  <div className="font-mono text-xs" style={{ fontWeight: 600 }}>{Math.round(selected.x)}, {Math.round(selected.y)}</div>
                </div>
                <div className="card-subtle" style={{ padding: 10 }}>
                  <div className="text-xs muted">Rotation</div>
                  <div className="font-mono text-sm" style={{ fontWeight: 600 }}>{selected.r}°</div>
                </div>
              </div>
              <div className="row" style={{ gap: 8 }}>
                <button className="btn btn-secondary btn-sm" style={{ flex: 1 }} onClick={rotateSelected}>
                  <Icon name="rotateCw" size={14} /> Rotate 90°
                </button>
                <button className="btn btn-danger-soft btn-sm" onClick={deleteSelected}>
                  <Icon name="trash" size={14} />
                </button>
              </div>
            </div>
          ) : (
            <div className="studio-panel-section text-xs muted">Select any furniture block on the canvas to inspect dimensions.</div>
          )}

          <div className="studio-panel-section">
            <div className="field-label" style={{ marginBottom: 8 }}>Zone Summary</div>
            <div className="stack-sm text-xs">
              {[
                ['Living Pavilion', units === 'ft' ? '640 sq ft' : '59.4 m²'],
                ['Dining & Kitchen', units === 'ft' ? '890 sq ft' : '82.7 m²'],
                ['Primary Suite', units === 'ft' ? '560 sq ft' : '52.0 m²'],
                ['Limestone Bath', units === 'ft' ? '320 sq ft' : '29.7 m²'],
              ].map(([z, a]) => (
                <div key={z} className="row-between" style={{ padding: '5px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                  <span>{z}</span>
                  <span className="font-mono muted">{a}</span>
                </div>
              ))}
            </div>
            <div className="card-subtle row" style={{ marginTop: 14, padding: 10, gap: 8, background: 'var(--sage-soft)', color: 'var(--sage)' }}>
              <Icon name="checkCircle" size={15} />
              <span className="text-xs" style={{ fontWeight: 600 }}>36&quot; circulation clearance verified</span>
            </div>
          </div>

          <div style={{ padding: 14, marginTop: 'auto' }}>
            <Link to="/app/studio" className="btn btn-primary btn-sm" style={{ width: '100%' }}>
              <Icon name="sparkles" size={14} /> Sync to AI Studio
            </Link>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}
