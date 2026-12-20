import React, { useState } from 'react';
import { MarketingShell } from '../../components/MarketingShell.jsx';
import { PageHero } from '../../components/PageHero.jsx';
import { Link } from '../../router.jsx';
import { Icon } from '../../components/Icons.jsx';
import { LIGHTING_SCENES } from '../../data/portfolioData.js';

export function LightingStudyPage() {
  const [scene, setScene] = useState(LIGHTING_SCENES[0]);
  const [hour, setHour] = useState(19);
  const [kelvin, setKelvin] = useState(2700);
  const [coveOn, setCoveOn] = useState(true);

  const formatTime = (h) => {
    const whole = Math.floor(h);
    const suffix = whole >= 12 ? 'PM' : 'AM';
    const hr12 = whole % 12 === 0 ? 12 : whole % 12;
    return `${hr12}:00 ${suffix}`;
  };

  const dayBrightness =
    hour < 8 ? 0.78 + (hour - 6) * 0.1 : hour <= 16 ? 1.04 : hour <= 19 ? 1.0 - (hour - 16) * 0.08 : Math.max(0.5, 0.76 - (hour - 19) * 0.06);
  const warmth = Math.max(0, Math.min(0.45, (4800 - kelvin) / 5500));
  const tintOverlay =
    kelvin < 3500
      ? `rgba(255, 178, 98, ${0.08 + warmth * 0.5})`
      : `rgba(176, 212, 255, ${(kelvin - 3500) / 14000})`;

  return (
    <MarketingShell>
      <PageHero
        variant="mahogany"
        crumb="Light & Atmosphere"
        kicker="Solar & Kelvin Study"
        title="Sculpting space with"
        accentWord="warm light."
        subtitle="Experience how Rachnamudra pairs natural sun-path apertures with concealed 2700K architectural cove grazing from dawn through blue hour."
        image="/portfolio/terrace-lounge-dusk.jpg"
        actions={
          <Link to="/work" className="btn btn-gold btn-lg btn-pill">
            Explore Built Works <Icon name="arrowRight" size={15} />
          </Link>
        }
      />

      <section className="mono-section-tight mono-section-ivory">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.8fr) minmax(290px, 1fr)', gap: 28, alignItems: 'start' }} className="light-split">
            <div className="card" style={{ padding: 14, background: '#161412', borderColor: 'rgba(200,162,103,0.22)' }}>
              <div className="row-between wrap" style={{ padding: '4px 6px 14px', gap: 10 }}>
                <div className="row wrap" style={{ gap: 6 }}>
                  {LIGHTING_SCENES.map((s) => (
                    <button
                      key={s.id}
                      className={`pavilion-chip ${scene.id === s.id ? 'active' : ''}`}
                      onClick={() => setScene(s)}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-xs" style={{ color: '#E8CFA3', letterSpacing: '0.16em' }}>
                  {formatTime(hour)} · {kelvin}K
                </span>
              </div>

              <div style={{ position: 'relative', aspectRatio: '16 / 9.5', borderRadius: 10, overflow: 'hidden', background: '#0e0c0a' }}>
                <img
                  src={scene.image}
                  alt={scene.label}
                  className="img-cover"
                  style={{
                    filter: `brightness(${(dayBrightness + (coveOn ? 0.08 : 0)).toFixed(2)}) contrast(${hour >= 19 ? 1.1 : 1.02}) saturate(${kelvin < 3200 ? 1.1 : 0.94})`,
                    transition: 'filter 240ms ease-out',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: tintOverlay,
                    mixBlendMode: 'soft-light',
                    pointerEvents: 'none',
                    transition: 'background 240ms ease-out',
                  }}
                />
                {coveOn && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: '32%',
                      background: `radial-gradient(ellipse at 50% 0%, rgba(255, 200, 128, ${hour >= 17 ? 0.34 : 0.14}), transparent 70%)`,
                      pointerEvents: 'none',
                    }}
                  />
                )}
              </div>
              <p className="text-xs" style={{ color: 'rgba(246,243,238,0.72)', padding: '12px 6px 4px', lineHeight: 1.55 }}>
                {scene.note}
              </p>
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
                <input type="range" min={2400} max={6000} step={100} value={kelvin} onChange={(e) => setKelvin(Number(e.target.value))} className="range" />
                <div style={{ height: 6, borderRadius: 99, marginTop: 10, background: 'linear-gradient(90deg, #ffad5c 0%, #ffe6c4 45%, #eaf2ff 100%)' }} />
                <div className="row wrap" style={{ gap: 6, marginTop: 12 }}>
                  {[[2400, 'Candle'], [2700, '2700K Warm'], [3000, 'Gallery'], [4500, 'Daylight'], [6000, 'Crisp']].map(([k, lbl]) => (
                    <button key={k} className={`chip ${kelvin === k ? 'active' : ''}`} style={{ height: 27, fontSize: 11 }} onClick={() => setKelvin(k)}>
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>

              <div className="divider" />

              <label className="row-between" style={{ fontSize: 13.5, cursor: 'pointer' }}>
                <span>Concealed Ceiling Cove Wash</span>
                <button type="button" className={`switch ${coveOn ? 'on' : ''}`} onClick={() => setCoveOn((v) => !v)} />
              </label>

              <Link to="/contact" className="btn btn-primary btn-pill" style={{ width: '100%' }}>
                Plan Lighting for Your Site
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 980px) {
          .light-split {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </MarketingShell>
  );
}
