import { useMemo, useState } from 'react';
import { STUDIO, buildWhatsAppUrl } from '../data/studio.js';

export default function Contact({ roomRef, onClearRoomRef }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(STUDIO.serviceOptions[0]);
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const waHref = useMemo(
    () => buildWhatsAppUrl({ name, phone, service, roomRef, message }),
    [name, phone, service, roomRef, message]
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="wrap contact-grid">
        <div>
          <p className="mono section-kicker">Contact</p>
          <h2>
            Let’s design
            <br />
            your space
          </h2>
          <ul className="contact-list">
            <li>
              <span className="mono">Call</span>
              {STUDIO.phones.map((p) => (
                <a key={p.href} href={p.href}>
                  {p.display}
                </a>
              ))}
            </li>
            <li>
              <span className="mono">Email</span>
              <div className="email-row">
                <a href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a>
                <button
                  type="button"
                  className="copy-chip mono"
                  onClick={copyEmail}
                >
                  {copied ? 'Copied ✓' : 'Copy'}
                </button>
              </div>
            </li>
            <li>
              <span className="mono">Instagram</span>
              <a
                href={STUDIO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                rachnamudra_designs ↗
              </a>
            </li>
          </ul>
        </div>

        <form
          className="contact-form"
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          {roomRef && (
            <div className="room-ref-pill mono">
              <span>Reference room: {roomRef}</span>
              <button
                type="button"
                aria-label="Remove room reference"
                onClick={onClearRoomRef}
              >
                ×
              </button>
            </div>
          )}

          <div className="form-row">
            <label>
              <span className="mono">Name</span>
              <input
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
              />
            </label>
            <label>
              <span className="mono">Phone</span>
              <input
                type="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91"
              />
            </label>
          </div>

          <label>
            <span className="mono">I need help with</span>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
            >
              {STUDIO.serviceOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </label>

          <label>
            <span className="mono">About the project</span>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Site location, size, what you have in mind…"
            />
          </label>

          <a
            className="wa-submit mono"
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            Send on WhatsApp ↗
          </a>
          <small>Opens WhatsApp with your message ready to send.</small>
        </form>
      </div>
    </section>
  );
}
