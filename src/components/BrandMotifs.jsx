import React from 'react';

/* Delicate champagne-bronze sweeping architectural contour arcs */
export function ContourLines({ position = 'top-right', color = '#C8A267', opacity = 0.2, style }) {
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
      {Array.from({ length: 11 }).map((_, i) => {
        const s = i * 18;
        return (
          <path
            key={i}
            d={`M ${-20 + s * 0.4} ${340 - s * 0.15} C ${90 + s * 0.5} ${120 + s * 0.4}, ${240 + s * 0.2} ${180 - s * 0.5}, 440 ${-20 + s}`}
            stroke={color}
            strokeWidth="0.75"
          />
        );
      })}
    </svg>
  );
}

/* Hairline bronze-flanked architectural label */
export function GoldRuleLabel({ children, color = '#514A43', ruleColor = '#C8A267', size = 10, style }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 11,
        fontFamily: 'var(--font-mono)',
        fontWeight: 500,
        fontSize: size,
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        color,
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      <span style={{ width: 20, height: 1, background: ruleColor, display: 'inline-block', opacity: 0.85 }} />
      <span>{children}</span>
      <span style={{ width: 20, height: 1, background: ruleColor, display: 'inline-block', opacity: 0.85 }} />
    </span>
  );
}

/* Refined Architectural Monogram Lockup */
export function PosterMonogramLockup({ size = 76, showSub = true, inverse = false }) {
  const markColor = inverse ? '#E8CFA3' : '#8A3A1B';
  const titleColor = inverse ? '#FDFCFA' : '#141210';
  const subColor = inverse ? 'rgba(246,243,238,0.68)' : '#514A43';

  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 12 }}>
      <svg width={size} height={Math.round(size * 0.945)} viewBox="0 0 405 383" aria-hidden="true">
        <path
          fill={markColor}
          d="M0 0h145v55H57v328H0zM232 0h173v383h-57V55H232zM115 103h55v120h63V103h57v175H115zM115 331h175v52H115z"
        />
      </svg>
      {showSub && (
        <>
          <div
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 400,
              fontSize: Math.max(14, Math.round(size * 0.22)),
              letterSpacing: '0.26em',
              color: titleColor,
              lineHeight: 1.1,
              textTransform: 'uppercase',
            }}
          >
            Rachnamudra
          </div>
          <GoldRuleLabel
            size={Math.max(8.5, Math.round(size * 0.105))}
            color={subColor}
            ruleColor="#C8A267"
            style={{ marginTop: -4 }}
          >
            Design &amp; Build
          </GoldRuleLabel>
        </>
      )}
    </div>
  );
}
