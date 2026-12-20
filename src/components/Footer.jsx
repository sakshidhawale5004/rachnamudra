import BrandMark from './BrandMark.jsx';
import { STUDIO } from '../data/studio.js';

export default function Footer({ theme, onToggleTheme }) {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <BrandMark />
          <div>
            <strong>{STUDIO.brandUpper}</strong>
            <span className="mono">Architectural · Design &amp; Build</span>
          </div>
        </div>

        <nav className="footer-nav mono" aria-label="Footer navigation">
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#studio">Studio</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="footer-right mono">
          <button
            type="button"
            className="theme-toggle mono"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
          >
            Theme: {theme}
          </button>
          <span>© {STUDIO.year} {STUDIO.brand}</span>
        </div>
      </div>
    </footer>
  );
}
