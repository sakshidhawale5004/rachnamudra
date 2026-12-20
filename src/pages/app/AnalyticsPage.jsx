import React, { useState } from 'react';
import { AppShell } from '../../components/AppShell.jsx';
import { AppPageHero } from '../../components/PageHero.jsx';
import { AreaTrendChart, DonutChart, BarChart } from '../../components/MiniCharts.jsx';

export function AnalyticsPage() {
  const [range, setRange] = useState('90d');

  const labels = range === '30d' ? ['W1', 'W2', 'W3', 'W4'] : ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const renderData = range === '30d' ? [38, 44, 52, 64] : [112, 148, 134, 176, 198, 242];
  const approvalData = range === '30d' ? [12, 16, 19, 24] : [34, 48, 52, 64, 71, 88];

  return (
    <AppShell pageTitle="Studio Metrics">
      <AppPageHero
        kicker="Performance Telemetry"
        title="Studio Metrics & Insights"
        subtitle="Track render throughput, client sign-off velocity, style demand, and FF&E swap savings."
        image="/generated/style-midcentury.jpg"
        actions={
          <>
            {['30d', '90d', '12m'].map((r) => (
              <button key={r} className={`btn btn-sm ${range === r ? 'btn-inverse' : 'btn-outline-light'}`} onClick={() => setRange(r)}>{r}</button>
            ))}
          </>
        }
      />

      <div className="grid-4" style={{ marginBottom: 22 }}>
        {[
          ['Total Renders', range === '30d' ? '198' : '1,010', '+28% vs prior'],
          ['Avg. Approval Cycle', '3.4 days', '−41% faster'],
          ['FF&E Savings via Swaps', '$42,680', 'Across 6 projects'],
          ['Client Satisfaction', '4.9 / 5', '34 portal ratings'],
        ].map(([label, val, sub]) => (
          <div key={label} className="kpi-card">
            <span className="kpi-label">{label}</span>
            <span className="kpi-value">{val}</span>
            <span className="text-xs" style={{ color: 'var(--sage)', fontWeight: 600 }}>{sub}</span>
          </div>
        ))}
      </div>

      <div className="card card-padded" style={{ marginBottom: 20 }}>
        <div className="row-between" style={{ marginBottom: 16 }}>
          <div>
            <h2 style={{ fontSize: 17 }}>Render Velocity vs Client Approvals</h2>
            <p className="text-xs muted">Concepts generated alongside rooms signed off in client portals.</p>
          </div>
          <div className="row text-xs" style={{ gap: 14 }}>
            <span className="row" style={{ gap: 6 }}><span style={{ width: 9, height: 9, borderRadius: 99, background: '#C2653A' }} /> Renders</span>
            <span className="row" style={{ gap: 6 }}><span style={{ width: 9, height: 9, borderRadius: 99, background: '#141312' }} /> Approvals</span>
          </div>
        </div>
        <AreaTrendChart
          labels={labels}
          series={[
            { name: 'Renders', data: renderData, color: '#C2653A', fill: true },
            { name: 'Approvals', data: approvalData, color: '#141312', fill: false },
          ]}
        />
      </div>

      <div className="grid-2" style={{ gap: 20 }}>
        <div className="card card-padded">
          <h2 style={{ fontSize: 17, marginBottom: 18 }}>Most Requested Styles</h2>
          <div className="row wrap" style={{ gap: 26, alignItems: 'center' }}>
            <DonutChart
              centerValue="6"
              centerLabel="Styles"
              segments={[
                { label: 'Minimalist', value: 36, color: '#141312' },
                { label: 'Japandi', value: 24, color: '#C2653A' },
                { label: 'Scandinavian', value: 20, color: '#2E6651' },
                { label: 'Mid-Century', value: 12, color: '#285B86' },
                { label: 'Other', value: 8, color: '#CBC6BC' },
              ]}
            />
            <div className="stack-sm" style={{ flex: 1 }}>
              {[
                ['Minimalist', '36%', '#141312'],
                ['Japandi', '24%', '#C2653A'],
                ['Scandinavian', '20%', '#2E6651'],
                ['Mid-Century', '12%', '#285B86'],
                ['Biophilic & Coastal', '8%', '#CBC6BC'],
              ].map(([lbl, pct, col]) => (
                <div key={lbl} className="row-between text-sm">
                  <span className="row" style={{ gap: 8 }}>
                    <span style={{ width: 9, height: 9, borderRadius: 3, background: col }} /> {lbl}
                  </span>
                  <strong className="tabular">{pct}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card card-padded">
          <h2 style={{ fontSize: 17, marginBottom: 18 }}>Team Output (Renders / Quarter)</h2>
          <BarChart
            items={[
              { label: 'Rohan Joshi (3D & BIM Lead)', value: 510, color: '#9A3208' },
              { label: 'Er. Rushikesh Shitole (Principal)', value: 482, color: '#141210' },
              { label: 'Aarav Kulkarni (Senior Architect)', value: 318, color: '#2B6247' },
              { label: 'Meera Deshmukh (Interior Lead)', value: 264, color: '#26567D' },
            ]}
          />
        </div>
      </div>
    </AppShell>
  );
}
