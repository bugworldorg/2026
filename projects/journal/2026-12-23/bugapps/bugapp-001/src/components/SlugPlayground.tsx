import { useCallback, useEffect, useRef, useState } from 'react';
import { Download, Pause, Play, Plus, Trash2 } from 'lucide-react';
import { SLUG_PALETTE } from '../data/series';

type PlayMode = 'guide' | 'orbit' | 'draw';

interface Point {
  x: number;
  y: number;
}

interface SlugEntity {
  id: number;
  segments: Point[];
  angle: number;
  speedFactor: number;
  color: string;
  orbitRadius: number;
  orbitPhase: number;
  orbitDir: number;
  width: number;
}

interface TrailStroke {
  points: Point[];
  color: string;
  dash: number;
  gap: number;
}

function createSlug(
  id: number,
  startX: number,
  startY: number,
  color: string,
  segmentsCount = 14
): SlugEntity {
  const angle = Math.random() * Math.PI * 2;
  const segments: Point[] = [];
  for (let i = 0; i < segmentsCount; i++) {
    segments.push({
      x: startX - Math.cos(angle) * i * 7,
      y: startY - Math.sin(angle) * i * 7,
    });
  }
  return {
    id,
    segments,
    angle,
    speedFactor: 0.8 + Math.random() * 0.45,
    color,
    orbitRadius: 84 + Math.random() * 72,
    orbitPhase: Math.random() * Math.PI * 2,
    orbitDir: id % 2 === 0 ? 1 : -1,
    width: 24 + (id % 3) * 4,
  };
}

/**
 * Draws the Bug Ball strictly as a smooth matte #0080FF sphere.
 * Completely faceless and limbless: no face, eyes, mouth, arms, or legs.
 */
function drawMatteBugBall(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number
) {
  // Soft matte ground shadow
  ctx.save();
  ctx.fillStyle = 'rgba(17, 19, 21, 0.13)';
  ctx.beginPath();
  ctx.ellipse(x, y + radius * 0.94, radius * 0.82, radius * 0.18, 0, 0, Math.PI * 2);
  ctx.fill();

  // Pure smooth matte #0080FF sphere with gentle diffuse shading (no glossy highlight)
  const matteGrad = ctx.createRadialGradient(
    x - radius * 0.3,
    y - radius * 0.32,
    radius * 0.1,
    x,
    y,
    radius
  );
  matteGrad.addColorStop(0, '#148BFF');
  matteGrad.addColorStop(0.55, '#0080FF');
  matteGrad.addColorStop(1, '#0062C4');

  ctx.fillStyle = matteGrad;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawDashedSlugEntity(
  ctx: CanvasRenderingContext2D,
  slug: SlugEntity,
  dashLength: number,
  dashGap: number,
  marchOffset: number
) {
  const segs = slug.segments;
  if (segs.length < 3) return;

  const head = segs[0];
  const next = segs[1];
  const heading = Math.atan2(head.y - next.y, head.x - next.x);

  // Soft outer dashed contour body built from left/right offset normals
  const leftEdge: Point[] = [];
  const rightEdge: Point[] = [];

  for (let i = 0; i < segs.length; i++) {
    const curr = segs[i];
    const prev = segs[Math.max(0, i - 1)];
    const after = segs[Math.min(segs.length - 1, i + 1)];
    const dx = prev.x - after.x;
    const dy = prev.y - after.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;

    // Taper smoothly toward head and tail
    const t = i / (segs.length - 1);
    const bodyWidth = slug.width * 0.52 * Math.sin(Math.pow(1 - t * 0.88, 0.7) * Math.PI * 0.92);
    const w = Math.max(2.5, bodyWidth);
    leftEdge.push({ x: curr.x + nx * w, y: curr.y + ny * w });
    rightEdge.push({ x: curr.x - nx * w, y: curr.y - ny * w });
  }

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(leftEdge[0].x, leftEdge[0].y);
  for (let i = 1; i < leftEdge.length; i++) {
    ctx.lineTo(leftEdge[i].x, leftEdge[i].y);
  }
  for (let i = rightEdge.length - 1; i >= 0; i--) {
    ctx.lineTo(rightEdge[i].x, rightEdge[i].y);
  }
  ctx.closePath();

  // Subtle translucent drafting fill so slugs overlap legibly
  ctx.fillStyle = 'rgba(255, 255, 255, 0.86)';
  ctx.fill();

  // Playful animated dashed outline
  ctx.strokeStyle = slug.color;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.setLineDash([dashLength, dashGap]);
  ctx.lineDashOffset = -marchOffset;
  ctx.stroke();

  // Inner dashed dorsal spine
  ctx.beginPath();
  ctx.moveTo(segs[1].x, segs[1].y);
  for (let i = 2; i < segs.length - 2; i++) {
    ctx.lineTo(segs[i].x, segs[i].y);
  }
  ctx.strokeStyle = slug.color === '#0080FF' ? '#111315' : '#0080FF';
  ctx.lineWidth = 2;
  ctx.setLineDash([Math.max(3, dashLength * 0.5), dashGap + 3]);
  ctx.lineDashOffset = -marchOffset * 0.8;
  ctx.stroke();

  // Two crisp dashed feelers at front of slug
  ctx.setLineDash([4, 4]);
  ctx.lineDashOffset = 0;
  ctx.strokeStyle = slug.color;
  ctx.lineWidth = 2.2;

  const feelerLen = 15;
  [-0.45, 0.45].forEach((offsetAngle, idx) => {
    const a = heading + offsetAngle;
    const fx = head.x + Math.cos(a) * feelerLen;
    const fy = head.y + Math.sin(a) * feelerLen;
    ctx.beginPath();
    ctx.moveTo(head.x, head.y);
    ctx.lineTo(fx, fy);
    ctx.stroke();

    ctx.beginPath();
    ctx.fillStyle = idx === 0 ? slug.color : '#0080FF';
    ctx.arc(fx, fy, 2.3, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.restore();
}

export function SlugPlayground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [mode, setMode] = useState<PlayMode>('orbit');
  const [dashLength, setDashLength] = useState(10);
  const [dashGap, setDashGap] = useState(7);
  const [speed, setSpeed] = useState(1.2);
  const [activeColor, setActiveColor] = useState<string>(SLUG_PALETTE[0].hex);
  const [showBugBall, setShowBugBall] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [slugCount, setSlugCount] = useState(3);
  const [strokeCount, setStrokeCount] = useState(0);
  const [savedFeedback, setSavedFeedback] = useState(false);

  // Mutable animation refs so 60fps loop doesn't trigger React re-renders
  const slugsRef = useRef<SlugEntity[]>([]);
  const trailsRef = useRef<TrailStroke[]>([]);
  const currentStrokeRef = useRef<TrailStroke | null>(null);
  const targetRef = useRef<Point>({ x: 420, y: 210 });
  const bugBallRef = useRef<Point>({ x: 420, y: 210 });
  const draggingBallRef = useRef(false);
  const sizeRef = useRef<{ w: number; h: number }>({ w: 840, h: 420 });
  const nextIdRef = useRef(4);
  const settingsRef = useRef({
    mode,
    dashLength,
    dashGap,
    speed,
    activeColor,
    showBugBall,
    isPaused,
  });

  settingsRef.current = {
    mode,
    dashLength,
    dashGap,
    speed,
    activeColor,
    showBugBall,
    isPaused,
  };

  // Initialize slugs once canvas measures
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(300, Math.floor(rect.width));
      const h = 420;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      sizeRef.current = { w, h };

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      if (slugsRef.current.length === 0) {
        const cx = w / 2;
        const cy = h / 2;
        bugBallRef.current = { x: cx, y: cy };
        targetRef.current = { x: cx, y: cy };
        slugsRef.current = [
          createSlug(1, cx - 120, cy - 40, '#111315', 15),
          createSlug(2, cx + 115, cy + 50, '#0080FF', 13),
          createSlug(3, cx - 40, cy + 95, '#2B7A57', 12),
        ];
      } else {
        // Keep bug ball inside resized canvas bounds
        bugBallRef.current.x = Math.max(40, Math.min(w - 40, bugBallRef.current.x));
        bugBallRef.current.y = Math.max(40, Math.min(h - 40, bugBallRef.current.y));
      }
    };

    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  // Main animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let march = 0;
    let lastTime = performance.now();

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const { w, h } = sizeRef.current;
      const cfg = settingsRef.current;

      if (!cfg.isPaused && !prefersReduced) {
        march += dt * 26 * cfg.speed;
      }

      // Draw crisp dot-grid paper background
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = 'rgba(17, 19, 21, 0.1)';
      for (let gx = 16; gx < w; gx += 24) {
        for (let gy = 16; gy < h; gy += 24) {
          ctx.beginPath();
          ctx.arc(gx, gy, 1.05, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Subtle dashed orbital guide when Bug Ball is shown in orbit mode
      if (cfg.showBugBall && cfg.mode === 'orbit') {
        ctx.save();
        ctx.strokeStyle = 'rgba(0, 128, 255, 0.2)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([6, 8]);
        ctx.beginPath();
        ctx.arc(bugBallRef.current.x, bugBallRef.current.y, 118, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Render user-drawn dashed trails
      for (const stroke of trailsRef.current) {
        if (stroke.points.length < 2) continue;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
        for (let i = 1; i < stroke.points.length; i++) {
          ctx.lineTo(stroke.points[i].x, stroke.points[i].y);
        }
        ctx.strokeStyle = stroke.color;
        ctx.lineWidth = 3.5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.setLineDash([stroke.dash, stroke.gap]);
        ctx.stroke();
        ctx.restore();
      }

      if (currentStrokeRef.current && currentStrokeRef.current.points.length >= 2) {
        const s = currentStrokeRef.current;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(s.points[0].x, s.points[0].y);
        for (let i = 1; i < s.points.length; i++) {
          ctx.lineTo(s.points[i].x, s.points[i].y);
        }
        ctx.strokeStyle = s.color;
        ctx.lineWidth = 3.5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.setLineDash([s.dash, s.gap]);
        ctx.stroke();
        ctx.restore();
      }

      // Update & draw each dashed slug
      for (const slug of slugsRef.current) {
        const head = slug.segments[0];

        if (!cfg.isPaused && !prefersReduced) {
          let goalX = targetRef.current.x;
          let goalY = targetRef.current.y;

          if (cfg.mode === 'orbit' && cfg.showBugBall) {
            slug.orbitPhase += dt * (0.72 * cfg.speed * slug.speedFactor) * slug.orbitDir;
            goalX = bugBallRef.current.x + Math.cos(slug.orbitPhase) * slug.orbitRadius;
            goalY = bugBallRef.current.y + Math.sin(slug.orbitPhase) * (slug.orbitRadius * 0.72);
          } else if (cfg.mode === 'draw' || (cfg.mode === 'orbit' && !cfg.showBugBall)) {
            slug.orbitPhase += dt * (0.6 * cfg.speed * slug.speedFactor) * slug.orbitDir;
            goalX = w / 2 + Math.cos(slug.orbitPhase) * Math.min(w * 0.34, 240);
            goalY = h / 2 + Math.sin(slug.orbitPhase * 1.4) * Math.min(h * 0.32, 125);
          }

          const dx = goalX - head.x;
          const dy = goalY - head.y;
          const dist = Math.hypot(dx, dy);
          const step = Math.min(dist, dt * 110 * cfg.speed * slug.speedFactor);

          if (dist > 2) {
            const targetAngle = Math.atan2(dy, dx);
            let diff = targetAngle - slug.angle;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            slug.angle += diff * Math.min(1, dt * 6);

            head.x += (dx / dist) * step;
            head.y += (dy / dist) * step;
          }

          // Keep head softly away from overlapping the center of the Bug Ball
          if (cfg.showBugBall) {
            const bdx = head.x - bugBallRef.current.x;
            const bdy = head.y - bugBallRef.current.y;
            const bdist = Math.hypot(bdx, bdy);
            const minClear = 48;
            if (bdist < minClear && bdist > 0.001) {
              head.x = bugBallRef.current.x + (bdx / bdist) * minClear;
              head.y = bugBallRef.current.y + (bdy / bdist) * minClear;
            }
          }

          // Follow-the-leader constraints for smooth organic body segments
          const segGap = 8.5;
          for (let i = 1; i < slug.segments.length; i++) {
            const prev = slug.segments[i - 1];
            const curr = slug.segments[i];
            const sdx = prev.x - curr.x;
            const sdy = prev.y - curr.y;
            const sdist = Math.hypot(sdx, sdy) || 1;
            if (sdist > segGap) {
              curr.x = prev.x - (sdx / sdist) * segGap;
              curr.y = prev.y - (sdy / sdist) * segGap;
            }
          }
        }

        drawDashedSlugEntity(ctx, slug, cfg.dashLength, cfg.dashGap, march);
      }

      // Draw smooth matte #0080FF Bug Ball on top (strictly faceless & limbless)
      if (cfg.showBugBall) {
        drawMatteBugBall(ctx, bugBallRef.current.x, bugBallRef.current.y, 32);
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const getPointerPos = (e: React.PointerEvent<HTMLCanvasElement>): Point => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const pos = getPointerPos(e);
    e.currentTarget.setPointerCapture(e.pointerId);

    // Check if clicking the smooth matte #0080FF Bug Ball to reposition it
    if (showBugBall) {
      const distToBall = Math.hypot(
        pos.x - bugBallRef.current.x,
        pos.y - bugBallRef.current.y
      );
      if (distToBall <= 36) {
        draggingBallRef.current = true;
        return;
      }
    }

    if (mode === 'draw') {
      currentStrokeRef.current = {
        points: [pos],
        color: activeColor,
        dash: dashLength,
        gap: dashGap,
      };
    } else if (mode === 'orbit' && showBugBall) {
      bugBallRef.current = pos;
      draggingBallRef.current = true;
    } else {
      targetRef.current = pos;
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const pos = getPointerPos(e);

    if (draggingBallRef.current) {
      const { w, h } = sizeRef.current;
      bugBallRef.current = {
        x: Math.max(40, Math.min(w - 40, pos.x)),
        y: Math.max(40, Math.min(h - 40, pos.y)),
      };
      return;
    }

    if (mode === 'draw' && currentStrokeRef.current) {
      const pts = currentStrokeRef.current.points;
      const last = pts[pts.length - 1];
      if (!last || Math.hypot(pos.x - last.x, pos.y - last.y) >= 6) {
        pts.push(pos);
      }
      return;
    }

    if (mode === 'guide') {
      targetRef.current = pos;
    }
  };

  const handlePointerUp = () => {
    draggingBallRef.current = false;
    if (currentStrokeRef.current) {
      if (currentStrokeRef.current.points.length >= 2) {
        trailsRef.current.push(currentStrokeRef.current);
        setStrokeCount(trailsRef.current.length);
      }
      currentStrokeRef.current = null;
    }
  };

  const handleAddSlug = useCallback(() => {
    const { w, h } = sizeRef.current;
    const id = nextIdRef.current++;
    const x = 80 + Math.random() * Math.max(120, w - 160);
    const y = 70 + Math.random() * Math.max(100, h - 140);
    slugsRef.current = [
      ...slugsRef.current.slice(-7),
      createSlug(id, x, y, activeColor, 11 + (id % 5)),
    ];
    setSlugCount(slugsRef.current.length);
  }, [activeColor]);

  const handleClearCanvas = useCallback(() => {
    trailsRef.current = [];
    currentStrokeRef.current = null;
    setStrokeCount(0);
    const { w, h } = sizeRef.current;
    slugsRef.current = [
      createSlug(1, w / 2 - 120, h / 2 - 30, '#111315', 15),
      createSlug(2, w / 2 + 115, h / 2 + 45, '#0080FF', 13),
    ];
    setSlugCount(2);
    bugBallRef.current = { x: w / 2, y: h / 2 };
  }, []);

  const handleSavePng = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'BUGAPP-001-dashed-slug.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
    setSavedFeedback(true);
    window.setTimeout(() => setSavedFeedback(false), 1800);
  }, []);

  const modeHint =
    mode === 'orbit'
      ? 'Drag the matte #0080FF Bug Ball anywhere — the dashed slugs orbit around it.'
      : mode === 'guide'
        ? 'Move your pointer across the dot sheet and watch the dashed slugs follow.'
        : 'Click and drag to sketch your own dashed slug trails across the sheet.';

  return (
    <section id="playground" className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8 lg:py-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium text-[#58606B]">
            Interactive Studio · Runs locally in your browser
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.5rem)] font-bold tracking-tight text-[#111315]">
            Dashed Slug Playground
          </h2>
          <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[#58606B]">
            {modeHint}
          </p>
        </div>

        {/* Interactive mode segmented control */}
        <div
          role="group"
          aria-label="Playground interaction mode"
          className="inline-flex items-center gap-1 rounded-xl border border-[#DFE3E8] bg-[#ECEFF3] p-1 self-start md:self-auto"
        >
          {(
            [
              { id: 'orbit', label: 'Orbit Ball' },
              { id: 'guide', label: 'Guide' },
              { id: 'draw', label: 'Draw Trail' },
            ] as const
          ).map((item) => {
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setMode(item.id)}
                className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF] ${
                  active
                    ? 'bg-white text-[#111315] shadow-sm'
                    : 'text-[#58606B] hover:text-[#111315]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main drafting canvas frame */}
      <div
        ref={containerRef}
        className="mt-6 overflow-hidden rounded-2xl border border-[#DFE3E8] bg-white"
      >
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="block w-full touch-none cursor-crosshair select-none"
          aria-label="Interactive dashed slug and smooth matte #0080FF Bug Ball canvas"
        />

        {/* Clean control strip */}
        <div className="flex flex-col gap-5 border-t border-[#DFE3E8] bg-[#FAFBFC] p-5 lg:flex-row lg:items-center lg:justify-between">
          {/* Sliders & Color Swatches */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <label className="flex flex-col gap-1.5 text-xs text-[#58606B]">
              <span className="flex items-center justify-between gap-3">
                <span className="font-medium text-[#111315]">Dash</span>
                <span className="font-mono tabular-nums">{dashLength}px</span>
              </span>
              <input
                type="range"
                min={4}
                max={26}
                value={dashLength}
                onChange={(e) => setDashLength(Number(e.target.value))}
                className="studio-slider w-24"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-xs text-[#58606B]">
              <span className="flex items-center justify-between gap-3">
                <span className="font-medium text-[#111315]">Gap</span>
                <span className="font-mono tabular-nums">{dashGap}px</span>
              </span>
              <input
                type="range"
                min={4}
                max={22}
                value={dashGap}
                onChange={(e) => setDashGap(Number(e.target.value))}
                className="studio-slider w-24"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-xs text-[#58606B]">
              <span className="flex items-center justify-between gap-3">
                <span className="font-medium text-[#111315]">Speed</span>
                <span className="font-mono tabular-nums">{speed.toFixed(1)}×</span>
              </span>
              <input
                type="range"
                min={0.4}
                max={2.4}
                step={0.1}
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="studio-slider w-24"
              />
            </label>

            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-[#111315]">Ink</span>
              <div className="flex items-center gap-2">
                {SLUG_PALETTE.map((swatch) => {
                  const selected = activeColor === swatch.hex;
                  return (
                    <button
                      key={swatch.hex}
                      type="button"
                      onClick={() => setActiveColor(swatch.hex)}
                      title={swatch.name}
                      aria-label={`Select ${swatch.name} ink`}
                      className={`h-6 w-6 rounded-full cursor-pointer transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF] ${
                        selected ? 'scale-110 ring-2 ring-[#111315] ring-offset-2' : 'hover:scale-105'
                      }`}
                      style={{ backgroundColor: swatch.hex }}
                    />
                  );
                })}
              </div>
            </div>

            <label className="inline-flex min-h-[38px] items-center gap-2 text-xs font-medium text-[#111315] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showBugBall}
                onChange={(e) => setShowBugBall(e.target.checked)}
                className="h-4 w-4 rounded border-[#DFE3E8] accent-[#0080FF] cursor-pointer"
              />
              <span>Show Bug Ball</span>
            </label>
          </div>

          {/* Primary actions */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleAddSlug}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#DFE3E8] bg-white px-3.5 py-2 text-sm font-medium text-[#111315] transition-colors hover:border-[#111315] cursor-pointer whitespace-nowrap shrink-0"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add Slug
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#DFE3E8] bg-white px-3.5 py-2 text-sm font-medium text-[#111315] transition-colors hover:border-[#111315] cursor-pointer whitespace-nowrap shrink-0"
            >
              {isPaused ? (
                <>
                  <Play className="h-4 w-4" aria-hidden="true" />
                  Resume
                </>
              ) : (
                <>
                  <Pause className="h-4 w-4" aria-hidden="true" />
                  Pause
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleClearCanvas}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#DFE3E8] bg-white px-3.5 py-2 text-sm font-medium text-[#58606B] transition-colors hover:border-[#111315] hover:text-[#111315] cursor-pointer whitespace-nowrap shrink-0"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              Reset
            </button>
            <button
              type="button"
              onClick={handleSavePng}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#111315] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0080FF] cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {savedFeedback ? 'Saved PNG' : 'Save PNG'}
            </button>
          </div>
        </div>
      </div>

      {/* Quiet count line below canvas */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#58606B]">
        <span className="tabular-nums">
          {slugCount} active slugs · {strokeCount} drawn trails
        </span>
        <span>Saved directly on your device — zero uploads, zero tracking</span>
      </div>
    </section>
  );
}
