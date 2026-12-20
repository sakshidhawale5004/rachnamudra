import React, { useRef, useState } from 'react';

/* Interactive cursor-tracking 3D tilt wrapper with soft champagne sheen */
export function TiltCard3D({ children, className = '', style, intensity = 5 }) {
  const ref = useRef(null);
  const sheenRef = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - y) * intensity * 2;
    const ry = (x - 0.5) * intensity * 2;
    el.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(4px)`;
    if (sheenRef.current) {
      sheenRef.current.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(232,207,163,0.16), transparent 56%)`;
    }
  };

  const onLeave = () => {
    if (ref.current) {
      ref.current.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    }
  };

  return (
    <div
      ref={ref}
      className={`tilt-3d ${className}`}
      style={style}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div ref={sheenRef} className="tilt-3d-sheen" />
      {children}
    </div>
  );
}

/* ==========================================================================
   Photorealistic Courtyard Pavilion Viewer
   Four museum-grade Corona/V-Ray renders (Iso · Plan · Elevation · Exploded)
   with silky crossfade, pointer-tracked 3D parallax sheen, and Dusk/Daylight.
   ========================================================================== */

const PAVILION_VIEWS = [
  {
    id: 'iso',
    label: 'Iso',
    title: 'Isometric Massing Study',
    src: '/portfolio/pavilion-iso.jpg',
    alt: 'Photorealistic isometric architectural render of Rachnamudra courtyard pavilion',
  },
  {
    id: 'plan',
    label: 'Plan',
    title: 'Top-Down Cutaway Plan',
    src: '/portfolio/pavilion-plan.jpg',
    alt: 'Photorealistic top-down floor plan cutaway of courtyard villa',
  },
  {
    id: 'elev',
    label: 'Elevation',
    title: 'Front Dusk Elevation',
    src: '/portfolio/pavilion-elevation.jpg',
    alt: 'Photorealistic front architectural elevation reflected in dark stone pool',
  },
  {
    id: 'exploded',
    label: 'Exploded',
    title: 'Exploded Structural Assembly',
    src: '/portfolio/pavilion-exploded.jpg',
    alt: 'Photorealistic exploded axonometric layers of concrete roof, brick hearth core, and plinth',
  },
];

export function IsometricPavilion3D({ dark = true }) {
  const [mode, setMode] = useState('iso');
  const [atmosphere, setAtmosphere] = useState('dusk');
  const frameRef = useRef(null);
  const sheenRef = useRef(null);

  const active = PAVILION_VIEWS.find((v) => v.id === mode) || PAVILION_VIEWS[0];
  const isDay = atmosphere === 'day';

  const onMove = (e) => {
    const el = frameRef.current;
    if (!el || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - y) * 3.4;
    const ry = (x - 0.5) * 4.2;
    el.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(1.028)`;
    if (sheenRef.current) {
      sheenRef.current.style.opacity = '1';
      sheenRef.current.style.background = `radial-gradient(circle at ${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%, rgba(232,207,163,0.16), transparent 52%)`;
    }
  };

  const onLeave = () => {
    if (frameRef.current) {
      frameRef.current.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale(1.0)';
    }
    if (sheenRef.current) {
      sheenRef.current.style.opacity = '0';
    }
  };

  return (
    <div
      className="pavilion-canvas-shell"
      style={{
        background: '#141210',
        border: dark ? '1px solid rgba(200,162,103,0.24)' : '1px solid rgba(18,16,14,0.14)',
        boxShadow: dark ? '0 32px 72px rgba(0,0,0,0.44)' : 'var(--shadow-lg)',
        cursor: 'default',
        aspectRatio: '16 / 10',
        height: 'auto',
      }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      aria-label="Interactive photorealistic courtyard pavilion study"
    >
      {/* Crossfading photorealistic views */}
      <div
        ref={frameRef}
        style={{
          position: 'absolute',
          inset: 0,
          transition: 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)',
          willChange: 'transform',
        }}
      >
        {PAVILION_VIEWS.map((view) => {
          const isCurrent = view.id === mode;
          return (
            <img
              key={view.id}
              src={view.src}
              alt={view.alt}
              draggable={false}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: isCurrent ? 1 : 0,
                transform: isCurrent ? 'scale(1)' : 'scale(1.035)',
                filter: isDay
                  ? 'brightness(1.18) contrast(0.96) saturate(0.92)'
                  : 'brightness(1.0) contrast(1.03) saturate(1.04)',
                transition: 'opacity 520ms cubic-bezier(0.22, 1, 0.36, 1), transform 700ms cubic-bezier(0.22, 1, 0.36, 1), filter 420ms ease',
                pointerEvents: 'none',
              }}
            />
          );
        })}

        {/* Subtle warm/cool atmosphere wash */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: isDay
              ? 'radial-gradient(circle at 30% 18%, rgba(235,244,255,0.2), transparent 62%)'
              : 'radial-gradient(circle at 52% 48%, rgba(244,196,120,0.08), transparent 60%)',
            pointerEvents: 'none',
            transition: 'background 420ms ease',
          }}
        />
      </div>

      {/* Specular pointer sheen */}
      <div
        ref={sheenRef}
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          opacity: 0,
          transition: 'opacity 320ms ease',
          zIndex: 2,
        }}
      />

      {/* Top & bottom subtle readability scrims */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 3,
          background:
            'linear-gradient(180deg, rgba(14,12,10,0.58) 0%, rgba(14,12,10,0) 24%, rgba(14,12,10,0) 74%, rgba(14,12,10,0.72) 100%)',
        }}
      />

      <div className="pavilion-hud-top" style={{ zIndex: 4, color: 'rgba(232,207,163,0.92)' }}>
        <span>Courtyard Pavilion · {active.title}</span>
        <span>Move Cursor to Tilt</span>
      </div>

      <div className="pavilion-hud-bottom" style={{ zIndex: 4 }}>
        <div className="row wrap" style={{ gap: 6 }}>
          {PAVILION_VIEWS.map((view) => (
            <button
              key={view.id}
              type="button"
              className={`pavilion-chip ${mode === view.id ? 'active' : ''}`}
              onClick={() => setMode(view.id)}
            >
              {view.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          className={`pavilion-chip ${atmosphere === 'dusk' ? 'active' : ''}`}
          onClick={() => setAtmosphere(atmosphere === 'dusk' ? 'day' : 'dusk')}
          aria-label="Toggle daylight or dusk lighting"
        >
          {atmosphere === 'dusk' ? 'Dusk · 2700K' : 'Daylight'}
        </button>
      </div>
    </div>
  );
}

/* Subtle Rotating 3D Brass Contour Rings for hero corners */
export function FloatingRings3D({ style }) {
  return (
    <div className="rings-3d" style={style} aria-hidden="true">
      <span />
      <span />
    </div>
  );
}
