import { useEffect } from 'react';
import { STUDIO } from '../data/studio.js';

const LINKS = [
  { label: 'The walk', href: '#top' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Studio', href: '#studio' },
  { label: 'Contact', href: '#contact' },
];

export default function MenuDrawer({ open, onClose, onGoTop }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  return (
    <div
      className={`menu-drawer${open ? ' open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      aria-hidden={!open}
    >
      <button
        type="button"
        className="menu-close"
        aria-label="Close menu"
        onClick={onClose}
      >
        ×
      </button>

      <nav className="menu-links" aria-label="Menu navigation">
        {LINKS.map((item, i) => (
          <a
            key={item.href}
            href={item.href}
            style={{ transitionDelay: open ? `${i * 55}ms` : '0ms' }}
            onClick={(e) => {
              onClose();
              if (item.href === '#top') {
                e.preventDefault();
                onGoTop();
              }
            }}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className="menu-footer mono">
        <div>
          {STUDIO.phones[0].short} · {STUDIO.phones[1].short}
          <br />
          {STUDIO.email}
        </div>
        <div>
          {STUDIO.leadName}
          <br />
          {STUDIO.instagramHandle}
        </div>
      </div>
    </div>
  );
}
