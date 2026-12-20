import React, { useState, useRef } from 'react';
import { AppShell } from '../../components/AppShell.jsx';
import { BeforeAfterSlider } from '../../components/BeforeAfterSlider.jsx';
import { Icon } from '../../components/Icons.jsx';
import { Link } from '../../router.jsx';
import { STYLES, PALETTES } from '../../data/projectsData.js';
import { CATALOG_ITEMS, STUDIO_HOTSPOTS } from '../../data/catalogData.js';
import { useWorkspace } from '../../data/workspaceStore.jsx';

const ROOM_OUTPUTS = {
  Minimalist: '/rooms/room-1-living.jpg',
  Scandinavian: '/rooms/room-2-dining.jpg',
  Japandi: '/rooms/room-4-suite.jpg',
  'Mid-Century': '/generated/style-midcentury.jpg',
  Contemporary: '/rooms/room-7-view.jpg',
  Biophilic: '/rooms/room-5-garden.jpg',
};

const LIGHT_FILTERS = {
  Morning: 'brightness(1.06) saturate(0.96) contrast(1.01)',
  Golden: 'brightness(1.02) sepia(0.14) saturate(1.12) contrast(1.03)',
  Overcast: 'brightness(0.98) saturate(0.84) contrast(0.98)',
  Dusk: 'brightness(0.86) sepia(0.18) saturate(1.05) contrast(1.1)',
};

export function StudioPage() {
  const { studioPreset, addRender, addToCart, swapCartItem, addExport, toast, credits } = useWorkspace();
  const [inputMode, setInputMode] = useState('photo');
  const [roomType, setRoomType] = useState(studioPreset.roomType || 'Living Room');
  const [styleId, setStyleId] = useState(studioPreset.style || 'Minimalist');
  const [paletteId, setPaletteId] = useState(PALETTES[0].id);
  const [lighting, setLighting] = useState('Golden');
  const [creativity, setCreativity] = useState(62);
  const [prompt, setPrompt] = useState(studioPreset.prompt);
  const [stageImage, setStageImage] = useState(studioPreset.image || '/rooms/room-1-living.jpg');
  const [beforeImage, setBeforeImage] = useState(studioPreset.beforeImage || '/generated/before-empty-room.jpg');
  const [viewMode, setViewMode] = useState('render'); // 'render' | 'split'
  const [showPins, setShowPins] = useState(true);
  const [selectedPin, setSelectedPin] = useState(STUDIO_HOTSPOTS[0]);
  const [generating, setGenerating] = useState(false);
  const [genStep, setGenStep] = useState('');
  const [swappedMap, setSwappedMap] = useState({});
  const fileRef = useRef(null);

  const handleUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setBeforeImage(url);
    toast(`Uploaded ${file.name} as base reference`);
  };

  const runGenerate = () => {
    if (generating) return;
    setGenerating(true);
    setViewMode('render');
    setGenStep('Analyzing glazing, perspective & floor geometry...');
    setTimeout(() => setGenStep(`Applying ${styleId} joinery, lighting & material textures...`), 650);
    setTimeout(() => setGenStep('Detecting shoppable furniture pins & budget alternatives...'), 1250);
    setTimeout(() => {
      const nextImg = ROOM_OUTPUTS[styleId] || '/rooms/room-1-living.jpg';
      setStageImage(nextImg);
      addRender({
        title: `${roomType} — ${styleId} (${lighting})`,
        project: 'Horizon Pavilion',
        room: roomType,
        style: styleId,
        image: nextImg,
      });
      setGenerating(false);
      toast(`Generated ${styleId} concept (−2 credits)`);
    }, 1850);
  };

  const activeCatalogId = selectedPin ? swappedMap[selectedPin.id] || selectedPin.catalogId : null;
  const activeProduct = CATALOG_ITEMS.find((c) => c.id === activeCatalogId);
  const swapProduct = activeProduct ? CATALOG_ITEMS.find((c) => c.id === activeProduct.swapId) : null;

  return (
    <AppShell flush pageTitle="AI Design Studio">
      <div className="studio-layout">
        {/* Left Configuration Rail */}
        <aside className="studio-panel">
          <div
            style={{
              padding: '16px 18px',
              background: 'linear-gradient(135deg, #551304 0%, #9A3208 100%)',
              color: '#fff',
              borderBottom: '2px solid #EFA724',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, letterSpacing: '0.16em', color: '#F4C185', textTransform: 'uppercase' }}>
              Design Studio Canvas
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16, marginTop: 2 }}>
              Rachnamudra Concept Lab
            </div>
          </div>
          <div className="studio-panel-section">
            <div className="row-between" style={{ marginBottom: 10 }}>
              <span style={{ fontWeight: 700, fontSize: 13.5 }}>Input Source</span>
              <span className="badge badge-neutral tabular">{credits} cr</span>
            </div>
            <div className="tabs" style={{ width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr' }}>
              {[
                ['photo', 'Photo'],
                ['blueprint', 'Plan'],
                ['prompt', 'Prompt'],
              ].map(([id, label]) => (
                <button key={id} className={`tab ${inputMode === id ? 'active' : ''}`} style={{ justifyContent: 'center' }} onClick={() => setInputMode(id)}>
                  {label}
                </button>
              ))}
            </div>

            {inputMode === 'photo' && (
              <div style={{ marginTop: 12 }}>
                <input ref={fileRef} type="file" accept="image/*" hidden onChange={handleUpload} />
                <button
                  onClick={() => fileRef.current?.click()}
                  style={{
                    width: '100%',
                    borderRadius: 12,
                    border: '1.5px dashed var(--border-strong)',
                    padding: 10,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    background: '#faf9f7',
                    textAlign: 'left',
                  }}
                >
                  <img src={beforeImage} alt="Source" style={{ width: 54, height: 38, objectFit: 'cover', borderRadius: 7 }} />
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600 }}>Upload room photo</div>
                    <div className="text-xs muted">Click to replace baseline</div>
                  </div>
                </button>
              </div>
            )}

            {inputMode === 'blueprint' && (
              <div className="card-subtle row" style={{ marginTop: 12, padding: 10, gap: 10 }}>
                <img src="/generated/floorplan-3d-cutaway.jpg" alt="Plan" style={{ width: 56, height: 38, objectFit: 'cover', borderRadius: 6 }} />
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>Horizon_Floorplan.dxf</div>
                  <Link to="/app/floor-plan" className="text-xs" style={{ color: 'var(--accent-text)', fontWeight: 600 }}>
                    Edit geometry →
                  </Link>
                </div>
              </div>
            )}

            <div className="field" style={{ marginTop: 12 }}>
              <label className="field-label">Design Prompt</label>
              <textarea className="textarea" rows={3} style={{ fontSize: 12.5, minHeight: 72 }} value={prompt} onChange={(e) => setPrompt(e.target.value)} />
            </div>
          </div>

          <div className="studio-panel-section">
            <div className="field">
              <label className="field-label">Room Type</label>
              <select className="select" value={roomType} onChange={(e) => setRoomType(e.target.value)}>
                <option>Living Room</option>
                <option>Dining Room</option>
                <option>Kitchen</option>
                <option>Primary Bedroom</option>
                <option>Bathroom</option>
                <option>Home Study</option>
              </select>
            </div>

            <div style={{ marginTop: 14 }}>
              <div className="field-label" style={{ marginBottom: 8 }}>Architectural Style</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 7 }}>
                {STYLES.map((st) => (
                  <button
                    key={st.id}
                    onClick={() => setStyleId(st.id)}
                    style={{
                      padding: 5,
                      borderRadius: 10,
                      border: `1.5px solid ${styleId === st.id ? 'var(--ink-primary)' : 'var(--border-subtle)'}`,
                      background: styleId === st.id ? 'var(--bg-subtle)' : 'var(--bg-surface)',
                      textAlign: 'left',
                    }}
                  >
                    <img src={st.image} alt={st.label} style={{ width: '100%', height: 48, objectFit: 'cover', borderRadius: 6 }} />
                    <div style={{ fontSize: 11.5, fontWeight: 600, marginTop: 4, paddingLeft: 2 }}>{st.label}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="studio-panel-section">
            <div className="field-label" style={{ marginBottom: 8 }}>Color Palette</div>
            <div className="stack-sm">
              {PALETTES.slice(0, 4).map((pal) => (
                <button
                  key={pal.id}
                  onClick={() => setPaletteId(pal.id)}
                  className="row-between"
                  style={{
                    padding: '7px 9px',
                    borderRadius: 9,
                    border: `1px solid ${paletteId === pal.id ? 'var(--ink-primary)' : 'var(--border-subtle)'}`,
                    background: paletteId === pal.id ? 'var(--bg-subtle)' : 'transparent',
                  }}
                >
                  <span style={{ fontSize: 12, fontWeight: 500 }}>{pal.name}</span>
                  <span className="row" style={{ gap: 2 }}>
                    {pal.colors.map((hex) => (
                      <span key={hex} style={{ width: 12, height: 12, borderRadius: 3, background: hex, border: '1px solid rgba(0,0,0,0.08)' }} />
                    ))}
                  </span>
                </button>
              ))}
            </div>

            <div style={{ marginTop: 14 }}>
              <div className="field-label" style={{ marginBottom: 6 }}>Lighting Atmosphere</div>
              <div className="row wrap" style={{ gap: 5 }}>
                {Object.keys(LIGHT_FILTERS).map((m) => (
                  <button key={m} className={`chip ${lighting === m ? 'active' : ''}`} style={{ height: 27, fontSize: 11.5 }} onClick={() => setLighting(m)}>
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 14 }}>
              <div className="row-between" style={{ marginBottom: 5 }}>
                <span className="field-label">AI Freedom</span>
                <span className="font-mono text-xs muted">{creativity}%</span>
              </div>
              <input type="range" min={15} max={95} value={creativity} onChange={(e) => setCreativity(Number(e.target.value))} className="range" />
            </div>
          </div>

          <div style={{ padding: 16, marginTop: 'auto' }}>
            <button className="btn btn-primary btn-lg" style={{ width: '100%' }} onClick={runGenerate} disabled={generating}>
              <Icon name={generating ? 'loader' : 'sparkles'} size={17} className={generating ? 'spin' : ''} />
              {generating ? 'Rendering Concept...' : 'Generate Concept (2 cr)'}
            </button>
          </div>
        </aside>

        {/* Center Main Canvas */}
        <div className="studio-canvas-area">
          <div className="row-between" style={{ width: '100%', maxWidth: 980, marginBottom: 12 }}>
            <div className="row" style={{ gap: 8 }}>
              <span className="badge badge-dark">{styleId}</span>
              <span className="badge badge-neutral">{roomType}</span>
              <span className="badge badge-neutral">{lighting} Light</span>
            </div>
            <div className="tabs">
              <button className={`tab ${viewMode === 'render' ? 'active' : ''}`} onClick={() => setViewMode('render')}>
                <Icon name="image" size={13} /> Canvas
              </button>
              <button className={`tab ${viewMode === 'split' ? 'active' : ''}`} onClick={() => setViewMode('split')}>
                <Icon name="compare" size={13} /> Split Before/After
              </button>
            </div>
          </div>

          <div className="studio-stage">
            {viewMode === 'split' ? (
              <BeforeAfterSlider
                beforeSrc={beforeImage}
                afterSrc={stageImage}
                beforeLabel="Original Photo"
                afterLabel={`${styleId} Concept`}
                aspectRatio="16 / 10"
              />
            ) : (
              <>
                <img
                  src={stageImage}
                  alt="AI Interior Render"
                  style={{ filter: LIGHT_FILTERS[lighting] }}
                />
                {showPins &&
                  STUDIO_HOTSPOTS.map((pin) => {
                    const pid = swappedMap[pin.id] || pin.catalogId;
                    const item = CATALOG_ITEMS.find((c) => c.id === pid);
                    const isSelected = selectedPin?.id === pin.id;
                    return (
                      <button
                        key={pin.id}
                        className={`hotspot-pin ${isSelected ? 'selected' : ''}`}
                        style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                        onClick={() => setSelectedPin(pin)}
                      >
                        <span className="hotspot-dot">
                          <Icon name="tag" size={12} />
                        </span>
                        <span className="hotspot-tooltip">
                          {item?.name || pin.label} · ${item?.price.toLocaleString()}
                        </span>
                      </button>
                    );
                  })}
              </>
            )}

            {generating && (
              <div className="gen-overlay">
                <Icon name="loader" size={32} className="spin" style={{ color: '#e69b75' }} />
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 19, fontWeight: 600 }}>
                  Synthesizing {styleId} Concept
                </div>
                <div style={{ fontSize: 13, opacity: 0.78 }}>{genStep}</div>
              </div>
            )}
          </div>

          {/* Floating Dark Glass Studio Toolbar */}
          <div className="studio-floating-bar">
            <button
              className={`studio-float-btn ${showPins ? 'active' : ''}`}
              onClick={() => setShowPins((v) => !v)}
            >
              <Icon name="pin" size={14} /> Pins
            </button>
            <button
              className="studio-float-btn"
              onClick={() => setViewMode(viewMode === 'split' ? 'render' : 'split')}
            >
              <Icon name="compare" size={14} /> Compare
            </button>
            <Link to="/app/floor-plan" className="studio-float-btn">
              <Icon name="floorplan" size={14} /> 2D/3D Map
            </Link>
            <Link to="/app/lighting" className="studio-float-btn">
              <Icon name="sun" size={14} /> Light
            </Link>
            <button
              className="studio-float-btn"
              onClick={() =>
                addExport({
                  name: `${roomType.replace(/\s+/g, '_')}_${styleId}_4K.png`,
                  type: '4K Render',
                  project: 'Horizon Pavilion',
                  size: '11.8 MB',
                })
              }
            >
              <Icon name="download" size={14} /> Export 4K
            </button>
          </div>
        </div>

        {/* Right Shoppable Inspector Panel */}
        <aside className="studio-panel right">
          <div className="studio-panel-section">
            <div className="row-between">
              <h2 style={{ fontSize: 14.5 }}>Shoppable Inspector</h2>
              <span className="badge badge-sage">{STUDIO_HOTSPOTS.length} pins</span>
            </div>
            <p className="text-xs muted" style={{ marginTop: 3 }}>
              Click any pin on the canvas to inspect specs, add to BOQ, or swap for a lower-cost match.
            </p>
          </div>

          {activeProduct && (
            <div className="studio-panel-section stack" style={{ gap: 12 }}>
              <div className="aspect-4-3" style={{ borderRadius: 12 }}>
                <img src={activeProduct.image} alt={activeProduct.name} className="img-cover" />
                <span className="badge badge-glass" style={{ position: 'absolute', top: 8, left: 8 }}>
                  {activeProduct.tier}
                </span>
              </div>
              <div>
                <div className="text-xs muted">{activeProduct.brand} · {activeProduct.sku}</div>
                <div style={{ fontWeight: 700, fontSize: 15.5, marginTop: 2 }}>{activeProduct.name}</div>
                <div style={{ fontWeight: 700, fontSize: 19, marginTop: 4 }} className="tabular">
                  ${activeProduct.price.toLocaleString()}
                </div>
                <div className="text-xs muted" style={{ marginTop: 6, lineHeight: 1.5 }}>
                  {activeProduct.material}<br />
                  {activeProduct.dimensions} · Ships in {activeProduct.leadTime}
                </div>
              </div>
              <button className="btn btn-primary btn-sm" onClick={() => addToCart(activeProduct.id, roomType)}>
                <Icon name="plus" size={14} /> Add to Spec Sheet
              </button>

              {swapProduct && (
                <div
                  style={{
                    padding: 12,
                    borderRadius: 12,
                    background: swapProduct.price < activeProduct.price ? 'var(--sage-soft)' : 'var(--bg-subtle)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div className="row-between" style={{ marginBottom: 6 }}>
                    <span className="text-xs" style={{ fontWeight: 700, color: swapProduct.price < activeProduct.price ? 'var(--sage)' : 'var(--ink-primary)' }}>
                      {swapProduct.price < activeProduct.price
                        ? `Save $${(activeProduct.price - swapProduct.price).toLocaleString()} with swap`
                        : 'Upgrade alternative'}
                    </span>
                  </div>
                  <div className="row" style={{ gap: 10 }}>
                    <img src={swapProduct.image} alt="" style={{ width: 46, height: 46, objectFit: 'cover', borderRadius: 8 }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12.5, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {swapProduct.name}
                      </div>
                      <div className="text-xs tabular muted">${swapProduct.price.toLocaleString()} · {swapProduct.leadTime}</div>
                    </div>
                  </div>
                  <button
                    className="btn btn-secondary btn-xs"
                    style={{ width: '100%', marginTop: 10 }}
                    onClick={() => {
                      setSwappedMap((prev) => ({ ...prev, [selectedPin.id]: swapProduct.id }));
                      swapCartItem(activeProduct.id, swapProduct.id);
                    }}
                  >
                    <Icon name="swap" size={12} /> Swap Item Live
                  </button>
                </div>
              )}
            </div>
          )}

          <div className="studio-panel-section" style={{ flex: 1 }}>
            <div className="field-label" style={{ marginBottom: 10 }}>All Detected Pieces</div>
            <div className="stack-sm">
              {STUDIO_HOTSPOTS.map((pin) => {
                const pid = swappedMap[pin.id] || pin.catalogId;
                const it = CATALOG_ITEMS.find((c) => c.id === pid);
                return (
                  <button
                    key={pin.id}
                    onClick={() => setSelectedPin(pin)}
                    className="row"
                    style={{
                      padding: 8,
                      borderRadius: 10,
                      textAlign: 'left',
                      background: selectedPin?.id === pin.id ? 'var(--bg-subtle)' : 'transparent',
                      border: `1px solid ${selectedPin?.id === pin.id ? 'var(--border-default)' : 'transparent'}`,
                    }}
                  >
                    <span
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        background: it?.swatch || '#ddd',
                        border: '1px solid rgba(0,0,0,0.1)',
                        flexShrink: 0,
                      }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12.5, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {it?.name}
                      </div>
                      <div className="text-xs muted">{it?.category}</div>
                    </div>
                    <span className="tabular text-xs" style={{ fontWeight: 600 }}>${it?.price.toLocaleString()}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{ padding: 14, borderTop: '1px solid var(--border-subtle)' }}>
            <Link to="/app/shopping-list" className="btn btn-secondary btn-sm" style={{ width: '100%' }}>
              Open Full Spec Sheet <Icon name="arrowRight" size={14} />
            </Link>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}
