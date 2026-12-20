import { useEffect, useRef } from 'react';
import BrandMark from './BrandMark.jsx';
import { STUDIO } from '../data/studio.js';

export default function Studio() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    const nodes = root.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  return (
    <section id="studio" ref={sectionRef} className="studio-section">
      <div className="wrap studio-grid">
        <div className="studio-emblem-card reveal">
          <BrandMark />
          <span className="mono studio-emblem-label">
            Architectural · Design &amp; Build
          </span>
        </div>

        <div className="studio-content reveal" style={{ transitionDelay: '90ms' }}>
          <p className="mono section-kicker">Studio</p>
          <h2>
            A new name.
            <br />
            <em>A new chapter.</em>
          </h2>
          <p className="studio-lead">
            Rachnamudra Architectural Design &amp; Build brings architecture,
            interiors, planning and site execution into one studio. The same
            team draws, engineers and builds each project, so the space you
            approve on paper is the space you walk into.
          </p>

          <div className="studio-credentials">
            <div>
              <strong>{STUDIO.leadName}</strong>
              <span className="mono">{STUDIO.credentials}</span>
            </div>
            <a
              className="mono"
              href={STUDIO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {STUDIO.instagramHandle} ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
