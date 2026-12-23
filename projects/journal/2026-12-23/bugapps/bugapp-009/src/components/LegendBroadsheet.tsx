import { useState } from 'react';
import { LEGEND_CHAPTERS, type LegendChapter } from '../data/specimenData';

function ChapterEmblem({ kind }: { kind: LegendChapter['emblem'] }) {
  if (kind === 'thread') {
    return (
      <svg viewBox="0 0 180 180" className="h-44 w-44" aria-hidden="true">
        <circle cx="90" cy="90" r="76" fill="none" stroke="#DDD6C8" strokeWidth="1" strokeDasharray="3 4" />
        {/* Delicate radial web with 9 spokes instead of 8 */}
        {Array.from({ length: 9 }).map((_, i) => {
          const angle = (i * 40 - 90) * (Math.PI / 180);
          const x2 = 90 + Math.cos(angle) * 68;
          const y2 = 90 + Math.sin(angle) * 68;
          const isNinth = i === 8;
          return (
            <line
              key={i}
              x1="90"
              y1="90"
              x2={x2}
              y2={y2}
              stroke={isNinth ? '#0080FF' : '#191816'}
              strokeWidth={isNinth ? '2.4' : '1'}
              opacity={isNinth ? '1' : '0.45'}
            />
          );
        })}
        {[24, 42, 60].map((r) => (
          <polygon
            key={r}
            points={Array.from({ length: 9 })
              .map((_, i) => {
                const angle = (i * 40 - 90) * (Math.PI / 180);
                return `${(90 + Math.cos(angle) * r).toFixed(1)},${(90 + Math.sin(angle) * r).toFixed(1)}`;
              })
              .join(' ')}
            fill="none"
            stroke="#5C574E"
            strokeWidth="0.9"
            opacity="0.5"
          />
        ))}
        <circle cx="90" cy="90" r="5" fill="#0080FF" />
      </svg>
    );
  }

  if (kind === 'metronome') {
    return (
      <svg viewBox="0 0 180 180" className="h-44 w-44" aria-hidden="true">
        <path d="M 30 144 A 72 72 0 0 1 150 144" fill="none" stroke="#DDD6C8" strokeWidth="1" strokeDasharray="3 3" />
        {/* Triangle metronome body */}
        <polygon points="90,34 52,148 128,148" fill="none" stroke="#191816" strokeWidth="1.6" />
        {/* Ticks for 3/4 waltz beat */}
        <line x1="90" y1="62" x2="90" y2="148" stroke="#DDD6C8" strokeWidth="1" />
        {/* Swinging wand tilted to beat 3 in azure */}
        <line x1="90" y1="142" x2="132" y2="48" stroke="#0080FF" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="118" cy="79" r="7" fill="#0080FF" />
        <circle cx="90" cy="142" r="4" fill="#191816" />
        <text x="90" y="168" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#5C574E">
          1 · 2 · 3 (IX)
        </text>
      </svg>
    );
  }

  if (kind === 'constellation') {
    // 9-point constellation beside a tiny smooth matte Bug Ball
    const pts = [
      [42, 66],
      [62, 42],
      [94, 38],
      [122, 56],
      [134, 88],
      [118, 120],
      [88, 134],
      [56, 124],
      [84, 84],
    ];
    return (
      <svg viewBox="0 0 180 180" className="h-44 w-44" aria-hidden="true">
        <polyline
          points={pts.map((p) => p.join(',')).join(' ')}
          fill="none"
          stroke="#191816"
          strokeWidth="1.2"
          opacity="0.45"
        />
        {pts.map(([x, y], idx) => (
          <circle
            key={idx}
            cx={x}
            cy={y}
            r={idx === 8 ? 5.5 : 3.2}
            fill={idx === 8 ? '#0080FF' : '#191816'}
          />
        ))}
        {/* Smooth matte #0080FF Bug Ball motif, strictly faceless & limbless */}
        <circle cx="146" cy="142" r="14" fill="#0080FF" />
        <text x="90" y="168" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#5C574E">
          Nine Stars &amp; Ball
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 180 180" className="h-44 w-44" aria-hidden="true">
      <circle cx="90" cy="90" r="64" fill="none" stroke="#191816" strokeWidth="1.4" />
      <circle cx="90" cy="90" r="44" fill="none" stroke="#DDD6C8" strokeWidth="1" />
      {Array.from({ length: 9 }).map((_, i) => {
        const angle = (i * 40 - 90) * (Math.PI / 180);
        const x1 = 90 + Math.cos(angle) * 14;
        const y1 = 90 + Math.sin(angle) * 14;
        const x2 = 90 + Math.cos(angle) * 64;
        const y2 = 90 + Math.sin(angle) * 64;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={i === 8 ? '#0080FF' : '#191816'}
            strokeWidth={i === 8 ? '3' : '1.4'}
          />
        );
      })}
      <circle cx="90" cy="90" r="14" fill="#FFFFFF" stroke="#0080FF" strokeWidth="2" />
      <text x="90" y="94" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="600" fill="#0080FF">
        009
      </text>
    </svg>
  );
}

export function LegendBroadsheet() {
  const [chapterId, setChapterId] = useState<string>(LEGEND_CHAPTERS[0].id);
  const active =
    LEGEND_CHAPTERS.find((c) => c.id === chapterId) ?? LEGEND_CHAPTERS[0];

  return (
    <section
      id="legend"
      className="border-b border-[#DDD6C8] bg-[#F8F6F1] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="border-b border-[#DDD6C8] pb-8">
          <p className="font-mono text-xs tracking-wide text-[#5C574E]">
            04 · The Legend of the Ninth Leg
          </p>
          <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#191816] sm:text-4xl">
            Short chapters from the drafting table
          </h2>
        </div>

        {/* Horizontal chapter rail */}
        <div
          role="tablist"
          aria-label="Legend chapters"
          className="flex flex-wrap gap-x-8 gap-y-3 border-b border-[#DDD6C8] py-4"
        >
          {LEGEND_CHAPTERS.map((chapter) => {
            const isActive = chapter.id === chapterId;
            return (
              <button
                key={chapter.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setChapterId(chapter.id)}
                className={`cursor-pointer whitespace-nowrap shrink-0 border-b-2 pb-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0080FF] ${
                  isActive
                    ? 'border-[#0080FF] text-[#191816]'
                    : 'border-transparent text-[#5C574E] hover:text-[#191816]'
                }`}
              >
                <span className={`font-mono text-xs tabular-nums mr-1.5 ${isActive ? 'text-[#0080FF]' : 'text-[#7A7368]'}`}>
                  {chapter.num}
                </span>
                {chapter.title}
              </button>
            );
          })}
        </div>

        {/* Asymmetric editorial reading canvas (70% prose / 30% emblem & margin note) */}
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <article className="lg:col-span-8">
            <p className="font-mono text-xs text-[#0080FF] tabular-nums">
              Chapter {active.num} of 04
            </p>
            <h3 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#191816]">
              {active.title}
            </h3>
            <p className="mt-1.5 font-display text-lg italic text-[#5C574E]">
              {active.subtitle}
            </p>

            <div className="mt-7 max-w-2xl space-y-5 text-[16px] leading-[1.8] text-[#2B2926]">
              {active.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-[#191816]'
                      : ''
                  }
                >
                  {p}
                </p>
              ))}
            </div>

            {active.pullQuote && (
              <blockquote className="my-8 max-w-2xl border-y border-[#DDD6C8] py-6 text-center">
                <p className="font-display text-3xl font-semibold tracking-tight text-[#0080FF] sm:text-4xl">
                  {active.pullQuote}
                </p>
              </blockquote>
            )}

            <p className="mt-6 max-w-2xl border-t border-[#DDD6C8] pt-4 text-xs leading-relaxed text-[#7A7368]">
              {active.footnote}
            </p>
          </article>

          {/* Right margin emblem column */}
          <aside className="flex flex-col items-center justify-center rounded-lg border border-[#DDD6C8] bg-[#FFFFFF] p-8 text-center lg:col-span-4">
            <ChapterEmblem kind={active.emblem} />
            <p className="mt-4 font-mono text-[11px] text-[#7A7368]">
              Archival Plate · Ch. {active.num}
            </p>
            <p className="mt-2 max-w-[220px] text-xs leading-relaxed text-[#5C574E]">
              Drawn entirely in inline SVG with zero raster files. Every line stays crisp at any scale.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
