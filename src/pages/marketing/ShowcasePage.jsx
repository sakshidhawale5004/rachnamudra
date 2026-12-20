import React, { useState } from 'react';
import { MarketingShell } from '../../components/MarketingShell.jsx';
import { BeforeAfterSlider } from '../../components/BeforeAfterSlider.jsx';
import { Icon } from '../../components/Icons.jsx';
import { useNavigate } from '../../router.jsx';
import { SHOWCASE_ITEMS } from '../../data/projectsData.js';
import { useWorkspace } from '../../data/workspaceStore.jsx';

export function ShowcasePage() {
  const navigate = useNavigate();
  const { setStudioPreset, toast } = useWorkspace();
  const [filter, setFilter] = useState('All');
  const [likedIds, setLikedIds] = useState({});

  const cats = ['All', 'Minimalist', 'Scandinavian', 'Japandi', 'Mid-Century'];
  const list = filter === 'All' ? SHOWCASE_ITEMS : SHOWCASE_ITEMS.filter((s) => s.style === filter);

  return (
    <MarketingShell>
      <section className="m-section" style={{ paddingBottom: 40 }}>
        <div className="container">
          <div className="m-section-head">
            <span className="eyebrow">Portfolio Gallery</span>
            <h1 className="rm-chapter-title" style={{ marginTop: 10, color: '#141210' }}>
              RACHNAMUDRA <span style={{ color: '#9A3208' }}>TRANSFORMATIONS.</span>
            </h1>
            <p className="m-lead">Drag any slider to inspect the raw space beside the finished AI render, then remix the layout directly in Studio.</p>
          </div>

          <div className="row wrap" style={{ gap: 8, marginBottom: 28 }}>
            {cats.map((c) => (
              <button key={c} className={`chip ${filter === c ? 'active' : ''}`} onClick={() => setFilter(c)}>
                {c}
              </button>
            ))}
          </div>

          <div className="grid-2" style={{ gap: 24 }}>
            {list.map((item) => {
              const liked = !!likedIds[item.id];
              return (
                <div key={item.id} className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <BeforeAfterSlider
                    beforeSrc={item.before}
                    afterSrc={item.after}
                    beforeLabel="Original"
                    afterLabel={item.style}
                    aspectRatio="16 / 10"
                    initial={44}
                  />
                  <div className="row-between wrap" style={{ padding: '2px 6px 6px', gap: 10 }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 16 }}>{item.title}</div>
                      <div className="text-xs muted">by {item.creator} · {item.room} · Est. {item.budget}</div>
                    </div>
                    <div className="row" style={{ gap: 8 }}>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => setLikedIds((p) => ({ ...p, [item.id]: !p[item.id] }))}
                      >
                        <Icon
                          name="heart"
                          size={14}
                          fill={liked ? '#c2653a' : 'none'}
                          style={{ color: liked ? '#c2653a' : 'inherit' }}
                        />
                        <span className="tabular">{item.likes + (liked ? 1 : 0)}</span>
                      </button>
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => {
                          setStudioPreset({ image: item.after, beforeImage: item.before, style: item.style });
                          toast(`Loaded "${item.title}" in Studio`);
                          navigate('/app/studio');
                        }}
                      >
                        Remix
                        <Icon name="arrowUpRight" size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
