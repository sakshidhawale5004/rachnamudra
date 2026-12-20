import React, { useState } from 'react';
import { AppShell } from '../../components/AppShell.jsx';
import { AppPageHero } from '../../components/PageHero.jsx';
import { Icon } from '../../components/Icons.jsx';
import { MOODBOARDS } from '../../data/projectsData.js';
import { useWorkspace } from '../../data/workspaceStore.jsx';

export function MoodboardsPage() {
  const { toast } = useWorkspace();
  const [boards, setBoards] = useState(MOODBOARDS);
  const [activeId, setActiveId] = useState(MOODBOARDS[0].id);
  const [noteInput, setNoteInput] = useState('');

  const board = boards.find((b) => b.id === activeId) || boards[0];

  const addPin = (e) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    const sampleImgs = ['/rooms/room-7-view.jpg', '/generated/material-flatlay.jpg', '/generated/style-midcentury.jpg'];
    const img = sampleImgs[board.items.length % sampleImgs.length];
    const nextItem = {
      id: `mi-${Date.now()}`,
      title: noteInput.trim(),
      type: 'Note',
      image: img,
      note: 'Added just now',
    };
    setBoards((prev) => prev.map((b) => (b.id === board.id ? { ...b, items: [...b.items, nextItem] } : b)));
    setNoteInput('');
    toast('Pinned item to moodboard');
  };

  return (
    <AppShell pageTitle="Moodboards">
      <AppPageHero
        kicker="Concept Curation"
        title="Moodboards Canvas"
        subtitle="Pin visual direction, material swatches, and annotations for client presentations."
        image="/rooms/room-5-garden.jpg"
        actions={
          <button className="btn btn-sm btn-pill" style={{ background: '#EFA724', color: '#141210', fontWeight: 700 }} onClick={() => toast('Copied shareable moodboard URL')}>
            <Icon name="share" size={14} /> Share Board
          </button>
        }
      />

      <div className="row wrap" style={{ gap: 8, marginBottom: 20 }}>
        {boards.map((b) => (
          <button key={b.id} className={`chip ${b.id === board.id ? 'active' : ''}`} onClick={() => setActiveId(b.id)}>
            {b.title}
          </button>
        ))}
      </div>

      <div className="card card-padded" style={{ marginBottom: 20 }}>
        <div className="row-between wrap" style={{ gap: 16 }}>
          <div>
            <h2 style={{ fontSize: 20 }}>{board.title}</h2>
            <div className="text-xs muted">{board.project} · {board.items.length} pins · Updated {board.updated}</div>
          </div>
          <div className="row" style={{ gap: 5 }}>
            {board.palette.map((hex) => (
              <button
                key={hex}
                onClick={() => {
                  navigator.clipboard?.writeText(hex);
                  toast(`Copied ${hex}`);
                }}
                title={hex}
                style={{ width: 34, height: 34, borderRadius: 9, background: hex, border: '1px solid rgba(0,0,0,0.08)' }}
              />
            ))}
          </div>
        </div>
        <form className="row" style={{ marginTop: 16, gap: 10 }} onSubmit={addPin}>
          <input
            className="input"
            placeholder="Add a quick inspiration pin or material note..."
            value={noteInput}
            onChange={(e) => setNoteInput(e.target.value)}
          />
          <button type="submit" className="btn btn-primary btn-sm">
            <Icon name="plus" size={14} /> Pin Note
          </button>
        </form>
      </div>

      <div className="grid-4">
        {board.items.map((item) => (
          <div key={item.id} className="card" style={{ overflow: 'hidden' }}>
            <div className="aspect-4-3">
              <img src={item.image} alt={item.title} className="img-cover" />
              <span className="badge badge-glass" style={{ position: 'absolute', top: 10, left: 10 }}>{item.type}</span>
            </div>
            <div style={{ padding: 14 }}>
              <div style={{ fontWeight: 600, fontSize: 13.5 }}>{item.title}</div>
              <div className="text-xs muted" style={{ marginTop: 4 }}>{item.note}</div>
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
