import React, { useState, useRef, useEffect } from 'react';
import { BrandLogo } from './BrandLogo.jsx';
import { Icon } from './Icons.jsx';
import { Link, useLocation, useNavigate } from '../router.jsx';
import { ALL_PAGES, SIDEBAR_GROUPS } from '../data/routes.js';
import { useWorkspace } from '../data/workspaceStore.jsx';

export function AppShell({ children, flush = false, pageTitle }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const {
    projects,
    activeProject,
    setActiveProjectId,
    credits,
    creditsTotal,
    cart,
    notifications,
    markNotificationsRead,
    user,
    setCmdOpen,
  } = useWorkspace();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openPop, setOpenPop] = useState(null);
  const topRef = useRef(null);

  const unreadCount = notifications.filter((n) => n.unread).length;
  const currentMeta =
    ALL_PAGES.find((p) => p.path === pathname) ||
    (pathname.startsWith('/app/projects/') ? { title: activeProject?.name || 'Project Detail' } : { title: pageTitle || 'Workspace' });

  useEffect(() => {
    setMobileOpen(false);
    setOpenPop(null);
  }, [pathname]);

  useEffect(() => {
    const onOutside = (e) => {
      if (topRef.current && !topRef.current.contains(e.target)) setOpenPop(null);
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const isNavActive = (path) => {
    if (path === '/app') return pathname === '/app';
    if (path === '/app/projects') return pathname === '/app/projects' || pathname.startsWith('/app/projects/');
    return pathname === path;
  };

  return (
    <div className="app-shell">
      <div
        className={`app-mobile-overlay ${mobileOpen ? 'open' : ''}`}
        onClick={() => setMobileOpen(false)}
      />

      <aside className={`app-sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
        <div className="app-sidebar-brand">
          <Link to="/" title="Back to public site">
            <BrandLogo showText={!collapsed} size={28} />
          </Link>
          {!collapsed && (
            <button
              className="btn-icon"
              style={{ width: 28, height: 28 }}
              onClick={() => setCollapsed(true)}
              title="Collapse sidebar"
            >
              <Icon name="sidebar" size={16} />
            </button>
          )}
        </div>

        <nav className="app-sidebar-nav" aria-label="Workspace navigation">
          {SIDEBAR_GROUPS.map((group) => {
            const items = ALL_PAGES.filter((p) => p.group === group && !p.hideInSidebar);
            return (
              <div key={group}>
                <div className="app-nav-group-label">{group}</div>
                <div className="stack-sm" style={{ gap: 2 }}>
                  {items.map((item) => {
                    const active = isNavActive(item.path);
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        className={`app-nav-item ${active ? 'active' : ''}`}
                        title={collapsed ? item.title : undefined}
                      >
                        <Icon name={item.icon} size={17} />
                        <span className="app-nav-label">{item.title}</span>
                        {item.path === '/app/shopping-list' && cart.length > 0 && (
                          <span className="app-nav-badge" style={{ background: 'var(--bg-subtle)', color: 'var(--ink-primary)' }}>
                            {cart.length}
                          </span>
                        )}
                        {item.badge && <span className="app-nav-badge">{item.badge}</span>}
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>

        <div className="app-sidebar-footer">
          {collapsed && (
            <button className="btn-icon" style={{ margin: '0 auto' }} onClick={() => setCollapsed(false)} title="Expand sidebar">
              <Icon name="chevronRight" size={17} />
            </button>
          )}
          <div className="credits-widget">
            <div className="row-between" style={{ marginBottom: 6 }}>
              <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--brand-rust)' }}>Studio Render Quota</span>
              <span className="tabular text-xs muted">{credits}/{creditsTotal}</span>
            </div>
            <div className="progress" style={{ height: 5 }}>
              <div className="progress-fill accent" style={{ width: `${(credits / creditsTotal) * 100}%` }} />
            </div>
            <Link
              to="/contact"
              className="btn btn-secondary btn-xs"
              style={{ width: '100%', marginTop: 10 }}
            >
              Contact Er. Rushikesh
            </Link>
          </div>
          <Link to="/help" className="app-nav-item" style={{ height: 32 }}>
            <Icon name="help" size={16} />
            <span className="app-nav-label">Help &amp; Shortcuts</span>
          </Link>
        </div>
      </aside>

      <div className={`app-main ${collapsed ? 'collapsed' : ''}`}>
        <header className="app-topbar" ref={topRef}>
          <div className="row" style={{ gap: 10, minWidth: 0 }}>
            <button className="btn-icon app-mobile-menu-btn" onClick={() => setMobileOpen(true)} aria-label="Menu">
              <Icon name="menu" size={19} />
            </button>

            <div className="popover-wrap">
              <button
                className="btn btn-secondary btn-sm"
                style={{ gap: 8, maxWidth: 230 }}
                onClick={() => setOpenPop(openPop === 'project' ? null : 'project')}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: 'var(--accent)',
                    flexShrink: 0,
                  }}
                />
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {activeProject?.name || 'Select project'}
                </span>
                <Icon name="chevronDown" size={13} />
              </button>
              {openPop === 'project' && (
                <div className="popover left" style={{ width: 290 }}>
                  <div className="cmd-group-label">Active Project</div>
                  {projects.slice(0, 6).map((p) => (
                    <button
                      key={p.id}
                      className="cmd-item"
                      onClick={() => {
                        setActiveProjectId(p.id);
                        setOpenPop(null);
                      }}
                    >
                      <img src={p.cover} alt="" style={{ width: 28, height: 22, borderRadius: 5, objectFit: 'cover' }} />
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <div style={{ fontSize: 12.5, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {p.name}
                        </div>
                        <div className="text-xs muted">{p.style} · {p.status}</div>
                      </div>
                      {p.id === activeProject?.id && <Icon name="check" size={14} style={{ color: 'var(--accent)' }} />}
                    </button>
                  ))}
                  <div className="divider" style={{ margin: '6px 0' }} />
                  <Link to="/app/projects" className="cmd-item" style={{ fontSize: 12.5, fontWeight: 600 }}>
                    <Icon name="plus" size={14} /> View or create project
                  </Link>
                </div>
              )}
            </div>

            <span className="muted" style={{ fontSize: 12 }}>/</span>
            <span
              style={{
                fontWeight: 600,
                fontSize: 13.5,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {pageTitle || currentMeta.title}
            </span>
          </div>

          <div className="row" style={{ gap: 8 }}>
            <button className="search-trigger" onClick={() => setCmdOpen(true)}>
              <Icon name="search" size={14} />
              <span className="search-trigger-label">Search pages, rooms...</span>
              <span className="kbd" style={{ marginLeft: 'auto' }}>⌘K</span>
            </button>

            <Link to="/app/generate" className="btn btn-primary btn-sm btn-pill">
              <Icon name="plus" size={14} />
              <span className="search-trigger-label">New Design</span>
            </Link>

            <Link to="/app/shopping-list" className="btn-icon" title="Spec Sheet & Cart" style={{ position: 'relative' }}>
              <Icon name="shop" size={17} />
              {cart.length > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: 4,
                    right: 4,
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: 'var(--accent)',
                    border: '1.5px solid #fff',
                  }}
                />
              )}
            </Link>

            <div className="popover-wrap">
              <button
                className="btn-icon"
                onClick={() => setOpenPop(openPop === 'notif' ? null : 'notif')}
                title="Notifications"
                style={{ position: 'relative' }}
              >
                <Icon name="bell" size={17} />
                {unreadCount > 0 && (
                  <span
                    style={{
                      position: 'absolute',
                      top: 5,
                      right: 5,
                      width: 7,
                      height: 7,
                      borderRadius: '50%',
                      background: 'var(--accent)',
                    }}
                  />
                )}
              </button>
              {openPop === 'notif' && (
                <div className="popover" style={{ width: 320 }}>
                  <div className="row-between" style={{ padding: '6px 10px 8px' }}>
                    <span style={{ fontWeight: 600, fontSize: 13 }}>Notifications</span>
                    <button className="text-xs" style={{ color: 'var(--accent-text)', fontWeight: 600 }} onClick={markNotificationsRead}>
                      Mark all read
                    </button>
                  </div>
                  <div className="divider" />
                  {notifications.map((n) => (
                    <div key={n.id} style={{ padding: '10px', borderRadius: 8, display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                      <span
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: '50%',
                          background: n.unread ? 'var(--accent)' : 'transparent',
                          marginTop: 6,
                          flexShrink: 0,
                        }}
                      />
                      <div>
                        <div style={{ fontSize: 12.5, fontWeight: n.unread ? 600 : 400 }}>{n.title}</div>
                        <div className="text-xs muted" style={{ marginTop: 2 }}>{n.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="popover-wrap">
              <button
                onClick={() => setOpenPop(openPop === 'user' ? null : 'user')}
                aria-label="Account menu"
              >
                <span className="avatar avatar-md" style={{ background: '#141312' }}>{user.initials}</span>
              </button>
              {openPop === 'user' && (
                <div className="popover" style={{ width: 240 }}>
                  <div style={{ padding: '10px 12px' }}>
                    <div style={{ fontWeight: 600, fontSize: 13.5 }}>{user.name}</div>
                    <div className="text-xs muted">{user.email}</div>
                    <span className="badge badge-accent" style={{ marginTop: 6 }}>{user.plan}</span>
                  </div>
                  <div className="divider" style={{ margin: '4px 0' }} />
                  <Link to="/app/settings" className="cmd-item" style={{ fontSize: 13 }}>
                    <Icon name="settings" size={15} /> Settings &amp; Billing
                  </Link>
                  <Link to="/app/team" className="cmd-item" style={{ fontSize: 13 }}>
                    <Icon name="users" size={15} /> Team &amp; Seats
                  </Link>
                  <Link to="/" className="cmd-item" style={{ fontSize: 13 }}>
                    <Icon name="globe" size={15} /> Rachnamudra Website
                  </Link>
                  <div className="divider" style={{ margin: '4px 0' }} />
                  <button className="cmd-item" style={{ fontSize: 13, color: 'var(--danger)' }} onClick={() => navigate('/login')}>
                    <Icon name="logout" size={15} /> Switch Account / Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className={`app-content ${flush ? 'flush' : ''}`}>{children}</div>
      </div>
    </div>
  );
}
