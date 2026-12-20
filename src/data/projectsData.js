/* Rich seed data powering all 30 pages of RoomSketch */

export const STYLES = [
  { id: 'Minimalist', label: 'Minimalist', swatch: '#D6D0C5', desc: 'Quiet stone, plaster & warm oak', image: '/rooms/room-0-entry.jpg' },
  { id: 'Scandinavian', label: 'Scandinavian', swatch: '#E9E4DA', desc: 'Pale oak, bright linen & airy light', image: '/rooms/room-1-living.jpg' },
  { id: 'Japandi', label: 'Japandi', swatch: '#C49A6C', desc: 'Low joinery, raw ceramic & shadow', image: '/rooms/room-4-suite.jpg' },
  { id: 'Mid-Century', label: 'Mid-Century', swatch: '#9A633C', desc: 'Walnut slats, cognac & brass', image: '/rooms/room-3-kitchen.jpg' },
  { id: 'Contemporary', label: 'Contemporary', swatch: '#5E656B', desc: 'Bold glazing, steel & monolithic forms', image: '/rooms/room-7-view.jpg' },
  { id: 'Biophilic', label: 'Biophilic', swatch: '#6B7D59', desc: 'Courtyard planting & organic stone', image: '/rooms/room-5-garden.jpg' },
];

export const PALETTES = [
  { id: 'pal-sand', name: 'Desert Travertine', colors: ['#F2EFE9', '#D6CCBD', '#B8895A', '#56493E', '#1C1A18'] },
  { id: 'pal-sage', name: 'Olive Courtyard', colors: ['#F4F3EE', '#C8CCB9', '#6D7E5C', '#3F4B38', '#1F211E'] },
  { id: 'pal-terra', name: 'Warm Terracotta', colors: ['#F5EFE8', '#DFC9B5', '#C2653A', '#7A3E24', '#231C18'] },
  { id: 'pal-coast', name: 'Horizon Mist', colors: ['#F3F5F6', '#CED7DC', '#6D92A2', '#3B5666', '#1A2228'] },
  { id: 'pal-noir', name: 'Smoked Walnut', colors: ['#ECEAE4', '#B5A897', '#6E5541', '#3B2F27', '#141312'] },
];

export const SEED_PROJECTS = [
  {
    id: 'prj-horizon',
    name: 'Horizon Pavilion Residence',
    client: 'Maya & Arjun Mehta',
    location: 'Malibu, CA',
    type: 'Residential Villa',
    style: 'Minimalist',
    status: 'In Review',
    progress: 78,
    sqft: 3420,
    budget: 84000,
    spent: 61450,
    updatedAt: '2h ago',
    cover: '/rooms/room-7-view.jpg',
    beforeImage: '/rooms/room-0-entry.jpg',
    rooms: [
      { id: 'rm-1', name: 'Living Pavilion', sqft: 640, style: 'Minimalist', status: 'Approved', image: '/rooms/room-1-living.jpg', budget: 24500 },
      { id: 'rm-2', name: 'Dining Courtyard', sqft: 480, style: 'Scandinavian', status: 'In Review', image: '/rooms/room-2-dining.jpg', budget: 14200 },
      { id: 'rm-3', name: 'Kitchen & Island', sqft: 410, style: 'Contemporary', status: 'Approved', image: '/rooms/room-3-kitchen.jpg', budget: 18600 },
      { id: 'rm-4', name: 'Primary Suite', sqft: 560, style: 'Japandi', status: 'Drafting', image: '/rooms/room-4-suite.jpg', budget: 15800 },
      { id: 'rm-5', name: 'Limestone Bath', sqft: 320, style: 'Minimalist', status: 'In Review', image: '/rooms/room-6-bath.jpg', budget: 10900 },
    ],
    milestones: [
      { title: 'Baseline Photo & Blueprint Scan', date: 'Dec 02', done: true },
      { title: 'AI Concept Round 1 (6 styles)', date: 'Dec 06', done: true },
      { title: '2D / 3D Floor Plan Approval', date: 'Dec 11', done: true },
      { title: 'Final Material & Lighting Sign-off', date: 'Dec 22', done: false },
      { title: 'Vendor Procurement & Delivery Pack', date: 'Jan 08', done: false },
    ],
    collaborators: ['EL', 'RS', 'NK'],
  },
  {
    id: 'prj-atelier',
    name: 'NoHo Concrete Loft',
    client: 'Clara Lindholm',
    location: 'New York, NY',
    type: 'Apartment Loft',
    style: 'Japandi',
    status: 'Approved',
    progress: 100,
    sqft: 1840,
    budget: 46000,
    spent: 43200,
    updatedAt: 'Yesterday',
    cover: '/rooms/room-4-suite.jpg',
    beforeImage: '/rooms/room-0-entry.jpg',
    rooms: [
      { id: 'rm-a1', name: 'Entry Portal', sqft: 220, style: 'Minimalist', status: 'Approved', image: '/rooms/room-0-entry.jpg', budget: 6400 },
      { id: 'rm-a2', name: 'Bedroom Sanctuary', sqft: 440, style: 'Japandi', status: 'Approved', image: '/rooms/room-4-suite.jpg', budget: 19200 },
      { id: 'rm-a3', name: 'Garden Reading Room', sqft: 360, style: 'Biophilic', status: 'Approved', image: '/rooms/room-5-garden.jpg', budget: 12100 },
    ],
    milestones: [
      { title: 'Initial Concept Deck', date: 'Nov 14', done: true },
      { title: 'Furniture Swaps & BOQ', date: 'Nov 28', done: true },
      { title: 'Client Sign-Off & Exports', date: 'Dec 14', done: true },
    ],
    collaborators: ['EL', 'MP'],
  },
  {
    id: 'prj-veranda',
    name: 'Olive Grove Dining House',
    client: 'Sora Hospitality',
    location: 'Austin, TX',
    type: 'Boutique Dining',
    style: 'Scandinavian',
    status: 'Drafting',
    progress: 42,
    sqft: 2680,
    budget: 112000,
    spent: 38900,
    updatedAt: 'Dec 17',
    cover: '/rooms/room-2-dining.jpg',
    beforeImage: '/rooms/room-3-kitchen.jpg',
    rooms: [
      { id: 'rm-v1', name: 'Main Dining Hall', sqft: 1120, style: 'Scandinavian', status: 'Drafting', image: '/rooms/room-2-dining.jpg', budget: 54000 },
      { id: 'rm-v2', name: 'Chef Show Kitchen', sqft: 580, style: 'Contemporary', status: 'In Review', image: '/rooms/room-3-kitchen.jpg', budget: 38000 },
    ],
    milestones: [
      { title: 'CAD Floor Plan Import', date: 'Dec 09', done: true },
      { title: 'Lighting & Dusk Simulation', date: 'Dec 21', done: false },
      { title: 'Custom Millwork Specs', date: 'Jan 12', done: false },
    ],
    collaborators: ['RS', 'NK', 'JC'],
  },
  {
    id: 'prj-solstice',
    name: 'Solstice Garden Penthouse',
    client: 'Daniel & Priya Rao',
    location: 'Pune, IN',
    type: 'Penthouse',
    style: 'Biophilic',
    status: 'In Progress',
    progress: 64,
    sqft: 2950,
    budget: 68500,
    spent: 41200,
    updatedAt: 'Dec 16',
    cover: '/rooms/room-5-garden.jpg',
    beforeImage: '/rooms/room-0-entry.jpg',
    rooms: [
      { id: 'rm-s1', name: 'Garden Suite', sqft: 490, style: 'Biophilic', status: 'Approved', image: '/rooms/room-5-garden.jpg', budget: 19400 },
      { id: 'rm-s2', name: 'Horizon Lounge', sqft: 710, style: 'Contemporary', status: 'Drafting', image: '/rooms/room-7-view.jpg', budget: 29100 },
    ],
    milestones: [
      { title: 'Site Walkthrough & Measurements', date: 'Dec 01', done: true },
      { title: 'AI Rendering Concepts', date: 'Dec 10', done: true },
      { title: 'Procurement Package', date: 'Dec 29', done: false },
    ],
    collaborators: ['RS', 'EL'],
  },
  {
    id: 'prj-monolith',
    name: 'Kanso Spa & Bath Retreat',
    client: 'Eira Wellness',
    location: 'Kyoto, JP',
    type: 'Hospitality',
    style: 'Minimalist',
    status: 'Approved',
    progress: 92,
    sqft: 1520,
    budget: 59000,
    spent: 52800,
    updatedAt: 'Dec 14',
    cover: '/rooms/room-6-bath.jpg',
    beforeImage: '/rooms/room-0-entry.jpg',
    rooms: [
      { id: 'rm-m1', name: 'Soaking Suite 01', sqft: 380, style: 'Minimalist', status: 'Approved', image: '/rooms/room-6-bath.jpg', budget: 28000 },
      { id: 'rm-m2', name: 'Arrival Threshold', sqft: 260, style: 'Japandi', status: 'Approved', image: '/rooms/room-0-entry.jpg', budget: 14000 },
    ],
    milestones: [
      { title: 'Stone & Micro-cement Lab', date: 'Nov 22', done: true },
      { title: 'Lighting Kelvin Calibration', date: 'Dec 08', done: true },
      { title: 'Final 4K Delivery Pack', date: 'Dec 20', done: false },
    ],
    collaborators: ['NK', 'MP'],
  },
  {
    id: 'prj-timber',
    name: 'Cedar & Concrete Kitchen Lab',
    client: 'Tomás Rivera',
    location: 'Lisbon, PT',
    type: 'Renovation',
    style: 'Mid-Century',
    status: 'In Progress',
    progress: 55,
    sqft: 1180,
    budget: 39000,
    spent: 19400,
    updatedAt: 'Dec 12',
    cover: '/rooms/room-3-kitchen.jpg',
    beforeImage: '/rooms/room-0-entry.jpg',
    rooms: [
      { id: 'rm-t1', name: 'Waterfall Kitchen', sqft: 410, style: 'Mid-Century', status: 'In Review', image: '/rooms/room-3-kitchen.jpg', budget: 26000 },
      { id: 'rm-t2', name: 'Breakfast Nook', sqft: 240, style: 'Scandinavian', status: 'Drafting', image: '/rooms/room-2-dining.jpg', budget: 13000 },
    ],
    milestones: [
      { title: 'Blueprint Tracing', date: 'Dec 04', done: true },
      { title: 'Island Slab Selection', date: 'Dec 19', done: false },
    ],
    collaborators: ['EL', 'JC'],
  },
];

export const SEED_RENDERS = [
  { id: 'rnd-1', title: 'Living Pavilion — Warm Morning', project: 'Horizon Pavilion', room: 'Living Room', style: 'Minimalist', resolution: '4K', time: '24 min ago', image: '/rooms/room-1-living.jpg', liked: true, version: 'v4' },
  { id: 'rnd-2', title: 'Grand Horizon — Dusk Sheer', project: 'Horizon Pavilion', room: 'Living Room', style: 'Contemporary', resolution: '4K', time: '2h ago', image: '/rooms/room-7-view.jpg', liked: true, version: 'v3' },
  { id: 'rnd-3', title: 'Primary Suite — Amber Backlight', project: 'NoHo Concrete Loft', room: 'Bedroom', style: 'Japandi', resolution: '2K', time: '5h ago', image: '/rooms/room-4-suite.jpg', liked: false, version: 'v2' },
  { id: 'rnd-4', title: 'Courtyard Dining — Honey Oak', project: 'Olive Grove', room: 'Dining Room', style: 'Scandinavian', resolution: '4K', time: 'Yesterday', image: '/rooms/room-2-dining.jpg', liked: true, version: 'v5' },
  { id: 'rnd-5', title: 'Waterfall Island — Travertine', project: 'Cedar Kitchen Lab', room: 'Kitchen', style: 'Mid-Century', resolution: '2K', time: 'Dec 18', image: '/rooms/room-3-kitchen.jpg', liked: false, version: 'v1' },
  { id: 'rnd-6', title: 'Limestone Bath — Halo Vanity', project: 'Kanso Spa Retreat', room: 'Bathroom', style: 'Minimalist', resolution: '4K', time: 'Dec 17', image: '/rooms/room-6-bath.jpg', liked: true, version: 'v3' },
  { id: 'rnd-7', title: 'Garden Sanctuary — Oatmeal Linen', project: 'Solstice Penthouse', room: 'Bedroom', style: 'Biophilic', resolution: '2K', time: 'Dec 16', image: '/rooms/room-5-garden.jpg', liked: false, version: 'v2' },
  { id: 'rnd-8', title: 'Monolith Portal — Threshold', project: 'NoHo Concrete Loft', room: 'Entryway', style: 'Minimalist', resolution: '4K', time: 'Dec 14', image: '/rooms/room-0-entry.jpg', liked: false, version: 'v1' },
];

export const INITIAL_FLOOR_ITEMS = [
  { id: 'fi-1', name: 'Curved Bouclé Sofa', kind: 'sofa', x: 160, y: 120, w: 170, h: 66, r: 0, color: '#EAE3D6', room: 'Living' },
  { id: 'fi-2', name: 'Travertine Coffee Table', kind: 'table', x: 196, y: 210, w: 98, h: 52, r: 0, color: '#D7CFC2', room: 'Living' },
  { id: 'fi-3', name: 'Leather Lounge Chair', kind: 'chair', x: 358, y: 178, w: 56, h: 56, r: 22, color: '#B4794E', room: 'Living' },
  { id: 'fi-4', name: 'Wool Area Rug 9×12', kind: 'rug', x: 132, y: 102, w: 296, h: 192, r: 0, color: '#E9E4DC', room: 'Living', locked: false, isRug: true },
  { id: 'fi-5', name: 'Honey Oak Dining Table', kind: 'dining', x: 478, y: 118, w: 158, h: 74, r: 0, color: '#C69966', room: 'Dining' },
  { id: 'fi-6', name: 'Kitchen Stone Island', kind: 'island', x: 486, y: 268, w: 168, h: 62, r: 0, color: '#DCD6CB', room: 'Kitchen' },
  { id: 'fi-7', name: 'King Platform Bed', kind: 'bed', x: 128, y: 368, w: 138, h: 146, r: 0, color: '#E6D9C7', room: 'Suite' },
  { id: 'fi-8', name: 'Freestanding Soak Tub', kind: 'tub', x: 432, y: 398, w: 102, h: 54, r: 0, color: '#F5F4F0', room: 'Bath' },
  { id: 'fi-9', name: 'Courtyard Olive Tree', kind: 'plant', x: 668, y: 114, w: 52, h: 52, r: 0, color: '#7D9268', room: 'Dining' },
];

export const MATERIALS_LIBRARY = [
  { id: 'mat-1', name: 'Roman Honed Travertine', category: 'Stone', tone: '#D8CFC2', sheen: 'Matte', origin: 'Tivoli, IT', priceSqft: 34, sustainability: 'A' },
  { id: 'mat-2', name: 'Board-Formed Concrete', category: 'Stone', tone: '#AAA399', sheen: 'Raw Matte', origin: 'Architectural Cast', priceSqft: 19, sustainability: 'B+' },
  { id: 'mat-3', name: 'Quarter-Sawn Honey Oak', category: 'Wood', tone: '#BA8C59', sheen: 'Satin Oil', origin: 'FSC European', priceSqft: 26, sustainability: 'A+' },
  { id: 'mat-4', name: 'Fluted Smoked Walnut', category: 'Wood', tone: '#584132', sheen: 'Low Lustre', origin: 'North America', priceSqft: 38, sustainability: 'A' },
  { id: 'mat-5', name: 'Belgian Wool Bouclé', category: 'Textile', tone: '#E2D9CC', sheen: 'Tactile', origin: 'Flanders, BE', priceSqft: 28, sustainability: 'A' },
  { id: 'mat-6', name: 'Stonewashed Oatmeal Linen', category: 'Textile', tone: '#CBC0B0', sheen: 'Soft Matte', origin: 'Lithuania', priceSqft: 16, sustainability: 'A+' },
  { id: 'mat-7', name: 'Warm Limewash Plaster', category: 'Wall Finish', tone: '#D2C8BA', sheen: 'Chalky', origin: 'Mineral Blend', priceSqft: 9, sustainability: 'A+' },
  { id: 'mat-8', name: 'Brushed Unlacquered Brass', category: 'Metal', tone: '#BFA065', sheen: 'Living Patina', origin: 'Milan, IT', priceSqft: 44, sustainability: 'A' },
  { id: 'mat-9', name: 'Blackened Architectural Steel', category: 'Metal', tone: '#22201E', sheen: 'Waxed Matte', origin: 'Local Fab', priceSqft: 22, sustainability: 'B+' },
  { id: 'mat-10', name: 'Cognac Saddle Leather', category: 'Textile', tone: '#9C623B', sheen: 'Natural', origin: 'Tuscany, IT', priceSqft: 42, sustainability: 'B' },
  { id: 'mat-11', name: 'Pale Limestone Slab', category: 'Stone', tone: '#DDD7CE', sheen: 'Honed', origin: 'Portugal', priceSqft: 31, sustainability: 'A' },
  { id: 'mat-12', name: 'Terracotta Kiln Tile', category: 'Ceramic', tone: '#BE6E46', sheen: 'Handmade', origin: 'Oaxaca, MX', priceSqft: 18, sustainability: 'A+' },
];

export const MOODBOARDS = [
  {
    id: 'mb-1',
    title: 'Desert Concrete & Warm Oak',
    project: 'Horizon Pavilion Residence',
    updated: '2h ago',
    palette: ['#F2EFE9', '#D6CCBD', '#B8895A', '#56493E', '#1C1A18'],
    items: [
      { id: 'mi-1', title: 'Living Pavilion Light Study', type: 'Photo', image: '/rooms/room-1-living.jpg', note: 'Keep drapery full height' },
      { id: 'mi-2', title: 'Travertine Waterfall Detail', type: 'Material', image: '/rooms/room-3-kitchen.jpg', note: '40mm mitered edge' },
      { id: 'mi-3', title: 'Dining Table Grain Match', type: 'Furniture', image: '/rooms/room-2-dining.jpg', note: 'Solid oil finish' },
      { id: 'mi-4', title: 'Entry Concrete Texture', type: 'Texture', image: '/rooms/room-0-entry.jpg', note: '120mm cedar board grain' },
    ],
  },
  {
    id: 'mb-2',
    title: 'Quiet Japandi Sanctuary',
    project: 'NoHo Concrete Loft',
    updated: 'Yesterday',
    palette: ['#F4F2EC', '#D1C4B2', '#A67C52', '#5F6C4C', '#24211E'],
    items: [
      { id: 'mi-5', title: 'Backlit Oak Headboard', type: 'Photo', image: '/rooms/room-4-suite.jpg', note: '2700K indirect LED strip' },
      { id: 'mi-6', title: 'Garden Linen Palette', type: 'Textile', image: '/rooms/room-5-garden.jpg', note: 'Oatmeal wool + washed flax' },
      { id: 'mi-7', title: 'Limestone Soaking Vessel', type: 'Fixture', image: '/rooms/room-6-bath.jpg', note: 'Matte black deck spout' },
    ],
  },
];

export const CLIENTS = [
  { id: 'cl-1', name: 'Maya & Arjun Mehta', company: 'Private Residence', project: 'Horizon Pavilion', status: 'Pending Approval', budget: '$84,000', lastActivity: '22m ago', avatar: 'MM', color: '#C2653A', comments: 4 },
  { id: 'cl-2', name: 'Clara Lindholm', company: 'Lindholm Studio', project: 'NoHo Concrete Loft', status: 'Approved', budget: '$46,000', lastActivity: '3h ago', avatar: 'CL', color: '#2E6651', comments: 12 },
  { id: 'cl-3', name: 'Sora Hospitality', company: 'Sora Group LLC', project: 'Olive Grove Dining', status: 'Feedback Sent', budget: '$112,000', lastActivity: 'Yesterday', avatar: 'SH', color: '#285B86', comments: 7 },
  { id: 'cl-4', name: 'Daniel & Priya Rao', company: 'Private Client', project: 'Solstice Penthouse', status: 'In Review', budget: '$68,500', lastActivity: 'Dec 17', avatar: 'DR', color: '#7D6045', comments: 2 },
  { id: 'cl-5', name: 'Eira Wellness', company: 'Eira Hospitality', project: 'Kanso Spa Retreat', status: 'Approved', budget: '$59,000', lastActivity: 'Dec 14', avatar: 'EW', color: '#4A554A', comments: 9 },
];

export const TEAM_MEMBERS = [
  { id: 'tm-1', name: 'Elena Rostova', role: 'Owner & Principal', email: 'elena@roomsketch.app', seats: 'Active', projects: 12, renders: 482, avatar: 'EL', color: '#141312', status: 'Online' },
  { id: 'tm-2', name: 'Rushikesh Shitole', role: 'Lead Architect', email: 'rushi@roomsketch.app', seats: 'Active', projects: 9, renders: 318, avatar: 'RS', color: '#C2653A', status: 'Online' },
  { id: 'tm-3', name: 'Nadia Kim', role: 'Senior Interior Designer', email: 'nadia@roomsketch.app', seats: 'Active', projects: 7, renders: 264, avatar: 'NK', color: '#2E6651', status: 'Away' },
  { id: 'tm-4', name: 'Mateo Paredes', role: '3D Visualization Lead', email: 'mateo@roomsketch.app', seats: 'Active', projects: 6, renders: 510, avatar: 'MP', color: '#285B86', status: 'Online' },
  { id: 'tm-5', name: 'Julian Chen', role: 'Procurement Manager', email: 'julian@roomsketch.app', seats: 'Invited', projects: 3, renders: 44, avatar: 'JC', color: '#7B6751', status: 'Pending' },
];

export const TEMPLATES = [
  { id: 'tpl-1', name: 'Concrete Pavilion Living', category: 'Living Room', style: 'Minimalist', sqft: '640 sq ft', image: '/rooms/room-1-living.jpg', items: 14, popularity: '2.4k remixes' },
  { id: 'tpl-2', name: 'Honey Oak Courtyard Dining', category: 'Dining Room', style: 'Scandinavian', sqft: '480 sq ft', image: '/rooms/room-2-dining.jpg', items: 11, popularity: '1.9k remixes' },
  { id: 'tpl-3', name: 'Monolith Waterfall Kitchen', category: 'Kitchen', style: 'Contemporary', sqft: '410 sq ft', image: '/rooms/room-3-kitchen.jpg', items: 16, popularity: '3.1k remixes' },
  { id: 'tpl-4', name: 'Floating Joinery Suite', category: 'Bedroom', style: 'Japandi', sqft: '560 sq ft', image: '/rooms/room-4-suite.jpg', items: 12, popularity: '4.2k remixes' },
  { id: 'tpl-5', name: 'Indoor-Outdoor Garden Suite', category: 'Bedroom', style: 'Biophilic', sqft: '390 sq ft', image: '/rooms/room-5-garden.jpg', items: 9, popularity: '1.5k remixes' },
  { id: 'tpl-6', name: 'Limestone Sanctuary Bath', category: 'Bathroom', style: 'Minimalist', sqft: '320 sq ft', image: '/rooms/room-6-bath.jpg', items: 8, popularity: '2.1k remixes' },
  { id: 'tpl-7', name: 'Panoramic Glass Lounge', category: 'Living Room', style: 'Contemporary', sqft: '780 sq ft', image: '/rooms/room-7-view.jpg', items: 15, popularity: '2.9k remixes' },
  { id: 'tpl-8', name: 'Architectural Entry Court', category: 'Entryway', style: 'Minimalist', sqft: '420 sq ft', image: '/rooms/room-0-entry.jpg', items: 6, popularity: '1.2k remixes' },
];

export const SHOWCASE_ITEMS = [
  { id: 'sc-1', title: 'Coastal Glass Residence', creator: 'Studio Atelier M', style: 'Minimalist', room: 'Living Room', likes: 1284, before: '/rooms/room-0-entry.jpg', after: '/rooms/room-7-view.jpg', budget: '$28,400' },
  { id: 'sc-2', title: 'Warm Concrete Living Loft', creator: 'Kova Architecture', style: 'Scandinavian', room: 'Living Room', likes: 964, before: '/rooms/room-0-entry.jpg', after: '/rooms/room-1-living.jpg', budget: '$19,200' },
  { id: 'sc-3', title: 'Backlit Oak Primary Suite', creator: 'Sora Interiors', style: 'Japandi', room: 'Bedroom', likes: 1542, before: '/rooms/room-5-garden.jpg', after: '/rooms/room-4-suite.jpg', budget: '$15,800' },
  { id: 'sc-4', title: 'Olive Garden Long Table', creator: 'Nordic Draft', style: 'Scandinavian', room: 'Dining Room', likes: 812, before: '/rooms/room-3-kitchen.jpg', after: '/rooms/room-2-dining.jpg', budget: '$11,400' },
  { id: 'sc-5', title: 'Travertine Island Kitchen', creator: 'Atelier Pietra', style: 'Mid-Century', room: 'Kitchen', likes: 1120, before: '/rooms/room-0-entry.jpg', after: '/rooms/room-3-kitchen.jpg', budget: '$24,600' },
  { id: 'sc-6', title: 'Quiet Limestone Spa Bath', creator: 'Eira Design', style: 'Minimalist', room: 'Bathroom', likes: 1390, before: '/rooms/room-4-suite.jpg', after: '/rooms/room-6-bath.jpg', budget: '$17,900' },
];

export const BLOG_POSTS = [
  {
    id: 'blog-1',
    category: 'AI Workflow',
    title: 'From smartphone snapshot to client-ready floor plan in 4 minutes',
    excerpt: 'How residential studios pair RoomSketch multi-modal inputs with editable 2D spatial checks before presenting a single moodboard.',
    author: 'Elena Rostova',
    date: 'Dec 14, 2026',
    readTime: '6 min read',
    image: '/rooms/room-1-living.jpg',
    body: 'Interior design proposals often stall between inspiration and spatial truth. By ingesting an initial smartphone photograph alongside a rough room perimeter, RoomSketch builds a geometrically grounded scene where every sofa, coffee table, and pendant respects real sightlines and circulation clearances. Designers can iterate six distinct palettes in minutes, convert the winning concept directly into a 2D floor plan with editable furniture coordinates, and export a priced bill of quantities directly to the client portal.',
  },
  {
    id: 'blog-2',
    category: 'Lighting Science',
    title: 'Why 2700K indirect grazing transforms board-formed concrete',
    excerpt: 'A practical studio guide to pairing cool architectural plaster with warm concealed amber washing across dusk transitions.',
    author: 'Rushikesh Shitole',
    date: 'Dec 08, 2026',
    readTime: '5 min read',
    image: '/rooms/room-4-suite.jpg',
    body: 'Raw concrete absorbs cold north light harshly unless countered with low-Kelvin perimeter warmth. In our Lighting Simulator studies, shifting concealed joinery LED strips from 3500K down to 2700K raised perceived spatial comfort dramatically while exposing micro-texture across honey oak and travertine surfaces. Test every material palette under both midday overcast and golden-hour grazing before specifying fixtures.',
  },
  {
    id: 'blog-3',
    category: 'Procurement',
    title: 'Cutting FF&E budgets by 32% with smart visual swaps',
    excerpt: 'Real side-by-side comparisons of sculptural seating, stone plinth tables, and woven rugs that preserve design intent at lower cost.',
    author: 'Nadia Kim',
    date: 'Nov 29, 2026',
    readTime: '7 min read',
    image: '/rooms/room-3-kitchen.jpg',
    body: 'Clients rarely want to compromise silhouette—they want flexible sourcing options. RoomSketch attaches curated look-alike alternatives to every hotspot pin inside a render, surfacing lead time, material composition, and instant budget deltas. Swapping just three anchor items on an average living pavilion regularly saves $4,800 to $8,500 without sacrificing warmth or proportion.',
  },
  {
    id: 'blog-4',
    category: 'Spatial Planning',
    title: 'The 36-inch rule: clearance checklists for open dining & kitchen plans',
    excerpt: 'Ensure waterfall islands, dining benches, and terrace sliders flow effortlessly during gatherings.',
    author: 'Mateo Paredes',
    date: 'Nov 19, 2026',
    readTime: '4 min read',
    image: '/rooms/room-2-dining.jpg',
    body: 'Nothing breaks architectural calm faster than pinched circulation. Inside the RoomSketch 2D Floor Plan editor, toggle dimension guides to verify 42-inch work aisles around stone islands, 36-inch walkways behind dining seating, and uninterrupted natural daylight corridors leading toward courtyard glazing.',
  },
];

export const INITIAL_EXPORTS = [
  { id: 'exp-1', name: 'Horizon_Pavilion_Presentation_v4.pdf', type: 'PDF Deck', project: 'Horizon Pavilion', size: '18.4 MB', date: 'Today, 11:40 AM', status: 'Ready' },
  { id: 'exp-2', name: 'Living_Pavilion_4K_Morning.png', type: '4K Render', project: 'Horizon Pavilion', size: '12.1 MB', date: 'Today, 10:12 AM', status: 'Ready' },
  { id: 'exp-3', name: 'NoHo_Loft_Floorplan_Rev3.dxf', type: 'CAD / DXF', project: 'NoHo Concrete Loft', size: '3.8 MB', date: 'Yesterday', status: 'Ready' },
  { id: 'exp-4', name: 'Olive_Grove_BOQ_Procurement.csv', type: 'CSV Spec', project: 'Olive Grove Dining', size: '420 KB', date: 'Dec 17', status: 'Ready' },
  { id: 'exp-5', name: 'Kanso_Spa_Scene_Model.glb', type: '3D Model', project: 'Kanso Spa Retreat', size: '44.6 MB', date: 'Dec 14', status: 'Ready' },
];

export const INITIAL_NOTIFICATIONS = [
  { id: 'n-1', title: 'Maya Mehta approved Living Pavilion v4', time: '22m ago', unread: true },
  { id: 'n-2', title: '4K render finished: Grand Horizon — Dusk', time: '2h ago', unread: true },
  { id: 'n-3', title: 'Budget alert: 3 swap options save $4,020', time: '5h ago', unread: false },
  { id: 'n-4', title: 'Julian Chen accepted your team invite', time: 'Yesterday', unread: false },
];
