import { useMemo } from 'react';
import {
  BOOST_PADS,
  CENTER_X,
  CENTER_Y,
  KERB_SEGMENTS,
  PADDOCK_TREES,
  SECTORS,
  START_FINISH_POINT,
  TRACK_HALF_WIDTH,
  TRACK_PATHS,
  VIEWBOX_H,
  VIEWBOX_W,
  sampleTrack,
} from '../lib/track';
import type { RacerProfile, RacerState } from '../lib/racers';
import { TrackRacerSvg } from './RacerGraphic';

export type TrackMood = 'daylight' | 'golden' | 'floodlight';

interface InfinityCircuitProps {
  racers: RacerState[];
  profiles: RacerProfile[];
  selectedRacerId: string;
  onSelectRacer: (id: string) => void;
  showGuides: boolean;
  showLabels: boolean;
  showSectors: boolean;
  mood: TrackMood;
  cautionActive: boolean;
}

const MOOD_PALETTES: Record<
  TrackMood,
  {
    infield: string;
    infieldRing: string;
    contour: string;
    asphalt: string;
    asphaltEdge: string;
    gravel: string;
    kerbRed: string;
    kerbWhite: string;
    dash: string;
    treeColors: [string, string, string];
    standRoof: string;
    standSeat: string;
    labelText: string;
    deckBorder: string;
  }
> = {
  daylight: {
    infield: '#DCE4D8',
    infieldRing: '#CFD9CA',
    contour: '#C3CFC0',
    asphalt: '#2B3135',
    asphaltEdge: '#475156',
    gravel: '#DDD5C4',
    kerbRed: '#D93829',
    kerbWhite: '#F8F9F7',
    dash: '#E7EBE5',
    treeColors: ['#6E8F6B', '#587A56', '#83A37E'],
    standRoof: '#FFFFFF',
    standSeat: '#AEB9AE',
    labelText: '#3A453F',
    deckBorder: '#F1F4EF',
  },
  golden: {
    infield: '#D8CEB8',
    infieldRing: '#CBBEA4',
    contour: '#BCAE92',
    asphalt: '#2C2A2D',
    asphaltEdge: '#4D4745',
    gravel: '#E3C9A3',
    kerbRed: '#C83B28',
    kerbWhite: '#FFF8EB',
    dash: '#F2E5CE',
    treeColors: ['#7E824B', '#686B3A', '#9A8C4E'],
    standRoof: '#FFF6E6',
    standSeat: '#B8A88F',
    labelText: '#493F31',
    deckBorder: '#F9EEDA',
  },
  floodlight: {
    infield: '#172320',
    infieldRing: '#1E2D29',
    contour: '#243631',
    asphalt: '#1F2429',
    asphaltEdge: '#39424B',
    gravel: '#3B3D38',
    kerbRed: '#D93829',
    kerbWhite: '#DCE3E8',
    dash: '#AEB8C2',
    treeColors: ['#213831', '#1A2D27', '#2A453C'],
    standRoof: '#2B353B',
    standSeat: '#3A4850',
    labelText: '#B7C5BE',
    deckBorder: '#475560',
  },
};

export function InfinityCircuit({
  racers,
  profiles,
  selectedRacerId,
  onSelectRacer,
  showGuides,
  showLabels,
  showSectors,
  mood,
  cautionActive,
}: InfinityCircuitProps) {
  const palette = MOOD_PALETTES[mood];

  const profileMap = useMemo(() => {
    const map = new Map<string, RacerProfile>();
    profiles.forEach((p) => map.set(p.id, p));
    return map;
  }, [profiles]);

  // Precompute boost pad positions & rotations
  const boostPadPoints = useMemo(() => {
    return BOOST_PADS.map((pad) => ({
      ...pad,
      point: sampleTrack(pad.s, pad.laneOffset),
    }));
  }, []);

  // Precompute sector marker lines
  const sectorMarkers = useMemo(() => {
    return SECTORS.map((sec) => ({
      ...sec,
      point: sampleTrack(sec.startS, 0),
      outerLabel: sampleTrack(sec.startS + 0.045, sec.id === 2 || sec.id === 4 ? -54 : -52),
    }));
  }, []);

  // Partition racers into underpass vs standard/overpass so z-ordering crosses authentically!
  const { underpassRacers, normalRacers, overpassRacers } = useMemo(() => {
    const under: Array<{ state: RacerState; pt: ReturnType<typeof sampleTrack> }> = [];
    const norm: Array<{ state: RacerState; pt: ReturnType<typeof sampleTrack> }> = [];
    const over: Array<{ state: RacerState; pt: ReturnType<typeof sampleTrack> }> = [];

    for (const r of racers) {
      const pt = sampleTrack(r.s, r.currentLaneOffset);
      if (pt.isUnderpass) under.push({ state: r, pt });
      else if (pt.isOverpass) over.push({ state: r, pt });
      else norm.push({ state: r, pt });
    }

    // Draw selected racer slightly above adjacent racers within the same layer
    const byPriority = (
      a: { state: RacerState },
      b: { state: RacerState }
    ) => {
      if (a.state.id === selectedRacerId) return 1;
      if (b.state.id === selectedRacerId) return -1;
      return b.state.position - a.state.position;
    };

    under.sort(byPriority);
    norm.sort(byPriority);
    over.sort(byPriority);

    return { underpassRacers: under, normalRacers: norm, overpassRacers: over };
  }, [racers, selectedRacerId]);

  const asphaltWidth = TRACK_HALF_WIDTH * 2;
  const edgeWidth = asphaltWidth + 12;
  const gravelWidth = asphaltWidth + 32;

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-[#D6DBD3] bg-white">
      <svg
        viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
        className="block h-auto w-full select-none"
        role="img"
        aria-label="BUGAPP-008 The Infinity Grand Prix interactive figure-eight race circuit"
      >
        <defs>
          {/* Checkered Start/Finish pattern */}
          <pattern id="sf-checkers" width="8" height="8" patternUnits="userSpaceOnUse">
            <rect width="4" height="4" fill="#141A17" />
            <rect x="4" width="4" height="4" fill="#FFFFFF" />
            <rect y="4" width="4" height="4" fill="#FFFFFF" />
            <rect x="4" y="4" width="4" height="4" fill="#141A17" />
          </pattern>

          {/* Subtle dot turf pattern */}
          <pattern id="turf-dots" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="12" cy="12" r="0.9" fill={palette.contour} opacity="0.55" />
          </pattern>

          {/* Floodlight radial ambiance for night mode */}
          <radialGradient id="flood-west" cx="24%" cy="50%" r="36%">
            <stop offset="0%" stopColor="#E6F4FF" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#E6F4FF" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="flood-east" cx="76%" cy="50%" r="36%">
            <stop offset="0%" stopColor="#E6F4FF" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#E6F4FF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Paddock background infield */}
        <rect x="0" y="0" width={VIEWBOX_W} height={VIEWBOX_H} fill={palette.infield} />
        <rect x="0" y="0" width={VIEWBOX_W} height={VIEWBOX_H} fill="url(#turf-dots)" />

        {/* Subtle topographic contour rings echoing the infinity loop */}
        <ellipse
          cx="268"
          cy={CENTER_Y}
          rx="116"
          ry="74"
          fill={palette.infieldRing}
          stroke={palette.contour}
          strokeWidth="1"
        />
        <ellipse
          cx="268"
          cy={CENTER_Y}
          rx="74"
          ry="46"
          fill="none"
          stroke={palette.contour}
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <ellipse
          cx="732"
          cy={CENTER_Y}
          rx="116"
          ry="74"
          fill={palette.infieldRing}
          stroke={palette.contour}
          strokeWidth="1"
        />
        <ellipse
          cx="732"
          cy={CENTER_Y}
          rx="74"
          ry="46"
          fill="none"
          stroke={palette.contour}
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        {/* Infield clean circuit signage (readable vector labels, never watermarks) */}
        <g textAnchor="middle">
          <text
            x="268"
            y={CENTER_Y - 31}
            fontSize="10"
            fontFamily="IBM Plex Mono, monospace"
            fontWeight="600"
            fill={palette.labelText}
            opacity="0.88"
          >
            WEST LOOP
          </text>
          <text
            x="732"
            y={CENTER_Y - 31}
            fontSize="10"
            fontFamily="IBM Plex Mono, monospace"
            fontWeight="600"
            fill={palette.labelText}
            opacity="0.88"
          >
            EAST LOOP
          </text>
        </g>

        {/* Stylized top-down grandstands outside the track */}
        <g aria-hidden="true">
          {/* North-East Grandstand */}
          <g transform="translate(744 36) rotate(4)">
            <rect x="-78" y="-14" width="156" height="28" rx="3" fill="#0F1714" opacity="0.12" transform="translate(2 3)" />
            <rect x="-78" y="-14" width="156" height="28" rx="3" fill={palette.standRoof} stroke={palette.contour} strokeWidth="1" />
            <line x1="-68" y1="-6" x2="68" y2="-6" stroke={palette.standSeat} strokeWidth="2.5" />
            <line x1="-68" y1="0" x2="68" y2="0" stroke={palette.standSeat} strokeWidth="2.5" />
            <line x1="-68" y1="6" x2="68" y2="6" stroke={palette.standSeat} strokeWidth="2.5" />
          </g>
          {/* South-West Grandstand */}
          <g transform="translate(256 502) rotate(4)">
            <rect x="-78" y="-14" width="156" height="28" rx="3" fill="#0F1714" opacity="0.12" transform="translate(2 3)" />
            <rect x="-78" y="-14" width="156" height="28" rx="3" fill={palette.standRoof} stroke={palette.contour} strokeWidth="1" />
            <line x1="-68" y1="-6" x2="68" y2="-6" stroke={palette.standSeat} strokeWidth="2.5" />
            <line x1="-68" y1="0" x2="68" y2="0" stroke={palette.standSeat} strokeWidth="2.5" />
            <line x1="-68" y1="6" x2="68" y2="6" stroke={palette.standSeat} strokeWidth="2.5" />
          </g>
          {/* South-East Paddock Tent */}
          <g transform="translate(766 498) rotate(-4)">
            <rect x="-48" y="-11" width="96" height="22" rx="2" fill={palette.standRoof} stroke={palette.contour} strokeWidth="1" />
            <rect x="-48" y="-11" width="96" height="5" fill="#0080FF" opacity="0.88" />
          </g>
        </g>

        {/* Paddock botanical trees (pure vector circles) */}
        <g aria-hidden="true">
          {PADDOCK_TREES.map((tree, idx) => (
            <g key={idx}>
              <circle cx={tree.x + 2} cy={tree.y + 3} r={tree.r} fill="#0E1512" opacity="0.14" />
              <circle cx={tree.x} cy={tree.y} r={tree.r} fill={palette.treeColors[tree.shade]} />
              <circle
                cx={tree.x - tree.r * 0.22}
                cy={tree.y - tree.r * 0.22}
                r={tree.r * 0.52}
                fill={palette.treeColors[(tree.shade + 2) % 3]}
                opacity="0.55"
              />
            </g>
          ))}
        </g>

        {/* Track Layer 1: Gravel runoff shadow & shoulders */}
        <path
          d={TRACK_PATHS.centerline}
          fill="none"
          stroke={palette.gravel}
          strokeWidth={gravelWidth}
          strokeLinejoin="round"
        />

        {/* Track Layer 2: Base tarmac apron & full circuit surface */}
        <path
          d={TRACK_PATHS.centerline}
          fill="none"
          stroke={palette.asphaltEdge}
          strokeWidth={edgeWidth}
          strokeLinejoin="round"
        />
        <path
          d={TRACK_PATHS.centerline}
          fill="none"
          stroke={palette.asphalt}
          strokeWidth={asphaltWidth}
          strokeLinejoin="round"
        />

        {/* FIA-inspired apex kerbs (red & white alternating dashes) */}
        <g aria-hidden="true">
          {KERB_SEGMENTS.map((seg, i) => (
            <g key={i}>
              <path d={seg} fill="none" stroke={palette.kerbWhite} strokeWidth="6" strokeLinecap="butt" />
              <path
                d={seg}
                fill="none"
                stroke={palette.kerbRed}
                strokeWidth="6"
                strokeDasharray="11 11"
                strokeLinecap="butt"
              />
            </g>
          ))}
        </g>

        {/* Dashed centerline & optional lane guides */}
        <path
          d={TRACK_PATHS.centerline}
          fill="none"
          stroke={palette.dash}
          strokeWidth="1.6"
          strokeDasharray="10 12"
          opacity={showGuides ? 0.65 : 0.45}
        />

        {showGuides && (
          <g opacity="0.34">
            <path
              d={TRACK_PATHS.innerGuide}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.1"
              strokeDasharray="3 8"
            />
            <path
              d={TRACK_PATHS.outerGuide}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.1"
              strokeDasharray="3 8"
            />
          </g>
        )}

        {/* Caution amber edge lines when active */}
        {cautionActive && (
          <path
            d={TRACK_PATHS.centerline}
            fill="none"
            stroke="#F59E0B"
            strokeWidth={asphaltWidth + 2}
            strokeOpacity="0.18"
          />
        )}

        {/* Apex Boost Strips on track */}
        <g>
          {boostPadPoints.map((pad) => (
            <g
              key={pad.id}
              transform={`translate(${pad.point.x.toFixed(1)} ${pad.point.y.toFixed(1)}) rotate(${pad.point.angleDeg.toFixed(1)})`}
            >
              <rect x="-15" y="-6.5" width="30" height="13" rx="2" fill="#F59E0B" opacity="0.24" />
              <path
                d="M -9 -4.5 L -4 0 L -9 4.5 M -1 -4.5 L 4 0 L -1 4.5 M 7 -4.5 L 12 0 L 7 4.5"
                fill="none"
                stroke="#FBBF24"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          ))}
        </g>

        {/* Optional sector lines & concise tags */}
        {showSectors && (
          <g>
            {sectorMarkers.map((sec) => {
              if (sec.id === 1) return null; // Start/Finish already marks S1
              return (
                <g key={sec.id}>
                  <line
                    x1={(sec.point.x - sec.point.nx * TRACK_HALF_WIDTH).toFixed(1)}
                    y1={(sec.point.y - sec.point.ny * TRACK_HALF_WIDTH).toFixed(1)}
                    x2={(sec.point.x + sec.point.nx * TRACK_HALF_WIDTH).toFixed(1)}
                    y2={(sec.point.y + sec.point.ny * TRACK_HALF_WIDTH).toFixed(1)}
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                    opacity="0.55"
                  />
                  <g transform={`translate(${sec.outerLabel.x.toFixed(1)} ${sec.outerLabel.y.toFixed(1)})`}>
                    <text
                      x="0"
                      y="3"
                      textAnchor="middle"
                      fontSize="10"
                      fontFamily="IBM Plex Mono, monospace"
                      fontWeight="600"
                      fill={palette.labelText}
                    >
                      {sec.shortName}
                    </text>
                  </g>
                </g>
              );
            })}
          </g>
        )}

        {/* Start/Finish checkered line across the West top straight */}
        <g
          transform={`translate(${START_FINISH_POINT.x.toFixed(1)} ${START_FINISH_POINT.y.toFixed(1)}) rotate(${START_FINISH_POINT.angleDeg.toFixed(1)})`}
        >
          <rect x="-7" y={-TRACK_HALF_WIDTH} width="14" height={TRACK_HALF_WIDTH * 2} fill="url(#sf-checkers)" />
          {/* Gantry towers */}
          <rect x="-10" y={-TRACK_HALF_WIDTH - 10} width="20" height="8" rx="1.5" fill="#141A17" />
          <rect x="-10" y={TRACK_HALF_WIDTH + 2} width="20" height="8" rx="1.5" fill="#141A17" />
          {/* Thin overhead gantry bar shadow */}
          <rect x="-3" y={-TRACK_HALF_WIDTH - 2} width="6" height={TRACK_HALF_WIDTH * 2 + 4} fill="#FFFFFF" opacity="0.18" />
        </g>

        {/* Crisp START / FINISH text outside the gantry */}
        <g transform={`translate(${START_FINISH_POINT.x.toFixed(1)} ${(START_FINISH_POINT.y - TRACK_HALF_WIDTH - 24).toFixed(1)})`}>
          <text
            x="0"
            y="0"
            textAnchor="middle"
            fontSize="10"
            fontFamily="IBM Plex Mono, monospace"
            fontWeight="600"
            fill={palette.labelText}
          >
            START / FINISH
          </text>
        </g>

        {/* Layer 3: Racers currently passing UNDER the central crossover bridge */}
        <g>
          {underpassRacers.map(({ state, pt }) => {
            const prof = profileMap.get(state.id);
            if (!prof) return null;
            return (
              <g key={state.id} opacity="0.88">
                <TrackRacerSvg
                  profile={prof}
                  x={pt.x}
                  y={pt.y}
                  angleDeg={pt.angleDeg}
                  isSelected={state.id === selectedRacerId}
                  isBoosting={state.isBoosting}
                  isDrafting={Boolean(state.draftingBehind)}
                  showLabels={showLabels}
                  onSelect={onSelectRacer}
                />
              </g>
            );
          })}
        </g>

        {/* Layer 4: Underpass dark ambient drop shadow beneath the Overpass bridge */}
        <path
          d={TRACK_PATHS.overpassCenter}
          fill="none"
          stroke="#0A0E0C"
          strokeWidth={asphaltWidth + 24}
          strokeOpacity="0.48"
          strokeLinecap="butt"
          transform="translate(0 7)"
        />

        {/* Layer 5: Central Infinity Overpass Bridge Deck */}
        <g>
          <path
            d={TRACK_PATHS.overpassCenter}
            fill="none"
            stroke={palette.deckBorder}
            strokeWidth={asphaltWidth + 14}
            strokeLinecap="butt"
          />
          <path
            d={TRACK_PATHS.overpassCenter}
            fill="none"
            stroke={palette.asphalt}
            strokeWidth={asphaltWidth}
            strokeLinecap="butt"
          />
          <path
            d={TRACK_PATHS.overpassCenter}
            fill="none"
            stroke={palette.dash}
            strokeWidth="1.6"
            strokeDasharray="10 12"
            opacity="0.55"
          />
          {/* Steel bridge parapet guardrails */}
          <path
            d={TRACK_PATHS.overpassLeftRail}
            fill="none"
            stroke="#0080FF"
            strokeWidth="2.4"
            opacity="0.85"
          />
          <path
            d={TRACK_PATHS.overpassRightRail}
            fill="none"
            stroke="#0080FF"
            strokeWidth="2.4"
            opacity="0.85"
          />
        </g>

        {/* Layer 6: Normal track racers + racers crossing OVER the Infinity Bridge */}
        <g>
          {normalRacers.map(({ state, pt }) => {
            const prof = profileMap.get(state.id);
            if (!prof) return null;
            return (
              <TrackRacerSvg
                key={state.id}
                profile={prof}
                x={pt.x}
                y={pt.y}
                angleDeg={pt.angleDeg}
                isSelected={state.id === selectedRacerId}
                isBoosting={state.isBoosting}
                isDrafting={Boolean(state.draftingBehind)}
                showLabels={showLabels}
                onSelect={onSelectRacer}
              />
            );
          })}
          {overpassRacers.map(({ state, pt }) => {
            const prof = profileMap.get(state.id);
            if (!prof) return null;
            return (
              <TrackRacerSvg
                key={state.id}
                profile={prof}
                x={pt.x}
                y={pt.y}
                angleDeg={pt.angleDeg}
                isSelected={state.id === selectedRacerId}
                isBoosting={state.isBoosting}
                isDrafting={Boolean(state.draftingBehind)}
                showLabels={showLabels}
                onSelect={onSelectRacer}
              />
            );
          })}
        </g>

        {/* Subtle floodlight pools in night mode */}
        {mood === 'floodlight' && (
          <g pointerEvents="none">
            <rect x="0" y="0" width={VIEWBOX_W} height={VIEWBOX_H} fill="url(#flood-west)" />
            <rect x="0" y="0" width={VIEWBOX_W} height={VIEWBOX_H} fill="url(#flood-east)" />
          </g>
        )}

        {/* Small clean corner circuit legend inside SVG (zero overlap with track) */}
        <g transform={`translate(${CENTER_X} 26)`} textAnchor="middle">
          <text
            x="0"
            y="0"
            fontSize="10"
            fontFamily="IBM Plex Mono, monospace"
            fontWeight="600"
            fill={palette.labelText}
            opacity="0.86"
          >
            ∞ INFINITY BRIDGE · OVERPASS / UNDERPASS
          </text>
        </g>
      </svg>
    </div>
  );
}
