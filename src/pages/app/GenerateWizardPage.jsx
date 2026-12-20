import React, { useState } from 'react';
import { AppShell } from '../../components/AppShell.jsx';
import { Icon } from '../../components/Icons.jsx';
import { useNavigate } from '../../router.jsx';
import { STYLES, PALETTES } from '../../data/projectsData.js';
import { useWorkspace } from '../../data/workspaceStore.jsx';

export function GenerateWizardPage() {
  const navigate = useNavigate();
  const { setStudioPreset, addRender, toast } = useWorkspace();
  const [step, setStep] = useState(1);
  const [source, setSource] = useState('photo');
  const [sampleImg, setSampleImg] = useState('/generated/before-empty-room.jpg');
  const [roomType, setRoomType] = useState('Living Room');
  const [dims, setDims] = useState({ width: 22, length: 18, height: 11 });
  const [styleId, setStyleId] = useState('Minimalist');
  const [paletteId, setPaletteId] = useState(PALETTES[0].id);
  const [budgetTier, setBudgetTier] = useState('Balanced');
  const [prompt, setPrompt] = useState('Calm architectural concrete & honey oak sanctuary with low linen seating and soft daylight.');

  const finish = () => {
    const picked = STYLES.find((s) => s.id === styleId);
    setStudioPreset({
      image: picked?.image || '/rooms/room-1-living.jpg',
      beforeImage: sampleImg,
      style: styleId,
      roomType,
      prompt,
    });
    addRender({
      title: `${roomType} — ${styleId} (${budgetTier})`,
      project: 'Horizon Pavilion',
      room: roomType,
      style: styleId,
      image: picked?.image || '/rooms/room-1-living.jpg',
    });
    toast(`Generated ${styleId} ${roomType} concept`);
    navigate('/app/studio');
  };

  return (
    <AppShell pageTitle="New Design Wizard">
      <div style={{ maxWidth: 880, margin: '0 auto' }}>
        <div className="app-page-header">
          <div>
            <h1 className="app-page-title">New AI Design Wizard</h1>
            <p className="app-page-subtitle">Transform any room photo, floor plan, or text brief in four guided steps.</p>
          </div>
          <span className="badge badge-accent">Step {step} of 4</span>
        </div>

        {/* Stepper */}
        <div className="grid-4" style={{ marginBottom: 24, gap: 10 }}>
          {[
            [1, 'Input Source'],
            [2, 'Room & Scale'],
            [3, 'Style & Budget'],
            [4, 'Review & Generate'],
          ].map(([n, label]) => (
            <button
              key={n}
              onClick={() => setStep(n)}
              style={{
                padding: '10px 14px',
                borderRadius: 12,
                background: step === n ? 'var(--ink-primary)' : 'var(--bg-surface)',
                color: step === n ? '#fff' : 'var(--ink-secondary)',
                border: '1px solid var(--border-subtle)',
                textAlign: 'left',
                fontSize: 12.5,
                fontWeight: 600,
              }}
            >
              <span style={{ opacity: 0.6, marginRight: 6 }}>0{n}</span>
              {label}
            </button>
          ))}
        </div>

        <div className="card card-padded" style={{ padding: 28 }}>
          {step === 1 && (
            <div className="stack-lg">
              <h2 style={{ fontSize: 20 }}>How would you like to start?</h2>
              <div className="grid-3">
                {[
                  ['photo', 'camera', 'Room Snapshot', 'Upload a smartphone photo of any existing space.'],
                  ['blueprint', 'floorplan', '2D Blueprint', 'Convert a sketch or CAD floor plan into 3D concepts.'],
                  ['prompt', 'wand', 'Text Prompt', 'Imagine an interior from scratch in plain words.'],
                ].map(([id, icon, title, desc]) => (
                  <button
                    key={id}
                    className="card card-padded stack"
                    style={{
                      textAlign: 'left',
                      gap: 10,
                      borderColor: source === id ? 'var(--ink-primary)' : 'var(--border-subtle)',
                      background: source === id ? 'var(--bg-subtle)' : 'var(--bg-surface)',
                    }}
                    onClick={() => setSource(id)}
                  >
                    <Icon name={icon} size={22} style={{ color: source === id ? 'var(--accent)' : 'var(--ink-primary)' }} />
                    <div style={{ fontWeight: 700 }}>{title}</div>
                    <p className="text-xs">{desc}</p>
                  </button>
                ))}
              </div>

              <div>
                <div className="field-label" style={{ marginBottom: 8 }}>Pick a sample baseline</div>
                <div className="grid-4" style={{ gap: 10 }}>
                  {['/generated/before-empty-room.jpg', '/generated/floorplan-3d-cutaway.jpg', '/rooms/room-0-entry.jpg', '/rooms/room-5-garden.jpg'].map((img) => (
                    <button
                      key={img}
                      onClick={() => setSampleImg(img)}
                      style={{
                        borderRadius: 12,
                        overflow: 'hidden',
                        border: `2px solid ${sampleImg === img ? 'var(--accent)' : 'transparent'}`,
                        aspectRatio: '16/10',
                      }}
                    >
                      <img src={img} alt="Sample" className="img-cover" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="stack-lg">
              <h2 style={{ fontSize: 20 }}>Define room type &amp; approximate dimensions</h2>
              <div className="row wrap" style={{ gap: 8 }}>
                {['Living Room', 'Dining Room', 'Kitchen', 'Primary Suite', 'Bathroom', 'Home Study', 'Courtyard Lounge'].map((r) => (
                  <button key={r} className={`chip ${roomType === r ? 'active' : ''}`} onClick={() => setRoomType(r)}>
                    {r}
                  </button>
                ))}
              </div>
              <div className="grid-3">
                <div className="field">
                  <label className="field-label">Width (ft)</label>
                  <input className="input tabular" type="number" value={dims.width} onChange={(e) => setDims({ ...dims, width: Number(e.target.value) })} />
                </div>
                <div className="field">
                  <label className="field-label">Length (ft)</label>
                  <input className="input tabular" type="number" value={dims.length} onChange={(e) => setDims({ ...dims, length: Number(e.target.value) })} />
                </div>
                <div className="field">
                  <label className="field-label">Ceiling height (ft)</label>
                  <input className="input tabular" type="number" value={dims.height} onChange={(e) => setDims({ ...dims, height: Number(e.target.value) })} />
                </div>
              </div>
              <div className="card-subtle row-between" style={{ padding: 14 }}>
                <span className="text-sm muted">Estimated floor area</span>
                <strong className="tabular" style={{ fontSize: 18 }}>{(dims.width * dims.length).toLocaleString()} sq ft</strong>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="stack-lg">
              <h2 style={{ fontSize: 20 }}>Choose style direction, palette &amp; budget tier</h2>
              <div className="grid-3" style={{ gap: 12 }}>
                {STYLES.map((st) => (
                  <button
                    key={st.id}
                    onClick={() => setStyleId(st.id)}
                    style={{
                      padding: 6,
                      borderRadius: 12,
                      border: `2px solid ${styleId === st.id ? 'var(--ink-primary)' : 'var(--border-subtle)'}`,
                      textAlign: 'left',
                    }}
                  >
                    <img src={st.image} alt={st.label} style={{ width: '100%', height: 92, objectFit: 'cover', borderRadius: 8 }} />
                    <div style={{ fontWeight: 600, fontSize: 13.5, padding: '6px 4px 2px' }}>{st.label}</div>
                    <div className="text-xs muted" style={{ paddingLeft: 4 }}>{st.desc}</div>
                  </button>
                ))}
              </div>
              <div className="grid-2">
                <div className="field">
                  <label className="field-label">Palette</label>
                  <select className="select" value={paletteId} onChange={(e) => setPaletteId(e.target.value)}>
                    {PALETTES.map((p) => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label className="field-label">Furniture Budget Tier</label>
                  <div className="tabs" style={{ width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr' }}>
                    {['Budget', 'Balanced', 'Luxury'].map((t) => (
                      <button key={t} className={`tab ${budgetTier === t ? 'active' : ''}`} style={{ justifyContent: 'center' }} onClick={() => setBudgetTier(t)}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="field">
                <label className="field-label">Creative brief (optional)</label>
                <textarea className="textarea" value={prompt} onChange={(e) => setPrompt(e.target.value)} />
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="stack-lg">
              <h2 style={{ fontSize: 20 }}>Ready to synthesize your concept</h2>
              <div className="grid-2" style={{ gap: 24, alignItems: 'center' }}>
                <div className="aspect-16-10" style={{ borderRadius: 14 }}>
                  <img src={sampleImg} alt="Baseline" className="img-cover" />
                </div>
                <div className="stack" style={{ gap: 10 }}>
                  {[
                    ['Source Mode', source.toUpperCase()],
                    ['Room & Area', `${roomType} · ${dims.width * dims.length} sq ft`],
                    ['Style Direction', styleId],
                    ['Budget Tier', budgetTier],
                    ['Cost', '2 AI Credits (4K output)'],
                  ].map(([k, v]) => (
                    <div key={k} className="row-between" style={{ paddingBottom: 8, borderBottom: '1px solid var(--border-subtle)' }}>
                      <span className="muted text-sm">{k}</span>
                      <strong className="text-sm">{v}</strong>
                    </div>
                  ))}
                  <p className="text-xs muted">{prompt}</p>
                </div>
              </div>
            </div>
          )}

          <div className="divider" style={{ margin: '24px 0 18px' }} />
          <div className="row-between">
            <button className="btn btn-secondary" disabled={step === 1} onClick={() => setStep((s) => s - 1)}>
              <Icon name="arrowLeft" size={15} /> Back
            </button>
            {step < 4 ? (
              <button className="btn btn-primary" onClick={() => setStep((s) => s + 1)}>
                Continue <Icon name="arrowRight" size={15} />
              </button>
            ) : (
              <button className="btn btn-accent btn-lg" onClick={finish}>
                <Icon name="sparkles" size={17} /> Generate &amp; Open Studio
              </button>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
