import { useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { ROUTES, STATIONS, getCourierById, getStationById } from '../data/department';
import type { TinyParcel } from '../types/delivery';
import { BugBall } from './BugBall';

interface RouteMapProps {
  parcels: TinyParcel[];
  onSendToStation: (stationName: string) => void;
}

export function RouteMap({ parcels, onSendToStation }: RouteMapProps) {
  const [selectedRouteId, setSelectedRouteId] = useState<string>(ROUTES[1].id);
  const [selectedStationId, setSelectedStationId] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const pathRefs = useRef<Record<string, SVGPathElement | null>>({});

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) {
      setPaused(true);
    }
  }, []);

  useEffect(() => {
    if (paused) return;
    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      setProgress((prev) => (prev + dt * 0.12) % 1);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [paused]);

  const courierCoords = useMemo(() => {
    const coords: Record<string, { x: number; y: number }> = {};
    ROUTES.forEach((route, idx) => {
      const el = pathRefs.current[route.id];
      if (!el) return;
      const len = el.getTotalLength();
      const offset = (progress + idx * 0.19) % 1;
      // Smooth back-and-forth ping-pong travel along the route
      const t = offset < 0.5 ? offset * 2 : (1 - offset) * 2;
      const pt = el.getPointAtLength(len * t);
      coords[route.id] = { x: pt.x, y: pt.y };
    });
    return coords;
  }, [progress]);

  const selectedRoute = ROUTES.find((r) => r.id === selectedRouteId) ?? ROUTES[0];
  const selectedStation = selectedStationId ? getStationById(selectedStationId) : null;
  const activeCourier = getCourierById(selectedRoute.courierId);

  const routeParcels = parcels.filter(
    (p) => p.routeId === selectedRoute.id || p.chuteId === selectedRoute.chuteId
  );

  return (
    <section id="routes" className="py-16 md:py-24 border-t border-[#D8DCE3]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-[#526073] mb-2">03 · Postal Route Map</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141923]">
              Six miniature routes across the department
            </h2>
            <p className="mt-3 text-[15px] text-[#526073] leading-relaxed">
              Select any route curve or station marker to check travel length, load limits, and parcels assigned to that corridor.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-[#D8DCE3] bg-white text-[#141923] hover:bg-[#ECEFF4] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
          >
            {paused ? (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                Resume couriers
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                Pause couriers
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive SVG Map */}
          <div className="lg:col-span-8 bg-white border border-[#D8DCE3] rounded-xl overflow-hidden flex flex-col">
            <div className="flex-1 postal-grid-bg p-4 sm:p-6 flex items-center justify-center">
              <svg
                viewBox="0 0 920 420"
                className="w-full h-auto"
                role="img"
                aria-label="Interactive floorplan of Department of Tiny Deliveries routes with smooth matte blue Bug Ball couriers"
              >
                {/* Elevation contour lines */}
                <path
                  d="M60 360 Q280 280, 480 370 T890 300"
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="1.2"
                />
                <path
                  d="M50 180 Q240 120, 460 170 T890 95"
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="1.2"
                />
                <path
                  d="M90 65 Q300 10, 520 55 T860 40"
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="1.2"
                />

                {/* Minimal compass rose */}
                <g transform="translate(840, 345)">
                  <circle cx="0" cy="0" r="24" fill="#FFFFFF" stroke="#D8DCE3" strokeWidth="1.2" />
                  <line x1="0" y1="-16" x2="0" y2="16" stroke="#141923" strokeWidth="1.2" />
                  <line x1="-16" y1="0" x2="16" y2="0" stroke="#94A3B8" strokeWidth="1" />
                  <polygon points="0,-16 -4,-4 4,-4" fill="#0080FF" />
                  <text
                    x="0"
                    y="-29"
                    textAnchor="middle"
                    fill="#526073"
                    fontSize="9"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    N
                  </text>
                </g>

                {/* Route paths */}
                {ROUTES.map((route) => {
                  const isSelected = selectedRouteId === route.id && !selectedStationId;
                  return (
                    <g key={route.id}>
                      {/* Invisible wider hit area */}
                      <path
                        d={route.pathD}
                        fill="none"
                        stroke="transparent"
                        strokeWidth="22"
                        className="cursor-pointer"
                        onClick={() => {
                          setSelectedRouteId(route.id);
                          setSelectedStationId(null);
                        }}
                      />
                      <path
                        ref={(el) => {
                          pathRefs.current[route.id] = el;
                        }}
                        d={route.pathD}
                        fill="none"
                        stroke={isSelected ? '#0080FF' : '#94A3B8'}
                        strokeWidth={isSelected ? 3 : 2}
                        strokeDasharray={isSelected ? 'none' : '6 5'}
                        strokeLinecap="round"
                        className="pointer-events-none transition-colors"
                      />
                    </g>
                  );
                })}

                {/* Smooth matte #0080FF Bug Ball couriers moving along routes */}
                {ROUTES.map((route, idx) => {
                  const coord = courierCoords[route.id];
                  if (!coord) {
                    const start = getStationById(route.fromId);
                    return (
                      <circle
                        key={`ball-${route.id}`}
                        cx={start.x}
                        cy={start.y}
                        r={10}
                        fill="#0080FF"
                        className="pointer-events-none"
                      />
                    );
                  }
                  if (idx > 3 && route.courierId === 'courier-02') {
                    return null;
                  }
                  return (
                    <g
                      key={`ball-${route.id}`}
                      transform={`translate(${coord.x}, ${coord.y})`}
                      className="pointer-events-none"
                    >
                      <ellipse cx="0" cy="12" rx="8" ry="2.2" fill="#141923" fillOpacity="0.16" />
                      <circle cx="0" cy="0" r="10.5" fill="#0080FF" />
                    </g>
                  );
                })}

                {/* Station nodes */}
                {STATIONS.map((station) => {
                  const active = selectedStationId === station.id;
                  const labelOffsetY = station.y < 140 ? -24 : 30;
                  return (
                    <g
                      key={station.id}
                      transform={`translate(${station.x}, ${station.y})`}
                      className="cursor-pointer"
                      onClick={() => setSelectedStationId(station.id)}
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${station.name}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedStationId(station.id);
                        }
                      }}
                    >
                      <circle
                        cx="0"
                        cy="0"
                        r={active ? 14 : 11}
                        fill="#FFFFFF"
                        stroke={active ? '#0080FF' : '#141923'}
                        strokeWidth={active ? 2.5 : 2}
                      />
                      <circle
                        cx="0"
                        cy="0"
                        r="3.5"
                        fill={active ? '#0080FF' : '#141923'}
                      />
                      <text
                        x="0"
                        y={labelOffsetY}
                        textAnchor="middle"
                        fill="#141923"
                        fontSize="12"
                        fontFamily="DM Sans, sans-serif"
                        fontWeight={active ? 600 : 500}
                      >
                        {station.shortLabel}
                      </text>
                      <text
                        x="0"
                        y={labelOffsetY + 13}
                        textAnchor="middle"
                        fill="#64748B"
                        fontSize="9.5"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {station.elevation}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Route quick-selector strip */}
            <div className="border-t border-[#D8DCE3] bg-white px-4 py-3 flex flex-wrap gap-2">
              {ROUTES.map((route) => {
                const active = selectedRouteId === route.id && !selectedStationId;
                return (
                  <button
                    key={route.id}
                    type="button"
                    onClick={() => {
                      setSelectedRouteId(route.id);
                      setSelectedStationId(null);
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#141923] text-white'
                        : 'bg-[#F5F6F8] text-[#526073] hover:text-[#141923]'
                    }`}
                  >
                    {route.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Inspector Card */}
          <div className="lg:col-span-4 bg-white border border-[#D8DCE3] rounded-xl p-6 flex flex-col justify-between">
            {selectedStation ? (
              <div>
                <p className="text-xs font-mono text-[#526073]">Station Details</p>
                <h3 className="font-display text-2xl font-semibold text-[#141923] mt-1">
                  {selectedStation.name}
                </h3>
                <p className="text-xs font-mono text-[#005FCC] mt-1">
                  Elevation {selectedStation.elevation}
                </p>
                <p className="text-sm text-[#526073] leading-relaxed mt-4">
                  {selectedStation.description}
                </p>

                <div className="mt-6 pt-5 border-t border-[#ECEFF4]">
                  <p className="text-xs font-mono text-[#526073] mb-3">Connected routes</p>
                  <ul className="space-y-2">
                    {ROUTES.filter(
                      (r) => r.fromId === selectedStation.id || r.toId === selectedStation.id
                    ).map((r) => (
                      <li key={r.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedRouteId(r.id);
                            setSelectedStationId(null);
                          }}
                          className="w-full text-left px-3 py-2 rounded-lg bg-[#F5F6F8] hover:bg-[#ECEFF4] text-sm text-[#141923] transition-colors cursor-pointer"
                        >
                          <span className="font-medium">{r.name}</span>
                          <span className="block text-xs font-mono text-[#526073] tabular-nums">
                            {r.distanceLabel} · {r.durationLabel}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div>
                <p className="text-xs font-mono text-[#526073]">Selected Route</p>
                <h3 className="font-display text-2xl font-semibold text-[#141923] mt-1">
                  {selectedRoute.name}
                </h3>
                <p className="text-sm text-[#526073] leading-relaxed mt-3">
                  {selectedRoute.description}
                </p>

                <div className="flex items-center gap-3 mt-5 py-4 border-y border-[#ECEFF4]">
                  <BugBall size={34} withShadow />
                  <div>
                    <p className="text-sm font-medium text-[#141923]">{activeCourier.name}</p>
                    <p className="text-xs text-[#526073]">{activeCourier.code} · Smooth matte courier</p>
                  </div>
                </div>

                <dl className="divide-y divide-[#ECEFF4] text-sm mt-2">
                  <div className="py-2.5 flex justify-between">
                    <dt className="text-[#526073]">Origin</dt>
                    <dd className="text-[#141923] font-medium">
                      {getStationById(selectedRoute.fromId).shortLabel}
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <dt className="text-[#526073]">Destination</dt>
                    <dd className="text-[#141923] font-medium">
                      {getStationById(selectedRoute.toId).shortLabel}
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <dt className="text-[#526073]">Length</dt>
                    <dd className="font-mono text-[#141923] tabular-nums">
                      {selectedRoute.distanceLabel}
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <dt className="text-[#526073]">Typical run</dt>
                    <dd className="font-mono text-[#141923] tabular-nums">
                      {selectedRoute.durationLabel}
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <dt className="text-[#526073]">Load limit</dt>
                    <dd className="font-mono text-[#141923] tabular-nums">
                      {selectedRoute.capacityMg} mg
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <dt className="text-[#526073]">Matching parcels</dt>
                    <dd className="font-mono text-[#005FCC] font-medium tabular-nums">
                      {routeParcels.length}
                    </dd>
                  </div>
                </dl>
              </div>
            )}

            <button
              type="button"
              onClick={() =>
                onSendToStation(
                  selectedStation
                    ? selectedStation.name
                    : getStationById(selectedRoute.toId).name
                )
              }
              className="mt-6 w-full py-2.5 px-4 text-sm font-medium rounded-lg bg-[#005FCC] text-white hover:bg-[#004CA3] transition-colors cursor-pointer"
            >
              Address parcel here
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
