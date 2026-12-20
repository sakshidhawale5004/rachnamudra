import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';

const RouterContext = createContext(null);

function normalizePath(raw) {
  if (!raw) return '/';
  const cleaned = raw.split('?')[0].split('#')[0];
  if (cleaned === '') return '/';
  if (cleaned.length > 1 && cleaned.endsWith('/')) {
    return cleaned.slice(0, -1);
  }
  return cleaned;
}

function getInitialLocation() {
  if (typeof window === 'undefined') return { pathname: '/', search: '' };
  if (window.location.hash && window.location.hash.startsWith('#/')) {
    const hashBody = window.location.hash.slice(1);
    const [p, s] = hashBody.split('?');
    return { pathname: normalizePath(p), search: s ? `?${s}` : '' };
  }
  return {
    pathname: normalizePath(window.location.pathname),
    search: window.location.search || '',
  };
}

export function matchRoute(pattern, pathname) {
  const normPattern = normalizePath(pattern);
  const normPath = normalizePath(pathname);
  if (normPattern === '*') return {};
  if (normPattern.endsWith('/*')) {
    const prefix = normalizePath(normPattern.slice(0, -2));
    if (normPath === prefix || normPath.startsWith(`${prefix}/`)) return {};
    return null;
  }
  const pParts = normPattern.split('/').filter(Boolean);
  const aParts = normPath.split('/').filter(Boolean);
  if (pParts.length !== aParts.length) return null;
  const params = {};
  for (let i = 0; i < pParts.length; i++) {
    if (pParts[i].startsWith(':')) {
      params[pParts[i].slice(1)] = decodeURIComponent(aParts[i]);
    } else if (pParts[i] !== aParts[i]) {
      return null;
    }
  }
  return params;
}

export function RouterProvider({ children }) {
  const [loc, setLoc] = useState(getInitialLocation);

  useEffect(() => {
    const handlePop = () => {
      setLoc(getInitialLocation());
    };
    window.addEventListener('popstate', handlePop);
    window.addEventListener('hashchange', handlePop);
    return () => {
      window.removeEventListener('popstate', handlePop);
      window.removeEventListener('hashchange', handlePop);
    };
  }, []);

  const navigate = useCallback((to, options = {}) => {
    if (!to) return;
    if (/^https?:\/\//i.test(to)) {
      window.open(to, '_blank', 'noopener,noreferrer');
      return;
    }
    const [pathPart, queryPart] = to.split('?');
    const nextPath = normalizePath(pathPart);
    const nextSearch = queryPart ? `?${queryPart}` : '';
    const fullUrl = `${nextPath}${nextSearch}`;

    try {
      if (options.replace) {
        window.history.replaceState({}, '', fullUrl);
      } else {
        window.history.pushState({}, '', fullUrl);
      }
    } catch {
      window.location.hash = `#${fullUrl}`;
    }

    setLoc({ pathname: nextPath, search: nextSearch });
    if (!options.preserveScroll) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, []);

  const value = useMemo(
    () => ({
      pathname: loc.pathname,
      search: loc.search,
      navigate,
    }),
    [loc.pathname, loc.search, navigate]
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useLocation() {
  return useContext(RouterContext);
}

export function useNavigate() {
  return useContext(RouterContext).navigate;
}

export function Link({ to, className = '', style, onClick, children, title, ariaLabel, target }) {
  const { navigate, pathname } = useLocation();
  const isActive = to && normalizePath(to.split('?')[0]) === pathname;

  const handleClick = (e) => {
    if (onClick) onClick(e);
    if (e.defaultPrevented || target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    if (/^https?:\/\//i.test(to) || to?.startsWith('mailto:') || to?.startsWith('tel:')) {
      return;
    }
    e.preventDefault();
    navigate(to);
  };

  return (
    <a
      href={to}
      className={className}
      style={style}
      onClick={handleClick}
      title={title}
      aria-label={ariaLabel}
      aria-current={isActive ? 'page' : undefined}
      target={target}
    >
      {children}
    </a>
  );
}

export function RouteOutlet({ routes, fallback }) {
  const { pathname } = useLocation();
  for (const r of routes) {
    const params = matchRoute(r.path, pathname);
    if (params !== null) {
      const Component = r.component;
      return <Component params={params} />;
    }
  }
  return fallback || null;
}
