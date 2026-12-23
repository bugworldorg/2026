import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { DASH_CADENCES } from '../data/series';
import { BugBall } from './BugBall';
import { DashedSlugSvg } from './DashedSlugSvg';

export function AnatomySection() {
  const [cadenceId, setCadenceId] = useState<(typeof DASH_CADENCES)[number]['id']>('steady');
  const [copiedDash, setCopiedDash] = useState(false);
  const [ballRolled, setBallRolled] = useState(false);
  const [ribbonText, setRibbonText] = useState('Bugs are free !!!');
  const [copiedRibbon, setCopiedRibbon] = useState(false);

  const activeCadence =
    DASH_CADENCES.find((c) => c.id === cadenceId) ?? DASH_CADENCES[0];

  const handleCopyDash = async () => {
    try {
      await navigator.clipboard.writeText(`stroke-dasharray: ${activeCadence.dashArray};`);
      setCopiedDash(true);
      window.setTimeout(() => setCopiedDash(false), 1800);
    } catch {
      setCopiedDash(false);
    }
  };

  const handleCopyRibbon = async () => {
    try {
      await navigator.clipboard.writeText(ribbonText.trim() || 'Bugs are free !!!');
      setCopiedRibbon(true);
      window.setTimeout(() => setCopiedRibbon(false), 1800);
    } catch {
      setCopiedRibbon(false);
    }
  };

  const displayPhrase = ribbonText.trim() || 'Bugs are free !!!';

  return (
    <section id="the-slug" className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8 lg:py-20 dashed-border-top">
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-[#58606B]">
          Motif Study · Mia&apos;s bugapp-001
        </p>
        <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.5rem)] font-bold tracking-tight text-[#111315]">
          Anatomy of the dashed slug
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#58606B]">
          Every corner of BUGAPP-001 follows two simple visual rules: expressive dashed
          slug geometry, and a quiet smooth matte <span className="font-mono text-[#0080FF]">#0080FF</span> Bug Ball.
        </p>
      </div>

      {/* Asymmetric bento layout */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Wide Card 1: Dash Cadence Lab */}
        <article className="flex flex-col justify-between rounded-2xl border border-[#DFE3E8] bg-white p-6 sm:p-8 lg:col-span-2">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="font-display text-xl font-bold text-[#111315]">
                01. Dash Cadence Study
              </h3>
              <p className="mt-1 text-sm text-[#58606B]">
                {activeCadence.description}
              </p>
            </div>
            <div
              role="group"
              aria-label="Dash cadence selector"
              className="inline-flex items-center gap-1 rounded-lg border border-[#DFE3E8] bg-[#F2F4F7] p-1 self-start"
            >
              {DASH_CADENCES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCadenceId(c.id)}
                  className={`min-h-[34px] rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    cadenceId === c.id
                      ? 'bg-white text-[#111315] shadow-sm'
                      : 'text-[#58606B] hover:text-[#111315]'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="studio-grid my-6 flex items-center justify-center rounded-xl border border-[#DFE3E8] px-6 py-8">
            <div className="w-full max-w-[320px]">
              <DashedSlugSvg
                dashArray={activeCadence.dashArray}
                strokeWidth={activeCadence.strokeWidth}
                stroke="#111315"
                accent="#0080FF"
                ariaLabel={`Dashed slug shown in ${activeCadence.label} cadence`}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 dashed-border-top text-xs text-[#58606B]">
            <span className="font-mono tabular-nums">
              {activeCadence.note} · stroke-dasharray: {activeCadence.dashArray}
            </span>
            <button
              type="button"
              onClick={handleCopyDash}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[#DFE3E8] px-3 py-1.5 text-xs font-medium text-[#111315] transition-colors hover:border-[#111315] cursor-pointer whitespace-nowrap shrink-0"
            >
              {copiedDash ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#0080FF]" aria-hidden="true" />
                  Copied CSS
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy CSS
                </>
              )}
            </button>
          </div>
        </article>

        {/* Single Card 2: Bug Ball Spec Study */}
        <article
          id="bug-ball"
          className="flex flex-col justify-between rounded-2xl border border-[#DFE3E8] bg-white p-6 sm:p-8 scroll-mt-24"
        >
          <div>
            <h3 className="font-display text-xl font-bold text-[#111315]">
              02. The Bug Ball
            </h3>
            <p className="mt-1 text-sm text-[#58606B]">
              Smooth matte <span className="font-mono text-[#0080FF]">#0080FF</span> sphere.
              No face, eyes, mouth, arms, or legs.
            </p>
          </div>

          {/* Dedicated roll track */}
          <div className="my-6 flex flex-col justify-end rounded-xl border border-[#DFE3E8] bg-[#F8FAFC] px-6 py-8 overflow-hidden">
            <div className="relative h-24 w-full overflow-hidden">
              <div
                className="flex h-full w-full items-end transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  transform: ballRolled ? 'translateX(calc(100% - 72px))' : 'translateX(0px)',
                }}
              >
                <BugBall size={72} label="Smooth matte #0080FF Bug Ball, completely faceless and limbless" />
              </div>
            </div>
            <div
              aria-hidden="true"
              className="mt-2 h-0 w-full border-t-2 border-dashed border-[#111315]/20"
            />
          </div>

          <div className="space-y-3">
            <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
              <div>
                <dt className="text-[#58606B]">Color</dt>
                <dd className="font-mono font-medium text-[#0080FF]">#0080FF</dd>
              </div>
              <div>
                <dt className="text-[#58606B]">Finish</dt>
                <dd className="font-medium text-[#111315]">Smooth matte</dd>
              </div>
              <div>
                <dt className="text-[#58606B]">Face</dt>
                <dd className="font-medium text-[#111315]">None</dd>
              </div>
              <div>
                <dt className="text-[#58606B]">Limbs</dt>
                <dd className="font-medium text-[#111315]">None</dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={() => setBallRolled((r) => !r)}
              className="mt-2 w-full min-h-[40px] rounded-lg border border-[#DFE3E8] bg-white px-4 py-2 text-sm font-medium text-[#111315] transition-colors hover:border-[#0080FF] hover:text-[#0080FF] cursor-pointer"
            >
              {ballRolled ? 'Roll Back Left' : 'Roll Across Track'}
            </button>
          </div>
        </article>

        {/* Single Card 3: Free Promise Manifesto */}
        <article className="flex flex-col justify-between rounded-2xl border border-[#DFE3E8] bg-white p-6 sm:p-8">
          <div>
            <p className="text-xs font-medium text-[#58606B]">03. Ground Rules</p>
            <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0080FF]">
              Bugs are free !!!
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#464D57]">
              BUGAPP-001 asks for nothing in return. It opens right in the browser,
              keeps your doodles local, and never puts up a wall.
            </p>
          </div>

          <ul className="mt-6 space-y-2 pt-5 dashed-border-top text-sm text-[#111315]">
            <li className="flex items-center justify-between gap-2">
              <span className="text-[#58606B]">Tracking &amp; analytics</span>
              <span className="font-mono text-xs font-medium">None</span>
            </li>
            <li className="flex items-center justify-between gap-2">
              <span className="text-[#58606B]">Accounts &amp; sign-in</span>
              <span className="font-mono text-xs font-medium">None</span>
            </li>
            <li className="flex items-center justify-between gap-2">
              <span className="text-[#58606B]">Payments &amp; checkout</span>
              <span className="font-mono text-xs font-medium">None</span>
            </li>
            <li className="flex items-center justify-between gap-2">
              <span className="text-[#58606B]">Plan requirement</span>
              <span className="font-mono text-xs font-medium text-[#0080FF]">Free tier only</span>
            </li>
          </ul>
        </article>

        {/* Wide Card 4: Dashed Message Ribbon Maker */}
        <article className="flex flex-col justify-between rounded-2xl border border-[#DFE3E8] bg-white p-6 sm:p-8 lg:col-span-2">
          <div>
            <h3 className="font-display text-xl font-bold text-[#111315]">
              04. Dashed Motto Ribbon
            </h3>
            <p className="mt-1 text-sm text-[#58606B]">
              Type a short note to preview it along Mia&apos;s dashed slug track.
            </p>
          </div>

          {/* Live animated marquee preview */}
          <div className="my-6 overflow-hidden rounded-xl border border-[#DFE3E8] bg-[#F8FAFC] py-5">
            <div className="h-0 border-t-2 border-dashed border-[#0080FF]/45 mb-4" aria-hidden="true" />
            <div className="flex w-max animate-marquee-slide whitespace-nowrap">
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className="mx-6 inline-flex items-center gap-6 font-display text-2xl font-bold tracking-tight text-[#111315]"
                >
                  <span>{displayPhrase}</span>
                  <span className="font-mono text-sm font-medium text-[#0080FF] tabular-nums">
                    BUGAPP-001
                  </span>
                </span>
              ))}
            </div>
            <div className="h-0 border-t-2 border-dashed border-[#0080FF]/45 mt-4" aria-hidden="true" />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label htmlFor="ribbon-input" className="sr-only">
              Custom ribbon phrase
            </label>
            <input
              id="ribbon-input"
              type="text"
              maxLength={48}
              value={ribbonText}
              onChange={(e) => setRibbonText(e.target.value)}
              placeholder="Bugs are free !!!"
              className="min-h-[42px] flex-1 rounded-lg border border-[#DFE3E8] bg-white px-3.5 py-2 text-sm text-[#111315] placeholder:text-[#88919E] focus:border-[#0080FF] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setRibbonText('Bugs are free !!!')}
              className="min-h-[42px] rounded-lg border border-[#DFE3E8] bg-white px-3.5 py-2 text-sm font-medium text-[#58606B] transition-colors hover:border-[#111315] hover:text-[#111315] cursor-pointer whitespace-nowrap shrink-0"
            >
              Reset Phrase
            </button>
            <button
              type="button"
              onClick={handleCopyRibbon}
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-[#111315] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0080FF] cursor-pointer whitespace-nowrap shrink-0"
            >
              {copiedRibbon ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  Copy Text
                </>
              )}
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}
