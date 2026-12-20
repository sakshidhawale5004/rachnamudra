import React, { useState, useRef, useEffect } from 'react';
import { BrandLogo } from './BrandLogo.jsx';
import { Icon } from './Icons.jsx';
import { Link, useLocation } from '../router.jsx';
import { useWorkspace } from '../data/workspaceStore.jsx';
import { STUDIO } from '../data/studio.js';

const SERVICES_MENU = [
  { to: '/features', icon: 'building', title: 'Architecture', desc: 'Layouts, elevations & structural design' },
  { to: '/app/studio', icon: 'sparkles', title: 'Interiors', desc: 'Furniture, joinery, lighting & finishes' },
  { to: '/app/floor-plan', icon: 'floorplan', title: 'Planning', desc: '2D/3D working drawings & approvals' },
  { to: '/enterprise', icon: 'shield', title: 'Execution', desc: 'Turnkey build & on-site supervision' },
  { to: '/app/lighting', icon: 'sun', title: 'Lighting Study', desc: 'Daylight-to-dusk warmth calibration' },
];

const RESOURCES_MENU = [
  { to: '/showcase', icon: 'image', title: 'Before & After Portfolio', desc: 'Completed residential transformations' },
  { to: '/templates', icon: 'board', title: 'Design Blueprints', desc: 'Ready residential layout templates' },
  { to: '/blog', icon: 'book', title: 'Design Journal', desc: 'Structural & interior field notes' },
  { to: '/help', icon: 'help', title: 'Client Guide & FAQ', desc: 'How we take sites from sketch to key' },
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
                borderBottom: '1px solid rgba(154,50,8,0.1)',
              }
        }
      >
        <div className="container m-nav-inner">
          <Link to="/" ariaLabel="Rachnamudra Home">
            <BrandLogo size={36} showTagline inverse={isOverHero} />
          </Link>

          <nav className="m-nav-links" aria-label="Primary navigation">
            <div className="m-dropdown-wrap">
              <button
                className={`m-nav-link ${openMenu === 'services' ? 'active' : ''}`}
                onClick={() => setOpenMenu(openMenu === 'services' ? null : 'services')}
              >
                Services
                <Icon name="chevronDown" size={14} />
              </button>
              {openMenu === 'services' && (
                <div className="m-dropdown">
                  {SERVICES_MENU.map((item) => (
                    <Link key={item.to} to={item.to} className="m-dropdown-item">
                      <span className="m-dropdown-icon" style={{ background: 'var(--accent-soft)', color: 'var(--brand-rust)' }}>
                        <Icon name={item.icon} size={17} />
                      </span>
                      <span>
                        <div style={{ fontWeight: 700, fontSize: 13 }}>{item.title}</div>
                        <div className="text-xs muted" style={{ marginTop: 2 }}>{item.desc}</div>
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="m-dropdown-wrap">
              <button
                className={`m-nav-link ${openMenu === 'resources' ? 'active' : ''}`}
                onClick={() => setOpenMenu(openMenu === 'resources' ? null : 'resources')}
              >
                Explore
                <Icon name="chevronDown" size={14} />
              </button>
              {openMenu === 'resources' && (
                <div className="m-dropdown">
                  {RESOURCES_MENU.map((item) => (
                    <Link key={item.to} to={item.to} className="m-dropdown-item">
                      <span className="m-dropdown-icon">
                        <Icon name={item.icon} size={17} />
                      </span>
                      <span>
                        <div style={{ fontWeight: 700, fontSize: 13 }}>{item.title}</div>
                        <div className="text-xs muted" style={{ marginTop: 2 }}>{item.desc}</div>
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/showcase" className={`m-nav-link ${pathname === '/showcase' ? 'active' : ''}`}>Portfolio</Link>
            <Link to="/pricing" className={`m-nav-link ${pathname === '/pricing' ? 'active' : ''}`}>Packages</Link>
            <Link to="/about" className={`m-nav-link ${pathname === '/about' ? 'active' : ''}`}>About</Link>
            <Link to="/contact" className={`m-nav-link ${pathname === '/contact' ? 'active' : ''}`}>Contact</Link>
          </nav>

          <div className="m-nav-actions">
            <button
              className="btn-icon m-nav-desktop-only"
              onClick={() => setCmdOpen(true)}
              title="Quick jump (Ctrl+K)"
            >
              <Icon name="search" size={17} />
            </button>
            <Link to="/login" className="btn btn-ghost btn-sm m-nav-desktop-only">
              Client Portal
            </Link>
            <Link
              to="/app"
              className="btn btn-accent btn-sm btn-pill"
              style={{ fontWeight: 600 }}
            >
              Open Studio
              <Icon name="arrowRight" size={14} />
            </Link>
            <button className="btn-icon m-nav-mobile-btn" onClick={() => setMobileOpen(true)} aria-label="Open menu">
              <Icon name="menu" size={20} />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-drawer">
          <div className="row-between" style={{ marginBottom: 26 }}>
            <BrandLogo size={32} showTagline />
            <button className="btn-icon" onClick={() => setMobileOpen(false)} aria-label="Close menu">
              <Icon name="x" size={22} />
            </button>
          </div>
          <div className="stack" style={{ gap: 6 }}>
            {[
              ['/', 'Home'],
              ['/features', 'Services & Process'],
              ['/showcase', 'Before & After Portfolio'],
              ['/templates', 'Design Blueprints'],
              ['/pricing', 'Packages & Fees'],
              ['/enterprise', 'Turnkey Execution'],
              ['/about', 'About Rachnamudra'],
              ['/blog', 'Design Journal'],
              ['/help', 'Client Guide & FAQ'],
              ['/contact', 'Contact & Consultation'],
              ['/login', 'Client Portal'],
            ].map(([to, label]) => (
              <Link
                key={to}
                to={to}
                style={{
                  padding: '12px 14px',
                  borderRadius: 12,
                  fontSize: 16,
                  fontWeight: 600,
                  background: pathname === to ? 'var(--accent-soft)' : 'transparent',
                  color: pathname === to ? 'var(--brand-rust)' : 'var(--ink-primary)',
                }}
              >
                {label}
              </Link>
            ))}
          </div>
          <div style={{ marginTop: 24 }}>
            <Link to="/app" className="btn btn-accent btn-lg" style={{ width: '100%' }}>
              Open Design Studio Portal
              <Icon name="arrowRight" size={16} />
            </Link>
          </div>
        </div>
      )}

      <main style={{ flex: 1 }}>{children}</main>

      <footer
        className="m-footer"
        style={{
          background: 'linear-gradient(155deg, #551304 0%, #3A0E04 55%, #1D110D 100%)',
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
            height: 3,
            background: 'linear-gradient(90deg, #EFA724, #9A3208, #EFA724)',
          }}
        />
        <div className="container">
          <div className="m-footer-grid">
            <div className="stack" style={{ gap: 16 }}>
              <BrandLogo inverse size={40} showTagline />
              <p style={{ color: 'rgba(250,248,245,0.78)', maxWidth: 300, fontSize: 13.5, lineHeight: 1.6 }}>
                <strong style={{ color: '#F4C185' }}>{STUDIO.leadName}</strong>
                <br />
                {STUDIO.credentials}
              </p>
              <div className="stack-sm" style={{ fontSize: 12.5, color: 'rgba(250,248,245,0.8)' }}>
                <a href={STUDIO.instagramUrl} target="_blank" rel="noreferrer" className="row" style={{ gap: 8 }}>
                  <Icon name="globe" size={14} style={{ color: '#EFA724' }} /> {STUDIO.instagramHandle}
                </a>
                <a href={`tel:+919623816826`} className="row" style={{ gap: 8 }}>
                  <Icon name="phone" size={14} style={{ color: '#EFA724' }} /> 9623816826 / 9119421762
                </a>
                <a href={`mailto:${STUDIO.email}`} className="row" style={{ gap: 8 }}>
                  <Icon name="mail" size={14} style={{ color: '#EFA724' }} /> {STUDIO.email}
                </a>
              </div>
              <div className="row" style={{ gap: 8, flexWrap: 'wrap', marginTop: 4 }}>
                <a
                  href={`https://wa.me/${STUDIO.whatsappNumber}?text=${encodeURIComponent('Hello Rachnamudra, I would like to discuss an architectural / interior project.')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sm btn-pill"
                  style={{ background: '#EFA724', color: '#141210', fontWeight: 700 }}
                >
                  WhatsApp Inquiry
                </a>
                <Link to="/contact" className="btn btn-outline-light btn-sm btn-pill">Book Consultation</Link>
              </div>
            </div>

            <div>
              <h4 style={{ color: '#F4C185' }}>Disciplines</h4>
              <Link to="/features" className="m-footer-link">Architecture</Link>
              <Link to="/app/studio" className="m-footer-link">Interiors Studio</Link>
              <Link to="/app/floor-plan" className="m-footer-link">Planning &amp; CAD</Link>
              <Link to="/enterprise" className="m-footer-link">Turnkey Execution</Link>
              <Link to="/app/compare" className="m-footer-link">Before &amp; After Compare</Link>
              <Link to="/app/lighting" className="m-footer-link">Lighting Study</Link>
              <Link to="/app/materials" className="m-footer-link">Materials &amp; Finishes</Link>
            </div>

            <div>
              <h4 style={{ color: '#F4C185' }}>Studio Portal</h4>
              <Link to="/app" className="m-footer-link">Dashboard</Link>
              <Link to="/app/projects" className="m-footer-link">Projects Portfolio</Link>
              <Link to="/app/generate" className="m-footer-link">Project Brief Wizard</Link>
              <Link to="/app/renders" className="m-footer-link">Renders Archive</Link>
              <Link to="/app/catalog" className="m-footer-link">Material &amp; FF&amp;E Library</Link>
              <Link to="/app/moodboards" className="m-footer-link">Moodboards</Link>
              <Link to="/app/budget" className="m-footer-link">Cost Estimator</Link>
            </div>

            <div>
              <h4 style={{ color: '#F4C185' }}>Operations</h4>
              <Link to="/app/shopping-list" className="m-footer-link">BOQ &amp; Spec Sheet</Link>
              <Link to="/app/clients" className="m-footer-link">Clients &amp; Approvals</Link>
              <Link to="/app/team" className="m-footer-link">Studio Team</Link>
              <Link to="/app/analytics" className="m-footer-link">Studio Metrics</Link>
              <Link to="/app/exports" className="m-footer-link">Drawings &amp; Exports</Link>
              <Link to="/app/settings" className="m-footer-link">Settings</Link>
            </div>

            <div>
              <h4 style={{ color: '#F4C185' }}>Rachnamudra</h4>
              <Link to="/showcase" className="m-footer-link">Portfolio Gallery</Link>
              <Link to="/templates" className="m-footer-link">Design Blueprints</Link>
              <Link to="/pricing" className="m-footer-link">Packages &amp; Fees</Link>
              <Link to="/about" className="m-footer-link">About the Principal</Link>
              <Link to="/blog" className="m-footer-link">Design Journal</Link>
              <Link to="/help" className="m-footer-link">Client Guide &amp; FAQ</Link>
              <Link to="/login" className="m-footer-link">Client Portal Login</Link>
            </div>
          </div>

          <div className="m-footer-bottom">
            <span>© {STUDIO.year} Rachnamudra Architectural Design &amp; Build · Architecture | Interiors | Planning | Execution</span>
            <div className="row" style={{ gap: 18 }}>
              <Link to="/help" style={{ color: 'inherit' }}>Client Guide</Link>
              <Link to="/contact" style={{ color: 'inherit' }}>Inquire</Link>
              <span className="font-mono text-xs" style={{ color: '#EFA724' }}>30 Pages</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
