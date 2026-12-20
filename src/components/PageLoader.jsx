import React, { useEffect, useState } from 'react';
import { GoldRuleLabel } from './BrandMotifs.jsx';

export function PageLoader() {
  const [initialSkip] = useState(
    () => typeof window !== 'undefined' && window.sessionStorage?.getItem('rm_intro_seen') === '1'
  );

  const [pct, setPct] = useState(initialSkip ? 100 : 0);
  const [leaving, setLeaving] = useState(initialSkip);
  const [gone, setGone] = useState(initialSkip);

  useEffect(() => {
    if (initialSkip) return;
    let cancelled = false;
    const start = performance.now();
    const duration = 820;
    let raf = 0;
    let t1 = 0;
    let t2 = 0;

    const finish = () => {
      if (cancelled) return;
      try {
        window.sessionStorage?.setItem('rm_intro_seen', '1');
      } catch {
        // ignore storage restrictions
      }
      setPct(100);
      t1 = window.setTimeout(() => {
        if (!cancelled) setLeaving(true);
      }, 90);
      t2 = window.setTimeout(() => {
        if (!cancelled) setGone(true);
      }, 960);
    };

    const tick = (now) => {
      if (cancelled) return;
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 3);

      if (ratio < 1) {
        setPct(Math.round(eased * 100));
        raf = requestAnimationFrame(tick);
      } else {
        finish();
      }
    };

    raf = requestAnimationFrame(tick);
    // Hard safety net in case rAF is throttled in background tabs
    const safety = window.setTimeout(finish, 1800);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(safety);
    };
  }, [initialSkip]);

  if (gone) return null;

  return (
    <div
      className={`rm-loader ${leaving ? 'leaving' : ''}`}
      role="status"
      aria-label="Loading Rachnamudra"
      onClick={() => {
        setLeaving(true);
        window.setTimeout(() => setGone(true), 600);
      }}
    >
      <div className="rm-loader-frame">
        <svg className="rm-loader-mark" viewBox="0 0 405 383" aria-hidden="true">
          <path d="M0 0h145v55H57v328H0zM232 0h173v383h-57V55H232zM115 103h55v120h63V103h57v175H115zM115 331h175v52H115z" />
        </svg>
      </div>

      <div
        style={{
          marginTop: 30,
          fontFamily: 'var(--font-body)',
          fontWeight: 300,
          fontSize: 18,
          letterSpacing: '0.32em',
          color: '#fdfcfa',
          textAlign: 'center',
          textTransform: 'uppercase',
        }}
      >
        Rachnamudra
      </div>

      <div style={{ marginTop: 10 }}>
        <GoldRuleLabel size={9} color="rgba(246,243,238,0.62)" ruleColor="#C8A267">
          Architectural Design &amp; Build
        </GoldRuleLabel>
      </div>

      <div className="rm-loader-bar">
        <div className="rm-loader-fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="rm-loader-meta">
        <span>Entering Monograph</span>
        <span className="tabular">{String(pct).padStart(3, '0')}%</span>
      </div>
    </div>
  );
}
