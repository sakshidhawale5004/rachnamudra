import React, { useState, useRef, useEffect } from 'react';
import { BrandLogo } from './BrandLogo.jsx';
import { Icon } from './Icons.jsx';
import { Link, useLocation } from '../router.jsx';
import { useWorkspace } from '../data/workspaceStore.jsx';

const PRODUCT_MENU = [
  { to: '/app/studio', icon: 'sparkles', title: 'AI Design Studio', desc: 'Photo, blueprint & prompt transforms' },
  { to: '/app/floor-plan', icon: 'floorplan', title: '2D / 3D Floor Plan', desc: 'Interactive spatial editing & cutaway view' },
  { to: '/app/compare', icon: 'compare', title: 'Side-by-Side Compare', desc: 'Split slider & concept reviews' },
  { to: '/app/catalog', icon: 'sofa', title: 'Shoppable Catalog', desc: 'Instant look-alike swaps & BOQ specs' },
  { to: '/app/lighting', icon: 'sun', title: 'Lighting Simulator', desc: 'Dawn-to-dusk & Kelvin warmth calibration' },
];

const SOLUTIONS_MENU = [
  { to: '/templates', icon: 'board', title: 'Starter Templates', desc: 'Remix curated residential layouts' },
  { to: '/showcase', icon: 'image', title: 'Community Showcase', desc: 'Before/after transformations' },
  { to: '/enterprise', icon: 'building', title: 'Studios & Enterprise', desc: 'White-label portals, SSO & API' },
  { to: '/blog', icon: 'book', title: 'Design Journal', desc: 'Workflow essays & lighting guides' },
];

export function MarketingShell({ children }) {
  const { pathname } = useLocation();
  const { setCmdOpen } = useWorkspace();
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);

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
      <header className="m-nav" ref={navRef}>
        <div className="container m-nav-inner">
          <Link to="/" ariaLabel="RoomSketch Home">
            <BrandLogo />
          </Link>

          <nav className="m-nav-links" aria-label="Primary navigation">
            <div className="m-dropdown-wrap">
              <button
                className={`m-nav-link ${openMenu === 'product' ? 'active' : ''}`}
                onClick={() => setOpenMenu(openMenu === 'product' ? null : 'product')}
              >
                Product
                <Icon name="chevronDown" size={14} />
              </button>
              {openMenu === 'product' && (
                <div className="m-dropdown">
                  {PRODUCT_MENU.map((item) => (
                    <Link key={item.to} to={item.to} className="m-dropdown-item">
                      <span className="m-dropdown-icon">
                        <Icon name={item.icon} size={17} />
                      </span>
                      <span>
                        <div style={{ fontWeight: 600, fontSize: 13 }}>{item.title}</div>
                        <div className="text-xs muted" style={{ marginTop: 2 }}>{item.desc}</div>
                      </span>
                    </Link>
                  ))}
                  <div className="divider" style={{ margin: '6px 0' }} />
                  <Link to="/features" className="m-dropdown-item" style={{ padding: '8px 12px', alignItems: 'center' }}>
                    <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--accent-text)' }}>
                      Explore all platform features
                    </span>
                    <Icon name="arrowRight" size={14} style={{ marginLeft: 'auto', color: 'var(--accent-text)' }} />
                  </Link>
                </div>
              )}
            </div>

            <div className="m-dropdown-wrap">
              <button
                className={`m-nav-link ${openMenu === 'solutions' ? 'active' : ''}`}
                onClick={() => setOpenMenu(openMenu === 'solutions' ? null : 'solutions')}
              >
                Resources
                <Icon name="chevronDown" size={14} />
              </button>
              {openMenu === 'solutions' && (
                <div className="m-dropdown">
                  {SOLUTIONS_MENU.map((item) => (
                    <Link key={item.to} to={item.to} className="m-dropdown-item">
                      <span className="m-dropdown-icon">
                        <Icon name={item.icon} size={17} />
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

            <Link to="/features" className={`m-nav-link ${pathname === '/features' ? 'active' : ''}`}>Features</Link>
            <Link to="/showcase" className={`m-nav-link ${pathname === '/showcase' ? 'active' : ''}`}>Showcase</Link>
            <Link to="/pricing" className={`m-nav-link ${pathname === '/pricing' ? 'active' : ''}`}>Pricing</Link>
            <Link to="/enterprise" className={`m-nav-link ${pathname === '/enterprise' ? 'active' : ''}`}>Enterprise</Link>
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
              Sign in
            </Link>
            <Link to="/app" className="btn btn-primary btn-sm btn-pill">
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
            <BrandLogo />
            <button className="btn-icon" onClick={() => setMobileOpen(false)} aria-label="Close menu">
              <Icon name="x" size={22} />
            </button>
          </div>
          <div className="stack" style={{ gap: 6 }}>
            {[
              ['/', 'Home'],
              ['/features', 'Features'],
              ['/pricing', 'Pricing'],
              ['/showcase', 'Showcase'],
              ['/templates', 'Templates'],
              ['/enterprise', 'Enterprise'],
              ['/about', 'About'],
              ['/blog', 'Design Journal'],
              ['/contact', 'Contact & Demo'],
              ['/help', 'Help Center'],
              ['/login', 'Sign In'],
            ].map(([to, label]) => (
              <Link
                key={to}
                to={to}
                style={{
                  padding: '12px 14px',
                  borderRadius: 12,
                  fontSize: 16,
                  fontWeight: 500,
                  background: pathname === to ? 'var(--bg-surface)' : 'transparent',
                }}
              >
                {label}
              </Link>
            ))}
          </div>
          <div style={{ marginTop: 24 }}>
            <Link to="/app" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
              Launch SaaS Workspace
              <Icon name="arrowRight" size={16} />
            </Link>
          </div>
        </div>
      )}

      <main style={{ flex: 1 }}>{children}</main>

      <footer className="m-footer">
        <div className="container">
          <div className="m-footer-grid">
            <div className="stack" style={{ gap: 16 }}>
              <BrandLogo inverse />
              <p style={{ color: 'rgba(246,245,242,0.65)', maxWidth: 280, fontSize: 13.5, lineHeight: 1.6 }}>
                The AI-native interior design &amp; spatial planning studio. Transform photos, blueprints, or prompts into shoppable, build-ready interiors.
              </p>
              <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
                <Link to="/app/studio" className="btn btn-inverse btn-sm btn-pill">Try Studio Free</Link>
                <Link to="/contact" className="btn btn-outline-light btn-sm btn-pill">Book a Demo</Link>
              </div>
            </div>

            <div>
              <h4>Platform</h4>
              <Link to="/features" className="m-footer-link">Features Overview</Link>
              <Link to="/app/studio" className="m-footer-link">AI Design Studio</Link>
              <Link to="/app/generate" className="m-footer-link">Prompt &amp; Photo Wizard</Link>
              <Link to="/app/floor-plan" className="m-footer-link">2D / 3D Floor Plan</Link>
              <Link to="/app/compare" className="m-footer-link">Side-by-Side Compare</Link>
              <Link to="/app/lighting" className="m-footer-link">Lighting Simulator</Link>
              <Link to="/app/materials" className="m-footer-link">Materials Lab</Link>
            </div>

            <div>
              <h4>Workspace</h4>
              <Link to="/app" className="m-footer-link">Dashboard</Link>
              <Link to="/app/projects" className="m-footer-link">Projects Library</Link>
              <Link to="/app/renders" className="m-footer-link">Renders Gallery</Link>
              <Link to="/app/catalog" className="m-footer-link">Furniture Catalog</Link>
              <Link to="/app/moodboards" className="m-footer-link">Moodboards</Link>
              <Link to="/app/budget" className="m-footer-link">Budget Estimator</Link>
              <Link to="/app/shopping-list" className="m-footer-link">Spec Sheet &amp; Cart</Link>
            </div>

            <div>
              <h4>Studios &amp; Ops</h4>
              <Link to="/app/clients" className="m-footer-link">Clients &amp; Approvals</Link>
              <Link to="/app/team" className="m-footer-link">Team &amp; Roles</Link>
              <Link to="/app/analytics" className="m-footer-link">Studio Analytics</Link>
              <Link to="/app/exports" className="m-footer-link">Exports &amp; Delivery</Link>
              <Link to="/app/settings" className="m-footer-link">Workspace Settings</Link>
              <Link to="/enterprise" className="m-footer-link">Enterprise &amp; SSO</Link>
            </div>

            <div>
              <h4>Company</h4>
              <Link to="/showcase" className="m-footer-link">Showcase Gallery</Link>
              <Link to="/templates" className="m-footer-link">Starter Templates</Link>
              <Link to="/pricing" className="m-footer-link">Pricing &amp; Plans</Link>
              <Link to="/about" className="m-footer-link">About RoomSketch</Link>
              <Link to="/blog" className="m-footer-link">Design Journal</Link>
              <Link to="/help" className="m-footer-link">Help Center</Link>
              <Link to="/contact" className="m-footer-link">Contact</Link>
            </div>
          </div>

          <div className="m-footer-bottom">
            <span>© 2026 RoomSketch Inc. Crafted with architectural precision.</span>
            <div className="row" style={{ gap: 18 }}>
              <Link to="/help" style={{ color: 'inherit' }}>Documentation</Link>
              <Link to="/login" style={{ color: 'inherit' }}>Account Access</Link>
              <span className="font-mono text-xs" style={{ color: 'rgba(246,245,242,0.45)' }}>v3.4 · 30 Pages Live</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
