import React, { useEffect, useState } from 'react';
import { GoldRuleLabel } from './BrandMotifs.jsx';

export function PageLoader() {
  const [pct, setPct] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1150;
    let raf = 0;

    const tick = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setPct(Math.round(eased * 100));

      if (ratio < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setLeaving(true), 120);
        setTimeout(() => setGone(true), 960);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (gone) return null;

  return (
    <div className={`rm-loader ${leaving ? 'leaving' : ''}`} role="status" aria-label="Loading Rachnamudra">
      <div className="rm-loader-rings">
        <span className="rm-loader-ring" />
        <span className="rm-loader-ring" />
        <svg className="rm-loader-mark" viewBox="0 0 405 383" aria-hidden="true">
          <path d="M0 0h145v55H57v328H0zM232 0h173v383h-57V55H232zM115 103h55v120h63V103h57v175H115zM115 331h175v52H115z" />
        </svg>
      </div>

      <div
        style={{
          marginTop: 22,
          fontFamily: 'var(--font-display)',
          fontWeight: 800,
          fontSize: 19,
          letterSpacing: '0.24em',
          color: '#faf8f5',
          textAlign: 'center',
        }}
      >
        RACHNAMUDRA
      </div>

      <div style={{ marginTop: 8 }}>
        <GoldRuleLabel size={9.5} color="rgba(250,248,245,0.78)" ruleColor="#EFA724">
          DESIGN &amp; BUILD
        </GoldRuleLabel>
      </div>

      <div className="rm-loader-bar">
        <div className="rm-loader-fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="rm-loader-meta">
        <span>Preparing Studio</span>
        <span className="tabular">{String(pct).padStart(3, '0')}%</span>
      </div>
    </div>
  );
}
