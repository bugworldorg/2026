import { CheckCircle2, AlertCircle } from 'lucide-react';
import { AntennaConfig, BYE_LAWS, SERIES_CODE } from '../data/antennae';

interface RegulationsSectionProps {
  workshopConfig: AntennaConfig;
  onBoostSilliness: () => void;
}

export function RegulationsSection({
  workshopConfig,
  onBoostSilliness,
}: RegulationsSectionProps) {
  // Real geometric compliance calculation derived directly from the live Workshop config
  const hasCurl = workshopConfig.curl >= 45;
  const hasHeight = workshopConfig.height >= 75;
  const hasFlair =
    Math.abs(workshopConfig.asymmetry) >= 6 ||
    workshopConfig.shaft === 'spiral' ||
    workshopConfig.shaft === 'trombone' ||
    workshopConfig.shaft === 'spring' ||
    workshopConfig.shaft === 'curled';
  const hasOrnament = workshopConfig.tip !== 'orb';

  const checks = [
    { label: 'Curl threshold (45% or more)', passed: hasCurl },
    { label: 'Minimum visible stature (75 mm+)', passed: hasHeight },
    { label: 'Asymmetry or theatrical shaft', passed: hasFlair },
    { label: 'Decorative finial ornament', passed: hasOrnament },
  ];

  const passedCount = checks.filter((c) => c.passed).length;
  const verdict =
    passedCount === 4
      ? 'Exceedingly Silly — Granted Full Royal Clearance'
      : passedCount >= 3
        ? 'Satisfactorily Absurd — Approved for Parades'
        : passedCount >= 2
          ? 'Moderately Polite — Extra Curl Advised'
          : 'Suspiciously Sensible — Immediate Wobble Required';

  return (
    <section id="regulations" className="bg-[#F8F7F4]">
      <div className="mx-auto max-w-[1200px] px-6 py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left editorial column: Charter & Statutory Bye-Laws */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-wide text-[#525B68]">
              Section 03 <span aria-hidden="true">·</span> Official Charter of {SERIES_CODE}
            </p>
            <h2
              className="font-display mt-2 text-[clamp(2rem,3.4vw,2.75rem)] font-semibold leading-tight tracking-tight text-[#14181F]"
              style={{ textWrap: 'balance' }}
            >
              Statutory Bye-Laws & Standards
            </h2>

            {/* Centered editorial pull quote with exact required phrase */}
            <blockquote className="my-8 border-y border-[#14181F]/15 py-6 text-center">
              <p className="font-display text-3xl font-semibold italic text-[#0080FF] sm:text-4xl">
                Bugs are free !!!
              </p>
              <footer className="mt-2 font-mono text-xs text-[#525B68]">
                First Proclamation · {SERIES_CODE} · Series 005 of 000–999
              </footer>
            </blockquote>

            <div className="divide-y divide-[#14181F]/12">
              {BYE_LAWS.map((law) => (
                <article key={law.article} className="py-5">
                  <p className="font-mono text-xs text-[#525B68]">{law.article}</p>
                  <h3 className="font-display mt-1 text-xl font-semibold text-[#14181F]">
                    {law.title}
                  </h3>
                  <p className="mt-2 max-w-prose text-sm leading-relaxed text-[#525B68] sm:text-base">
                    {law.text}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Right column: Live Compliance Inspector + Bug Ball Standard Card */}
          <div className="space-y-8 lg:col-span-5">
            {/* Compliance checker */}
            <div className="rounded-lg border border-[#14181F]/12 bg-white p-6">
              <p className="font-mono text-xs text-[#525B68]">
                Live Workshop Inspection
              </p>
              <h3 className="font-display mt-1 text-2xl font-semibold text-[#14181F]">
                Silliness Compliance Check
              </h3>
              <p className="mt-2 text-sm text-[#525B68]">
                Evaluates your current design from the Workshop against the four official
                bench criteria.
              </p>

              <ul className="mt-5 divide-y divide-[#14181F]/10 border-y border-[#14181F]/10">
                {checks.map((item) => (
                  <li key={item.label} className="flex items-center justify-between gap-3 py-3 text-sm">
                    <span className="text-[#14181F]">{item.label}</span>
                    {item.passed ? (
                      <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium text-[#1B5E3C]">
                        <CheckCircle2 className="h-4 w-4" />
                        Pass
                      </span>
                    ) : (
                      <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium text-[#C2362B]">
                        <AlertCircle className="h-4 w-4" />
                        Mild
                      </span>
                    )}
                  </li>
                ))}
              </ul>

              <div className="mt-5">
                <p className="font-mono text-xs tabular-nums text-[#525B68]">
                  {passedCount} of {checks.length} criteria met
                </p>
                <p className="font-display mt-1 text-lg font-semibold text-[#14181F]">
                  {verdict}
                </p>
              </div>

              {passedCount < 4 && (
                <button
                  type="button"
                  onClick={onBoostSilliness}
                  className="mt-5 w-full cursor-pointer rounded-md bg-[#0080FF] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0069D1]"
                >
                  Increase Silliness in Workshop
                </button>
              )}
            </div>

            {/* Official Bug Ball Reference Swatch */}
            <div className="rounded-lg border border-[#14181F]/12 bg-white p-6">
              <p className="font-mono text-xs text-[#525B68]">Reference Standard</p>
              <h3 className="font-display mt-1 text-xl font-semibold text-[#14181F]">
                The Official Bug Ball
              </h3>

              <div className="specimen-plate my-5 flex items-center justify-center rounded-md border border-[#14181F]/10 py-8">
                <svg
                  viewBox="0 0 140 124"
                  className="h-28 w-28"
                  role="img"
                  aria-label="Reference smooth matte #0080FF Bug Ball, completely faceless and limbless"
                >
                  <ellipse cx="70" cy="108" rx="34" ry="5" fill="#14181F" opacity="0.1" />
                  <circle cx="70" cy="58" r="44" fill="#0080FF" />
                </svg>
              </div>

              <dl className="divide-y divide-[#14181F]/10 text-xs">
                <div className="flex justify-between py-2">
                  <dt className="text-[#525B68]">Color</dt>
                  <dd className="font-mono font-medium text-[#14181F]">#0080FF</dd>
                </div>
                <div className="flex justify-between py-2">
                  <dt className="text-[#525B68]">Finish</dt>
                  <dd className="font-medium text-[#14181F]">Smooth matte (no gloss)</dd>
                </div>
                <div className="flex justify-between py-2">
                  <dt className="text-[#525B68]">Features</dt>
                  <dd className="font-medium text-[#14181F]">Faceless & limbless</dd>
                </div>
                <div className="flex justify-between py-2">
                  <dt className="text-[#525B68]">Format</dt>
                  <dd className="font-mono font-medium text-[#14181F]">Pure SVG</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
