/* Single source of truth for all 30 pages of Rachnamudra — Architectural Design & Build */

export const ALL_PAGES = [
  // Public Studio & Portfolio Pages (10 pages)
  { path: '/', title: 'Home', group: 'Public', icon: 'home', keywords: 'rachnamudra architecture interiors planning execution' },
  { path: '/features', title: 'Services & Process', group: 'Public', icon: 'building', keywords: 'architecture interiors planning execution turnkey build' },
  { path: '/pricing', title: 'Packages & Fees', group: 'Public', icon: 'creditCard', keywords: 'packages fees pricing consultation estimate turnkey' },
  { path: '/showcase', title: 'Before & After Portfolio', group: 'Public', icon: 'image', keywords: 'projects transformations residential villa gallery' },
  { path: '/templates', title: 'Design Blueprints', group: 'Public', icon: 'board', keywords: 'layouts plans villas apartments templates' },
  { path: '/enterprise', title: 'Turnkey Execution', group: 'Public', icon: 'shield', keywords: 'site supervision civil structural turnkey build commercial' },
  { path: '/about', title: 'About Rachnamudra', group: 'Public', icon: 'globe', keywords: 'rushikesh shitole founder mtech structure be civil' },
  { path: '/blog', title: 'Design Journal', group: 'Public', icon: 'book', keywords: 'articles guides architecture lighting civil structure' },
  { path: '/contact', title: 'Contact & Consultation', group: 'Public', icon: 'mail', keywords: 'whatsapp phone 9623816826 9119421762 instagram inquiry' },
  { path: '/help', title: 'Client Guide & FAQ', group: 'Public', icon: 'help', keywords: 'docs faq process shortcuts walkthrough' },

  // Client Portal Access (1 page)
  { path: '/login', title: 'Client Portal Login', group: 'Auth', icon: 'lock', keywords: 'signin signup client portal access' },

  // Rachnamudra Design & Build Studio Workspace (19 pages)
  { path: '/app', title: 'Studio Dashboard', group: 'Overview', icon: 'dashboard', keywords: 'home summary projects kpi progress' },
  { path: '/app/projects', title: 'Projects Portfolio', group: 'Overview', icon: 'folder', keywords: 'all projects villas residences status' },
  { path: '/app/projects/prj-horizon', title: 'Project Dossier', group: 'Overview', icon: 'fileText', keywords: 'rooms drawings milestones site', hideInSidebar: true },

  { path: '/app/studio', title: 'Design Studio Canvas', group: 'Design & Plan', icon: 'sparkles', keywords: 'interior concept render hotspots swap materials', badge: 'LIVE' },
  { path: '/app/generate', title: 'Project Brief Wizard', group: 'Design & Plan', icon: 'wand', keywords: 'new brief upload photo plan prompt' },
  { path: '/app/floor-plan', title: '2D / 3D Floor Plan', group: 'Design & Plan', icon: 'floorplan', keywords: 'cad layout plan furniture dimensions cutaway' },

  { path: '/app/compare', title: 'Concept Compare', group: 'Visualize', icon: 'compare', keywords: 'before after slider revision diff' },
  { path: '/app/renders', title: 'Renders Archive', group: 'Visualize', icon: 'image', keywords: 'elevations 3d views history download' },
  { path: '/app/materials', title: 'Materials & Finishes', group: 'Visualize', icon: 'palette', keywords: 'concrete travertine oak limewash brass swatches' },
  { path: '/app/lighting', title: 'Lighting Study', group: 'Visualize', icon: 'sun', keywords: 'daylight dusk kelvin warm lighting' },

  { path: '/app/catalog', title: 'Material & FF&E Library', group: 'Library & BOQ', icon: 'sofa', keywords: 'furniture fixtures finishes catalog swaps' },
  { path: '/app/moodboards', title: 'Moodboards', group: 'Library & BOQ', icon: 'board', keywords: 'collage inspiration board swatches' },
  { path: '/app/budget', title: 'Cost Estimator', group: 'Library & BOQ', icon: 'wallet', keywords: 'budget breakdown savings estimate' },
  { path: '/app/shopping-list', title: 'BOQ & Spec Sheet', group: 'Library & BOQ', icon: 'receipt', keywords: 'bill of quantities procurement csv' },

  { path: '/app/clients', title: 'Clients & Approvals', group: 'Execution & Ops', icon: 'users', keywords: 'crm portal approvals feedback' },
  { path: '/app/team', title: 'Studio Team', group: 'Execution & Ops', icon: 'user', keywords: 'architects civil engineers site supervisors' },
  { path: '/app/analytics', title: 'Studio Metrics', group: 'Execution & Ops', icon: 'chart', keywords: 'insights velocity budget performance' },
  { path: '/app/exports', title: 'Drawings & Exports', group: 'Execution & Ops', icon: 'download', keywords: 'cad dxf pdf presentation boq csv' },
  { path: '/app/settings', title: 'Studio Settings', group: 'Execution & Ops', icon: 'settings', keywords: 'profile units notifications api billing' },
];

export const SIDEBAR_GROUPS = ['Overview', 'Design & Plan', 'Visualize', 'Library & BOQ', 'Execution & Ops'];
