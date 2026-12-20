import React, { useState } from 'react';
import { BrandLogo } from '../../components/BrandLogo.jsx';
import { Icon } from '../../components/Icons.jsx';
import { Link, useNavigate } from '../../router.jsx';
import { useWorkspace } from '../../data/workspaceStore.jsx';

export function LoginPage() {
  const navigate = useNavigate();
  const { updateUser, toast } = useWorkspace();
  const [step, setStep] = useState('auth'); // 'auth' | 'onboarding'
  const [mode, setMode] = useState('signin');
  const [email, setEmail] = useState('rachnamudradesigns@gmail.com');
  const [name, setName] = useState('Er. Rushikesh Shitole');
  const [role, setRole] = useState('Homeowner / Client');

  const submitAuth = (e) => {
    e.preventDefault();
    if (mode === 'signup') {
      setStep('onboarding');
    } else {
      toast('Signed in to Rachnamudra Client Portal');
      navigate('/app');
    }
  };

  const finishOnboarding = () => {
    updateUser({
      name: name || 'Studio Member',
      initials: (name || 'SM').split(' ').map((x) => x[0]).join('').slice(0, 2).toUpperCase(),
      email,
      role,
    });
    navigate('/app');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))' }}>
      <div style={{ padding: '40px clamp(24px, 6vw, 80px)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: 'var(--bg-canvas)' }}>
        <Link to="/">
          <BrandLogo />
        </Link>

        <div style={{ maxWidth: 400, width: '100%', margin: '40px auto' }}>
          {step === 'auth' ? (
            <>
              <div className="tabs" style={{ marginBottom: 24 }}>
                <button className={`tab ${mode === 'signin' ? 'active' : ''}`} onClick={() => setMode('signin')}>Sign In</button>
                <button className={`tab ${mode === 'signup' ? 'active' : ''}`} onClick={() => setMode('signup')}>Create Account</button>
              </div>
              <h1 style={{ fontSize: 30, fontWeight: 700, letterSpacing: '-0.03em' }}>
                {mode === 'signin' ? 'Welcome back to your studio.' : 'Start designing smarter spaces.'}
              </h1>
              <p className="text-sm muted" style={{ marginTop: 8 }}>
                Access your AI renders, editable floor plans, and shoppable client specs.
              </p>

              <form className="stack" style={{ marginTop: 26, gap: 14 }} onSubmit={submitAuth}>
                {mode === 'signup' && (
                  <div className="field">
                    <label className="field-label">Full name</label>
                    <input className="input" value={name} onChange={(e) => setName(e.target.value)} required />
                  </div>
                )}
                <div className="field">
                  <label className="field-label">Work email</label>
                  <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </div>
                <div className="field">
                  <label className="field-label">Password</label>
                  <input className="input" type="password" defaultValue="••••••••••" required />
                </div>
                <button type="submit" className="btn btn-primary btn-lg" style={{ marginTop: 6 }}>
                  {mode === 'signin' ? 'Sign In to Workspace' : 'Continue to Onboarding'}
                  <Icon name="arrowRight" size={16} />
                </button>
              </form>

              <div className="row" style={{ margin: '18px 0', gap: 10 }}>
                <div className="divider" />
                <span className="text-xs muted">OR</span>
                <div className="divider" />
              </div>

              <button
                className="btn btn-secondary"
                style={{ width: '100%' }}
                onClick={() => {
                  toast('Signed in with Google SSO');
                  navigate('/app');
                }}
              >
                <Icon name="globe" size={16} />
                Continue with Google Workspace
              </button>
            </>
          ) : (
            <div className="stack" style={{ gap: 18 }}>
              <span className="eyebrow">Step 2 of 2 · Personalize</span>
              <h1 style={{ fontSize: 28, fontWeight: 700 }}>How will you use Rachnamudra Portal?</h1>
              <div className="stack" style={{ gap: 10 }}>
                {['Interior Designer', 'Architect / Civil Studio', 'Homeowner Renovating', 'Hospitality / Real Estate'].map((r) => (
                  <button
                    key={r}
                    className="card"
                    style={{
                      padding: 15,
                      textAlign: 'left',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      borderColor: role === r ? 'var(--ink-primary)' : 'var(--border-subtle)',
                      background: role === r ? 'var(--bg-surface)' : '#faf9f7',
                    }}
                    onClick={() => setRole(r)}
                  >
                    <span style={{ fontWeight: 600 }}>{r}</span>
                    {role === r && <Icon name="checkCircle" size={18} style={{ color: 'var(--accent)' }} />}
                  </button>
                ))}
              </div>
              <button className="btn btn-primary btn-lg" onClick={finishOnboarding}>
                Launch My Studio <Icon name="arrowRight" size={16} />
              </button>
            </div>
          )}
        </div>

        <div className="text-xs muted">© 2026 Rachnamudra Architectural Design &amp; Build · 9623816826 / 9119421762</div>
      </div>

      <div style={{ position: 'relative', minHeight: 360, background: '#551304', overflow: 'hidden' }}>
        <img
          src="/rooms/room-4-suite.jpg"
          alt="Rachnamudra architectural interior"
          className="img-cover"
          style={{ opacity: 0.72 }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(85,19,4,0.9), rgba(20,18,16,0.12) 65%)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            padding: 44,
            color: '#fff',
          }}
        >
          <p className="rm-poster-headline" style={{ fontSize: 32, maxWidth: 460 }}>
            YOUR SPACE. <span className="warm">OUR EXPERTISE.</span> SEAMLESSLY <span className="warm">DELIVERED.</span>
          </p>
          <div style={{ marginTop: 18, fontSize: 13.5, opacity: 0.9 }}>
            <strong>Er. Rushikesh Pandurang Shitole</strong> · M.Tech Structure (Pursuing) · B.E. Civil
          </div>
        </div>
      </div>
    </div>
  );
}
