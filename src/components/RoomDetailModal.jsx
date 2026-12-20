import { useEffect } from 'react';
import { ROOMS } from '../data/rooms.js';

export default function RoomDetailModal({
  roomIndex,
  onClose,
  onChangeRoom,
  onJumpToWalk,
  onInquireRoom,
}) {
  const room = roomIndex !== null ? ROOMS[roomIndex] : null;

  useEffect(() => {
    if (!room) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        const next = roomIndex >= ROOMS.length - 1 ? 1 : roomIndex + 1;
        onChangeRoom(next);
      }
      if (e.key === 'ArrowLeft') {
        const prev = roomIndex <= 1 ? ROOMS.length - 1 : roomIndex - 1;
        onChangeRoom(prev);
      }
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [room, roomIndex, onClose, onChangeRoom]);

  if (!room) return null;

  const cleanTitle = room.title.replace('\n', ' ');
  const prevIdx = roomIndex <= 1 ? ROOMS.length - 1 : roomIndex - 1;
  const nextIdx = roomIndex >= ROOMS.length - 1 ? 1 : roomIndex + 1;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${cleanTitle} details`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <button
          type="button"
          className="modal-close"
          aria-label="Close room details"
          onClick={onClose}
        >
          ×
        </button>

        <div className="modal-image-wrap">
          <img src={room.image} alt={cleanTitle} />
          <div className="modal-nav-arrows">
            <button
              type="button"
              aria-label="Previous room"
              onClick={() => onChangeRoom(prevIdx)}
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next room"
              onClick={() => onChangeRoom(nextIdx)}
            >
              →
            </button>
          </div>
        </div>

        <div className="modal-body">
          <p className="mono section-kicker" style={{ color: 'var(--gold)', margin: 0 }}>
            {room.kicker}
          </p>
          <h3>{cleanTitle}</h3>

          <div className="modal-meta">
            <div>
              <span className="mono">Approx. Area</span>
              <strong>{room.area}</strong>
            </div>
            <div>
              <span className="mono">Orientation</span>
              <strong>{room.orientation}</strong>
            </div>
          </div>

          <p className="modal-summary">{room.summary}</p>

          <div>
            <p className="mono" style={{ color: '#9e9389', margin: '0 0 10px', fontSize: '10px' }}>
              Material Palette
            </p>
            <div className="palette-list">
              {room.materials.map((mat) => (
                <div key={mat.name} className="palette-chip">
                  <span
                    className="palette-swatch"
                    style={{ background: mat.tone }}
                    aria-hidden="true"
                  />
                  <span>{mat.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="btn-gold mono"
              onClick={() => {
                onClose();
                onJumpToWalk(roomIndex);
              }}
            >
              View in walk ↑
            </button>
            <button
              type="button"
              className="btn-ghost mono"
              onClick={() => {
                onClose();
                onInquireRoom(cleanTitle);
              }}
            >
              Inquire this style
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
