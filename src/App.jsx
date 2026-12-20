import React from 'react';
import { RouterProvider, RouteOutlet, Link } from './router.jsx';
import { WorkspaceProvider } from './data/workspaceStore.jsx';
import { CommandPalette } from './components/CommandPalette.jsx';
import { ToastContainer } from './components/Toast.jsx';
import { PageLoader } from './components/PageLoader.jsx';
import { MarketingShell } from './components/MarketingShell.jsx';

// Public Marketing & Discovery (10 pages)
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

// Auth & Onboarding (1 page)
import { LoginPage } from './pages/auth/LoginPage.jsx';

// SaaS Workspace (19 pages)
import { DashboardPage } from './pages/app/DashboardPage.jsx';
import { ProjectsPage } from './pages/app/ProjectsPage.jsx';
import { ProjectDetailPage } from './pages/app/ProjectDetailPage.jsx';
import { StudioPage } from './pages/app/StudioPage.jsx';
import { GenerateWizardPage } from './pages/app/GenerateWizardPage.jsx';
import { FloorPlanPage } from './pages/app/FloorPlanPage.jsx';
import { ComparePage } from './pages/app/ComparePage.jsx';
import { RendersPage } from './pages/app/RendersPage.jsx';
import { MaterialsPage } from './pages/app/MaterialsPage.jsx';
import { LightingPage } from './pages/app/LightingPage.jsx';
import { CatalogPage } from './pages/app/CatalogPage.jsx';
import { MoodboardsPage } from './pages/app/MoodboardsPage.jsx';
import { BudgetPage } from './pages/app/BudgetPage.jsx';
import { ShoppingListPage } from './pages/app/ShoppingListPage.jsx';
import { ClientsPage } from './pages/app/ClientsPage.jsx';
import { TeamPage } from './pages/app/TeamPage.jsx';
import { AnalyticsPage } from './pages/app/AnalyticsPage.jsx';
import { ExportsPage } from './pages/app/ExportsPage.jsx';
import { SettingsPage } from './pages/app/SettingsPage.jsx';

const ROUTES = [
  // Marketing (10)
  { path: '/', component: HomePage },
  { path: '/features', component: FeaturesPage },
  { path: '/pricing', component: PricingPage },
  { path: '/showcase', component: ShowcasePage },
  { path: '/templates', component: TemplatesPage },
  { path: '/enterprise', component: EnterprisePage },
  { path: '/about', component: AboutPage },
  { path: '/blog', component: BlogPage },
  { path: '/contact', component: ContactPage },
  { path: '/help', component: HelpPage },

  // Auth & Onboarding (1)
  { path: '/login', component: LoginPage },

  // SaaS Workspace (19)
  { path: '/app', component: DashboardPage },
  { path: '/app/projects', component: ProjectsPage },
  { path: '/app/projects/:id', component: ProjectDetailPage },
  { path: '/app/studio', component: StudioPage },
  { path: '/app/generate', component: GenerateWizardPage },
  { path: '/app/floor-plan', component: FloorPlanPage },
  { path: '/app/compare', component: ComparePage },
  { path: '/app/renders', component: RendersPage },
  { path: '/app/materials', component: MaterialsPage },
  { path: '/app/lighting', component: LightingPage },
  { path: '/app/catalog', component: CatalogPage },
  { path: '/app/moodboards', component: MoodboardsPage },
  { path: '/app/budget', component: BudgetPage },
  { path: '/app/shopping-list', component: ShoppingListPage },
  { path: '/app/clients', component: ClientsPage },
  { path: '/app/team', component: TeamPage },
  { path: '/app/analytics', component: AnalyticsPage },
  { path: '/app/exports', component: ExportsPage },
  { path: '/app/settings', component: SettingsPage },
];

function NotFoundPage() {
  return (
    <MarketingShell>
      <div className="container" style={{ padding: '120px 28px', textAlign: 'center' }}>
        <span className="eyebrow">404 · Not Found</span>
        <h1 className="m-display" style={{ fontSize: 48, marginTop: 12 }}>This room hasn&apos;t been drafted yet.</h1>
        <p className="m-lead" style={{ maxWidth: 460, margin: '14px auto 28px' }}>
          Head back to the Rachnamudra overview or jump straight into your studio workspace.
        </p>
        <div className="row" style={{ justifyContent: 'center', gap: 10 }}>
          <Link to="/" className="btn btn-secondary btn-pill">Back to Home</Link>
          <Link to="/app" className="btn btn-primary btn-pill">Open Workspace</Link>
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
