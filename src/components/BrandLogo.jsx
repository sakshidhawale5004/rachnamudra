import React from 'react';

export function BrandLogo({ inverse = false, showText = true, showTagline = false, size = 34 }) {
  const markColor = inverse ? '#F4C185' : '#9A3208';
  const titleColor = inverse ? '#FAF8F5' : '#9A3208';
  const subColor = inverse ? 'rgba(250,248,245,0.82)' : '#141210';

  return (
    <span
      className="brand-logo"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: showTagline ? 12 : 10,
        flexShrink: 0,
      }}
    >
      <svg
        width={size}
        height={Math.round(size * 0.945)}
        viewBox="0 0 405 383"
        aria-hidden="true"
        focusable="false"
        style={{ flexShrink: 0 }}
      >
        <path
          fill={markColor}
          d="M0 0h145v55H57v328H0zM232 0h173v383h-57V55H232zM115 103h55v120h63V103h57v175H115zM115 331h175v52H115z"
        />
      </svg>
      {showText && (
        <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.02 }}>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: showTagline ? 17 : 15,
              letterSpacing: '0.03em',
              color: titleColor,
              textTransform: 'uppercase',
            }}
          >
            RACHNAMUDRA
          </span>
          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 600,
              fontSize: showTagline ? 9.5 : 8.5,
              letterSpacing: '0.18em',
              color: subColor,
              marginTop: 2,
              textTransform: 'uppercase',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
            }}
          >
            {showTagline && <span style={{ width: 12, height: 1.5, background: '#EFA724', display: 'inline-block' }} />}
            {showTagline ? 'DESIGN & BUILD' : 'ARCHITECTURAL'}
            {showTagline && <span style={{ width: 12, height: 1.5, background: '#EFA724', display: 'inline-block' }} />}
          </span>
        </span>
      )}
    </span>
  );
}
