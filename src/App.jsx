import React, { useEffect } from 'react';
import { RouterProvider, RouteOutlet, Link, useNavigate } from './router.jsx';
import { WorkspaceProvider } from './data/workspaceStore.jsx';
import { CommandPalette } from './components/CommandPalette.jsx';
import { ToastContainer } from './components/Toast.jsx';
import { PageLoader } from './components/PageLoader.jsx';
import { MarketingShell } from './components/MarketingShell.jsx';

// Core Public & Editorial Pages
import { HomePage } from './pages/marketing/HomePage.jsx';
import { FeaturesPage } from './pages/marketing/FeaturesPage.jsx';
import { PricingPage } from './pages/marketing/PricingPage.jsx';
import { ShowcasePage } from './pages/marketing/ShowcasePage.jsx';
import { TemplatesPage } from './pages/marketing/TemplatesPage.jsx';
import { EnterprisePage } from './pages/marketing/EnterprisePage.jsx';
import { AboutPage } from './pages/marketing/AboutPage.jsx';
import { BlogPage } from './pages/marketing/BlogPage.jsx';
import { ContactPage } from './pages/marketing/ContactPage.jsx';
import { HelpPage } from './pages/marketing/HelpPage.jsx';

// Built Works & Architectural Portfolio Showcase Pages
import { WorkPage } from './pages/portfolio/WorkPage.jsx';
import { WorkDetailPage } from './pages/portfolio/WorkDetailPage.jsx';
import { DrawingsPage } from './pages/portfolio/DrawingsPage.jsx';
import { MaterialsGalleryPage } from './pages/portfolio/MaterialsGalleryPage.jsx';
import { LightingStudyPage } from './pages/portfolio/LightingStudyPage.jsx';

function RedirectToWork() {
  const navigate = useNavigate();
  useEffect(() => {
    navigate('/work', { replace: true });
  }, [navigate]);
  return null;
}

const ROUTES = [
  { path: '/', component: HomePage },

  // Portfolio & Built Works
  { path: '/work', component: WorkPage },
  { path: '/work/:slug', component: WorkDetailPage },
  { path: '/showcase', component: ShowcasePage },
  { path: '/drawings', component: DrawingsPage },
  { path: '/materials', component: MaterialsGalleryPage },
  { path: '/lighting', component: LightingStudyPage },
  { path: '/templates', component: TemplatesPage },

  // Practice & Editorial
  { path: '/features', component: FeaturesPage },
  { path: '/enterprise', component: EnterprisePage },
  { path: '/pricing', component: PricingPage },
  { path: '/about', component: AboutPage },
  { path: '/blog', component: BlogPage },
  { path: '/help', component: HelpPage },
  { path: '/contact', component: ContactPage },

  // Redirect retired CRM / Login routes seamlessly to Selected Works
  { path: '/app', component: RedirectToWork },
  { path: '/app/*', component: RedirectToWork },
  { path: '/login', component: RedirectToWork },
];

function NotFoundPage() {
  return (
    <MarketingShell>
      <div className="container" style={{ padding: '140px 28px', textAlign: 'center' }}>
        <span className="editorial-kicker" style={{ color: 'var(--brand-rust)', justifyContent: 'center' }}>404 · Not Found</span>
        <h1 className="mono-display-serif" style={{ fontSize: 'clamp(36px, 5vw, 56px)', marginTop: 16 }}>
          This page hasn&apos;t been drafted yet.
        </h1>
        <p className="m-lead" style={{ maxWidth: 460, margin: '14px auto 30px' }}>
          Return to the Rachnamudra monograph or explore our selected architectural works.
        </p>
        <div className="row" style={{ justifyContent: 'center', gap: 10 }}>
          <Link to="/" className="btn btn-secondary btn-pill">Back to Home</Link>
          <Link to="/work" className="btn btn-primary btn-pill">Selected Works</Link>
        </div>
      </div>
    </MarketingShell>
  );
}

export default function App() {
  return (
    <WorkspaceProvider>
      <PageLoader />
      <RouterProvider>
        <RouteOutlet routes={ROUTES} fallback={<NotFoundPage />} />
        <CommandPalette />
        <ToastContainer />
      </RouterProvider>
    </WorkspaceProvider>
  );
}
