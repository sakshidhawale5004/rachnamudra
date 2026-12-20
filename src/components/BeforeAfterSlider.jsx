import React, { useRef, useState, useCallback } from 'react';
import { Icon } from './Icons.jsx';

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel = 'Before',
  afterLabel = 'AI Redesign',
  initial = 48,
  aspectRatio = '16 / 10',
  className = '',
  style,
}) {
  const [pos, setPos] = useState(initial);
  const draggingRef = useRef(false);
  const wrapRef = useRef(null);

  const updateFromClientX = useCallback((clientX) => {
    if (!wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(4, Math.min(96, pct)));
  }, []);

  const onPointerDown = (e) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const onPointerUp = () => {
    draggingRef.current = false;
  };

  return (
    <div
      ref={wrapRef}
      className={`ba-wrap ${className}`}
      style={{ aspectRatio, ...style }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      role="slider"
      aria-label="Before and after comparison"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pos)}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') setPos((p) => Math.max(4, p - 4));
        if (e.key === 'ArrowRight') setPos((p) => Math.min(96, p + 4));
      }}
    >
      <img src={afterSrc} alt={afterLabel} className="ba-img" draggable={false} />
      <div className="ba-before-layer" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={beforeSrc} alt={beforeLabel} className="ba-img" draggable={false} />
      </div>

      <span className="ba-label" style={{ left: 16 }}>
        {beforeLabel}
      </span>
      <span className="ba-label" style={{ right: 16, borderColor: 'rgba(200, 162, 103, 0.55)', color: '#E8CFA3' }}>
        {afterLabel}
      </span>

      <div className="ba-handle" style={{ left: `${pos}%` }}>
        <div className="ba-knob">
          <Icon name="compare" size={18} strokeWidth={1.8} />
        </div>
      </div>
    </div>
  );
}
