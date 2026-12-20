import React from 'react';

export function BrandLogo({ inverse = false, showText = true, size = 30 }) {
  return (
    <span className="brand-logo" style={{ color: inverse ? '#f6f5f2' : '#141312' }}>
      <span
        className={`brand-mark ${inverse ? 'inverse' : ''}`}
        style={{ width: size, height: size, borderRadius: Math.round(size * 0.28) }}
      >
        <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24" fill="none">
          <path
            d="M3.5 9.5L12 4l8.5 5.5V20h-17V9.5z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M9 20v-6.5h6V20"
            stroke={inverse ? '#c2653a' : '#e08357'}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M12 4v6" stroke="currentColor" strokeWidth="1.6" opacity="0.45" />
        </svg>
      </span>
      {showText && (
        <span style={{ display: 'inline-flex', alignItems: 'baseline', gap: 1 }}>
          <span>Room</span>
          <span style={{ fontWeight: 500, color: inverse ? 'rgba(246,245,242,0.72)' : '#58544e' }}>
            Sketch
          </span>
        </span>
      )}
    </span>
  );
}
