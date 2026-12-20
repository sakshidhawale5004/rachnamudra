import React, { useState } from 'react';
import { AppShell } from '../../components/AppShell.jsx';
import { AppPageHero } from '../../components/PageHero.jsx';
import { Icon } from '../../components/Icons.jsx';
import { useWorkspace } from '../../data/workspaceStore.jsx';

const ROOMS = [
  { id: 'living', label: 'Living Pavilion', image: '/rooms/room-1-living.jpg' },
  { id: 'suite', label: 'Primary Suite', image: '/rooms/room-4-suite.jpg' },
  { id: 'dining', label: 'Dining Courtyard', image: '/rooms/room-2-dining.jpg' },
  { id: 'bath', label: 'Limestone Bath', image: '/rooms/room-6-bath.jpg' },
];

export function LightingPage() {
  const { toast } = useWorkspace();
  const [room, setRoom] = useState(ROOMS[0]);
  const [hour, setHour] = useState(17); // 6 to 23
  const [kelvin, setKelvin] = useState(2900);
  const [fixtures, setFixtures] = useState({ pendant: true, cove: true, sconce: false, floorLamp: true });

  const formatTime = (h) => {
    const whole = Math.floor(h);
    const suffix = whole >= 12 ? 'PM' : 'AM';
    const hr12 = whole % 12 === 0 ? 12 : whole % 12;
    return `${hr12}:00 ${suffix}`;
  };

  const dayBrightness =
    hour < 8 ? 0.72 + (hour - 6) * 0.12 : hour <= 15 ? 1.06 : hour <= 19 ? 1.02 - (hour - 15) * 0.08 : Math.max(0.42, 0.7 - (hour - 19) * 0.07);
  const fixtureBoost = Object.values(fixtures).filter(Boolean).length * 0.06;
  const warmth = Math.max(0, Math.min(0.45, (4800 - kelvin) / 5500));
  const tintOverlay =
    kelvin < 3500
      ? `rgba(255, 178, 98, ${0.08 + warmth * 0.5})`
      : `rgba(176, 212, 255, ${(kelvin - 3500) / 14000})`;

  return (
    <AppShell pageTitle="Lighting Study">
      <AppPageHero
        kicker="Solar & Kelvin Calibration"
        title="Lighting & Atmosphere Simulator"
        subtitle="Scrub solar angle from dawn to night and dial architectural color temperature before ordering fixtures."
        image="/rooms/room-4-suite.jpg"
        actions={
          <button className="btn btn-sm btn-pill" style={{ background: '#EFA724', color: '#141210', fontWeight: 700 }} onClick={() => toast(`Saved lighting preset (${formatTime(hour)}, ${kelvin}K)`)}>
            <Icon name="check" size={14} /> Save Preset
          </button>
        }
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.85fr) minmax(290px, 1fr)', gap: 20 }} className="light-split">
        <div className="card" style={{ padding: 14 }}>
          <div className="row-between wrap" style={{ padding: '4px 6px 12px', gap: 8 }}>
            <div className="row wrap" style={{ gap: 6 }}>
              {ROOMS.map((r) => (
                <button key={r.id} className={`chip ${room.id === r.id ? 'active' : ''}`} onClick={() => setRoom(r)}>
                  {r.label}
                </button>
              ))}
            </div>
            <span className="badge badge-dark font-mono">{formatTime(hour)} · {kelvin}K</span>
          </div>

          <div style={{ position: 'relative', aspectRatio: '16 / 10', borderRadius: 16, overflow: 'hidden', background: '#111' }}>
            <img
              src={room.image}
              alt={room.label}
              className="img-cover"
              style={{
                filter: `brightness(${(dayBrightness + fixtureBoost).toFixed(2)}) contrast(${hour >= 19 ? 1.12 : 1.02}) saturate(${kelvin < 3200 ? 1.14 : 0.94})`,
                transition: 'filter 200ms ease-out',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: tintOverlay,
                mixBlendMode: 'soft-light',
                pointerEvents: 'none',
                transition: 'background 200ms ease-out',
              }}
            />
            {fixtures.cove && (
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '32%',
                  background: `radial-gradient(ellipse at 50% 0%, rgba(255, 198, 128, ${hour >= 17 ? 0.36 : 0.14}), transparent 70%)`,
                  pointerEvents: 'none',
                }}
              />
            )}
          </div>
        </div>

        <div className="card card-padded stack-lg">
          <div>
            <div className="row-between" style={{ marginBottom: 8 }}>
              <span className="field-label">Time of Day</span>
              <span className="font-mono text-xs">{formatTime(hour)}</span>
            </div>
            <input type="range" min={6} max={23} step={0.5} value={hour} onChange={(e) => setHour(Number(e.target.value))} className="range" />
            <div className="row-between text-xs muted" style={{ marginTop: 6 }}>
              <span>Dawn</span>
              <span>Noon</span>
              <span>Golden</span>
              <span>Night</span>
            </div>
          </div>

          <div className="divider" />

          <div>
            <div className="row-between" style={{ marginBottom: 8 }}>
              <span className="field-label">Color Temperature</span>
              <span className="font-mono text-xs">{kelvin}K</span>
            </div>
            <input type="range" min={2200} max={6500} step={100} value={kelvin} onChange={(e) => setKelvin(Number(e.target.value))} className="range" />
            <div
              style={{
                height: 8,
                borderRadius: 99,
                marginTop: 8,
                background: 'linear-gradient(90deg, #ffad5c 0%, #ffe6c4 45%, #eaf2ff 100%)',
              }}
            />
            <div className="row wrap" style={{ gap: 6, marginTop: 12 }}>
              {[[2400, 'Candle'], [2700, 'Warm'], [3000, 'Gallery'], [4500, 'Daylight'], [6000, 'Studio']].map(([k, lbl]) => (
                <button key={k} className={`chip ${kelvin === k ? 'active' : ''}`} style={{ height: 26, fontSize: 11 }} onClick={() => setKelvin(k)}>
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div className="divider" />

          <div className="stack" style={{ gap: 10 }}>
            <span className="field-label">Active Artificial Fixtures</span>
            {[
              ['pendant', 'Washi Sphere Pendant (2700K)'],
              ['cove', 'Concealed Ceiling Cove Wash'],
              ['sconce', 'Fluted Wall Grazing Sconces'],
              ['floorLamp', 'Corner Reading Lamp'],
            ].map(([key, label]) => (
              <label key={key} className="row-between" style={{ fontSize: 13, cursor: 'pointer' }}>
                <span>{label}</span>
                <button
                  type="button"
                  className={`switch ${fixtures[key] ? 'on' : ''}`}
                  onClick={() => setFixtures((f) => ({ ...f, [key]: !f[key] }))}
                />
              </label>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media (max-width: 980px) { .light-split { grid-template-columns: 1fr !important; } }`}</style>
    </AppShell>
  );
}
