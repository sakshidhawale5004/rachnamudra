/* Single source of truth for all 30 pages of RoomSketch */

export const ALL_PAGES = [
  // Marketing & Public Discovery (10 pages)
  { path: '/', title: 'Home', group: 'Public', icon: 'home', keywords: 'landing overview hero transform' },
  { path: '/features', title: 'Features', group: 'Public', icon: 'sparkles', keywords: 'capabilities ai floor plan catalog' },
  { path: '/pricing', title: 'Pricing', group: 'Public', icon: 'creditCard', keywords: 'plans billing pro studio enterprise credits' },
  { path: '/showcase', title: 'Showcase Gallery', group: 'Public', icon: 'image', keywords: 'community inspiration examples renders' },
  { path: '/templates', title: 'Templates & Spaces', group: 'Public', icon: 'board', keywords: 'starters blueprints layouts remix' },
  { path: '/enterprise', title: 'Enterprise', group: 'Public', icon: 'building', keywords: 'agencies studios white label sso api' },
  { path: '/about', title: 'About', group: 'Public', icon: 'globe', keywords: 'mission team philosophy story' },
  { path: '/blog', title: 'Design Journal', group: 'Public', icon: 'book', keywords: 'articles guides trends insights' },
  { path: '/contact', title: 'Contact & Demo', group: 'Public', icon: 'mail', keywords: 'sales demo book inquiry support' },
  { path: '/help', title: 'Help Center', group: 'Public', icon: 'help', keywords: 'docs faq shortcuts tutorials' },

  // Auth & Onboarding (1 page)
  { path: '/login', title: 'Sign In & Onboarding', group: 'Auth', icon: 'lock', keywords: 'login signup register account' },

  // SaaS Workspace (19 pages)
  { path: '/app', title: 'Dashboard', group: 'Overview', icon: 'dashboard', keywords: 'home summary kpi recent projects' },
  { path: '/app/projects', title: 'Projects', group: 'Overview', icon: 'folder', keywords: 'all rooms library create' },
  { path: '/app/projects/prj-horizon', title: 'Project Detail', group: 'Overview', icon: 'fileText', keywords: 'rooms specs milestones horizon villa', hideInSidebar: true },

  { path: '/app/studio', title: 'AI Design Studio', group: 'Create & AI', icon: 'sparkles', keywords: 'canvas transform render hotspots shoppable', badge: 'AI' },
  { path: '/app/generate', title: 'New Design Wizard', group: 'Create & AI', icon: 'wand', keywords: 'upload photo blueprint prompt start' },
  { path: '/app/floor-plan', title: '2D / 3D Floor Plan', group: 'Create & AI', icon: 'floorplan', keywords: 'cad map drag drop furniture layout' },

  { path: '/app/compare', title: 'Side-by-Side Compare', group: 'Visualize', icon: 'compare', keywords: 'before after slider concept diff' },
  { path: '/app/renders', title: 'Renders Gallery', group: 'Visualize', icon: 'image', keywords: 'history 4k upscale versions downloads' },
  { path: '/app/materials', title: 'Materials & Palettes', group: 'Visualize', icon: 'palette', keywords: 'stone oak boucle swatches paint' },
  { path: '/app/lighting', title: 'Lighting Simulator', group: 'Visualize', icon: 'sun', keywords: 'kelvin time of day dusk golden hour' },

  { path: '/app/catalog', title: 'Furniture Catalog', group: 'Library & Shop', icon: 'sofa', keywords: 'shop products decor chairs lamps' },
  { path: '/app/moodboards', title: 'Moodboards', group: 'Library & Shop', icon: 'board', keywords: 'pinboard collage inspiration swatches' },
  { path: '/app/budget', title: 'Budget Estimator', group: 'Library & Shop', icon: 'wallet', keywords: 'cost breakdown savings tier estimator' },
  { path: '/app/shopping-list', title: 'Spec Sheet & Cart', group: 'Library & Shop', icon: 'receipt', keywords: 'boq procurement cart checkout order' },

  { path: '/app/clients', title: 'Clients & Approvals', group: 'Studio & Ops', icon: 'users', keywords: 'crm portal review comments approve' },
  { path: '/app/team', title: 'Team & Roles', group: 'Studio & Ops', icon: 'user', keywords: 'seats collaborators permissions invite' },
  { path: '/app/analytics', title: 'Analytics & Insights', group: 'Studio & Ops', icon: 'chart', keywords: 'metrics charts velocity revenue' },
  { path: '/app/exports', title: 'Exports & Delivery', group: 'Studio & Ops', icon: 'download', keywords: 'pdf dwg dxf glb 3d csv pack' },
  { path: '/app/settings', title: 'Workspace Settings', group: 'Studio & Ops', icon: 'settings', keywords: 'billing profile units api keys' },
];

export const SIDEBAR_GROUPS = ['Overview', 'Create & AI', 'Visualize', 'Library & Shop', 'Studio & Ops'];
