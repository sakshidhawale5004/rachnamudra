import React from 'react';

export function Sparkline({ data = [], color = '#C2653A', height = 40, width = 140 }) {
  if (!data.length) return null;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const pts = data.map((d, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - 4 - ((d - min) / range) * (height - 8);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const path = `M ${pts.join(' L ')}`;
  const area = `${path} L ${width},${height} L 0,${height} Z`;

  return (
    <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id={`sg-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.22" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#sg-${color.replace('#', '')})`} />
      <path d={path} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function AreaTrendChart({ labels = [], series = [], height = 220 }) {
  const width = 640;
  const padX = 36;
  const padY = 20;
  const max = Math.max(...series.flatMap((s) => s.data), 1);

  return (
    <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`}>
      {[0, 0.25, 0.5, 0.75, 1].map((t) => {
        const y = padY + t * (height - padY * 2 - 18);
        return (
          <g key={t}>
            <line x1={padX} x2={width - 12} y1={y} y2={y} stroke="#ECE9E2" strokeDasharray={t === 1 ? '' : '3 3'} />
            <text x={padX - 8} y={y + 4} textAnchor="end" fontSize="10" fill="#8B857B">
              {Math.round((1 - t) * max)}
            </text>
          </g>
        );
      })}
      {series.map((s) => {
        const stepX = (width - padX - 18) / Math.max(1, s.data.length - 1);
        const pts = s.data.map((v, i) => {
          const x = padX + i * stepX;
          const y = padY + (1 - v / max) * (height - padY * 2 - 18);
          return [x, y];
        });
        const d = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
        const area = `${d} L ${pts[pts.length - 1][0]} ${height - padY - 18} L ${pts[0][0]} ${height - padY - 18} Z`;
        return (
          <g key={s.name}>
            {s.fill && <path d={area} fill={s.color} opacity="0.1" />}
            <path d={d} fill="none" stroke={s.color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            {pts.map(([x, y], idx) => (
              <circle key={idx} cx={x} cy={y} r="3" fill="#fff" stroke={s.color} strokeWidth="2" />
            ))}
          </g>
        );
      })}
      {labels.map((l, i) => {
        const stepX = (width - padX - 18) / Math.max(1, labels.length - 1);
        return (
          <text key={l} x={padX + i * stepX} y={height - 4} textAnchor="middle" fontSize="10.5" fill="#8B857B">
            {l}
          </text>
        );
      })}
    </svg>
  );
}

export function DonutChart({ segments = [], size = 160, stroke = 20, centerLabel, centerValue }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const total = segments.reduce((a, b) => a + b.value, 0) || 1;
  let offset = 0;

  return (
    <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#F0EEE9" strokeWidth={stroke} />
        {segments.map((seg) => {
          const dash = (seg.value / total) * circ;
          const el = (
            <circle
              key={seg.label}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={seg.color}
              strokeWidth={stroke}
              strokeDasharray={`${dash} ${circ - dash}`}
              strokeDashoffset={-offset}
              strokeLinecap="butt"
            />
          );
          offset += dash;
          return el;
        })}
      </svg>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 700, fontFamily: 'var(--font-display)' }} className="tabular">
          {centerValue}
        </div>
        <div style={{ fontSize: 11, color: 'var(--ink-muted)' }}>{centerLabel}</div>
      </div>
    </div>
  );
}

export function BarChart({ items = [], maxVal, color = '#141312' }) {
  const max = maxVal || Math.max(...items.map((i) => i.value), 1);
  return (
    <div className="stack" style={{ gap: 12 }}>
      {items.map((item) => (
        <div key={item.label} className="stack-sm" style={{ gap: 5 }}>
          <div className="row-between" style={{ fontSize: 12.5 }}>
            <span style={{ fontWeight: 500 }}>{item.label}</span>
            <span className="tabular muted">{item.display || item.value}</span>
          </div>
          <div className="progress" style={{ height: 8 }}>
            <div
              className="progress-fill"
              style={{
                width: `${Math.min(100, (item.value / max) * 100)}%`,
                background: item.color || color,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
