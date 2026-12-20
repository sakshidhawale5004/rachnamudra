import React from 'react';
import { MarketingShell } from '../../components/MarketingShell.jsx';
import { Link } from '../../router.jsx';

export function AboutPage() {
  return (
    <MarketingShell>
      <section className="m-section" style={{ paddingBottom: 40 }}>
        <div className="container">
          <div style={{ maxWidth: 760 }}>
            <span className="eyebrow">Our Story</span>
            <h1 className="m-display" style={{ fontSize: 'clamp(36px, 4.5vw, 58px)', marginTop: 12 }}>
              Bridging spatial imagination and architectural truth.
            </h1>
            <p className="m-lead" style={{ fontSize: 17 }}>
              RoomSketch began inside a residential architecture practice frustrated by black-box AI tools that produced pretty rooms nobody could actually build. We created a calm, unified workspace where renders obey floor plans, materials trace back to real suppliers, and clients approve decisions effortlessly.
            </p>
          </div>

          <div className="aspect-16-9" style={{ borderRadius: 24, marginTop: 40, boxShadow: 'var(--shadow-lg)' }}>
            <img src="/generated/material-flatlay.jpg" alt="RoomSketch design philosophy" className="img-cover" />
          </div>

          <div className="grid-3" style={{ marginTop: 48 }}>
            {[
              ['Spatial Integrity First', 'Every visual suggestion respects circulation clearances, glazing geometry, and buildable joinery dimensions.'],
              ['Quiet Interface Craft', 'The software steps back so timber grain, natural light, and client photography stay at the center of attention.'],
              ['Inspiration to Procurement', 'Every sofa, stone slab, and sconce connects cleanly to vendor lead times, swaps, and bill of quantities.'],
            ].map(([title, desc], idx) => (
              <div key={title} className="card card-padded stack" style={{ gap: 10 }}>
                <span className="font-mono text-xs muted">0{idx + 1}</span>
                <h3 style={{ fontSize: 18 }}>{title}</h3>
                <p className="text-sm">{desc}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 56 }}>
            <h2 className="m-h2" style={{ fontSize: 28, marginBottom: 22 }}>Leadership</h2>
            <div className="grid-4">
              {[
                ['Elena Rostova', 'Co-Founder & CEO', 'EL', '#141312'],
                ['Rushikesh Shitole', 'Co-Founder & Chief Architect', 'RS', '#C2653A'],
                ['Nadia Kim', 'VP of Product Design', 'NK', '#2E6651'],
                ['Mateo Paredes', 'Head of Spatial AI', 'MP', '#285B86'],
              ].map(([name, role, ini, bg]) => (
                <div key={name} className="card card-padded stack" style={{ gap: 12 }}>
                  <span className="avatar avatar-lg" style={{ background: bg }}>{ini}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>{name}</div>
                    <div className="text-xs muted">{role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="row" style={{ marginTop: 48, gap: 12 }}>
            <Link to="/app" className="btn btn-primary btn-pill">Try the Workspace</Link>
            <Link to="/contact" className="btn btn-secondary btn-pill">Get in Touch</Link>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
