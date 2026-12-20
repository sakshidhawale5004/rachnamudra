import { useRef } from 'react';
import { GALLERY_ROOMS } from '../data/rooms.js';

export default function ProjectsGallery({ onSelectRoom }) {
  const trackRef = useRef(null);

  const step = (dir) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector('.gallery-card');
    const amount = card ? card.offsetWidth + 22 : 420;
    track.scrollBy({ left: dir * amount, behavior: 'smooth' });
  };

  return (
    <section id="projects" className="projects-section">
      <div className="wrap projects-head">
        <div>
          <p className="mono section-kicker">Projects</p>
          <h2>
            Inside the
            <br />
            residence
          </h2>
          <p className="projects-note">
            Every space from the walkthrough above. Select any room to explore
            its material palette, jump back into the walk, or inquire on
            WhatsApp.
          </p>
        </div>
        <div className="gallery-controls">
          <button
            type="button"
            className="circle-btn"
            aria-label="Previous room"
            onClick={() => step(-1)}
          >
            ←
          </button>
          <button
            type="button"
            className="circle-btn"
            aria-label="Next room"
            onClick={() => step(1)}
          >
            →
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="gallery-track"
        tabIndex={0}
        aria-label="Room gallery"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1);
          if (e.key === 'ArrowLeft') step(-1);
        }}
      >
        {GALLERY_ROOMS.map((room, i) => {
          const cleanTitle = room.title.replace('\n', ' ');
          return (
            <figure
              key={room.id}
              className="gallery-card"
              tabIndex={0}
              role="button"
              aria-label={`Inspect ${cleanTitle}`}
              onClick={() => onSelectRoom(i + 1)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectRoom(i + 1);
                }
              }}
            >
              <div className="gallery-media">
                <img src={room.image} alt={cleanTitle} loading="lazy" />
                <span className="gallery-badge mono">
                  Explore materials &amp; walk ↗
                </span>
              </div>
              <figcaption className="gallery-caption">
                <b>{cleanTitle}</b>
                <span className="mono">{room.index} / View details</span>
              </figcaption>
              <p className="gallery-sub mono">
                {room.area} · {room.orientation}
              </p>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
