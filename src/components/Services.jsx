import { useEffect, useRef } from 'react';
import { STUDIO } from '../data/studio.js';

export default function Services() {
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
      { threshold: 0.14 }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="services-section">
      <div className="wrap">
        <div className="services-top reveal">
          <div>
            <p className="mono section-kicker">Services</p>
            <h2>
              Your space.
              <br />
              Our expertise.
              <br />
              Seamlessly delivered.
            </h2>
          </div>
          <p>
            From the first sketch to the last fitting, one studio carries the
            whole job: the building, the rooms inside it, the paperwork and the
            work on site.
          </p>
        </div>

        <div className="services-grid">
          {STUDIO.services.map((service, i) => (
            <article
              key={service.id}
              className="service-card reveal"
              style={{ transitionDelay: `${i * 75}ms` }}
            >
              <svg viewBox="0 0 64 64" aria-hidden="true">
                <path d={service.path} />
              </svg>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
