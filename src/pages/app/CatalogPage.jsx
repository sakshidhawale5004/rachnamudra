import React, { useState } from 'react';
import { AppShell } from '../../components/AppShell.jsx';
import { AppPageHero } from '../../components/PageHero.jsx';
import { Icon } from '../../components/Icons.jsx';
import { CATALOG_ITEMS } from '../../data/catalogData.js';
import { useWorkspace } from '../../data/workspaceStore.jsx';

export function CatalogPage() {
  const { addToCart, swapCartItem } = useWorkspace();
  const [category, setCategory] = useState('All');
  const [tier, setTier] = useState('All');
  const [query, setQuery] = useState('');
  const [quickItem, setQuickItem] = useState(null);

  const categories = ['All', 'Seating', 'Tables', 'Lighting', 'Textiles', 'Bedroom', 'Decor', 'Storage', 'Bath & Spa'];
  const list = CATALOG_ITEMS.filter((item) => {
    const mc = category === 'All' || item.category === category;
    const mt = tier === 'All' || item.tier === tier;
    const q = query.trim().toLowerCase();
    const mq = !q || item.name.toLowerCase().includes(q) || item.brand.toLowerCase().includes(q) || item.style.toLowerCase().includes(q);
    return mc && mt && mq;
  });

  const altForQuick = quickItem ? CATALOG_ITEMS.find((c) => c.id === quickItem.swapId) : null;

  return (
    <AppShell pageTitle="Material & FF&E Library">
      <AppPageHero
        kicker="Curated FF&E Sourcing"
        title="Material & Furniture Library"
        subtitle={`${CATALOG_ITEMS.length} architectural pieces with verified dimensions and instant budget-friendly swaps.`}
        image="/rooms/room-3-kitchen.jpg"
        actions={
          <>
            {['All', 'Budget', 'Mid', 'Luxury'].map((t) => (
              <button key={t} className={`btn btn-sm ${tier === t ? 'btn-inverse' : 'btn-outline-light'}`} onClick={() => setTier(t)}>{t}</button>
            ))}
          </>
        }
      />

      <div className="row-between wrap" style={{ marginBottom: 20, gap: 12 }}>
        <div className="row wrap" style={{ gap: 6 }}>
          {categories.map((c) => (
            <button key={c} className={`chip ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>
        <div className="input-with-icon" style={{ minWidth: 230 }}>
          <Icon name="search" size={15} />
          <input className="input" style={{ height: 34 }} placeholder="Search furniture, brand..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>

      <div className="grid-4">
        {list.map((item) => {
          const alt = CATALOG_ITEMS.find((c) => c.id === item.swapId);
          return (
            <div key={item.id} className="card card-interactive" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div className="aspect-4-3" style={{ cursor: 'pointer' }} onClick={() => setQuickItem(item)}>
                <img src={item.image} alt={item.name} className="img-cover" />
                <span className={`badge ${item.tier === 'Budget' ? 'badge-sage' : 'badge-glass'}`} style={{ position: 'absolute', top: 10, left: 10 }}>
                  {item.tier}
                </span>
              </div>
              <div style={{ padding: 15, display: 'flex', flexDirection: 'column', flex: 1, gap: 5 }}>
                <div className="row-between text-xs muted">
                  <span>{item.brand}</span>
                  <span className="row" style={{ gap: 3 }}>
                    <Icon name="star" size={11} fill="#C2653A" style={{ color: '#C2653A' }} /> {item.rating}
                  </span>
                </div>
                <button
                  style={{ textAlign: 'left', fontWeight: 700, fontSize: 14, color: 'var(--ink-primary)' }}
                  onClick={() => setQuickItem(item)}
                >
                  {item.name}
                </button>
                <div className="text-xs muted">{item.dimensions} · {item.leadTime}</div>
                {alt && alt.price < item.price && (
                  <div className="text-xs" style={{ color: 'var(--sage)', fontWeight: 600 }}>
                    Budget alt saves ${(item.price - alt.price).toLocaleString()}
                  </div>
                )}
                <div className="row-between" style={{ marginTop: 'auto', paddingTop: 10 }}>
                  <strong className="tabular" style={{ fontSize: 15.5 }}>${item.price.toLocaleString()}</strong>
                  <button className="btn btn-primary btn-xs" onClick={() => addToCart(item.id, item.room)}>
                    <Icon name="plus" size={12} /> Add
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {quickItem && (
        <div className="modal-backdrop" onClick={() => setQuickItem(null)}>
          <div className="modal modal-lg" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div className="text-xs muted">{quickItem.brand} · {quickItem.sku}</div>
                <h2 style={{ fontSize: 20 }}>{quickItem.name}</h2>
              </div>
              <button className="btn-icon" onClick={() => setQuickItem(null)}><Icon name="x" size={18} /></button>
            </div>
            <div className="modal-body grid-2" style={{ gap: 24, alignItems: 'start' }}>
              <div className="aspect-4-3" style={{ borderRadius: 14 }}>
                <img src={quickItem.image} alt={quickItem.name} className="img-cover" />
              </div>
              <div className="stack" style={{ gap: 12 }}>
                <div style={{ fontSize: 26, fontWeight: 700, fontFamily: 'var(--font-display)' }} className="tabular">
                  ${quickItem.price.toLocaleString()}
                </div>
                <p className="text-sm">{quickItem.description}</p>
                <div className="card-subtle stack-sm text-xs" style={{ padding: 12 }}>
                  <div className="row-between"><span className="muted">Dimensions</span><span>{quickItem.dimensions}</span></div>
                  <div className="row-between"><span className="muted">Material</span><span>{quickItem.material}</span></div>
                  <div className="row-between"><span className="muted">Lead time</span><span>{quickItem.leadTime}</span></div>
                  <div className="row-between"><span className="muted">Style</span><span>{quickItem.style}</span></div>
                </div>
                <button className="btn btn-primary" onClick={() => { addToCart(quickItem.id, quickItem.room); setQuickItem(null); }}>
                  <Icon name="plus" size={15} /> Add to Project Spec Sheet
                </button>
                {altForQuick && (
                  <div className="row-between card-subtle" style={{ padding: 10 }}>
                    <div>
                      <div className="text-xs" style={{ fontWeight: 600 }}>Look-alike: {altForQuick.name}</div>
                      <div className="text-xs muted tabular">${altForQuick.price.toLocaleString()}</div>
                    </div>
                    <button
                      className="btn btn-secondary btn-xs"
                      onClick={() => {
                        swapCartItem(quickItem.id, altForQuick.id);
                        setQuickItem(null);
                      }}
                    >
                      Swap
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
