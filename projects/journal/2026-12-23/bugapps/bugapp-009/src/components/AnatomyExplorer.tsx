import { useState } from 'react';
import {
  ANATOMY_REGIONS,
  GROWTH_STAGES,
  SPIDER_LEGS,
} from '../data/specimenData';
import { computeLegChain } from '../utils/spiderGeometry';

export function AnatomyExplorer() {
  const [selectedId, setSelectedId] = useState<string>('leg-ix');
  const [stageIndex, setStageIndex] = useState<number>(2); // Day 9: Full Reach

  const activeRegion =
    ANATOMY_REGIONS.find((r) => r.id === selectedId) ?? ANATOMY_REGIONS[0];
  const activeStage = GROWTH_STAGES[stageIndex];

  return (
    <section
      id="anatomy"
      className="border-b border-[#DDD6C8] bg-[#FFFFFF] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#DDD6C8] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wide text-[#5C574E]">
              01 · Anatomy &amp; Growth Timeline
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#191816] sm:text-4xl">
              Dorsal blueprint of an unexpected limb
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5C574E]">
              Select any marker on the specimen drawing to inspect the anatomy behind the extra socket, or scrub through the two-week growth log of Leg IX.
            </p>
          </div>

          {/* Growth timeline segmented control */}
          <div className="flex flex-col items-start gap-2 md:items-end">
            <span className="font-mono text-[11px] text-[#7A7368]">
              Growth Stage
            </span>
            <div
              role="group"
              aria-label="Leg IX growth stage"
              className="inline-flex rounded-lg border border-[#DDD6C8] bg-[#F8F6F1] p-1"
            >
              {GROWTH_STAGES.map((stage, idx) => {
                const isActive = idx === stageIndex;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setStageIndex(idx)}
                    className={`cursor-pointer whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF] ${
                      isActive
                        ? 'bg-[#FFFFFF] text-[#191816] shadow-sm'
                        : 'text-[#5C574E] hover:text-[#191816]'
                    }`}
                  >
                    {stage.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Two-zone blueprint layout */}
        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Interactive SVG blueprint */}
          <div className="flex flex-col overflow-hidden rounded-lg border border-[#DDD6C8] bg-[#F8F6F1] lg:col-span-7">
            <div className="flex items-center justify-between border-b border-[#DDD6C8] px-5 py-3 text-xs text-[#5C574E]">
              <span className="font-mono tabular-nums">
                Fig. 1.1 · {activeStage.label}
              </span>
              <span className="font-mono tabular-nums">
                Scale 4:1 · Dorsal View
              </span>
            </div>

            <div className="drafting-grid relative flex flex-1 items-center justify-center p-4 sm:p-6">
              <svg
                viewBox="0 0 400 380"
                role="img"
                aria-label="Interactive dorsal anatomical blueprint showing all nine spider legs and clickable specimen markers."
                className="w-full max-w-[460px] select-none"
              >
                {/* Caliper axes */}
                <g stroke="#C9C0B1" strokeWidth="1" fill="none">
                  <line x1="20" y1="195" x2="380" y2="195" strokeDasharray="4 4" />
                  <line x1="200" y1="18" x2="200" y2="362" strokeDasharray="4 4" />
                  <circle cx="200" cy="195" r="145" strokeOpacity="0.6" />
                </g>

                {/* Highlight rings for active anatomical region */}
                {selectedId === 'octet' && (
                  <circle
                    cx="200"
                    cy="195"
                    r="134"
                    fill="none"
                    stroke="#0080FF"
                    strokeWidth="1.5"
                    strokeDasharray="6 4"
                    opacity="0.7"
                  />
                )}

                {/* Legs */}
                {SPIDER_LEGS.map((leg) => {
                  const isNinth = Boolean(leg.isNinth);
                  const chain = computeLegChain(
                    leg,
                    isNinth
                      ? {
                          angleOverrideDeg: activeStage.angleDeg,
                          lengthScale: activeStage.lengthScale,
                          curlFactor: activeStage.curlFactor,
                        }
                      : undefined
                  );
                  const emphasized =
                    (isNinth && selectedId === 'leg-ix') ||
                    (!isNinth && selectedId === 'octet');

                  return (
                    <g key={leg.id}>
                      {isNinth && (
                        <path
                          d={chain.pathD}
                          fill="none"
                          stroke="#0080FF"
                          strokeWidth="11"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          opacity={emphasized ? 0.2 : 0.08}
                        />
                      )}
                      <path
                        d={chain.pathD}
                        fill="none"
                        stroke={isNinth ? '#0080FF' : emphasized ? '#0080FF' : '#2C2A27'}
                        strokeWidth={isNinth ? 4 : emphasized ? 3.2 : 2.2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity={!isNinth && selectedId === 'leg-ix' ? 0.42 : 1}
                      />
                      {/* Blueprint joint callouts */}
                      <circle
                        cx={chain.knee.x}
                        cy={chain.knee.y}
                        r={isNinth ? 3.2 : 2}
                        fill="#F8F6F1"
                        stroke={isNinth ? '#0080FF' : '#2C2A27'}
                        strokeWidth="1.4"
                      />
                      <circle
                        cx={chain.ankle.x}
                        cy={chain.ankle.y}
                        r={isNinth ? 2.8 : 1.7}
                        fill="#F8F6F1"
                        stroke={isNinth ? '#0080FF' : '#2C2A27'}
                        strokeWidth="1.2"
                      />
                      <circle
                        cx={chain.foot.x}
                        cy={chain.foot.y}
                        r={isNinth ? 3.4 : 2.1}
                        fill={isNinth ? '#0080FF' : '#2C2A27'}
                      />
                      {isNinth && (
                        <text
                          x={chain.foot.x + 12}
                          y={chain.foot.y + 4}
                          fontFamily="IBM Plex Mono, monospace"
                          fontSize="10"
                          fontWeight="600"
                          fill="#0080FF"
                        >
                          IX ({Math.round(activeStage.lengthScale * 100)}%)
                        </text>
                      )}
                    </g>
                  );
                })}

                {/* Specimen body outline — crisp technical drafting style */}
                <g>
                  {/* Abdomen */}
                  <ellipse
                    cx="200"
                    cy="256"
                    rx="30"
                    ry="40"
                    fill={selectedId === 'abdomen' ? '#0080FF' : '#FFFFFF'}
                    fillOpacity={selectedId === 'abdomen' ? 0.14 : 1}
                    stroke={selectedId === 'abdomen' ? '#0080FF' : '#191816'}
                    strokeWidth={selectedId === 'abdomen' ? 2.2 : 1.6}
                  />
                  {/* Internal silk gland schematic lines */}
                  <path
                    d="M 188 238 C 194 252, 194 270, 195 288 M 212 238 C 206 252, 206 270, 205 288"
                    fill="none"
                    stroke="#7A7368"
                    strokeWidth="0.9"
                    strokeDasharray="2 3"
                  />

                  {/* Pedicel */}
                  <rect x="193" y="207" width="14" height="12" rx="4" fill="#FFFFFF" stroke="#191816" strokeWidth="1.4" />

                  {/* Cephalothorax */}
                  <ellipse
                    cx="200"
                    cy="176"
                    rx="25"
                    ry="32"
                    fill={selectedId === 'cephalothorax' ? '#0080FF' : '#FFFFFF'}
                    fillOpacity={selectedId === 'cephalothorax' ? 0.14 : 1}
                    stroke={selectedId === 'cephalothorax' ? '#0080FF' : '#191816'}
                    strokeWidth={selectedId === 'cephalothorax' ? 2.2 : 1.6}
                  />

                  {/* Auxiliary Ganglion schematic node */}
                  <circle
                    cx="204"
                    cy="202"
                    r="5.5"
                    fill={selectedId === 'ganglion' ? '#0080FF' : '#F8F6F1'}
                    stroke="#0080FF"
                    strokeWidth="1.6"
                  />

                  {/* Ocular Cluster (8 eyes) */}
                  <g
                    fill={selectedId === 'eyes' ? '#0080FF' : '#191816'}
                    stroke="none"
                  >
                    <circle cx="195" cy="153" r="2.5" />
                    <circle cx="205" cy="153" r="2.5" />
                    <circle cx="188" cy="156" r="1.6" />
                    <circle cx="212" cy="156" r="1.6" />
                    <circle cx="193" cy="148" r="1.4" />
                    <circle cx="207" cy="148" r="1.4" />
                    <circle cx="187" cy="151" r="1.2" />
                    <circle cx="213" cy="151" r="1.2" />
                  </g>
                </g>

                {/* Interactive numbered hotspot pins */}
                {ANATOMY_REGIONS.map((region, idx) => {
                  const isActive = region.id === selectedId;
                  return (
                    <g
                      key={region.id}
                      transform={`translate(${region.x}, ${region.y})`}
                      onClick={() => setSelectedId(region.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(region.id);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${region.label}`}
                      className="cursor-pointer focus:outline-none"
                    >
                      {isActive && (
                        <circle r="15" fill="none" stroke="#0080FF" strokeWidth="1.4" strokeDasharray="3 2" />
                      )}
                      <circle
                        r="10.5"
                        fill={isActive ? '#0080FF' : '#FFFFFF'}
                        stroke={isActive ? '#0080FF' : '#191816'}
                        strokeWidth="1.5"
                      />
                      <text
                        y="3.5"
                        textAnchor="middle"
                        fontFamily="IBM Plex Mono, monospace"
                        fontSize="10"
                        fontWeight="600"
                        fill={isActive ? '#FFFFFF' : '#191816'}
                      >
                        {idx + 1}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="border-t border-[#DDD6C8] bg-[#FFFFFF] px-5 py-3 text-xs leading-relaxed text-[#5C574E]">
              <strong className="font-semibold text-[#191816]">{activeStage.label}:</strong>{' '}
              {activeStage.caption}
            </div>
          </div>

          {/* Right: Accession Detail & Region Selector */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div>
              {/* Clean selector list */}
              <div className="flex flex-wrap gap-x-4 gap-y-2 border-b border-[#DDD6C8] pb-4">
                {ANATOMY_REGIONS.map((region, idx) => {
                  const isActive = region.id === selectedId;
                  return (
                    <button
                      key={region.id}
                      type="button"
                      onClick={() => setSelectedId(region.id)}
                      className={`cursor-pointer whitespace-nowrap shrink-0 border-b-2 pb-1 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF] ${
                        isActive
                          ? 'border-[#0080FF] text-[#0080FF]'
                          : 'border-transparent text-[#5C574E] hover:text-[#191816]'
                      }`}
                    >
                      <span className="font-mono tabular-nums mr-1">{idx + 1}.</span>
                      {region.label.replace(/\s*\(.*?\)/g, '')}
                    </button>
                  );
                })}
              </div>

              {/* Active region dossier */}
              <div className="mt-6">
                <p className="font-mono text-xs text-[#0080FF]">
                  {activeRegion.accession}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-medium tracking-tight text-[#191816]">
                  {activeRegion.label}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5C574E] sm:text-[15px]">
                  {activeRegion.summary}
                </p>

                {/* Hairline definition list */}
                <dl className="mt-6 divide-y divide-[#DDD6C8] border-y border-[#DDD6C8]">
                  {activeRegion.measurements.map((m) => (
                    <div
                      key={m.key}
                      className="flex items-center justify-between py-2.5 text-sm"
                    >
                      <dt className="text-[#5C574E]">{m.key}</dt>
                      <dd className="font-mono font-medium text-[#191816] tabular-nums">
                        {m.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                {/* Optional 7-segment chain diagram for Leg IX */}
                {activeRegion.segments && (
                  <div className="mt-6">
                    <p className="font-mono text-[11px] text-[#7A7368]">
                      Articulated Segment Sequence (proximal to distal)
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#191816]">
                      {activeRegion.segments.map((seg, idx) => (
                        <span key={seg} className="inline-flex items-center gap-2">
                          <span className={idx === activeRegion.segments!.length - 1 ? 'text-[#0080FF]' : ''}>
                            {seg}
                          </span>
                          {idx < activeRegion.segments!.length - 1 && (
                            <span className="text-[#BDB4A4]" aria-hidden="true">→</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Quiet curator note without thick left border */}
            <div className="rounded-lg border border-[#DDD6C8] bg-[#F8F6F1] p-4">
              <p className="font-mono text-[11px] text-[#7A7368]">Field Note</p>
              <p className="mt-1.5 text-sm italic leading-relaxed text-[#191816]">
                “{activeRegion.fieldNote}”
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
