import React, { useMemo, useState } from 'react';
import type { Dossier } from '../data/bugappData';
import { DossierStampSvg } from './BugBallVisuals';

interface DossiersSectionProps {
  dossiers: Dossier[];
}

export const DossiersSection: React.FC<DossiersSectionProps> = ({ dossiers }) => {
  const [activeId, setActiveId] = useState<string>(dossiers[0].id);
  const [revealedIndexes, setRevealedIndexes] = useState<Record<string, boolean>>({});

  const activeDossier = useMemo(
    () => dossiers.find((d) => d.id === activeId) ?? dossiers[0],
    [dossiers, activeId]
  );

  const toggleRedaction = (key: string) => {
    setRevealedIndexes((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const setAllRedactions = (reveal: boolean) => {
    const next: Record<string, boolean> = {};
    activeDossier.paragraphs.forEach((p, idx) => {
      if (p.redactedText) {
        next[`${activeDossier.id}-${idx}`] = reveal;
      }
    });
    setRevealedIndexes((prev) => ({ ...prev, ...next }));
  };

  const hasRedactions = activeDossier.paragraphs.some((p) => Boolean(p.redactedText));

  return (
    <section id="dossiers" className="py-20 md:py-24 border-t border-white/10">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="mb-10">
          <p className="text-xs font-mono text-brass mb-2">
            03. Archive Folios · BUGAPP-007
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-ink-100 tracking-tight text-balance">
            Classified Dossiers
          </h2>
          <p className="mt-2.5 text-sm md:text-base text-ink-300 max-w-xl leading-relaxed">
            Four open reference files detailing Agent 007&apos;s anatomy, licence charter, field etiquette, and interactive redaction memo.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Folder index */}
          <nav className="lg:col-span-4 flex flex-col gap-2" aria-label="Dossier files">
            {dossiers.map((dossier) => {
              const isActive = dossier.id === activeDossier.id;
              return (
                <button
                  key={dossier.id}
                  type="button"
                  onClick={() => setActiveId(dossier.id)}
                  className={`text-left px-5 py-4 rounded-xl border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-noir-850 border-brass/60 text-ink-100'
                      : 'bg-noir-900 border-white/10 text-ink-300 hover:border-white/25 hover:text-ink-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-mono tabular-nums">
                    <span className={isActive ? 'text-brass-soft' : 'text-ink-400'}>
                      File {dossier.number}
                    </span>
                    <span className="text-ink-400">{dossier.reference}</span>
                  </div>
                  <p className="mt-1.5 font-serif text-lg font-medium leading-snug">
                    {dossier.title}
                  </p>
                </button>
              );
            })}
          </nav>

          {/* Open dossier sheet */}
          <article className="lg:col-span-8 rounded-2xl bg-noir-900 border border-white/12 p-6 md:p-9 dossier-paper">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-6 border-b border-white/10">
              <div>
                <p className="text-xs font-mono text-ink-400 tabular-nums">
                  {activeDossier.reference} · {activeDossier.filingDate} · {activeDossier.clearance}
                </p>
                <h3 className="mt-2 font-serif text-2xl md:text-3xl font-semibold text-ink-100 leading-tight">
                  {activeDossier.title}
                </h3>
                <p className="mt-1.5 text-sm text-ink-300">{activeDossier.subtitle}</p>
              </div>

              <DossierStampSvg label={activeDossier.stampLabel} />
            </div>

            <div className="mt-6 space-y-5 text-sm md:text-[15.5px] leading-[1.75] text-ink-200 max-w-[65ch]">
              {activeDossier.paragraphs.map((para, idx) => {
                const key = `${activeDossier.id}-${idx}`;
                const isRevealed = Boolean(revealedIndexes[key]);

                if (para.redactedText) {
                  return (
                    <p key={key}>
                      {para.text}
                      <button
                        type="button"
                        onClick={() => toggleRedaction(key)}
                        className={`inline rounded px-2 py-0.5 mx-0.5 font-mono text-[13.5px] transition-colors cursor-pointer ${
                          isRevealed
                            ? 'bg-bugball/18 text-ink-100 border border-bugball/45'
                            : 'bg-[#05070a] text-[#05070a] border border-white/15 hover:border-brass/60 select-none'
                        }`}
                        title={isRevealed ? 'Click to redact again' : 'Click to reveal line'}
                        aria-label={isRevealed ? 'Hide declassified text' : 'Reveal redacted text'}
                      >
                        {isRevealed ? para.redactedText : 'REDACTED TEXT HERE'}
                      </button>
                    </p>
                  );
                }

                return <p key={key}>{para.text}</p>;
              })}
            </div>

            {hasRedactions && (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setAllRedactions(true)}
                  className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-bugball text-[#07111f] hover:brightness-110 transition cursor-pointer"
                >
                  Reveal All Lines
                </button>
                <button
                  type="button"
                  onClick={() => setAllRedactions(false)}
                  className="px-3.5 py-2 text-xs font-medium rounded-lg border border-white/15 text-ink-200 hover:bg-white/5 transition cursor-pointer"
                >
                  Redact All
                </button>
              </div>
            )}

            <dl className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-5">
              {activeDossier.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-xs text-ink-400">{fact.label}</dt>
                  <dd className="mt-1 text-sm font-mono text-ink-100 tabular-nums">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        </div>
      </div>
    </section>
  );
};
