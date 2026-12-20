import React from 'react';
import { AppShell } from '../../components/AppShell.jsx';
import { AppPageHero } from '../../components/PageHero.jsx';
import { Icon } from '../../components/Icons.jsx';
import { useWorkspace } from '../../data/workspaceStore.jsx';

const FORMATS = [
  { name: '4K Render Pack', ext: 'PNG / TIFF', desc: 'Print-ready editorial renders with lighting passes', size: '12–48 MB', icon: 'image' },
  { name: 'CAD Floor Plan', ext: 'DXF / DWG', desc: 'Layered walls, glazing, dimensions & furniture blocks', size: '3.8 MB', icon: 'floorplan' },
  { name: 'Client Pitch Deck', ext: 'PDF', desc: 'Curated before/after spreads, palettes & BOQ summary', size: '18.4 MB', icon: 'fileText' },
  { name: '3D Scene Mesh', ext: 'GLB / OBJ', desc: 'Real-time spatial model for Blender, Unreal & web', size: '44 MB', icon: 'box3d' },
  { name: 'Procurement BOQ', ext: 'CSV / XLSX', desc: 'Vendor SKUs, quantities, lead times & totals', size: '420 KB', icon: 'receipt' },
];

export function ExportsPage() {
  const { exports, addExport, activeProject, toast } = useWorkspace();

  return (
    <AppShell pageTitle="Drawings & Exports">
      <AppPageHero
        kicker="Delivery Hub"
        title="Drawings & Export Center"
        subtitle="Generate build-ready CAD drawings, 4K visual packs, GLB 3D models, and client pitch decks."
        image="/generated/floorplan-3d-cutaway.jpg"
      />

      <div className="grid-3" style={{ marginBottom: 26 }}>
        {FORMATS.map((fmt) => (
          <div key={fmt.name} className="card card-padded stack" style={{ gap: 10 }}>
            <div className="row-between">
              <div className="m-dropdown-icon" style={{ width: 40, height: 40 }}>
                <Icon name={fmt.icon} size={18} />
              </div>
              <span className="badge badge-neutral font-mono">{fmt.ext}</span>
            </div>
            <h3 style={{ fontSize: 16 }}>{fmt.name}</h3>
            <p className="text-xs">{fmt.desc}</p>
            <div className="row-between" style={{ marginTop: 'auto', paddingTop: 8 }}>
              <span className="text-xs muted">{fmt.size}</span>
              <button
                className="btn btn-primary btn-xs"
                onClick={() =>
                  addExport({
                    name: `${(activeProject?.name || 'Project').replace(/\s+/g, '_')}_${fmt.name.replace(/\s+/g, '_')}.${fmt.ext.split(' ')[0].toLowerCase()}`,
                    type: fmt.name,
                    project: activeProject?.name || 'Horizon Pavilion',
                    size: fmt.size,
                  })
                }
              >
                <Icon name="download" size={12} /> Generate
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="row-between" style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-subtle)' }}>
          <h2 style={{ fontSize: 16 }}>Recent Delivery Queue</h2>
          <span className="badge badge-sage">{exports.length} ready</span>
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Filename</th>
                <th>Format</th>
                <th>Project</th>
                <th>Size</th>
                <th>Generated</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {exports.map((ex) => (
                <tr key={ex.id}>
                  <td style={{ fontWeight: 600 }} className="font-mono text-xs">{ex.name}</td>
                  <td><span className="badge badge-neutral">{ex.type}</span></td>
                  <td>{ex.project}</td>
                  <td className="tabular muted text-xs">{ex.size}</td>
                  <td className="muted text-xs">{ex.date}</td>
                  <td>
                    <button className="btn btn-secondary btn-xs" onClick={() => toast(`Downloaded ${ex.name}`)}>
                      <Icon name="download" size={12} /> Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
}
