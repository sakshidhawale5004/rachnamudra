import React from 'react';

export function BrandLogo({ inverse = false, showText = true, showTagline = false, size = 32 }) {
  const markColor = inverse ? '#E8CFA3' : '#8A3A1B';
  const titleColor = inverse ? '#FDFCFA' : '#141210';
  const subColor = inverse ? 'rgba(246,243,238,0.72)' : 'rgba(20,18,16,0.62)';
  const ruleColor = inverse ? 'rgba(200,162,103,0.78)' : '#C8A267';

  return (
    <span
      className="brand-logo"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: showTagline ? 13 : 10,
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
        <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.05 }}>
          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 500,
              fontSize: showTagline ? 14 : 13,
              letterSpacing: '0.2em',
              color: titleColor,
              textTransform: 'uppercase',
            }}
          >
            Rachnamudra
          </span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontWeight: 400,
              fontSize: showTagline ? 8.5 : 8,
              letterSpacing: '0.2em',
              color: subColor,
              marginTop: 4,
              textTransform: 'uppercase',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            {showTagline && <span style={{ width: 10, height: 1, background: ruleColor, display: 'inline-block' }} />}
            {showTagline ? 'Design & Build' : 'Architectural'}
          </span>
        </span>
      )}
    </span>
  );
}
