import React from 'react';
import { AppShell } from '../../components/AppShell.jsx';
import { AppPageHero } from '../../components/PageHero.jsx';
import { Icon } from '../../components/Icons.jsx';
import { Link } from '../../router.jsx';
import { CATALOG_ITEMS } from '../../data/catalogData.js';
import { useWorkspace } from '../../data/workspaceStore.jsx';

export function ShoppingListPage() {
  const { cart, cartTotal, updateCartQty, updateCartStatus, removeCartItem, addExport, toast } = useWorkspace();

  const tax = Math.round(cartTotal * 0.08);
  const freight = cart.length ? 480 : 0;
  const total = cartTotal + tax + freight;

  const downloadCsv = () => {
    const rows = [
      ['SKU', 'Item', 'Brand', 'Room', 'Qty', 'Unit Price', 'Line Total', 'Status'],
      ...cart.map((c) => {
        const it = CATALOG_ITEMS.find((x) => x.id === c.catalogId);
        return [it?.sku, `"${it?.name}"`, `"${it?.brand}"`, `"${c.room}"`, c.qty, it?.price, (it?.price || 0) * c.qty, c.status];
      }),
    ];
    const blob = new Blob([rows.map((r) => r.join(',')).join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Rachnamudra_BOQ_SpecSheet.csv';
    a.click();
    URL.revokeObjectURL(url);
    addExport({ name: 'Rachnamudra_BOQ_SpecSheet.csv', type: 'CSV Spec', project: 'Horizon Pavilion', size: '48 KB' });
  };

  return (
    <AppShell pageTitle="BOQ & Spec Sheet">
      <AppPageHero
        kicker="Bill of Quantities"
        title="BOQ & Procurement Spec Sheet"
        subtitle="Procurement schedule synced live with Studio concept pins and material selections."
        image="/rooms/room-6-bath.jpg"
        actions={
          <>
            <button className="btn btn-outline-light btn-sm" onClick={downloadCsv}>
              <Icon name="download" size={14} /> Export CSV
            </button>
            <button className="btn btn-sm btn-pill" style={{ background: '#EFA724', color: '#141210', fontWeight: 700 }} onClick={() => toast('Purchase order package sent to vendor desk')}>
              Submit PO Package
            </button>
          </>
        }
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.8fr) minmax(280px, 1fr)', gap: 20 }} className="boq-split">
        <div className="card">
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Room</th>
                  <th>Qty</th>
                  <th>Status</th>
                  <th>Total</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {cart.map((entry) => {
                  const it = CATALOG_ITEMS.find((c) => c.id === entry.catalogId);
                  if (!it) return null;
                  return (
                    <tr key={entry.catalogId}>
                      <td>
                        <div className="row" style={{ gap: 12 }}>
                          <img src={it.image} alt="" style={{ width: 48, height: 38, objectFit: 'cover', borderRadius: 7 }} />
                          <div>
                            <div style={{ fontWeight: 600 }}>{it.name}</div>
                            <div className="text-xs muted">{it.sku} · {it.brand} · {it.leadTime}</div>
                          </div>
                        </div>
                      </td>
                      <td className="text-xs muted">{entry.room}</td>
                      <td>
                        <div className="row" style={{ gap: 4 }}>
                          <button className="btn btn-secondary btn-xs" style={{ padding: '0 7px' }} onClick={() => updateCartQty(entry.catalogId, -1)}>−</button>
                          <span className="tabular" style={{ minWidth: 20, textAlign: 'center', fontWeight: 600 }}>{entry.qty}</span>
                          <button className="btn btn-secondary btn-xs" style={{ padding: '0 7px' }} onClick={() => updateCartQty(entry.catalogId, 1)}>+</button>
                        </div>
                      </td>
                      <td>
                        <select
                          className="select"
                          style={{ padding: '4px 8px', fontSize: 12, width: 112 }}
                          value={entry.status}
                          onChange={(e) => updateCartStatus(entry.catalogId, e.target.value)}
                        >
                          <option>Pending</option>
                          <option>Approved</option>
                          <option>Ordered</option>
                        </select>
                      </td>
                      <td className="tabular" style={{ fontWeight: 700 }}>${(it.price * entry.qty).toLocaleString()}</td>
                      <td>
                        <button className="btn-icon" style={{ width: 28, height: 28, color: 'var(--danger)' }} onClick={() => removeCartItem(entry.catalogId)}>
                          <Icon name="trash" size={14} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {!cart.length && (
            <div style={{ padding: 48, textAlign: 'center' }}>
              <p className="muted">Your spec sheet is currently empty.</p>
              <Link to="/app/catalog" className="btn btn-primary btn-sm" style={{ marginTop: 12 }}>Browse Catalog</Link>
            </div>
          )}
        </div>

        <div className="card card-padded stack" style={{ height: 'fit-content', gap: 14 }}>
          <h2 style={{ fontSize: 17 }}>Order Summary</h2>
          <div className="stack-sm text-sm">
            <div className="row-between"><span className="muted">Merchandise Subtotal</span><span className="tabular">${cartTotal.toLocaleString()}</span></div>
            <div className="row-between"><span className="muted">Estimated Tax (8%)</span><span className="tabular">${tax.toLocaleString()}</span></div>
            <div className="row-between"><span className="muted">White-Glove Freight</span><span className="tabular">${freight.toLocaleString()}</span></div>
          </div>
          <div className="divider" />
          <div className="row-between">
            <strong>Estimated Total</strong>
            <strong className="tabular" style={{ fontSize: 22 }}>${total.toLocaleString()}</strong>
          </div>
          <button className="btn btn-primary btn-lg" onClick={() => toast('Generated vendor PO draft')}>
            Generate PO Draft
          </button>
          <Link to="/app/budget" className="btn btn-secondary btn-sm">Check Budget Savings</Link>
        </div>
      </div>
      <style>{`@media (max-width: 980px) { .boq-split { grid-template-columns: 1fr !important; } }`}</style>
    </AppShell>
  );
}
