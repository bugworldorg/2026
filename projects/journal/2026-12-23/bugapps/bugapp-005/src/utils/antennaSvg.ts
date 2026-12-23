import { AntennaConfig, ShaftStyle, TipStyle } from '../data/antennae';

export interface AntennaGeometry {
  pathD: string;
  tipX: number;
  tipY: number;
  tipAngleDeg: number; // Direction the tip points outward/upward (0 = straight up)
}

/**
 * Generates an SVG path for a single antenna originating at (baseX, baseY)
 * curving generally upward (negative Y) and drifting outward by `side` (-1 left, +1 right).
 */
export function buildAntennaPath(
  shaft: ShaftStyle,
  baseX: number,
  baseY: number,
  side: -1 | 1,
  height: number,
  curlPercent: number,
  splayDeg: number,
  windOffset: number = 0
): AntennaGeometry {
  const c = curlPercent / 100;
  const h = height;
  const splayRad = (splayDeg * Math.PI) / 180;
  const spreadX = Math.sin(splayRad) * h * 0.72 * side;
  const topY = baseY - Math.cos(splayRad) * h * 0.94;
  const wind = windOffset * (h / 100);

  switch (shaft) {
    case 'spiral': {
      // Smooth playful corkscrew rising with loops
      const loops = 2.25 + c * 1.4;
      const steps = 42;
      const ampBase = 10 + c * 16;
      const pts: string[] = [];
      let prevX = baseX;
      let prevY = baseY;
      let lastX = baseX;
      let lastY = baseY;

      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const envelope = Math.sin(t * Math.PI * 0.85) * 0.95 + 0.15;
        const loopAngle = t * loops * Math.PI * 2;
        const spineX = baseX + spreadX * Math.pow(t, 0.95) + wind * t * t;
        const spineY = baseY + (topY - baseY) * t;
        const x = spineX + Math.sin(loopAngle) * ampBase * envelope * side;
        const y = spineY + Math.cos(loopAngle) * ampBase * 0.34 * envelope;

        if (i === 0) {
          pts.push(`M ${x.toFixed(2)} ${y.toFixed(2)}`);
        } else {
          pts.push(`L ${x.toFixed(2)} ${y.toFixed(2)}`);
        }
        if (i === steps - 1) {
          prevX = x;
          prevY = y;
        }
        lastX = x;
        lastY = y;
      }

      const angle = (Math.atan2(lastY - prevY, lastX - prevX) * 180) / Math.PI + 90;
      return { pathD: pts.join(' '), tipX: lastX, tipY: lastY, tipAngleDeg: angle };
    }

    case 'curled': {
      // Sweeping baroque lyre scroll curling into a jaunty loop
      const tipX = baseX + spreadX * (1.0 + 0.25 * c) + wind;
      const tipY = topY + c * 8;
      const cp1x = baseX + side * (16 + c * 22) + spreadX * 0.2;
      const cp1y = baseY - h * 0.22;
      const cp2x = baseX + spreadX * 0.95 + side * (22 + c * 28) + wind * 0.5;
      const cp2y = baseY - h * 0.72;
      const midX = baseX + spreadX * 0.75 + side * (10 + c * 12) + wind * 0.65;
      const midY = topY - h * 0.08;
      const scrollR = 10 + c * 14;
      const endX = midX - side * scrollR * 0.65 + wind * 0.25;
      const endY = midY + scrollR * 0.85;
      const pD = [
        `M ${baseX.toFixed(2)} ${baseY.toFixed(2)}`,
        `C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${midX.toFixed(2)} ${midY.toFixed(2)}`,
        `C ${(midX - side * scrollR * 1.45).toFixed(2)} ${(midY - scrollR * 0.5).toFixed(2)}, ${(midX - side * scrollR * 1.55).toFixed(2)} ${(midY + scrollR * 1.15).toFixed(2)}, ${endX.toFixed(2)} ${endY.toFixed(2)}`,
      ].join(' ');
      const angle = side * (-60 - c * 40);
      return {
        pathD: pD,
        tipX: endX,
        tipY: endY,
        tipAngleDeg: isNaN(tipX + tipY) ? 0 : angle,
      };
    }

    case 'spring': {
      // Classic bouncy accordion spring
      const coils = 4 + Math.round(c * 3);
      const pts: string[] = [`M ${baseX.toFixed(2)} ${baseY.toFixed(2)}`];
      const amp = 10 + c * 13;
      let prevX = baseX;
      let prevY = baseY;
      let lastX = baseX;
      let lastY = baseY;

      for (let i = 1; i <= coils * 2; i++) {
        const t = i / (coils * 2);
        const isLast = i === coils * 2;
        const zigSign = i % 2 === 1 ? 1 : -1;
        const spineX = baseX + spreadX * t + wind * t * t;
        const spineY = baseY + (topY - baseY) * t;
        const offset = isLast ? 0 : zigSign * amp * side * (1 - t * 0.25);
        const x = spineX + offset;
        const y = spineY;
        pts.push(`L ${x.toFixed(2)} ${y.toFixed(2)}`);
        prevX = lastX;
        prevY = lastY;
        lastX = x;
        lastY = y;
      }

      const angle = (Math.atan2(lastY - prevY, lastX - prevX) * 180) / Math.PI + 90;
      return { pathD: pts.join(' '), tipX: lastX, tipY: lastY, tipAngleDeg: angle };
    }

    case 'wave': {
      // Fluid sinusoidal whip
      const steps = 36;
      const waves = 1.5 + c * 1.4;
      const amp = 8 + c * 16;
      const pts: string[] = [];
      let prevX = baseX;
      let prevY = baseY;
      let lastX = baseX;
      let lastY = baseY;

      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const spineX = baseX + spreadX * t + wind * t * t;
        const spineY = baseY + (topY - baseY) * t;
        const wave = Math.sin(t * waves * Math.PI * 2) * amp * side * Math.pow(t, 0.55);
        const x = spineX + wave;
        const y = spineY;
        pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`);
        if (i === steps - 1) {
          prevX = x;
          prevY = y;
        }
        lastX = x;
        lastY = y;
      }

      const angle = (Math.atan2(lastY - prevY, lastX - prevX) * 180) / Math.PI + 90;
      return { pathD: pts.join(' '), tipX: lastX, tipY: lastY, tipAngleDeg: angle };
    }

    case 'trombone': {
      // Musical brass bend with dramatic vertical rise and outward flare
      const elbowY = baseY - h * (0.42 + c * 0.14);
      const outX = baseX + spreadX * 1.15 + side * (12 + c * 14) + wind * 0.45;
      const dipY = elbowY - h * 0.08 + c * 14;
      const endX = outX + side * (10 + c * 12) + wind * 0.55;
      const endY = topY - 4;

      const pD = [
        `M ${baseX.toFixed(2)} ${baseY.toFixed(2)}`,
        `Q ${(baseX + side * 4).toFixed(2)} ${elbowY.toFixed(2)}, ${(baseX + spreadX * 0.62 + wind * 0.25).toFixed(2)} ${elbowY.toFixed(2)}`,
        `T ${outX.toFixed(2)} ${dipY.toFixed(2)}`,
        `L ${endX.toFixed(2)} ${endY.toFixed(2)}`,
      ].join(' ');
      const angle = side * 22 + (wind * 0.65);
      return { pathD: pD, tipX: endX, tipY: endY, tipAngleDeg: angle };
    }

    case 'arch': {
      // Graceful botanical sweeping arch
      const tipX = baseX + spreadX * 1.25 + wind;
      const tipY = topY + c * 18;
      const cp1x = baseX + side * 6;
      const cp1y = baseY - h * (0.88 + c * 0.18);
      const cp2x = baseX + spreadX * 0.92 + side * (8 + c * 14) + wind * 0.6;
      const cp2y = topY - h * (0.28 + c * 0.18);
      const pD = `M ${baseX.toFixed(2)} ${baseY.toFixed(2)} C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${tipX.toFixed(2)} ${tipY.toFixed(2)}`;
      const angle = side * (42 + c * 28) + wind * 0.8;
      return { pathD: pD, tipX, tipY, tipAngleDeg: angle };
    }

    case 'zigzag': {
      // Sharp geometric lightning elbows
      const segs = 3 + Math.round(c * 2);
      const amp = 10 + c * 14;
      const pts: string[] = [`M ${baseX.toFixed(2)} ${baseY.toFixed(2)}`];
      let prevX = baseX;
      let prevY = baseY;
      let lastX = baseX;
      let lastY = baseY;

      for (let i = 1; i <= segs; i++) {
        const t = i / segs;
        const spineX = baseX + spreadX * t + wind * t * t;
        const spineY = baseY + (topY - baseY) * t;
        const kick = i === segs ? 0 : (i % 2 === 1 ? 1 : -0.75) * amp * side;
        const x = spineX + kick;
        const y = spineY;
        pts.push(`L ${x.toFixed(2)} ${y.toFixed(2)}`);
        prevX = lastX;
        prevY = lastY;
        lastX = x;
        lastY = y;
      }

      const angle = (Math.atan2(lastY - prevY, lastX - prevX) * 180) / Math.PI + 90;
      return { pathD: pts.join(' '), tipX: lastX, tipY: lastY, tipAngleDeg: angle };
    }

    case 'stepped': {
      // Architectural ziggurat staircase
      const steps = 3 + Math.round(c);
      const pts: string[] = [`M ${baseX.toFixed(2)} ${baseY.toFixed(2)}`];
      let currX = baseX;
      let currY = baseY;
      const dx = (spreadX + wind) / steps;
      const dy = (topY - baseY) / steps;

      for (let i = 0; i < steps; i++) {
        currY += dy * 0.65;
        pts.push(`L ${currX.toFixed(2)} ${currY.toFixed(2)}`);
        currX += dx;
        pts.push(`L ${currX.toFixed(2)} ${currY.toFixed(2)}`);
        currY += dy * 0.35;
        pts.push(`L ${currX.toFixed(2)} ${currY.toFixed(2)}`);
      }

      return { pathD: pts.join(' '), tipX: currX, tipY: currY, tipAngleDeg: side * 6 };
    }
  }
}

/**
 * Returns raw SVG markup string for a tip ornament centered at (0, 0) oriented upward (negative Y).
 */
export function buildTipMarkup(
  tip: TipStyle,
  tipColor: string,
  shaftColor: string,
  strokeWidth: number
): string {
  const sw = Math.max(2, strokeWidth * 0.65);

  switch (tip) {
    case 'orb':
      return `<circle cx="0" cy="-2" r="${(7 + sw * 0.7).toFixed(1)}" fill="${tipColor}" />`;

    case 'pompom':
      return [
        `<circle cx="0" cy="-3" r="10.5" fill="${tipColor}" />`,
        `<circle cx="-6" cy="-7" r="4.8" fill="${tipColor}" />`,
        `<circle cx="6" cy="-7" r="4.8" fill="${tipColor}" />`,
        `<circle cx="-7" cy="1" r="4.4" fill="${tipColor}" />`,
        `<circle cx="7" cy="1" r="4.4" fill="${tipColor}" />`,
        `<circle cx="0" cy="-10" r="4.8" fill="${tipColor}" />`,
      ].join('');

    case 'trumpet':
      return [
        `<path d="M -3.5 2 L -11 -11 Q 0 -15 11 -11 L 3.5 2 Z" fill="${tipColor}" stroke="${shaftColor}" stroke-width="1.5" stroke-linejoin="round" />`,
        `<ellipse cx="0" cy="-11" rx="11" ry="3.2" fill="#14181F" opacity="0.24" />`,
      ].join('');

    case 'tassel':
      return [
        `<circle cx="0" cy="0" r="3.6" fill="${shaftColor}" />`,
        `<path d="M -2 2 L -7 14 M 0 2 L 0 16 M 2 2 L 7 14 M -1 2 L -3.5 15 M 1 2 L 3.5 15" stroke="${tipColor}" stroke-width="2.2" stroke-linecap="round" />`,
      ].join('');

    case 'leaf':
      return [
        `<path d="M 0 2 C -12 -4, -12 -18, 0 -22 C 12 -18, 12 -4, 0 2 Z" fill="${tipColor}" />`,
        `<line x1="0" y1="1" x2="0" y2="-16" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.6" />`,
      ].join('');

    case 'starburst': {
      const rays: string[] = [];
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        const x1 = Math.cos(a) * 4;
        const y1 = Math.sin(a) * 4 - 2;
        const x2 = Math.cos(a) * 11.5;
        const y2 = Math.sin(a) * 11.5 - 2;
        rays.push(
          `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${tipColor}" stroke-width="2.2" stroke-linecap="round" />`
        );
      }
      rays.push(`<circle cx="0" cy="-2" r="4.8" fill="${tipColor}" />`);
      return rays.join('');
    }

    case 'loop':
      return `<path d="M 0 2 C -10 -4, -10 -16, 0 -16 C 10 -16, 10 -4, 0 2" fill="none" stroke="${tipColor}" stroke-width="${(sw + 1.2).toFixed(1)}" stroke-linecap="round" />`;

    case 'crown':
      return [
        `<path d="M 0 1 L -9 -10 M 0 1 L 0 -14 M 0 1 L 9 -10" stroke="${shaftColor}" stroke-width="${sw.toFixed(1)}" stroke-linecap="round" />`,
        `<circle cx="-9" cy="-10" r="3.2" fill="${tipColor}" />`,
        `<circle cx="0" cy="-14" r="3.6" fill="${tipColor}" />`,
        `<circle cx="9" cy="-10" r="3.2" fill="${tipColor}" />`,
      ].join('');
  }
}

/**
 * Generates a complete standalone downloadable SVG text file of a Bug Ball specimen plate.
 * Strictly CSS/SVG text only; smooth matte #0080FF faceless, limbless Bug Ball.
 */
export function serializeSpecimenSvg(
  config: AntennaConfig,
  title: string,
  accession: string
): string {
  const left = buildAntennaPath(
    config.shaft,
    140,
    194,
    -1,
    config.height,
    config.curl,
    config.splay,
    0
  );
  const right = buildAntennaPath(
    config.shaft,
    180,
    194,
    1,
    config.height,
    config.curl,
    config.splay,
    0
  );

  const leftTip = buildTipMarkup(config.tip, config.tipColor, config.shaftColor, config.strokeWidth);
  const rightTip = buildTipMarkup(config.tip, config.tipColor, config.shaftColor, config.strokeWidth);

  const leftRot = config.asymmetry * 0.65;
  const rightRot = config.asymmetry;

  const esc = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 340" width="640" height="680">
  <rect width="320" height="340" fill="#F8F7F4"/>
  <rect x="14" y="14" width="292" height="312" fill="#FFFFFF" stroke="#14181F" stroke-opacity="0.14" stroke-width="1"/>
  <text x="28" y="38" font-family="monospace" font-size="10" fill="#525B68">BUGAPP-005 · ${esc(accession)}</text>
  <text x="292" y="38" text-anchor="end" font-family="monospace" font-size="10" fill="#525B68">SERIES 005/000–999</text>
  <line x1="28" y1="48" x2="292" y2="48" stroke="#14181F" stroke-opacity="0.1"/>
  <g transform="rotate(${leftRot.toFixed(1)} 140 194)">
    <path d="${left.pathD}" fill="none" stroke="${config.shaftColor}" stroke-width="${config.strokeWidth}" stroke-linecap="round" stroke-linejoin="round"/>
    <g transform="translate(${left.tipX.toFixed(2)} ${left.tipY.toFixed(2)}) rotate(${left.tipAngleDeg.toFixed(1)})">${leftTip}</g>
  </g>
  <g transform="rotate(${rightRot.toFixed(1)} 180 194)">
    <path d="${right.pathD}" fill="none" stroke="${config.shaftColor}" stroke-width="${config.strokeWidth}" stroke-linecap="round" stroke-linejoin="round"/>
    <g transform="translate(${right.tipX.toFixed(2)} ${right.tipY.toFixed(2)}) rotate(${right.tipAngleDeg.toFixed(1)})">${rightTip}</g>
  </g>
  <ellipse cx="160" cy="272" rx="34" ry="5" fill="#14181F" opacity="0.1"/>
  <circle cx="160" cy="224" r="46" fill="#0080FF"/>
  <line x1="28" y1="286" x2="292" y2="286" stroke="#14181F" stroke-opacity="0.1"/>
  <text x="28" y="306" font-family="Georgia, serif" font-size="13" fill="#14181F">${esc(title)}</text>
  <text x="292" y="306" text-anchor="end" font-family="monospace" font-size="10" fill="#C2362B">Bugs are free !!!</text>
</svg>`;
}

export function triggerSvgDownload(svgString: string, filename: string) {
  const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename.endsWith('.svg') ? filename : `${filename}.svg`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
