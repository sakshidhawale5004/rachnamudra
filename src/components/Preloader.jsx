import BrandMark from './BrandMark.jsx';

export default function Preloader({ progress, done }) {
  const pct = Math.min(100, Math.round(progress * 100));
  return (
    <div className={`preloader${done ? ' done' : ''}`} aria-hidden={done}>
      <div className="preloader-inner">
        <BrandMark className="preloader-mark" />
        <div className="preloader-track">
          <div className="preloader-fill" style={{ width: `${pct}%` }} />
        </div>
        <p className="mono preloader-caption">
          {done ? 'Welcome inside' : `Preparing the residence · ${pct}%`}
        </p>
      </div>
    </div>
  );
}
