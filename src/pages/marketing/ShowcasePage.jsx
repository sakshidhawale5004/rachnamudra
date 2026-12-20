import React, { useState } from 'react';
import { MarketingShell } from '../../components/MarketingShell.jsx';
import { PageHero } from '../../components/PageHero.jsx';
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
      <PageHero
        variant="editorial"
        crumb="Portfolio"
        kicker="Before & After Transformations"
        title="RACHNAMUDRA"
        accentWord="built works."
        subtitle="Drag any comparison slider to inspect the raw site shell beside the finished Rachnamudra interior, then open the room directly inside Studio."
        image="/rooms/room-7-view.jpg"
      />
      <section className="m-section" style={{ paddingTop: 40, paddingBottom: 40 }}>
        <div className="container">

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
