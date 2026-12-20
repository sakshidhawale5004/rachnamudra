import React, { useState } from 'react';
import { MarketingShell } from '../../components/MarketingShell.jsx';
import { PageHero } from '../../components/PageHero.jsx';
import { IsometricPavilion3D } from '../../components/Spatial3D.jsx';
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
      <PageHero
        variant="mahogany"
        crumb="Turnkey Execution"
        kicker="Design & Build"
        title="Design & build"
        accentWord="under one name."
        subtitle="Our civil and execution teams build exactly what Rachnamudra draws — backed by M.Tech Structural supervision, transparent BOQ pricing, and clean handovers."
        rightSlot={<IsometricPavilion3D dark />}
        actions={
          <>
            <a
              href={`https://wa.me/${STUDIO.whatsappNumber}?text=${encodeURIComponent('Hello Rachnamudra, I want to schedule a site visit for turnkey execution.')}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-gold btn-lg btn-pill"
            >
              Schedule Site Visit
            </a>
            <Link to="/work" className="btn btn-outline-light btn-lg btn-pill">View Built Works</Link>
          </>
        }
      />
      <section className="m-section" style={{ paddingTop: 48, paddingBottom: 40 }}>
        <div className="container">

          <div className="grid-3" style={{ marginTop: 12, gap: 18 }}>
            {stages.map(([num, title, desc]) => (
              <div key={num} className="card card-padded stack" style={{ gap: 10 }}>
                <span className="font-mono text-xs" style={{ color: 'var(--brand-gold)', letterSpacing: '0.16em' }}>{num}</span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 25, fontWeight: 400 }}>{title}</h3>
                <p className="text-xs" style={{ lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>

          <div
            className="card-dark"
            style={{
              marginTop: 48,
              padding: 40,
              borderRadius: 18,
              background: 'linear-gradient(150deg, #181512 0%, #100e0c 100%)',
              border: '1px solid rgba(200,162,103,0.24)',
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
                <div style={{ padding: 20, borderRadius: 12, background: 'rgba(200,162,103,0.14)', border: '1px solid rgba(200,162,103,0.36)' }}>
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
