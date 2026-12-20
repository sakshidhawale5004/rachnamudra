import React from 'react';
import { ContourLines, GoldRuleLabel } from './BrandMotifs.jsx';
import { FloatingRings3D, TiltCard3D } from './Spatial3D.jsx';
import { Link } from '../router.jsx';
import { Icon } from './Icons.jsx';

/* Unique Architectural Hero Component for every public page (5 distinct layouts) */
export function PageHero({
  variant = 'editorial', // 'editorial' | 'diagonal' | 'architectural' | 'spotlight' | 'mahogany'
  kicker,
  title,
  accentWord,
  subtitle,
  image,
  crumb,
  actions,
  rightSlot,
}) {
  if (variant === 'editorial') {
    return (
      <section className="ph-wrap ph-editorial">
        {image && <img src={image} alt="" className="ph-editorial-bg" />}
        <div className="ph-editorial-scrim" />
        <ContourLines position="top-right" color="#EFA724" opacity={0.22} />
        <div className="container" style={{ position: 'relative', zIndex: 3 }}>
          {crumb && (
            <div className="ph-crumb" style={{ color: '#f4c185' }}>
              <Link to="/">Rachnamudra</Link> <span>/</span> <span>{crumb}</span>
            </div>
          )}
          {kicker && (
            <div style={{ marginBottom: 12 }}>
              <GoldRuleLabel size={11} color="#f4c185">{kicker}</GoldRuleLabel>
            </div>
          )}
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(34px, 5vw, 66px)',
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: '-0.03em',
              maxWidth: 880,
              textWrap: 'balance',
            }}
          >
            {title}{' '}
            {accentWord && (
              <span className="font-editorial-italic" style={{ color: '#F4C185', fontWeight: 500, fontSize: '1.12em' }}>
                {accentWord}
              </span>
            )}
          </h1>
          {subtitle && (
            <p style={{ color: 'rgba(250,248,245,0.84)', fontSize: 16.5, maxWidth: 620, marginTop: 16, lineHeight: 1.6 }}>
              {subtitle}
            </p>
          )}
          {actions && <div className="row wrap" style={{ marginTop: 26, gap: 10 }}>{actions}</div>}
        </div>
      </section>
    );
  }

  if (variant === 'diagonal') {
    return (
      <section className="ph-wrap ph-diagonal">
        <div className="ph-diagonal-slab" />
        <ContourLines position="bottom-left" color="#EFA724" opacity={0.34} />
        <div className="container" style={{ position: 'relative', zIndex: 3 }}>
          <div className="grid-2" style={{ gap: 40, alignItems: 'center' }}>
            <div>
              {crumb && (
                <div className="ph-crumb" style={{ color: '#9A3208' }}>
                  <Link to="/">Rachnamudra</Link> <span>/</span> <span>{crumb}</span>
                </div>
              )}
              {kicker && <div style={{ marginBottom: 12 }}><GoldRuleLabel size={11} color="#9A3208">{kicker}</GoldRuleLabel></div>}
              <h1 className="rm-chapter-title" style={{ color: '#141210' }}>
                {title} {accentWord && <span style={{ color: '#9A3208' }}>{accentWord}</span>}
              </h1>
              {subtitle && <p className="m-lead" style={{ fontSize: 15.5, maxWidth: 520 }}>{subtitle}</p>}
              {actions && <div className="row wrap" style={{ marginTop: 24, gap: 10 }}>{actions}</div>}
            </div>
            <div>
              {rightSlot || (image && (
                <TiltCard3D>
                  <div style={{ borderRadius: 20, overflow: 'hidden', border: '4px solid #fff', boxShadow: 'var(--shadow-lg)' }}>
                    <img src={image} alt={title} className="img-cover" style={{ aspectRatio: '16/10' }} />
                  </div>
                </TiltCard3D>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'architectural') {
    return (
      <section className="ph-wrap ph-architectural">
        <FloatingRings3D style={{ top: -60, right: '8%' }} />
        <div className="container" style={{ position: 'relative', zIndex: 3 }}>
          <div className="grid-2" style={{ gap: 42, alignItems: 'center' }}>
            <div>
              {crumb && (
                <div className="ph-crumb" style={{ color: '#9A3208' }}>
                  <Link to="/">Rachnamudra</Link> <span>/</span> <span>{crumb}</span>
                </div>
              )}
              {kicker && <div style={{ marginBottom: 12 }}><GoldRuleLabel size={11} color="#9A3208">{kicker}</GoldRuleLabel></div>}
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 4.3vw, 56px)', fontWeight: 800, lineHeight: 1.04, letterSpacing: '-0.03em' }}>
                {title}{' '}
                {accentWord && (
                  <span className="font-editorial-italic" style={{ color: '#9A3208', fontWeight: 600, fontSize: '1.14em' }}>
                    {accentWord}
                  </span>
                )}
              </h1>
              {subtitle && <p className="m-lead" style={{ fontSize: 15.5 }}>{subtitle}</p>}
              {actions && <div className="row wrap" style={{ marginTop: 24, gap: 10 }}>{actions}</div>}
            </div>
            <div>
              {rightSlot || (image && (
                <TiltCard3D>
                  <div className="aspect-16-10" style={{ borderRadius: 22, boxShadow: 'var(--shadow-lg)', border: '1px solid rgba(154,50,8,0.16)', background: '#faf8f5' }}>
                    <img src={image} alt={title} className="img-cover" />
                  </div>
                </TiltCard3D>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'mahogany') {
    return (
      <section className="ph-wrap ph-mahogany">
        <ContourLines position="top-left" color="#EFA724" opacity={0.28} />
        <FloatingRings3D style={{ bottom: -90, left: '6%' }} />
        <div className="container" style={{ position: 'relative', zIndex: 3 }}>
          <div className="grid-2" style={{ gap: 44, alignItems: 'center' }}>
            <div>
              {crumb && (
                <div className="ph-crumb" style={{ color: '#f4c185' }}>
                  <Link to="/">Rachnamudra</Link> <span>/</span> <span>{crumb}</span>
                </div>
              )}
              {kicker && <div style={{ marginBottom: 12 }}><GoldRuleLabel size={11} color="#f4c185">{kicker}</GoldRuleLabel></div>}
              <h1 className="rm-poster-headline" style={{ fontSize: 'clamp(32px, 4.4vw, 56px)' }}>
                {title} {accentWord && <span className="warm">{accentWord}</span>}
              </h1>
              {subtitle && <p style={{ color: 'rgba(250,248,245,0.84)', marginTop: 16, fontSize: 15.5, lineHeight: 1.6 }}>{subtitle}</p>}
              {actions && <div className="row wrap" style={{ marginTop: 26, gap: 10 }}>{actions}</div>}
            </div>
            <div>
              {rightSlot || (image && (
                <TiltCard3D>
                  <div className="aspect-16-10" style={{ borderRadius: 22, border: '1px solid rgba(239,167,36,0.35)', boxShadow: '0 26px 60px rgba(0,0,0,0.35)' }}>
                    <img src={image} alt={title} className="img-cover" />
                  </div>
                </TiltCard3D>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Spotlight (centered minimal ivory gallery hero)
  return (
    <section className="ph-wrap ph-spotlight">
      <ContourLines position="top-right" color="#EFA724" opacity={0.28} />
      <FloatingRings3D style={{ top: -80, left: '50%', transform: 'translateX(-50%)' }} />
      <div className="container" style={{ position: 'relative', zIndex: 3, maxWidth: 820 }}>
        {crumb && (
          <div className="ph-crumb" style={{ color: '#9A3208' }}>
            <Link to="/">Rachnamudra</Link> <span>/</span> <span>{crumb}</span>
          </div>
        )}
        {kicker && <div style={{ marginBottom: 14 }}><GoldRuleLabel size={11} color="#9A3208">{kicker}</GoldRuleLabel></div>}
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(34px, 4.6vw, 58px)', fontWeight: 800, lineHeight: 1.04, letterSpacing: '-0.03em', textWrap: 'balance' }}>
          {title}{' '}
          {accentWord && (
            <span className="font-editorial-italic" style={{ color: '#9A3208', fontWeight: 600, fontSize: '1.14em' }}>
              {accentWord}
            </span>
          )}
        </h1>
        {subtitle && <p className="m-lead" style={{ margin: '16px auto 0', maxWidth: 620 }}>{subtitle}</p>}
        {actions && <div className="row wrap" style={{ justifyContent: 'center', marginTop: 26, gap: 10 }}>{actions}</div>}
      </div>
    </section>
  );
}

/* Signature Hero Banner for every Studio Workspace (/app/*) page */
export function AppPageHero({ kicker, title, subtitle, image, actions, backTo, backLabel }) {
  return (
    <div className="app-hero">
      {image && <img src={image} alt="" className="app-hero-bg" />}
      <div className="app-hero-scrim" />
      <div className="app-hero-content">
        {backTo && (
          <Link to={backTo} className="row text-xs" style={{ color: '#f4c185', marginBottom: 8, gap: 4, fontWeight: 600 }}>
            <Icon name="chevronLeft" size={13} /> {backLabel || 'Back'}
          </Link>
        )}
        {kicker && (
          <div className="app-hero-kicker">
            <span style={{ width: 16, height: 1.5, background: '#EFA724', display: 'inline-block' }} />
            <span>{kicker}</span>
          </div>
        )}
        <h1 className="app-hero-title">{title}</h1>
        {subtitle && <p className="app-hero-sub">{subtitle}</p>}
      </div>
      {actions && <div className="app-hero-actions">{actions}</div>}
    </div>
  );
}
