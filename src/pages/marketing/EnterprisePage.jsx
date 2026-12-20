import React, { useState } from 'react';
import { MarketingShell } from '../../components/MarketingShell.jsx';
import { GoldRuleLabel } from '../../components/BrandMotifs.jsx';
import { Icon } from '../../components/Icons.jsx';
import { Link } from '../../router.jsx';
import { STUDIO } from '../../data/studio.js';

export function EnterprisePage() {
  const [sqft, setSqft] = useState(2400);
  const monthsEst = Math.max(4, Math.round(sqft / 320));
  const stages = [
    ['01', 'Site Survey & Brief', 'Laser site measurements, soil/structure context, budget target & Vastu zoning.'],
    ['02', 'Concept & 3D Views', 'Massing, elevations, room-by-room interiors & material sample boards.'],
    ['03', 'Working & RCC Drawings', 'Complete structural, electrical, plumbing & joinery GFC sheets.'],
    ['04', 'Site Execution & QA', 'Daily supervision by our civil team, milestone checks & material sign-offs.'],
    ['05', 'Final Handover', 'Deep-clean snag walkthrough, as-built drawings & turnkey key delivery.'],
  ];

  return (
    <MarketingShell>
      <section className="m-section" style={{ paddingBottom: 40 }}>
        <div className="container">
          <div className="grid-2" style={{ gap: 48, alignItems: 'center' }}>
            <div>
              <GoldRuleLabel size={11} color="#9A3208">Turnkey Execution</GoldRuleLabel>
              <h1 className="rm-chapter-title" style={{ marginTop: 12, color: '#141210' }}>
                DESIGN &amp; BUILD <span style={{ color: '#9A3208' }}>UNDER ONE NAME.</span>
              </h1>
              <p className="m-lead">
                Our civil and execution teams build exactly what Rachnamudra draws — backed by M.Tech Structural supervision, transparent BOQ pricing, and clean milestone handovers.
              </p>
              <div className="row wrap" style={{ marginTop: 26, gap: 10 }}>
                <a
                  href={`https://wa.me/${STUDIO.whatsappNumber}?text=${encodeURIComponent('Hello Rachnamudra, I want to schedule a site visit for turnkey execution.')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-accent btn-lg btn-pill"
                >
                  Schedule Site Visit
                </a>
                <Link to="/app/projects" className="btn btn-secondary btn-lg btn-pill">View Active Sites</Link>
              </div>
            </div>
            <div className="aspect-16-10" style={{ borderRadius: 24, boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border-subtle)' }}>
              <img src="/generated/style-midcentury.jpg" alt="Completed turnkey interior lounge" className="img-cover" />
            </div>
          </div>

          <div className="grid-3" style={{ marginTop: 52, gap: 16 }}>
            {stages.map(([num, title, desc]) => (
              <div key={num} className="card card-padded stack" style={{ gap: 8, borderTop: '3px solid #EFA724' }}>
                <span className="font-mono text-xs" style={{ color: '#9A3208', fontWeight: 700 }}>{num}</span>
                <h3 style={{ fontSize: 17 }}>{title}</h3>
                <p className="text-xs">{desc}</p>
              </div>
            ))}
          </div>

          <div
            className="card-dark"
            style={{
              marginTop: 48,
              padding: 36,
              borderRadius: 24,
              background: 'linear-gradient(145deg, #9A3208 0%, #551304 100%)',
              border: '1px solid rgba(239,167,36,0.35)',
            }}
          >
            <div className="grid-2" style={{ gap: 40, alignItems: 'center' }}>
              <div>
                <GoldRuleLabel size={11} color="#F4C185">Timeline Estimator</GoldRuleLabel>
                <h2 className="m-h2" style={{ fontSize: 30, marginTop: 10, color: '#fff' }}>Estimate your turnkey build duration.</h2>
                <p className="text-sm" style={{ marginTop: 8, color: 'rgba(255,255,255,0.82)' }}>Indicative duration from approved GFC drawings to finished key handover.</p>
                <div style={{ marginTop: 22 }}>
                  <div className="row-between" style={{ marginBottom: 8 }}>
                    <span>Built-up area</span>
                    <strong className="tabular">{sqft.toLocaleString()} sq ft</strong>
                  </div>
                  <input type="range" min={800} max={8000} step={200} value={sqft} onChange={(e) => setSqft(Number(e.target.value))} className="range" />
                </div>
              </div>
              <div className="grid-2" style={{ gap: 14 }}>
                <div style={{ padding: 20, borderRadius: 16, background: 'rgba(255,255,255,0.1)' }}>
                  <div className="text-xs" style={{ opacity: 0.78 }}>Design &amp; GFC</div>
                  <div className="kpi-value tabular" style={{ color: '#fff', marginTop: 6 }}>4–6 wks</div>
                </div>
                <div style={{ padding: 20, borderRadius: 16, background: 'rgba(239,167,36,0.22)', border: '1px solid rgba(239,167,36,0.45)' }}>
                  <div className="text-xs" style={{ opacity: 0.9 }}>Est. Execution</div>
                  <div className="kpi-value tabular" style={{ color: '#fff', marginTop: 6 }}>{monthsEst}–{monthsEst + 2} mo</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
