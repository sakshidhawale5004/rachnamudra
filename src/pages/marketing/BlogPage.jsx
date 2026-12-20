import React, { useState } from 'react';
import { MarketingShell } from '../../components/MarketingShell.jsx';
import { Icon } from '../../components/Icons.jsx';
import { BLOG_POSTS } from '../../data/projectsData.js';

export function BlogPage() {
  const [selected, setSelected] = useState(null);

  return (
    <MarketingShell>
      <section className="m-section" style={{ paddingBottom: 40 }}>
        <div className="container">
          <div className="m-section-head">
            <span className="eyebrow">Design Journal</span>
            <h1 className="m-display" style={{ fontSize: 'clamp(34px, 4.2vw, 54px)', marginTop: 10 }}>
              Essays on spatial craft, AI &amp; lighting.
            </h1>
            <p className="m-lead">Field notes written by architects, structural engineers, and site leads at Rachnamudra Architectural Design &amp; Build.</p>
          </div>

          <div className="grid-2" style={{ gap: 24 }}>
            {BLOG_POSTS.map((post) => (
              <article
                key={post.id}
                className="card card-interactive"
                style={{ overflow: 'hidden', cursor: 'pointer', display: 'flex', flexDirection: 'column' }}
                onClick={() => setSelected(post)}
              >
                <div className="aspect-16-10">
                  <img src={post.image} alt={post.title} className="img-cover" />
                  <span className="badge badge-glass" style={{ position: 'absolute', top: 12, left: 12 }}>
                    {post.category}
                  </span>
                </div>
                <div style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                  <div className="text-xs muted">{post.date} · {post.readTime}</div>
                  <h2 style={{ fontSize: 20, lineHeight: 1.25 }}>{post.title}</h2>
                  <p className="text-sm">{post.excerpt}</p>
                  <div className="row-between" style={{ marginTop: 'auto', paddingTop: 10 }}>
                    <span className="text-xs" style={{ fontWeight: 600 }}>{post.author}</span>
                    <span className="row text-xs" style={{ color: 'var(--accent-text)', fontWeight: 600 }}>
                      Read essay <Icon name="arrowRight" size={13} />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="modal modal-lg" onClick={(e) => e.stopPropagation()}>
            <div className="aspect-16-9">
              <img src={selected.image} alt={selected.title} className="img-cover" />
              <button
                className="btn-icon"
                style={{ position: 'absolute', top: 14, right: 14, background: 'rgba(255,255,255,0.9)' }}
                onClick={() => setSelected(null)}
              >
                <Icon name="x" size={18} />
              </button>
            </div>
            <div className="modal-body stack" style={{ gap: 14 }}>
              <div className="row" style={{ gap: 10 }}>
                <span className="badge badge-accent">{selected.category}</span>
                <span className="text-xs muted">{selected.date} · {selected.readTime}</span>
              </div>
              <h2 style={{ fontSize: 28, lineHeight: 1.18 }}>{selected.title}</h2>
              <p style={{ fontSize: 15, lineHeight: 1.75 }}>{selected.body}</p>
              <div className="divider" />
              <div className="row-between">
                <span className="text-sm" style={{ fontWeight: 600 }}>Written by {selected.author}</span>
                <button className="btn btn-secondary btn-sm" onClick={() => setSelected(null)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </MarketingShell>
  );
}
