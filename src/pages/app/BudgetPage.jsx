import React, { useState } from 'react';
import { AppShell } from '../../components/AppShell.jsx';
import { AppPageHero } from '../../components/PageHero.jsx';
import { DonutChart, BarChart } from '../../components/MiniCharts.jsx';
import { Icon } from '../../components/Icons.jsx';
import { Link } from '../../router.jsx';
import { CATALOG_ITEMS } from '../../data/catalogData.js';
import { useWorkspace } from '../../data/workspaceStore.jsx';

export function BudgetPage() {
  const { cart, cartTotal, activeProject, swapCartItem } = useWorkspace();
  const [tier, setTier] = useState('Balanced'); // 'Budget' | 'Balanced' | 'Luxury'

  const mult = tier === 'Budget' ? 0.72 : tier === 'Luxury' ? 1.28 : 1;
  const estFurniture = Math.round(cartTotal * mult);
  const estMillwork = Math.round(estFurniture * 0.45);
  const estLighting = Math.round(estFurniture * 0.16);
  const estLabor = Math.round(estFurniture * 0.28);
  const grandTotal = estFurniture + estMillwork + estLighting + estLabor;
  const projectBudget = activeProject?.budget || 84000;

  const swapOpportunities = cart
    .map((entry) => {
      const current = CATALOG_ITEMS.find((c) => c.id === entry.catalogId);
      const alt = current ? CATALOG_ITEMS.find((c) => c.id === current.swapId) : null;
      if (!current || !alt || alt.price >= current.price) return null;
      return { current, alt, savings: (current.price - alt.price) * entry.qty };
    })
    .filter(Boolean);

  const potentialSavings = swapOpportunities.reduce((s, o) => s + o.savings, 0);

  return (
    <AppShell pageTitle="Cost Estimator">
      <AppPageHero
        kicker="Financial Planning"
        title="Budget Estimator & Cost Breakdown"
        subtitle={`Live estimates synced with your BOQ (${cart.length} line items) for ${activeProject?.name}.`}
        image="/rooms/room-2-dining.jpg"
        actions={
          <>
            {['Budget', 'Balanced', 'Luxury'].map((t) => (
              <button key={t} className={`btn btn-sm ${tier === t ? 'btn-inverse' : 'btn-outline-light'}`} onClick={() => setTier(t)}>{t}</button>
            ))}
            <Link to="/app/shopping-list" className="btn btn-sm btn-pill" style={{ background: '#EFA724', color: '#141210', fontWeight: 700 }}>Open BOQ</Link>
          </>
        }
      />

      <div className="grid-4" style={{ marginBottom: 22 }}>
        <div className="kpi-card">
          <span className="kpi-label">Estimated Total ({tier})</span>
          <span className="kpi-value">${grandTotal.toLocaleString()}</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Project Budget Cap</span>
          <span className="kpi-value">${projectBudget.toLocaleString()}</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Headroom</span>
          <span className="kpi-value" style={{ color: projectBudget - grandTotal >= 0 ? 'var(--sage)' : 'var(--danger)' }}>
            {projectBudget - grandTotal >= 0 ? '+' : '−'}${Math.abs(projectBudget - grandTotal).toLocaleString()}
          </span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Instant Swap Savings</span>
          <span className="kpi-value" style={{ color: 'var(--accent-text)' }}>${potentialSavings.toLocaleString()}</span>
        </div>
      </div>

      <div className="grid-2" style={{ gap: 20, marginBottom: 22 }}>
        <div className="card card-padded">
          <h2 style={{ fontSize: 17, marginBottom: 18 }}>Cost Allocation</h2>
          <div className="row wrap" style={{ gap: 28, alignItems: 'center' }}>
            <DonutChart
              centerValue={`$${Math.round(grandTotal / 1000)}k`}
              centerLabel="Est. Total"
              segments={[
                { label: 'FF&E Furniture', value: estFurniture, color: '#141312' },
                { label: 'Custom Millwork', value: estMillwork, color: '#C2653A' },
                { label: 'Labor & Install', value: estLabor, color: '#2E6651' },
                { label: 'Lighting & Art', value: estLighting, color: '#285B86' },
              ]}
            />
            <div className="stack" style={{ flex: 1, minWidth: 160, gap: 10 }}>
              {[
                ['FF&E Furniture', estFurniture, '#141312'],
                ['Custom Millwork', estMillwork, '#C2653A'],
                ['Labor & Install', estLabor, '#2E6651'],
                ['Lighting & Art', estLighting, '#285B86'],
              ].map(([lbl, val, col]) => (
                <div key={lbl} className="row-between text-sm">
                  <span className="row" style={{ gap: 8 }}>
                    <span style={{ width: 10, height: 10, borderRadius: 3, background: col }} />
                    {lbl}
                  </span>
                  <strong className="tabular">${val.toLocaleString()}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card card-padded">
          <h2 style={{ fontSize: 17, marginBottom: 18 }}>Room-by-Room Budget</h2>
          <BarChart
            items={(activeProject?.rooms || []).map((r, i) => ({
              label: r.name,
              value: Math.round(r.budget * mult),
              display: `$${Math.round(r.budget * mult).toLocaleString()}`,
              color: i === 0 ? '#C2653A' : '#141312',
            }))}
          />
        </div>
      </div>

      <div className="card card-padded">
        <div className="row-between" style={{ marginBottom: 14 }}>
          <h2 style={{ fontSize: 17 }}>Smart Value Swaps</h2>
          <span className="badge badge-sage">{swapOpportunities.length} opportunities</span>
        </div>
        {swapOpportunities.length === 0 ? (
          <div className="text-sm muted">Your spec sheet is already optimized with budget-tier selections!</div>
        ) : (
          <div className="stack" style={{ gap: 10 }}>
            {swapOpportunities.map(({ current, alt, savings }) => (
              <div key={current.id} className="row-between wrap card-subtle" style={{ padding: 14, gap: 12 }}>
                <div className="row" style={{ gap: 12 }}>
                  <img src={alt.image} alt={alt.name} style={{ width: 54, height: 42, objectFit: 'cover', borderRadius: 8 }} />
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 600 }}>
                      Replace <span className="muted" style={{ fontWeight: 400 }}>{current.name}</span> → {alt.name}
                    </div>
                    <div className="text-xs muted tabular">
                      ${current.price.toLocaleString()} → ${alt.price.toLocaleString()} · Ships in {alt.leadTime}
                    </div>
                  </div>
                </div>
                <div className="row" style={{ gap: 10 }}>
                  <span className="badge badge-sage tabular">Save ${savings.toLocaleString()}</span>
                  <button className="btn btn-primary btn-xs" onClick={() => swapCartItem(current.id, alt.id)}>
                    <Icon name="swap" size={12} /> Apply Swap
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
