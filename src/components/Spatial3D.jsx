import React, { useEffect, useRef, useState } from 'react';

/* Interactive cursor-tracking 3D tilt wrapper with soft champagne sheen */
export function TiltCard3D({ children, className = '', style, intensity = 5 }) {
  const ref = useRef(null);
  const sheenRef = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - y) * intensity * 2;
    const ry = (x - 0.5) * intensity * 2;
    el.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(4px)`;
    if (sheenRef.current) {
      sheenRef.current.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(232,207,163,0.16), transparent 56%)`;
    }
  };

  const onLeave = () => {
    if (ref.current) {
      ref.current.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    }
  };

  return (
    <div
      ref={ref}
      className={`tilt-3d ${className}`}
      style={style}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div ref={sheenRef} className="tilt-3d-sheen" />
      {children}
    </div>
  );
}

/* ==========================================================================
   Custom HiDPI 3D Architectural Pavilion Engine (Zero external dependencies)
   Real extruded concrete/oak/glass/pool solids, face-normal lighting,
   ground shadows, exploded layers & interactive daylight/dusk atmosphere.
   ========================================================================== */

const hexToRgb = (hex) => {
  const h = hex.replace('#', '');
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

const mixRgb = (a, b, t) => [
  Math.round(a[0] + (b[0] - a[0]) * t),
  Math.round(a[1] + (b[1] - a[1]) * t),
  Math.round(a[2] + (b[2] - a[2]) * t),
];

const rgbaStr = (rgb, alpha = 1) => `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${alpha})`;

const normalize = (v) => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};

// Box centered horizontally at (cx, cy), spanning z0..z1
const makeBox = (cx, cy, w, d, z0, z1, opts = {}) => ({
  x0: cx - w / 2,
  x1: cx + w / 2,
  y0: cy - d / 2,
  y1: cy + d / 2,
  z0,
  z1,
  layer: opts.layer || 'base',
  color: opts.color || '#cfc7ba',
  edgeColor: opts.edgeColor || null,
  alpha: opts.alpha ?? 1,
  emissive: opts.emissive || false,
  isGlass: opts.isGlass || false,
  isWater: opts.isWater || false,
  castShadow: opts.castShadow !== false,
});

const PAVILION_SOLIDS = [
  // Foundation / Plinth
  makeBox(0, 0, 224, 152, 0, 9, { layer: 'plinth', color: '#dcd5ca', edgeColor: 'rgba(18,16,14,0.16)' }),
  makeBox(-70, 56, 56, 22, 0, 4.5, { layer: 'plinth', color: '#d0c8bc', edgeColor: 'rgba(18,16,14,0.14)' }),
  // Honey-oak living deck
  makeBox(-28, -4, 138, 120, 9, 13, { layer: 'floor', color: '#ba9266', edgeColor: 'rgba(92,56,28,0.22)' }),
  // Stone courtyard terrace + stepping pavers
  makeBox(68, -4, 62, 120, 9, 11.5, { layer: 'floor', color: '#c8c0b4', edgeColor: 'rgba(18,16,14,0.14)' }),
  makeBox(56, 46, 22, 12, 11.5, 13.5, { layer: 'floor', color: '#e6dfd5' }),
  makeBox(56, 28, 22, 12, 11.5, 13.5, { layer: 'floor', color: '#e6dfd5' }),
  // Courtyard Reflecting Pool
  makeBox(74, -22, 42, 62, 11.5, 12.7, { layer: 'floor', color: '#58757a', isWater: true, castShadow: false }),
  // Moss / Olive Planter
  makeBox(66, 28, 48, 24, 11.5, 15.5, { layer: 'floor', color: '#5c6b4d', edgeColor: 'rgba(42,54,36,0.25)' }),
  makeBox(50, 28, 10, 10, 15.5, 22, { layer: 'floor', color: '#788867', edgeColor: 'rgba(42,54,36,0.2)' }),
  makeBox(78, 26, 12, 12, 15.5, 25, { layer: 'floor', color: '#6b7b59', edgeColor: 'rgba(42,54,36,0.2)' }),
  makeBox(80, 26, 4, 4, 25, 36, { layer: 'floor', color: '#6d5642' }),
  makeBox(80, 26, 19, 19, 34, 44, { layer: 'floor', color: '#71845c', edgeColor: 'rgba(42,54,36,0.18)' }),

  // Board-formed Concrete Core Walls
  // Rear spine wall
  makeBox(-18, -56, 154, 12, 13, 66, { layer: 'structure', color: '#a89f93', edgeColor: 'rgba(18,16,14,0.24)' }),
  // Left anchor shear wall
  makeBox(-91, -4, 12, 108, 13, 66, { layer: 'structure', color: '#9e9589', edgeColor: 'rgba(18,16,14,0.24)' }),
  // Terracotta-bronze signature interior hearth monolith
  makeBox(-60, -16, 18, 48, 13, 65, { layer: 'structure', color: '#8a3a1b', edgeColor: 'rgba(69,28,13,0.34)' }),
  // Subtle interior bench + monolithic travertine kitchen island
  makeBox(-22, -26, 48, 16, 13, 25, { layer: 'structure', color: '#dfd8cc', edgeColor: 'rgba(18,16,14,0.16)' }),
  // Low boucle lounge seating volume
  makeBox(4, 14, 44, 18, 13, 21, { layer: 'structure', color: '#e8e2d8', edgeColor: 'rgba(18,16,14,0.12)' }),
  makeBox(16, 4, 18, 30, 13, 21, { layer: 'structure', color: '#e8e2d8', edgeColor: 'rgba(18,16,14,0.12)' }),
  // Slim matte black steel structural columns
  makeBox(40, 48, 4, 4, 13, 66, { layer: 'structure', color: '#24211f', edgeColor: 'rgba(0,0,0,0.4)' }),
  makeBox(40, -56, 4, 4, 13, 66, { layer: 'structure', color: '#24211f', edgeColor: 'rgba(0,0,0,0.4)' }),
  makeBox(92, -56, 4, 4, 13, 66, { layer: 'structure', color: '#24211f', edgeColor: 'rgba(0,0,0,0.4)' }),
  makeBox(92, 48, 4, 4, 13, 66, { layer: 'structure', color: '#24211f', edgeColor: 'rgba(0,0,0,0.4)' }),

  // Recessed 2700K Cove Glow Strip (lit dramatically in Dusk mode)
  makeBox(-22, -49, 128, 3, 59, 62.5, { layer: 'glass', color: '#f3cb8f', emissive: true, castShadow: false }),
  makeBox(-60, -16, 20, 42, 13.5, 16, { layer: 'glass', color: '#f3cb8f', emissive: true, castShadow: false }),

  // Glazed Curtain Wall Panes
  makeBox(-12, 49, 102, 2.2, 13, 64, { layer: 'glass', color: '#a8b8bc', isGlass: true, alpha: 0.34, castShadow: false }),
  makeBox(39, -2, 2.2, 98, 13, 64, { layer: 'glass', color: '#a8b8bc', isGlass: true, alpha: 0.3, castShadow: false }),
  // Mullion fins
  makeBox(-38, 49.5, 2.4, 3.2, 13, 65, { layer: 'glass', color: '#1e1b18', castShadow: false }),
  makeBox(-8, 49.5, 2.4, 3.2, 13, 65, { layer: 'glass', color: '#1e1b18', castShadow: false }),
  makeBox(18, 49.5, 2.4, 3.2, 13, 65, { layer: 'glass', color: '#1e1b18', castShadow: false }),
  makeBox(39.5, -24, 3.2, 2.4, 13, 65, { layer: 'glass', color: '#1e1b18', castShadow: false }),
  makeBox(39.5, 16, 3.2, 2.4, 13, 65, { layer: 'glass', color: '#1e1b18', castShadow: false }),

  // Cantilevered Concrete Roof Plane
  makeBox(-26, -4, 168, 134, 66, 73, { layer: 'roof', color: '#ebe6de', edgeColor: 'rgba(18,16,14,0.22)' }),
  // Subtle bronze fascia trim
  makeBox(-26, 63.2, 168, 1.4, 66.8, 70, { layer: 'roof', color: '#c8a267', castShadow: false }),
  // Cantilevered Pergola Beam Frame over Courtyard
  makeBox(76, -56, 44, 5, 66, 72, { layer: 'roof', color: '#4d3b2d', edgeColor: 'rgba(20,14,10,0.3)' }),
  makeBox(76, 48, 44, 5, 66, 72, { layer: 'roof', color: '#4d3b2d', edgeColor: 'rgba(20,14,10,0.3)' }),
  makeBox(95, -4, 5, 108, 66, 72, { layer: 'roof', color: '#4d3b2d', edgeColor: 'rgba(20,14,10,0.3)' }),
  // Rhythmic Timber Louver Slats
  ...Array.from({ length: 10 }, (_, idx) =>
    makeBox(63 + idx * 3.1, -4, 1.4, 100, 67.5, 70.5, { layer: 'roof', color: '#8f6743' })
  ),
  // Roof Clerestory Lightbox
  makeBox(-52, -20, 44, 34, 73, 81, { layer: 'roof', color: '#d5cdc1', edgeColor: 'rgba(18,16,14,0.22)' }),
  makeBox(-52, -2.5, 38, 1.8, 74, 79.5, { layer: 'roof', color: '#e8cfa3', isGlass: true, alpha: 0.65, castShadow: false }),
];

const LAYER_OFFSET = {
  plinth: 0,
  floor: 18,
  structure: 46,
  glass: 64,
  roof: 104,
};

export function IsometricPavilion3D({ dark = true }) {
  const shellRef = useRef(null);
  const canvasRef = useRef(null);
  const [mode, setMode] = useState('iso'); // 'iso' | 'plan' | 'elev' | 'exploded'
  const [atmosphere, setAtmosphere] = useState(dark ? 'dusk' : 'day');

  const stateRef = useRef({
    rx: 0.96,        // tilt from top (0 = Top Plan, pi/2 = Elevation)
    rz: -0.68,       // azimuth
    targetRx: 0.96,
    targetRz: -0.68,
    mode: 'iso',
    explode: 0,
    targetExplode: 0,
    dusk: dark ? 1 : 0,
    targetDusk: dark ? 1 : 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    idleTime: 0,
  });

  const applyPreset = (next) => {
    setMode(next);
    const s = stateRef.current;
    s.mode = next;
    s.idleTime = -3;
    if (next === 'iso') {
      s.targetRx = 0.96;
      s.targetRz = -0.68;
      s.targetExplode = 0;
    } else if (next === 'plan') {
      s.targetRx = 0.08;
      s.targetRz = 0;
      s.targetExplode = 0;
    } else if (next === 'elev') {
      s.targetRx = 1.48;
      s.targetRz = -0.04;
      s.targetExplode = 0;
    } else {
      s.targetRx = 0.96;
      s.targetRz = -0.76;
      s.targetExplode = 1;
    }
  };

  const toggleAtmosphere = () => {
    const next = atmosphere === 'day' ? 'dusk' : 'day';
    setAtmosphere(next);
    stateRef.current.targetDusk = next === 'dusk' ? 1 : 0;
  };

  useEffect(() => {
    const shell = shellRef.current;
    const canvas = canvasRef.current;
    if (!shell || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = shell.clientWidth || 560;
      height = shell.clientHeight || 400;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(shell);

    const sunDay = normalize([0.55, 0.35, 0.76]);
    const sunDusk = normalize([0.78, 0.42, 0.46]);

    let raf = 0;
    let prevTime = performance.now();

    const draw = (now) => {
      raf = requestAnimationFrame(draw);
      const dt = Math.min((now - prevTime) / 1000, 0.05);
      prevTime = now;
      const t = now * 0.001;

      const s = stateRef.current;
      if (!s.dragging) {
        s.idleTime += dt;
        if (s.idleTime > 2.2 && s.mode !== 'plan' && s.mode !== 'elev') {
          s.targetRz += dt * 0.065;
        }
      }

      const damp = 1 - Math.exp(-dt * 6.5);
      s.rx += (s.targetRx - s.rx) * damp;
      s.rz += (s.targetRz - s.rz) * damp;
      s.explode += (s.targetExplode - s.explode) * damp;
      s.dusk += (s.targetDusk - s.dusk) * (1 - Math.exp(-dt * 4.5));

      const cosZ = Math.cos(s.rz);
      const sinZ = Math.sin(s.rz);
      const cosX = Math.cos(s.rx);
      const sinX = Math.sin(s.rx);

      const scale = Math.min(width, height) / (s.explode > 0.2 ? 355 : 292);
      const cx = width * 0.5;
      const cy = height * (0.56 + s.explode * 0.11);
      const persp = 960;

      const project = (x, y, z) => {
        // Rotate horizontally around Z axis
        const x1 = x * cosZ - y * sinZ;
        const y1 = x * sinZ + y * cosZ;
        // Tilt camera from Z-up (rx = 0 Top Plan) toward +Y (rx = pi/2 Elevation)
        const depth = y1 * sinX + z * cosX;
        const screenY = y1 * cosX - z * sinX;
        const k = persp / (persp - depth * 0.55);
        return {
          sx: cx + x1 * scale * k,
          sy: cy + screenY * scale * k,
          depth,
        };
      };

      // Clear & atmospheric background
      const bg = ctx.createRadialGradient(width * 0.52, height * 0.36, 20, width * 0.5, height * 0.5, Math.max(width, height) * 0.72);
      if (dark) {
        const duskMix = s.dusk;
        const c1 = mixRgb([44, 40, 36], [38, 30, 22], duskMix);
        const c2 = mixRgb([20, 18, 16], [13, 11, 9], duskMix);
        bg.addColorStop(0, rgbaStr(c1));
        bg.addColorStop(1, rgbaStr(c2));
      } else {
        const c1 = mixRgb([252, 249, 244], [222, 212, 198], s.dusk * 0.65);
        const c2 = mixRgb([232, 225, 214], [190, 178, 162], s.dusk * 0.65);
        bg.addColorStop(0, rgbaStr(c1));
        bg.addColorStop(1, rgbaStr(c2));
      }
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Subtle warm glow halo behind pavilion in dusk mode
      if (s.dusk > 0.05) {
        const halo = ctx.createRadialGradient(cx, cy - 10, 8, cx, cy, Math.min(width, height) * 0.44);
        halo.addColorStop(0, `rgba(232, 195, 134, ${(0.22 * s.dusk).toFixed(3)})`);
        halo.addColorStop(1, 'rgba(232, 195, 134, 0)');
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, width, height);
      }

      // Draw fine architectural drafting base grid on Z = -1
      ctx.save();
      const gridColor = dark
        ? `rgba(232, 207, 163, ${(0.075 + 0.025 * (1 - s.dusk)).toFixed(3)})`
        : 'rgba(18, 16, 14, 0.07)';
      ctx.strokeStyle = gridColor;
      ctx.lineWidth = 0.7;
      for (let gx = -160; gx <= 160; gx += 32) {
        const p0 = project(gx, -128, -1);
        const p1 = project(gx, 128, -1);
        ctx.beginPath();
        ctx.moveTo(p0.sx, p0.sy);
        ctx.lineTo(p1.sx, p1.sy);
        ctx.stroke();
      }
      for (let gy = -128; gy <= 128; gy += 32) {
        const p0 = project(-160, gy, -1);
        const p1 = project(160, gy, -1);
        ctx.beginPath();
        ctx.moveTo(p0.sx, p0.sy);
        ctx.lineTo(p1.sx, p1.sy);
        ctx.stroke();
      }
      ctx.restore();

      // Cast soft plinth ambient shadow on ground plane
      const sp = [
        project(-114, -78, -1),
        project(118, -78, -1),
        project(128, 84, -1),
        project(-104, 84, -1),
      ];
      ctx.fillStyle = dark ? 'rgba(0,0,0,0.44)' : 'rgba(28,22,16,0.12)';
      ctx.beginPath();
      ctx.moveTo(sp[0].sx + 8, sp[0].sy + 10);
      sp.slice(1).forEach((p) => ctx.lineTo(p.sx + 8, p.sy + 10));
      ctx.closePath();
      ctx.fill();

      const sun = normalize([
        sunDay[0] + (sunDusk[0] - sunDay[0]) * s.dusk,
        sunDay[1] + (sunDusk[1] - sunDay[1]) * s.dusk,
        sunDay[2] + (sunDusk[2] - sunDay[2]) * s.dusk,
      ]);

      // Build all visible faces from solids and depth-sort
      const faces = [];
      for (let i = 0; i < PAVILION_SOLIDS.length; i++) {
        const b = PAVILION_SOLIDS[i];
        const lift = (LAYER_OFFSET[b.layer] || 0) * s.explode;
        const z0 = b.z0 + lift;
        const z1 = b.z1 + lift;

        const verts = [
          [b.x0, b.y0, z0], // 0
          [b.x1, b.y0, z0], // 1
          [b.x1, b.y1, z0], // 2
          [b.x0, b.y1, z0], // 3
          [b.x0, b.y0, z1], // 4
          [b.x1, b.y0, z1], // 5
          [b.x1, b.y1, z1], // 6
          [b.x0, b.y1, z1], // 7
        ].map((v) => project(v[0], v[1], v[2]));

        const defs = [
          { idx: [4, 5, 6, 7], n: [0, 0, 1] },  // top
          { idx: [0, 3, 2, 1], n: [0, 0, -1] }, // bottom
          { idx: [3, 2, 6, 7], n: [0, 1, 0] },  // front (+y)
          { idx: [0, 1, 5, 4], n: [0, -1, 0] }, // back (-y)
          { idx: [1, 2, 6, 5], n: [1, 0, 0] },  // right (+x)
          { idx: [0, 4, 7, 3], n: [-1, 0, 0] }, // left (-x)
        ];

        const baseRgb = hexToRgb(b.color);

        for (let f = 0; f < defs.length; f++) {
          const def = defs[f];
          // Rotate normal to check camera facing (+depth points toward camera)
          const ny1 = def.n[0] * sinZ + def.n[1] * cosZ;
          const nDepth = ny1 * sinX + def.n[2] * cosX;
          if (!b.isGlass && nDepth < -0.02) continue;

          const pts = def.idx.map((vi) => verts[vi]);
          const depth = (pts[0].depth + pts[1].depth + pts[2].depth + pts[3].depth) * 0.25;

          const ndl = Math.max(0, def.n[0] * sun[0] + def.n[1] * sun[1] + def.n[2] * sun[2]);
          const ambientDay = 0.56;
          const ambientDusk = 0.34;
          const ambient = ambientDay + (ambientDusk - ambientDay) * s.dusk;
          let lum = ambient + ndl * (0.48 - 0.08 * s.dusk);

          let rgb = [
            Math.min(255, Math.round(baseRgb[0] * lum)),
            Math.min(255, Math.round(baseRgb[1] * lum)),
            Math.min(255, Math.round(baseRgb[2] * lum)),
          ];

          // Warm amber sun bounce in dusk mode
          if (s.dusk > 0.02 && !b.emissive && !b.isWater) {
            rgb = mixRgb(rgb, [242, 188, 120], s.dusk * ndl * 0.22);
            if (b.isGlass) {
              rgb = mixRgb([128, 142, 146], [244, 198, 122], s.dusk * 0.72);
            }
          }

          if (b.emissive) {
            const glowCol = mixRgb([214, 188, 148], [255, 212, 138], s.dusk);
            rgb = glowCol;
          }

          let alpha = b.alpha;
          if (b.isGlass) {
            alpha = b.alpha + s.dusk * 0.14;
          }
          if (b.emissive) {
            alpha = 0.32 + s.dusk * 0.68;
          }

          // Subtle shimmering water tint
          if (b.isWater && f === 0) {
            const shimmer = 0.08 + Math.sin(t * 2.1) * 0.04;
            rgb = mixRgb(rgb, dark ? [220, 198, 162] : [240, 246, 248], shimmer);
          }

          faces.push({
            pts,
            depth: depth + (b.isGlass ? 0.4 : 0),
            fill: rgbaStr(rgb, alpha),
            edge: b.edgeColor || (dark ? 'rgba(246,243,238,0.08)' : 'rgba(18,16,14,0.12)'),
          });
        }
      }

      // Painter's sort back-to-front
      faces.sort((a, b) => a.depth - b.depth);

      for (let i = 0; i < faces.length; i++) {
        const face = faces[i];
        ctx.beginPath();
        ctx.moveTo(face.pts[0].sx, face.pts[0].sy);
        ctx.lineTo(face.pts[1].sx, face.pts[1].sy);
        ctx.lineTo(face.pts[2].sx, face.pts[2].sy);
        ctx.lineTo(face.pts[3].sx, face.pts[3].sy);
        ctx.closePath();
        ctx.fillStyle = face.fill;
        ctx.fill();
        ctx.strokeStyle = face.edge;
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }

      // Subtle architectural axis indicator on corner of plinth
      const n0 = project(112, 74, 2);
      const n1 = project(112, 54, 2);
      ctx.strokeStyle = 'rgba(200,162,103,0.75)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(n0.sx, n0.sy);
      ctx.lineTo(n1.sx, n1.sy);
      ctx.stroke();
      ctx.fillStyle = 'rgba(200,162,103,0.9)';
      ctx.font = '500 9px "IBM Plex Mono", monospace';
      ctx.fillText('N', n1.sx - 3, n1.sy - 5);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [dark]);

  const onDown = (e) => {
    const s = stateRef.current;
    s.dragging = true;
    s.idleTime = -4;
    s.lastX = e.clientX;
    s.lastY = e.clientY;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onMove = (e) => {
    const s = stateRef.current;
    if (!s.dragging) return;
    const dx = e.clientX - s.lastX;
    const dy = e.clientY - s.lastY;
    s.lastX = e.clientX;
    s.lastY = e.clientY;
    s.targetRz += dx * 0.0085;
    s.targetRx = Math.max(0.08, Math.min(1.52, s.targetRx - dy * 0.007));
  };

  const onUp = () => {
    stateRef.current.dragging = false;
  };

  return (
    <div
      ref={shellRef}
      className="pavilion-canvas-shell"
      style={{
        border: dark ? '1px solid rgba(200,162,103,0.22)' : '1px solid var(--border-default)',
        boxShadow: dark ? '0 32px 72px rgba(0,0,0,0.42)' : 'var(--shadow-md)',
      }}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      aria-label="Interactive 3D architectural pavilion — drag to orbit"
    >
      <canvas ref={canvasRef} />

      <div className="pavilion-hud-top" style={{ color: dark ? 'rgba(232,207,163,0.78)' : 'var(--ink-muted)' }}>
        <span>Courtyard Pavilion · Massing Study</span>
        <span>Drag to Orbit</span>
      </div>

      <div className="pavilion-hud-bottom" onPointerDown={(e) => e.stopPropagation()}>
        <div className="row wrap" style={{ gap: 6 }}>
          {[
            ['iso', 'Iso'],
            ['plan', 'Plan'],
            ['elev', 'Elevation'],
            ['exploded', 'Exploded'],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`pavilion-chip ${!dark ? 'light' : ''} ${mode === id ? 'active' : ''}`}
              onClick={() => applyPreset(id)}
            >
              {label}
            </button>
          ))}
        </div>

        <button
          type="button"
          className={`pavilion-chip ${!dark ? 'light' : ''} ${atmosphere === 'dusk' ? 'active' : ''}`}
          onClick={toggleAtmosphere}
          aria-label="Toggle daylight or dusk lighting"
        >
          {atmosphere === 'dusk' ? 'Dusk · 2700K' : 'Daylight'}
        </button>
      </div>
    </div>
  );
}

/* Subtle Rotating 3D Brass Contour Rings for hero corners */
export function FloatingRings3D({ style }) {
  return (
    <div className="rings-3d" style={style} aria-hidden="true">
      <span />
      <span />
    </div>
  );
}
