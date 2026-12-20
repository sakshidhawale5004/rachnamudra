import React, { useState, useRef, useEffect } from 'react';
import { BrandLogo } from './BrandLogo.jsx';
import { Icon } from './Icons.jsx';
import { Link, useLocation } from '../router.jsx';
import { useWorkspace } from '../data/workspaceStore.jsx';
import { STUDIO } from '../data/studio.js';

const SERVICES_MENU = [
  { to: '/features', icon: 'building', title: 'Architecture', desc: 'Layouts, elevations & structural design' },
  { to: '/work', icon: 'sparkles', title: 'Interiors', desc: 'Bespoke furniture, joinery & built rooms' },
  { to: '/drawings', icon: 'floorplan', title: 'Plans & Structure', desc: 'Working GFC drawings, RCC & 3D studies' },
  { to: '/enterprise', icon: 'shield', title: 'Turnkey Execution', desc: 'On-site supervision & build delivery' },
  { to: '/lighting', icon: 'sun', title: 'Light & Atmosphere', desc: 'Daylight-to-dusk 2700K calibration' },
];

const EXPLORE_MENU = [
  { to: '/showcase', icon: 'compare', title: 'Before & After', desc: 'Raw shell to finished transformations' },
  { to: '/materials', icon: 'palette', title: 'Materiality & Finishes', desc: 'Travertine, walnut, brass & terracotta' },
  { to: '/templates', icon: 'board', title: 'Spatial Typologies', desc: 'Curated residential layout blueprints' },
  { to: '/blog', icon: 'book', title: 'Design Journal', desc: 'Structural & spatial field essays' },
  { to: '/help', icon: 'help', title: 'Client Guide & FAQ', desc: 'Process from plot survey to handover' },
];

export function MarketingShell({ children, transparentHero = false, headerSolid = true }) {
  const { pathname } = useLocation();
  const { setCmdOpen } = useWorkspace();
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);
  const isOverHero = transparentHero && !headerSolid;

  useEffect(() => {
    const onDocClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpenMenu(null);
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-canvas)' }}>
      <header
        className={`m-nav ${isOverHero ? 'over-hero' : ''}`}
        ref={navRef}
        style={
          isOverHero
            ? undefined
            : {
                position: transparentHero ? 'fixed' : 'sticky',
                top: 0,
                left: 0,
                right: 0,
                boxShadow: '0 1px 0 rgba(18, 16, 14, 0.06)',
              }
        }
      >
        <div className="container m-nav-inner">
          <Link to="/" ariaLabel="Rachnamudra Home">
            <BrandLogo size={32} showTagline inverse={isOverHero} />
          </Link>

          <nav className="m-nav-links" aria-label="Primary navigation">
            <Link to="/work" className={`m-nav-link ${pathname === '/work' || pathname.startsWith('/work/') ? 'active' : ''}`}>
              Selected Works
            </Link>

            <div className="m-dropdown-wrap">
              <button
                className={`m-nav-link ${openMenu === 'services' ? 'active' : ''}`}
                onClick={() => setOpenMenu(openMenu === 'services' ? null : 'services')}
              >
                Disciplines
                <Icon name="chevronDown" size={13} />
              </button>
              {openMenu === 'services' && (
                <div className="m-dropdown">
                  {SERVICES_MENU.map((item) => (
                    <Link key={item.to} to={item.to} className="m-dropdown-item">
                      <span className="m-dropdown-icon" style={{ background: 'var(--accent-soft)', color: 'var(--brand-rust)' }}>
                        <Icon name={item.icon} size={16} />
                      </span>
                      <span>
                        <div style={{ fontWeight: 600, fontSize: 13 }}>{item.title}</div>
                        <div className="text-xs muted" style={{ marginTop: 2 }}>{item.desc}</div>
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="m-dropdown-wrap">
              <button
                className={`m-nav-link ${openMenu === 'explore' ? 'active' : ''}`}
                onClick={() => setOpenMenu(openMenu === 'explore' ? null : 'explore')}
              >
                Archive
                <Icon name="chevronDown" size={13} />
              </button>
              {openMenu === 'explore' && (
                <div className="m-dropdown">
                  {EXPLORE_MENU.map((item) => (
                    <Link key={item.to} to={item.to} className="m-dropdown-item">
                      <span className="m-dropdown-icon">
                        <Icon name={item.icon} size={16} />
                      </span>
                      <span>
                        <div style={{ fontWeight: 600, fontSize: 13 }}>{item.title}</div>
                        <div className="text-xs muted" style={{ marginTop: 2 }}>{item.desc}</div>
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/showcase" className={`m-nav-link ${pathname === '/showcase' ? 'active' : ''}`}>Transformations</Link>
            <Link to="/pricing" className={`m-nav-link ${pathname === '/pricing' ? 'active' : ''}`}>Packages</Link>
            <Link to="/about" className={`m-nav-link ${pathname === '/about' ? 'active' : ''}`}>About</Link>
          </nav>

          <div className="m-nav-actions">
            <button
              className="btn-icon m-nav-desktop-only"
              onClick={() => setCmdOpen(true)}
              title="Search works & pages (Ctrl+K)"
              aria-label="Search site"
            >
              <Icon name="search" size={16} />
            </button>
            <Link
              to="/contact"
              className="btn btn-primary btn-sm btn-pill m-nav-cta"
              style={{ fontWeight: 500, letterSpacing: '0.04em', padding: '0 18px' }}
            >
              Inquire
              <Icon name="arrowRight" size={13} />
            </Link>
            <button className="btn-icon m-nav-mobile-btn" onClick={() => setMobileOpen(true)} aria-label="Open menu">
              <Icon name="menu" size={20} />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-drawer">
          <div className="row-between" style={{ marginBottom: 28, paddingBottom: 16, borderBottom: '1px solid var(--border-subtle)' }}>
            <BrandLogo size={30} showTagline />
            <button className="btn-icon" onClick={() => setMobileOpen(false)} aria-label="Close menu">
              <Icon name="x" size={22} />
            </button>
          </div>
          <div className="stack" style={{ gap: 2 }}>
            {[
              ['/', 'Home'],
              ['/work', 'Selected Works'],
              ['/showcase', 'Before & After'],
              ['/drawings', 'Plans & Structural Studies'],
              ['/materials', 'Materiality & Finishes'],
              ['/lighting', 'Light & Atmosphere'],
              ['/features', 'Services & Process'],
              ['/enterprise', 'Turnkey Execution'],
              ['/pricing', 'Packages & Fees'],
              ['/about', 'About Rachnamudra'],
              ['/blog', 'Design Journal'],
              ['/help', 'Client Guide & FAQ'],
              ['/contact', 'Contact & Consultation'],
            ].map(([to, label]) => (
              <Link
                key={to}
                to={to}
                style={{
                  padding: '12px 10px',
                  borderBottom: '1px solid var(--border-subtle)',
                  fontFamily: 'var(--font-serif)',
                  fontSize: 23,
                  fontWeight: 400,
                  color: pathname === to ? 'var(--brand-rust)' : 'var(--ink-primary)',
                }}
              >
                {label}
              </Link>
            ))}
          </div>
          <div style={{ marginTop: 26 }}>
            <Link to="/contact" className="btn btn-primary btn-lg btn-pill" style={{ width: '100%' }}>
              Start a Consultation
              <Icon name="arrowRight" size={16} />
            </Link>
          </div>
        </div>
      )}

      <main style={{ flex: 1 }}>{children}</main>

      <footer
        className="m-footer"
        style={{
          background: 'linear-gradient(165deg, #161412 0%, #100e0c 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 1,
            background: 'linear-gradient(90deg, transparent 0%, rgba(200,162,103,0.65) 50%, transparent 100%)',
          }}
        />
        <div className="container">
          <div className="m-footer-grid" style={{ gridTemplateColumns: '1.6fr repeat(3, 1fr)' }}>
            <div className="stack" style={{ gap: 18 }}>
              <BrandLogo inverse size={36} showTagline />
              <p style={{ color: 'rgba(246,243,238,0.68)', maxWidth: 320, fontSize: 13.5, lineHeight: 1.65 }}>
                <strong style={{ color: '#E8CFA3', fontWeight: 500 }}>{STUDIO.leadName}</strong>
                <br />
                {STUDIO.credentials}
              </p>
              <div className="stack-sm" style={{ fontSize: 12.5, color: 'rgba(246,243,238,0.72)' }}>
                <a href={STUDIO.instagramUrl} target="_blank" rel="noreferrer" className="row" style={{ gap: 9 }}>
                  <Icon name="globe" size={14} style={{ color: '#C8A267' }} /> {STUDIO.instagramHandle}
                </a>
                <a href="tel:+919623816826" className="row" style={{ gap: 9 }}>
                  <Icon name="phone" size={14} style={{ color: '#C8A267' }} /> 9623816826 / 9119421762
                </a>
                <a href={`mailto:${STUDIO.email}`} className="row" style={{ gap: 9 }}>
                  <Icon name="mail" size={14} style={{ color: '#C8A267' }} /> {STUDIO.email}
                </a>
              </div>
              <div className="row" style={{ gap: 8, flexWrap: 'wrap', marginTop: 4 }}>
                <a
                  href={`https://wa.me/${STUDIO.whatsappNumber}?text=${encodeURIComponent('Hello Rachnamudra, I would like to discuss an architectural / interior project.')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-gold btn-sm btn-pill"
                >
                  WhatsApp Inquiry
                </a>
                <Link to="/contact" className="btn btn-outline-light btn-sm btn-pill">Book Site Visit</Link>
              </div>
            </div>

            <div>
              <h4 style={{ color: '#E8CFA3', fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em' }}>Selected Works</h4>
              <Link to="/work" className="m-footer-link">All Projects</Link>
              <Link to="/work/kaveri-courtyard-villa" className="m-footer-link">Kaveri Courtyard Villa</Link>
              <Link to="/work/sahayadri-sky-pavilion" className="m-footer-link">Sahyadri Sky Pavilion</Link>
              <Link to="/work/solstice-atrium-house" className="m-footer-link">Solstice Atrium House</Link>
              <Link to="/work/vaastu-veranda-dining" className="m-footer-link">Terracotta Arch Pavilion</Link>
              <Link to="/work/aranya-executive-atelier" className="m-footer-link">Aranya Executive Atelier</Link>
            </div>

            <div>
              <h4 style={{ color: '#E8CFA3', fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em' }}>Craft &amp; Studies</h4>
              <Link to="/showcase" className="m-footer-link">Before &amp; After</Link>
              <Link to="/drawings" className="m-footer-link">Plans &amp; Structure</Link>
              <Link to="/materials" className="m-footer-link">Materiality &amp; Finishes</Link>
              <Link to="/lighting" className="m-footer-link">Light &amp; Atmosphere</Link>
              <Link to="/templates" className="m-footer-link">Spatial Typologies</Link>
              <Link to="/blog" className="m-footer-link">Design Journal</Link>
            </div>

            <div>
              <h4 style={{ color: '#E8CFA3', fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em' }}>Practice</h4>
              <Link to="/features" className="m-footer-link">Services &amp; Process</Link>
              <Link to="/enterprise" className="m-footer-link">Turnkey Execution</Link>
              <Link to="/pricing" className="m-footer-link">Packages &amp; Fees</Link>
              <Link to="/about" className="m-footer-link">About the Principal</Link>
              <Link to="/help" className="m-footer-link">Client Guide &amp; FAQ</Link>
              <Link to="/contact" className="m-footer-link">Consultation</Link>
            </div>
          </div>

          <div className="m-footer-bottom">
            <span style={{ letterSpacing: '0.02em' }}>
              © {STUDIO.year} Rachnamudra Architectural Design &amp; Build. All rights reserved.
            </span>
            <div className="row" style={{ gap: 22 }}>
              <Link to="/work" style={{ color: 'inherit' }}>Selected Works</Link>
              <Link to="/contact" style={{ color: 'inherit' }}>Consultation</Link>
              <span className="font-mono text-xs" style={{ color: 'rgba(200,162,103,0.72)', letterSpacing: '0.16em' }}>
                EST. {STUDIO.year}
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
