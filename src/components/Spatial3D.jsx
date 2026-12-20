import React, { useRef, useState } from 'react';

/* Interactive cursor-tracking 3D tilt wrapper with specular sheen */
export function TiltCard3D({ children, className = '', style, intensity = 7 }) {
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
    el.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(6px)`;
    if (sheenRef.current) {
      sheenRef.current.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(244,193,133,0.22), transparent 58%)`;
    }
  };

  const onLeave = () => {
    if (ref.current) {
      ref.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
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

/* Interactive Drag-to-Orbit 3D Isometric Architectural Pavilion Model */
export function IsometricPavilion3D({ dark = false }) {
  const [rot, setRot] = useState({ x: 58, z: -38 });
  const [exploded, setExploded] = useState(false);
  const [mode, setMode] = useState('iso'); // 'iso' | 'plan' | 'elev'
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0, rx: 58, rz: -38 });

  const applyMode = (next) => {
    setMode(next);
    if (next === 'iso') {
      setRot({ x: 58, z: -38 });
      setExploded(false);
    } else if (next === 'plan') {
      setRot({ x: 4, z: 0 });
      setExploded(false);
    } else if (next === 'elev') {
      setRot({ x: 82, z: -2 });
      setExploded(false);
    } else {
      setRot({ x: 58, z: -38 });
      setExploded(true);
    }
  };

  const onDown = (e) => {
    setDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY, rx: rot.x, rz: rot.z };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onMove = (e) => {
    if (!dragging) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    setRot({
      x: Math.max(4, Math.min(86, dragStart.current.rx - dy * 0.35)),
      z: dragStart.current.rz + dx * 0.45,
    });
  };

  const onUp = () => setDragging(false);

  const zFloor = exploded ? 36 : 12;
  const zCore = exploded ? 84 : 30;
  const zGlass = exploded ? 104 : 38;
  const zRoof = exploded ? 156 : 74;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div
        className="pavilion-scene"
        style={{
          background: dark
            ? 'radial-gradient(circle at 50% 45%, rgba(154,50,8,0.34), rgba(20,12,8,0.94) 72%)'
            : 'radial-gradient(circle at 50% 42%, rgba(239,167,36,0.14), rgba(243,239,233,0.9) 76%)',
          border: dark ? '1px solid rgba(239,167,36,0.28)' : '1px solid var(--border-subtle)',
        }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        aria-label="Interactive 3D architectural model — drag to orbit"
      >
        <div
          className={`pavilion-world ${dragging ? 'dragging' : ''}`}
          style={{ transform: `rotateX(${rot.x}deg) rotateZ(${rot.z}deg)` }}
        >
          {/* Base blueprint grid slab */}
          <div className="pv-layer" style={{ transform: 'translateZ(0px)' }}>
            <div className="pv-slab pv-base-grid" />
          </div>

          {/* Warm oak floor deck */}
          <div className="pv-layer" style={{ transform: `translateZ(${zFloor}px)` }}>
            <div className="pv-slab pv-floor-oak" />
            <div className="pv-slab pv-courtyard" />
          </div>

          {/* Rust structural core volume */}
          <div className="pv-layer" style={{ transform: `translateZ(${zCore}px)` }}>
            <div className="pv-slab pv-core-rust" />
          </div>

          {/* Glazed living pavilion volume */}
          <div className="pv-layer" style={{ transform: `translateZ(${zGlass}px)` }}>
            <div className="pv-slab pv-glass-box" />
          </div>

          {/* Cantilevered roof plane + timber louvers */}
          <div className="pv-layer" style={{ transform: `translateZ(${zRoof}px)` }}>
            <div className="pv-slab pv-roof-slab">
              {[24, 42, 60, 78, 96, 114, 132].map((top) => (
                <div key={top} className="pv-roof-louver" style={{ top }} />
              ))}
            </div>
          </div>
        </div>

        <span
          style={{
            position: 'absolute',
            top: 12,
            left: 14,
            fontFamily: 'var(--font-mono)',
            fontSize: 10,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: dark ? 'rgba(250,248,245,0.72)' : 'var(--ink-muted)',
            pointerEvents: 'none',
          }}
        >
          Interactive 3D · Drag to Orbit
        </span>
      </div>

      <div className="row wrap" style={{ justifyContent: 'center', gap: 6 }}>
        {[
          ['iso', 'Isometric'],
          ['plan', 'Top Plan'],
          ['elev', 'Elevation'],
          ['exploded', 'Exploded'],
        ].map(([id, label]) => (
          <button
            key={id}
            className={`chip ${mode === id ? 'active' : ''}`}
            style={{ height: 28, fontSize: 11.5 }}
            onClick={() => applyMode(id)}
          >
            {label}
          </button>
        ))}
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
