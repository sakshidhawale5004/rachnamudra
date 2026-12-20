import React from 'react';
import { ContourLines, GoldRuleLabel } from './BrandMotifs.jsx';
import { FloatingRings3D, TiltCard3D } from './Spatial3D.jsx';
import { Link } from '../router.jsx';
import { Icon } from './Icons.jsx';

/* Cohesive Architectural Monograph Hero Variants (5 distinct layouts) */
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
        <ContourLines position="top-right" color="#C8A267" opacity={0.18} />
        <div className="container" style={{ position: 'relative', zIndex: 3 }}>
          {crumb && (
            <div className="ph-crumb" style={{ color: '#E8CFA3' }}>
              <Link to="/">Rachnamudra</Link> <span>/</span> <span>{crumb}</span>
            </div>
          )}
          {kicker && (
            <div style={{ marginBottom: 14 }}>
              <GoldRuleLabel size={10} color="#E8CFA3" ruleColor="#C8A267">{kicker}</GoldRuleLabel>
            </div>
          )}
          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(40px, 5.4vw, 72px)',
              fontWeight: 400,
              lineHeight: 0.98,
              letterSpacing: '-0.025em',
              maxWidth: 880,
              textWrap: 'balance',
            }}
          >
            {title}{' '}
            {accentWord && (
              <span className="font-editorial-italic" style={{ color: '#E8CFA3' }}>
                {accentWord}
              </span>
            )}
          </h1>
          {subtitle && (
            <p style={{ color: 'rgba(246,243,238,0.82)', fontSize: 16, maxWidth: 600, marginTop: 18, lineHeight: 1.65 }}>
              {subtitle}
            </p>
          )}
          {actions && <div className="row wrap" style={{ marginTop: 28, gap: 10 }}>{actions}</div>}
        </div>
      </section>
    );
  }

  if (variant === 'diagonal') {
    return (
      <section className="ph-wrap ph-diagonal">
        <div className="ph-diagonal-slab" />
        <ContourLines position="bottom-left" color="#C8A267" opacity={0.18} />
        <div className="container" style={{ position: 'relative', zIndex: 3 }}>
          <div className="grid-2" style={{ gap: 48, alignItems: 'center' }}>
            <div>
              {crumb && (
                <div className="ph-crumb" style={{ color: '#7D3317' }}>
                  <Link to="/">Rachnamudra</Link> <span>/</span> <span>{crumb}</span>
                </div>
              )}
              {kicker && <div style={{ marginBottom: 14 }}><GoldRuleLabel size={10} color="#7D3317" ruleColor="#C8A267">{kicker}</GoldRuleLabel></div>}
              <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(38px, 4.8vw, 64px)', fontWeight: 400, lineHeight: 1.0, letterSpacing: '-0.025em', color: '#141210' }}>
                {title}{' '}
                {accentWord && <span className="font-editorial-italic" style={{ color: '#8A3A1B' }}>{accentWord}</span>}
              </h1>
              {subtitle && <p className="m-lead" style={{ fontSize: 15.5, maxWidth: 500 }}>{subtitle}</p>}
              {actions && <div className="row wrap" style={{ marginTop: 26, gap: 10 }}>{actions}</div>}
            </div>
            <div>
              {rightSlot || (image && (
                <TiltCard3D>
                  <div style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid rgba(200,162,103,0.28)', boxShadow: 'var(--shadow-lg)' }}>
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
        <FloatingRings3D style={{ top: -70, right: '8%' }} />
        <div className="container" style={{ position: 'relative', zIndex: 3 }}>
          <div className="grid-2" style={{ gap: 48, alignItems: 'center' }}>
            <div>
              {crumb && (
                <div className="ph-crumb" style={{ color: '#7D3317' }}>
                  <Link to="/">Rachnamudra</Link> <span>/</span> <span>{crumb}</span>
                </div>
              )}
              {kicker && <div style={{ marginBottom: 14 }}><GoldRuleLabel size={10} color="#7D3317" ruleColor="#C8A267">{kicker}</GoldRuleLabel></div>}
              <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(38px, 4.8vw, 66px)', fontWeight: 400, lineHeight: 1.0, letterSpacing: '-0.025em' }}>
                {title}{' '}
                {accentWord && (
                  <span className="font-editorial-italic" style={{ color: '#8A3A1B' }}>
                    {accentWord}
                  </span>
                )}
              </h1>
              {subtitle && <p className="m-lead" style={{ fontSize: 15.5, maxWidth: 520 }}>{subtitle}</p>}
              {actions && <div className="row wrap" style={{ marginTop: 26, gap: 10 }}>{actions}</div>}
            </div>
            <div>
              {rightSlot || (image && (
                <TiltCard3D>
                  <div className="aspect-16-10" style={{ borderRadius: 14, boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border-default)', background: '#f6f3ee' }}>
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
        <ContourLines position="top-left" color="#C8A267" opacity={0.18} />
        <FloatingRings3D style={{ bottom: -90, left: '6%' }} />
        <div className="container" style={{ position: 'relative', zIndex: 3 }}>
          <div className="grid-2" style={{ gap: 48, alignItems: 'center' }}>
            <div>
              {crumb && (
                <div className="ph-crumb" style={{ color: '#E8CFA3' }}>
                  <Link to="/">Rachnamudra</Link> <span>/</span> <span>{crumb}</span>
                </div>
              )}
              {kicker && <div style={{ marginBottom: 14 }}><GoldRuleLabel size={10} color="#E8CFA3" ruleColor="#C8A267">{kicker}</GoldRuleLabel></div>}
              <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(38px, 4.9vw, 66px)', fontWeight: 400, lineHeight: 1.0, letterSpacing: '-0.025em', color: '#fdfcfa' }}>
                {title}{' '}
                {accentWord && <span className="font-editorial-italic" style={{ color: '#E8CFA3' }}>{accentWord}</span>}
              </h1>
              {subtitle && <p style={{ color: 'rgba(246,243,238,0.78)', marginTop: 18, fontSize: 15.5, lineHeight: 1.65, maxWidth: 500 }}>{subtitle}</p>}
              {actions && <div className="row wrap" style={{ marginTop: 28, gap: 10 }}>{actions}</div>}
            </div>
            <div>
              {rightSlot || (image && (
                <TiltCard3D>
                  <div className="aspect-16-10" style={{ borderRadius: 14, border: '1px solid rgba(200,162,103,0.28)', boxShadow: '0 28px 64px rgba(0,0,0,0.38)' }}>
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

  // Spotlight (centered minimal alabaster gallery hero)
  return (
    <section className="ph-wrap ph-spotlight">
      <ContourLines position="top-right" color="#C8A267" opacity={0.18} />
      <FloatingRings3D style={{ top: -85, left: '50%', transform: 'translateX(-50%)' }} />
      <div className="container" style={{ position: 'relative', zIndex: 3, maxWidth: 820 }}>
        {crumb && (
          <div className="ph-crumb" style={{ color: '#7D3317' }}>
            <Link to="/">Rachnamudra</Link> <span>/</span> <span>{crumb}</span>
          </div>
        )}
        {kicker && <div style={{ marginBottom: 14 }}><GoldRuleLabel size={10} color="#7D3317" ruleColor="#C8A267">{kicker}</GoldRuleLabel></div>}
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(40px, 5vw, 68px)', fontWeight: 400, lineHeight: 1.0, letterSpacing: '-0.025em', textWrap: 'balance' }}>
          {title}{' '}
          {accentWord && (
            <span className="font-editorial-italic" style={{ color: '#8A3A1B' }}>
              {accentWord}
            </span>
          )}
        </h1>
        {subtitle && <p className="m-lead" style={{ margin: '18px auto 0', maxWidth: 600 }}>{subtitle}</p>}
        {actions && <div className="row wrap" style={{ justifyContent: 'center', marginTop: 28, gap: 10 }}>{actions}</div>}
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
          <Link to={backTo} className="row text-xs" style={{ color: '#E8CFA3', marginBottom: 10, gap: 4, fontWeight: 500 }}>
            <Icon name="chevronLeft" size={13} /> {backLabel || 'Back'}
          </Link>
        )}
        {kicker && (
          <div className="app-hero-kicker">
            <span style={{ width: 18, height: 1, background: '#C8A267', display: 'inline-block' }} />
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
