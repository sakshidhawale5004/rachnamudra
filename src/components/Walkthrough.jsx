import { useEffect, useRef, useState } from 'react';
import { ROOMS } from '../data/rooms.js';

const smoothstep = (edge0, edge1, x) => {
  const t = Math.min(Math.max((x - edge0) / (edge1 - edge0), 0), 1);
  return t * t * (3 - 2 * t);
};

export default function Walkthrough({ walkRef, onHeaderSolidChange }) {
  const imgRefs = useRef([]);
  const overlayRefs = useRef([]);
  const progressBarRef = useRef(null);
  const dustCanvasRef = useRef(null);
  const cueRef = useRef(null);
  const sideScrimRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  const scrollTargetRef = useRef(0);
  const scrollCurrentRef = useRef(0);
  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const pointerCurrentRef = useRef({ x: 0, y: 0 });
  const lastIndexRef = useRef(0);
  const autoPlayRef = useRef(false);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    autoPlayRef.current = autoPlay;
  }, [autoPlay]);

  const goToRoom = (index) => {
    const el = walkRef.current;
    if (!el) return;
    setAutoPlay(false);
    const total = Math.max(1, el.offsetHeight - window.innerHeight);
    const clamped = Math.min(Math.max(index, 0), ROOMS.length - 1);
    const top = el.offsetTop + (total * clamped) / (ROOMS.length - 1);
    window.scrollTo({ top, behavior: 'smooth' });
  };

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const section = walkRef.current;
    if (!section) return;

    const N = ROOMS.length;

    const readScroll = () => {
      const rect = section.getBoundingClientRect();
      const total = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = Math.min(Math.max(-rect.top / total, 0), 1);
      scrollTargetRef.current = progress * (N - 1);
      onHeaderSolidChange?.(rect.bottom < 110);
    };

    const onPointerMove = (e) => {
      if (reducedMotionRef.current) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerTargetRef.current.x = nx;
      pointerTargetRef.current.y = ny;
    };

    const cancelAutoPlay = () => {
      if (autoPlayRef.current) {
        autoPlayRef.current = false;
        setAutoPlay(false);
      }
    };

    readScroll();
    window.addEventListener('scroll', readScroll, { passive: true });
    window.addEventListener('resize', readScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('wheel', cancelAutoPlay, { passive: true });
    window.addEventListener('touchstart', cancelAutoPlay, { passive: true });

    // Setup ambient dust motes canvas
    const canvas = dustCanvasRef.current;
    const ctx = canvas ? canvas.getContext('2d') : null;
    let cw = 0;
    let ch = 0;
    const resizeCanvas = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      cw = canvas.clientWidth || window.innerWidth;
      ch = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const motes = Array.from({ length: 34 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.7 + Math.random() * 1.9,
      vx: (Math.random() - 0.5) * 0.008,
      vy: -0.004 - Math.random() * 0.009,
      alpha: 0.14 + Math.random() * 0.34,
      phase: Math.random() * Math.PI * 2,
    }));

    let rafId = 0;
    let lastTime = performance.now();
    let prevF = scrollCurrentRef.current;

    const tick = (now) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Auto-walk smoothly and briskly through the residence
      if (autoPlayRef.current) {
        const total = Math.max(1, section.offsetHeight - window.innerHeight);
        const speedPx = (total / ((N - 1) * 1.65)) * dt;
        const maxScroll = section.offsetTop + total;
        const nextY = window.scrollY + speedPx;
        if (nextY >= maxScroll) {
          window.scrollTo({ top: maxScroll, behavior: 'auto' });
          autoPlayRef.current = false;
          setAutoPlay(false);
        } else {
          window.scrollTo({ top: nextY, behavior: 'auto' });
        }
      }

      // Snappy responsive interpolation (zero sluggish drag while scrolling)
      const lerpFactor = reducedMotionRef.current ? 1 : autoPlayRef.current ? 0.28 : 0.22;
      scrollCurrentRef.current +=
        (scrollTargetRef.current - scrollCurrentRef.current) * lerpFactor;
      if (Math.abs(scrollTargetRef.current - scrollCurrentRef.current) < 0.001) {
        scrollCurrentRef.current = scrollTargetRef.current;
      }

      pointerCurrentRef.current.x +=
        (pointerTargetRef.current.x - pointerCurrentRef.current.x) * 0.05;
      pointerCurrentRef.current.y +=
        (pointerTargetRef.current.y - pointerCurrentRef.current.y) * 0.05;

      const f = scrollCurrentRef.current;
      const velocity = (f - prevF) / Math.max(dt, 0.008);
      prevF = f;

      const px = pointerCurrentRef.current.x;
      const py = pointerCurrentRef.current.y;
      const tSec = now * 0.001;
      const driftX = reducedMotionRef.current ? 0 : Math.sin(tSec * 0.28) * 0.35;
      const driftY = reducedMotionRef.current ? 0 : Math.cos(tSec * 0.22) * 0.22;

      // Update each photographic room frame for continuous dolly zoom + crossfade
      for (let i = 0; i < N; i++) {
        const img = imgRefs.current[i];
        if (!img) continue;

        const d = f - i; // 0 when centered on room i, >0 after leaving, <0 approaching
        let opacity = 0;
        let scale = 1.03;
        let blur = 0;
        let originX = ROOMS[i].origin[0];
        let originY = ROOMS[i].origin[1];

        if (d >= -1.05 && d <= 1.05) {
          if (d >= 0) {
            // Current room pushing FORWARD toward its doorway / vanishing point
            const push = smoothstep(0, 1, d);
            scale = 1.03 + push * 0.22;
            // Fade out after incoming room is cleanly visible (prevents dark dips)
            opacity = 1 - smoothstep(0.42, 0.96, d);
            blur = smoothstep(0.32, 0.9, d) * 1.4;
          } else {
            // Next room gliding forward out of the doorway into crisp focus
            const enter = smoothstep(-1, 0, d);
            scale = 1.0 + enter * 0.03 + (1 - enter) * 0.05;
            opacity = smoothstep(-0.88, -0.18, d);
            blur = (1 - smoothstep(-0.68, -0.08, d)) * 1.1;
            originX = ROOMS[i].nextOrigin[0];
            originY = ROOMS[i].nextOrigin[1];
          }
        }

        const tx = -px * 1.15 + driftX;
        const ty = -py * 0.75 + driftY;
        const ry = px * 0.4;
        const rx = -py * 0.28;

        img.style.opacity = opacity.toFixed(4);
        img.style.zIndex = d < 0 ? '2' : '1';
        img.style.transformOrigin = `${originX}% ${originY}%`;
        img.style.transform = reducedMotionRef.current
          ? `scale(1.03)`
          : `translate3d(${tx.toFixed(2)}%, ${ty.toFixed(2)}%, 0) rotateY(${ry.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        img.style.filter =
          !reducedMotionRef.current && blur > 0.08
            ? `blur(${blur.toFixed(2)}px) brightness(${(1.06 - blur * 0.02).toFixed(3)}) saturate(1.05)`
            : 'brightness(1.06) saturate(1.05)';
      }

      // Update room editorial titles
      for (let i = 0; i < N; i++) {
        const el = overlayRefs.current[i];
        if (!el) continue;
        const d = f - i;
        const o = Math.max(0, 1 - Math.abs(d) * 1.85);
        const eased = o * o * (3 - 2 * o);
        el.style.opacity = eased.toFixed(3);
        el.style.visibility = eased > 0.01 ? 'visible' : 'hidden';
        const yOffset = -d * 42;
        el.style.transform = `translate3d(0, ${yOffset.toFixed(1)}px, 0)`;
      }

      // Directional scrim so left/right editorial titles always stay effortless to read
      const activeIdx = Math.round(f);
      if (sideScrimRef.current) {
        const align = ROOMS[activeIdx]?.align;
        if (align === 'left') {
          sideScrimRef.current.style.background =
            'linear-gradient(90deg, rgba(12,10,8,0.4) 0%, rgba(12,10,8,0.14) 24%, rgba(12,10,8,0) 44%)';
        } else if (align === 'right' || align === 'right-bottom') {
          sideScrimRef.current.style.background =
            'linear-gradient(270deg, rgba(12,10,8,0.4) 0%, rgba(12,10,8,0.14) 24%, rgba(12,10,8,0) 44%)';
        } else {
          sideScrimRef.current.style.background =
            'radial-gradient(ellipse at 50% 50%, rgba(12,10,8,0.12) 0%, rgba(12,10,8,0) 54%)';
        }
      }

      if (cueRef.current) {
        cueRef.current.style.opacity = f < 0.25 ? '1' : '0';
      }

      if (progressBarRef.current) {
        const ratio = f / (N - 1);
        progressBarRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }

      if (activeIdx !== lastIndexRef.current) {
        lastIndexRef.current = activeIdx;
        setActiveIndex(activeIdx);
      }

      // Draw subtle golden-hour drifting dust motes
      if (ctx && !reducedMotionRef.current && cw > 0 && ch > 0) {
        ctx.clearRect(0, 0, cw, ch);
        const boost = Math.min(Math.abs(velocity) * 0.04, 0.04);
        for (let m = 0; m < motes.length; m++) {
          const p = motes[m];
          p.x += p.vx * dt + Math.sin(tSec * 0.4 + p.phase) * 0.002 * dt;
          p.y += (p.vy - boost) * dt;
          if (p.y < -0.02) p.y = 1.02;
          if (p.y > 1.02) p.y = -0.02;
          if (p.x < -0.02) p.x = 1.02;
          if (p.x > 1.02) p.x = -0.02;

          const twinkle = 0.72 + Math.sin(tSec * 1.4 + p.phase) * 0.28;
          ctx.beginPath();
          ctx.arc(p.x * cw, p.y * ch, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 240, 210, ${(p.alpha * twinkle).toFixed(3)})`;
          ctx.fill();
        }
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', readScroll);
      window.removeEventListener('resize', readScroll);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('wheel', cancelAutoPlay);
      window.removeEventListener('touchstart', cancelAutoPlay);
    };
  }, [walkRef, onHeaderSolidChange]);

  const togglePlay = () => {
    const el = walkRef.current;
    if (!el) return;
    if (!autoPlay) {
      const total = Math.max(1, el.offsetHeight - window.innerHeight);
      if (window.scrollY >= el.offsetTop + total - 24) {
        window.scrollTo({ top: el.offsetTop, behavior: 'auto' });
      }
    }
    setAutoPlay((prev) => !prev);
  };

  return (
    <section
      id="top"
      ref={walkRef}
      className="walk-section"
      aria-label="Continuous architectural walkthrough"
    >
      <div className="walk-stage">
        <div className="walk-frames">
          {ROOMS.map((room, i) => (
            <img
              key={room.id}
              ref={(el) => {
                imgRefs.current[i] = el;
              }}
              src={room.image}
              alt={`${room.title.replace('\n', ' ')} — ${room.subtitle}`}
              className="walk-frame"
              style={i === 0 ? { opacity: 1, zIndex: 2 } : undefined}
              decoding="async"
              draggable={false}
            />
          ))}
        </div>

        <canvas
          ref={dustCanvasRef}
          className="walk-dust"
          aria-hidden="true"
        />

        <div className="walk-scrim" aria-hidden="true" />
        <div ref={sideScrimRef} className="walk-side-scrim" aria-hidden="true" />
        <div className="walk-grain" aria-hidden="true" />

        {ROOMS.map((room, i) => (
          <div
            key={room.id}
            ref={(el) => {
              overlayRefs.current[i] = el;
            }}
            className={`room-overlay align-${room.align}`}
            style={{ opacity: i === 0 ? 1 : 0 }}
          >
            <p className="mono kicker">{room.kicker}</p>
            {room.isHero ? <h1>{room.title}</h1> : <h2>{room.title}</h2>}
            <p className="mono subtitle">{room.subtitle}</p>
          </div>
        ))}

        <div ref={cueRef} className="scroll-cue mono" aria-hidden="true">
          <span>Scroll to walk through</span>
          <i className="scroll-cue-line" />
        </div>

        <div className="walk-controls" aria-label="Walkthrough controls">
          <button
            type="button"
            className={`walk-pill mono${autoPlay ? ' active' : ''}`}
            onClick={togglePlay}
            aria-label={autoPlay ? 'Pause walkthrough' : 'Play walkthrough'}
          >
            <span>{autoPlay ? '❚❚' : '▶'}</span>
            <span>{autoPlay ? 'Pause' : 'Play tour'}</span>
          </button>

          <button
            type="button"
            className="walk-pill walk-arrow"
            onClick={() => goToRoom(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous room"
          >
            ↑
          </button>
          <button
            type="button"
            className="walk-pill walk-arrow"
            onClick={() => goToRoom(activeIndex + 1)}
            disabled={activeIndex === ROOMS.length - 1}
            aria-label="Next room"
          >
            ↓
          </button>
        </div>

        <div className="walk-rail" aria-label="Jump to room">
          {ROOMS.map((room, i) => (
            <button
              key={room.id}
              type="button"
              className={`rail-item${activeIndex === i ? ' active' : ''}`}
              onClick={() => goToRoom(i)}
              aria-label={`Jump to ${room.navLabel}`}
            >
              <span className="rail-label mono">
                {room.index} · {room.navLabel}
              </span>
              <span className="rail-tick" />
            </button>
          ))}
        </div>

        <div className="walk-counter mono" aria-live="polite">
          <strong>{ROOMS[activeIndex].index}</strong> / 0{ROOMS.length - 1}
        </div>

        <div className="walk-progress" aria-hidden="true">
          <div ref={progressBarRef} className="walk-progress-bar" />
        </div>
      </div>
    </section>
  );
}
