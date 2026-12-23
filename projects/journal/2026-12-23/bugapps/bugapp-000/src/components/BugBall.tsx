import { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { BUG_BALL_HEX } from '../constants';

interface LightAngle {
  x: number;
  y: number;
}

const DEFAULT_LIGHT: LightAngle = { x: -0.34, y: -0.44 };

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function hashNoise(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

/**
 * Renders a smooth, matte, completely faceless and limbless #0080FF sphere
 * using a diffuse Lambertian + Oren-Nayar shading model with zero specular gloss.
 */
function renderMatteBugBall(
  canvas: HTMLCanvasElement,
  sizeCss: number,
  lightX: number,
  lightY: number
) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const pxSize = Math.round(sizeCss * dpr);
  if (canvas.width !== pxSize || canvas.height !== pxSize) {
    canvas.width = pxSize;
    canvas.height = pxSize;
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, pxSize, pxSize);

  const cx = pxSize * 0.5;
  const cy = pxSize * 0.455;
  const radius = pxSize * 0.34;

  // Normalize incoming directional gallery light
  const lzRaw = Math.sqrt(Math.max(0.18, 1 - lightX * lightX - lightY * lightY));
  const lLen = Math.hypot(lightX, lightY, lzRaw);
  const lx = lightX / lLen;
  const ly = lightY / lLen;
  const lz = lzRaw / lLen;

  // Soft cast shadow on gallery plinth beneath the sphere (shifts away from light)
  const shadowOffsetX = -lx * radius * 0.34;
  const shadowOffsetY = radius * 1.18;
  const shadowRx = radius * 0.96;
  const shadowRy = radius * 0.145;

  const shadowGrad = ctx.createRadialGradient(
    cx + shadowOffsetX * 0.65,
    cy + shadowOffsetY,
    radius * 0.08,
    cx + shadowOffsetX * 0.65,
    cy + shadowOffsetY,
    shadowRx
  );
  shadowGrad.addColorStop(0, 'rgba(11, 29, 58, 0.22)');
  shadowGrad.addColorStop(0.45, 'rgba(11, 29, 58, 0.10)');
  shadowGrad.addColorStop(1, 'rgba(11, 29, 58, 0)');

  ctx.save();
  ctx.translate(cx + shadowOffsetX * 0.65, cy + shadowOffsetY);
  ctx.scale(1, shadowRy / shadowRx);
  ctx.beginPath();
  ctx.arc(0, 0, shadowRx, 0, Math.PI * 2);
  ctx.fillStyle = shadowGrad;
  ctx.fill();
  ctx.restore();

  // Tight contact occlusion directly under the sphere
  const contactGrad = ctx.createRadialGradient(
    cx - lx * radius * 0.06,
    cy + radius * 1.03,
    0,
    cx - lx * radius * 0.06,
    cy + radius * 1.03,
    radius * 0.42
  );
  contactGrad.addColorStop(0, 'rgba(0, 48, 102, 0.24)');
  contactGrad.addColorStop(1, 'rgba(0, 48, 102, 0)');

  ctx.save();
  ctx.translate(cx - lx * radius * 0.06, cy + radius * 1.03);
  ctx.scale(1, 0.2);
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.42, 0, Math.PI * 2);
  ctx.fillStyle = contactGrad;
  ctx.fill();
  ctx.restore();

  // Ray-shaded matte sphere using exact #0080FF albedo (RGB 0, 128, 255)
  const x0 = Math.max(0, Math.floor(cx - radius - 2));
  const y0 = Math.max(0, Math.floor(cy - radius - 2));
  const x1 = Math.min(pxSize, Math.ceil(cx + radius + 2));
  const y1 = Math.min(pxSize, Math.ceil(cy + radius + 2));
  const w = x1 - x0;
  const h = y1 - y0;

  const img = ctx.createImageData(w, h);
  const data = img.data;

  // Base pigment: exact #0080FF
  const baseR = 0;
  const baseG = 128;
  const baseB = 255;

  // Oren-Nayar roughness = 1.0 (completely matte, powdery/smooth ceramic finish)
  const sigma2 = 1.0;
  const A = 1 - 0.5 * (sigma2 / (sigma2 + 0.33));
  const B = 0.45 * (sigma2 / (sigma2 + 0.09));

  // View vector is straight along +Z
  for (let py = 0; py < h; py++) {
    const dy = y0 + py + 0.5 - cy;
    const nyBase = dy / radius;
    const ny2 = nyBase * nyBase;

    for (let px = 0; px < w; px++) {
      const dx = x0 + px + 0.5 - cx;
      const nxBase = dx / radius;
      const r2 = nxBase * nxBase + ny2;
      const dist = Math.sqrt(r2);

      // Smooth anti-aliased edge
      const aaWidth = 1.15 / radius;
      const alpha = clamp((1 + aaWidth * 0.5 - dist) / aaWidth, 0, 1);
      if (alpha <= 0) continue;

      // Clamp normal length inside radius for edge antialias pixels
      const normScale = dist > 1 ? 1 / dist : 1;
      const nx = nxBase * normScale;
      const ny = nyBase * normScale;
      const nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));

      // Oren-Nayar diffuse term (no specular reflection whatsoever)
      const ndotl = clamp(nx * lx + ny * ly + nz * lz, 0, 1);
      const ndotv = clamp(nz, 0, 1);

      const thetaR = Math.acos(ndotv);
      const thetaI = Math.acos(ndotl);
      const alphaON = Math.max(thetaR, thetaI);
      const betaON = Math.min(thetaR, thetaI);

      const lProjLen = Math.hypot(lx, ly) || 1;
      const nProjLen = Math.hypot(nx, ny) || 1;
      const cosPhiDiff =
        nProjLen > 0.0001
          ? clamp((lx * nx + ly * ny) / (lProjLen * nProjLen), -1, 1)
          : 0;

      const orenNayar =
        ndotl * (A + B * Math.max(0, cosPhiDiff) * Math.sin(alphaON) * Math.tan(betaON));

      // Soft white gallery floor bounce from beneath (diffuse only, keeps matte depth)
      const floorBounce = clamp((ny + 0.2) * 0.62, 0, 1) * (1 - nz * 0.45);
      // Very gentle dome ambient so the core shadow stays richly blue, never muddy black
      const skyFill = 0.58;
      // Calibrated so peak lit matte surface resolves precisely at #0080FF (0, 128, 255)
      const shade = clamp(skyFill + orenNayar * 0.44 + floorBounce * 0.075, 0.56, 1.0);

      // Ultra-subtle film/matte dithering to eliminate 8-bit gradient banding
      const dither = (hashNoise(px + x0, py + y0) - 0.5) * 1.4;

      const idx = (py * w + px) * 4;
      data[idx] = clamp(Math.round(baseR * shade + dither * 0.15), 0, 255);
      data[idx + 1] = clamp(Math.round(baseG * shade + dither), 0, 255);
      data[idx + 2] = clamp(Math.round(baseB * shade + dither), 0, 255);
      data[idx + 3] = Math.round(alpha * 255);
    }
  }

  ctx.putImageData(img, x0, y0);
}

interface BugBallProps {
  className?: string;
}

export function BugBallStage({ className = '' }: BugBallProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const targetLightRef = useRef<LightAngle>({ ...DEFAULT_LIGHT });
  const currentLightRef = useRef<LightAngle>({ ...DEFAULT_LIGHT });
  const rafRef = useRef<number | null>(null);
  const sizeRef = useRef<number>(420);
  const [lightMoved, setLightMoved] = useState(false);

  const scheduleDraw = () => {
    if (rafRef.current !== null) return;

    const tick = () => {
      const cur = currentLightRef.current;
      const tgt = targetLightRef.current;
      const dx = tgt.x - cur.x;
      const dy = tgt.y - cur.y;

      if (Math.abs(dx) < 0.001 && Math.abs(dy) < 0.001) {
        cur.x = tgt.x;
        cur.y = tgt.y;
        if (canvasRef.current) {
          renderMatteBugBall(canvasRef.current, sizeRef.current, cur.x, cur.y);
        }
        rafRef.current = null;
        return;
      }

      cur.x += dx * 0.14;
      cur.y += dy * 0.14;

      if (canvasRef.current) {
        renderMatteBugBall(canvasRef.current, sizeRef.current, cur.x, cur.y);
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    const updateSize = () => {
      const stage = stageRef.current;
      const canvas = canvasRef.current;
      if (!stage || !canvas) return;
      const rect = stage.getBoundingClientRect();
      const nextSize = clamp(Math.floor(Math.min(rect.width - 24, 460)), 240, 460);
      sizeRef.current = nextSize;
      renderMatteBugBall(
        canvas,
        nextSize,
        currentLightRef.current.x,
        currentLightRef.current.y
      );
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    if (stageRef.current) ro.observe(stageRef.current);

    return () => {
      ro.disconnect();
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

    targetLightRef.current = {
      x: clamp(nx * 0.62, -0.62, 0.62),
      y: clamp(ny * 0.55 - 0.18, -0.65, 0.25),
    };
    if (!lightMoved) setLightMoved(true);
    scheduleDraw();
  };

  const handlePointerLeave = () => {
    targetLightRef.current = { ...DEFAULT_LIGHT };
    setLightMoved(false);
    scheduleDraw();
  };

  const handleResetLight = () => {
    targetLightRef.current = { ...DEFAULT_LIGHT };
    setLightMoved(false);
    scheduleDraw();
  };

  return (
    <figure className={`flex flex-col h-full ${className}`}>
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative flex flex-1 flex-col items-center justify-center rounded-sm border border-[#E5E7EB] bg-[#F4F5F7] px-6 py-10 sm:py-12 min-h-[340px] lg:min-h-[460px] overflow-hidden cursor-crosshair select-none"
        aria-label="Smooth matte Bug Ball in color #0080FF, completely faceless and limbless"
      >
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[26%] border-t border-[#E6E8EC] bg-gradient-to-b from-[#FFFFFF]/70 to-[#ECEEF2]/80"
          aria-hidden="true"
        />

        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Smooth matte sphere in pure #0080FF blue, completely faceless and limbless"
          className="relative z-10 block max-w-full h-auto"
          style={{ width: '100%', maxWidth: '460px', aspectRatio: '1 / 1' }}
        />

        <div className="relative z-10 mt-2 flex items-center justify-between w-full max-w-[420px] text-xs text-[#5B6270]">
          <span className="font-mono-tabular">Move pointer to shift gallery light</span>
          {lightMoved ? (
            <button
              type="button"
              onClick={handleResetLight}
              className="inline-flex items-center gap-1.5 text-[#0B0D10] hover:text-[#0080FF] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF]"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Reset light</span>
            </button>
          ) : (
            <span className="font-mono-tabular">{BUG_BALL_HEX}</span>
          )}
        </div>
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5B6270]">
        <span>Fig. 000 — Bug Ball, smooth matte finish in {BUG_BALL_HEX}.</span>
        <span>Faceless and limbless</span>
      </figcaption>
    </figure>
  );
}

/**
 * Compact matte #0080FF Bug Ball specimen used in the 000-999 catalog inspector.
 * Pure Lambertian-style radial gradient with zero specular hotspot, no face, no limbs.
 */
export function BugBallSpecimen({ size = 84 }: { size?: number }) {
  return (
    <div
      role="img"
      aria-label={`Smooth matte Bug Ball in ${BUG_BALL_HEX}, faceless and limbless`}
      className="relative shrink-0 rounded-full"
      style={{
        width: size,
        height: size,
        background:
          'radial-gradient(circle at 34% 29%, #0080FF 0%, #0077ED 42%, #005DC2 78%, #004A9B 100%)',
        boxShadow: `0 ${Math.round(size * 0.12)}px ${Math.round(size * 0.24)}px -${Math.round(size * 0.08)}px rgba(0, 58, 128, 0.34)`,
      }}
    />
  );
}
