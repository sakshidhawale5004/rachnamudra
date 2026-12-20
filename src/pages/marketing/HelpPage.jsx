import React, { useState } from 'react';
import { MarketingShell } from '../../components/MarketingShell.jsx';
import { PageHero } from '../../components/PageHero.jsx';
import { Icon } from '../../components/Icons.jsx';
import { Link } from '../../router.jsx';

const GUIDES = [
  ['folder', 'Selected Works Monograph', 'Browse completed residences, courtyard villas, hospitality halls, and bespoke interiors.', '/work'],
  ['floorplan', 'Plans & Structural Drawings', 'Review GFC drafting standards, Vastu zoning, RCC detailing, and 3D massing studies.', '/drawings'],
  ['sun', 'Light & Atmosphere Lab', 'Test solar time from dawn to blue hour and 2700K indirect cove grazing.', '/lighting'],
  ['palette', 'Materiality & Finishes', 'Explore travertine, concrete, walnut, terracotta jaali, limewash plaster, and brass.', '/materials'],
];

const FAQS = [
  ['How does Rachnamudra handle design and construction together?', 'Every project is led under one studio from plot survey and RCC structural engineering through bespoke interior joinery and turnkey handover — eliminating friction between separate consultants and contractors.'],
  ['Do you work only on turnkey projects or also design-only consultancy?', 'Both. You can engage Rachnamudra for Planning & Vastu, Interior Design, Architecture + Structure (GFC drawings), or end-to-end Turnkey Build.'],
  ['How are project fees structured?', 'Fees scale transparently with built-up area and scope. Visit Packages & Fees for an indicative INR estimate based on your plot or apartment size.'],
  ['How can we start a conversation about our site?', 'Send your plot dimensions, location, and approximate timeline via the Contact page or directly on WhatsApp (+91 96238 16826) to schedule an initial consultation with Er. Rushikesh Pandurang Shitole.'],
];

export function HelpPage() {
  const [query, setQuery] = useState('');
  const [openFaq, setOpenFaq] = useState(0);
  const filtered = GUIDES.filter(
    (g) => !query || g[1].toLowerCase().includes(query.toLowerCase()) || g[2].toLowerCase().includes(query.toLowerCase())
  );

  return (
    <MarketingShell>
      <PageHero
        variant="spotlight"
        crumb="Client Guide & FAQ"
        kicker="How We Work"
        title="How can we guide"
        accentWord="your project?"
        subtitle="Explore our built portfolio, drafting deliverables, material process, and answers to common questions before starting a site."
        actions={
          <div className="input-with-icon" style={{ width: 'min(480px, 88vw)' }}>
            <Icon name="search" size={16} />
            <input
              className="input"
              style={{ height: 48, borderRadius: 99, paddingLeft: 42, background: '#fff' }}
              placeholder="Search guides, drawings, materials..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        }
      />
      <section className="mono-section-tight mono-section-ivory">
        <div className="container">
          <div className="grid-2" style={{ gap: 18 }}>
            {filtered.map(([icon, title, desc, to]) => (
              <Link key={title} to={to} className="card card-padded card-interactive row" style={{ alignItems: 'flex-start', gap: 16 }}>
                <div className="m-dropdown-icon" style={{ width: 42, height: 42, background: 'var(--accent-soft)', color: 'var(--brand-rust)' }}>
                  <Icon name={icon} size={19} />
                </div>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 23, fontWeight: 400 }}>{title}</h3>
                  <p className="text-sm" style={{ marginTop: 4 }}>{desc}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="card card-padded" style={{ marginTop: 36, padding: '10px 28px' }}>
            {FAQS.map(([q, a], idx) => (
              <div key={q} className="accordion-item" style={idx === FAQS.length - 1 ? { borderBottom: 'none' } : undefined}>
                <button className="accordion-trigger" onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}>
                  <span style={{ fontFamily: 'var(--font-serif)', fontSize: 21, fontWeight: 400 }}>{q}</span>
                  <Icon name={openFaq === idx ? 'minus' : 'plus'} size={16} />
                </button>
                {openFaq === idx && <div className="accordion-body">{a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
