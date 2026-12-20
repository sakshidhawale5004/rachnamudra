export const STUDIO = {
  brand: 'Rachnamudra',
  brandUpper: 'RACHNAMUDRA',
  tagline: 'Architectural Design & Build',
  taglineSplit: ['Architectural', 'Design & Build'],
  leadName: 'Er. Rushikesh Pandurang Shitole',
  credentials: 'M.Tech Structure (pursuing) · B.E. Civil',
  phones: [
    { display: '+91 96238 16826', short: '96238 16826', href: 'tel:+919623816826' },
    { display: '+91 91194 21762', short: '91194 21762', href: 'tel:+919119421762' },
  ],
  whatsappNumber: '919623816826',
  email: 'rachnamudradesigns@gmail.com',
  instagramHandle: '@rachnamudra_designs',
  instagramUrl: 'https://www.instagram.com/rachnamudra_designs/',
  year: 2026,
  services: [
    {
      id: 'architecture',
      title: 'Architecture',
      description:
        'Homes and buildings designed from the site up: layouts, elevations and structure drawn together.',
      path: 'M6 56h52M12 56V30l20-16 20 16v26M24 56V40h16v16M32 14V6M18 34h8v6h-8zM38 34h8v6h-8z',
    },
    {
      id: 'interiors',
      title: 'Interiors',
      description:
        'Furniture, lighting, materials and joinery chosen as one, room by room.',
      path: 'M8 44h40v8H8zM12 52v4M44 52v4M8 44v-8a4 4 0 0 1 8 0v8M40 44v-8a4 4 0 0 1 8 0v8M16 40h24M54 56V22M54 22c-6 0-8 4-8 8h16c0-4-2-8-8-8z',
    },
    {
      id: 'planning',
      title: 'Planning',
      description:
        'Space planning, working drawings and approvals settled before work begins.',
      path: 'M8 8h48v48H8zM8 30h20M28 8v14M28 30v26M28 40h28M42 40v16M36 8v12h20',
    },
    {
      id: 'execution',
      title: 'Execution',
      description:
        'Our own team on site, building what was drawn. Design and build under one name.',
      path: 'M10 56h44M18 56V14h4v42M22 14h30M48 14v10M46 24h4v6h-4zM22 22l8-8M22 30l16-16M14 56V44h8',
    },
  ],
  serviceOptions: [
    'Interiors',
    'Architecture',
    'Planning',
    'Execution',
    'Complete design & build',
  ],
};

export function buildWhatsAppUrl({ name, phone, service, roomRef, message }) {
  const cleanName = name?.trim() || '—';
  const cleanPhone = phone?.trim() ? ` (${phone.trim()})` : '';
  const refLine = roomRef ? `\nInspired by: ${roomRef}` : '';
  const body = message?.trim() ? `\n${message.trim()}` : '';
  const text = `Hello Rachnamudra, I'm ${cleanName}${cleanPhone}.\nI need help with: ${service}.${refLine}${body}`;
  return `https://wa.me/${STUDIO.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
