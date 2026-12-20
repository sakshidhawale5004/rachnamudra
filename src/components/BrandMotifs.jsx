import React from 'react';

/* Delicate gold sweeping architectural contour arcs mirroring the 3 Rachnamudra posters */
export function ContourLines({ position = 'top-right', color = '#EFA724', opacity = 0.28, style }) {
  const posStyle =
    position === 'top-right'
      ? { top: -40, right: -60 }
      : position === 'bottom-left'
      ? { bottom: -50, left: -70, transform: 'rotate(180deg)' }
      : position === 'bottom-right'
      ? { bottom: -40, right: -60, transform: 'rotate(90deg)' }
      : { top: -40, left: -60, transform: 'rotate(-90deg)' };

  return (
    <svg
      width="420"
      height="320"
      viewBox="0 0 420 320"
      fill="none"
      aria-hidden="true"
      style={{
        position: 'absolute',
        pointerEvents: 'none',
        zIndex: 0,
        opacity,
        ...posStyle,
        ...style,
      }}
    >
      {Array.from({ length: 12 }).map((_, i) => {
        const s = i * 16;
        return (
          <path
            key={i}
            d={`M ${-20 + s * 0.4} ${340 - s * 0.15} C ${90 + s * 0.5} ${120 + s * 0.4}, ${240 + s * 0.2} ${180 - s * 0.5}, ${440} ${-20 + s}`}
            stroke={color}
            strokeWidth="1"
          />
        );
      })}
    </svg>
  );
}

/* Gold-flanked architectural sub-label: "— DESIGN & BUILD —", "— B.E. CIVIL —" */
export function GoldRuleLabel({ children, color = '#141210', ruleColor = '#EFA724', size = 12, style }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        fontFamily: 'var(--font-body)',
        fontWeight: 600,
        fontSize: size,
        letterSpacing: '0.16em',
        textTransform: 'uppercase',
        color,
        ...style,
      }}
    >
      <span style={{ width: 22, height: 2, background: ruleColor, borderRadius: 2, display: 'inline-block' }} />
      <span>{children}</span>
      <span style={{ width: 22, height: 2, background: ruleColor, borderRadius: 2, display: 'inline-block' }} />
    </span>
  );
}

/* Crisp L-shaped poster badge mark (centered white rounded card from Poster 3) */
export function PosterMonogramLockup({ size = 86, showSub = true }) {
  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 10 }}>
      <svg width={size} height={Math.round(size * 0.945)} viewBox="0 0 405 383" aria-hidden="true">
        <path
          fill="#9A3208"
          d="M0 0h145v55H57v328H0zM232 0h173v383h-57V55H232zM115 103h55v120h63V103h57v175H115zM115 331h175v52H115z"
        />
      </svg>
      {showSub && (
        <>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: Math.max(15, Math.round(size * 0.24)),
              letterSpacing: '0.04em',
              color: '#9A3208',
              lineHeight: 1.05,
            }}
          >
            RACHNAMUDRA
          </div>
          <div
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 600,
              fontSize: Math.max(10, Math.round(size * 0.13)),
              letterSpacing: '0.18em',
              color: '#141210',
              marginTop: -6,
            }}
          >
            ARCHITECTURAL
          </div>
          <GoldRuleLabel size={Math.max(8.5, Math.round(size * 0.105))} style={{ marginTop: -4 }}>
            DESIGN &amp; BUILD
          </GoldRuleLabel>
        </>
      )}
    </div>
  );
}
