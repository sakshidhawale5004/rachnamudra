import BrandMark from './BrandMark.jsx';
import { STUDIO } from '../data/studio.js';

export default function Header({ solid, onOpenMenu, onGoTop }) {
  return (
    <header className={`site-header${solid ? ' solid' : ''}`}>
      <a
        className="brand-link mono"
        href="#top"
        onClick={(e) => {
          e.preventDefault();
          onGoTop();
        }}
      >
        <BrandMark />
        <span>{STUDIO.brand}</span>
      </a>

      <nav className="header-nav mono" aria-label="Primary navigation">
        <a href="#projects">Projects</a>
        <a href="#studio">Studio</a>
        <a href="#services">Services</a>
        <a href="#contact">Contact</a>
      </nav>

      <div className="header-right mono">
        <span className="header-tag">
          {STUDIO.taglineSplit[0]}
          <br />
          {STUDIO.taglineSplit[1]}
        </span>
        <button
          type="button"
          className="icon-btn"
          aria-label="Open menu"
          onClick={onOpenMenu}
        >
          <span className="dot-grid" aria-hidden="true">
            <b />
            <b />
            <b />
            <b />
          </span>
        </button>
      </div>
    </header>
  );
}
