import { useState } from 'react';
import {
  Award,
  Download,
  RotateCcw,
  Save,
  Shuffle,
  Trash2,
  Upload,
  Wind,
} from 'lucide-react';
import {
  AntennaConfig,
  DEFAULT_WORKSHOP_CONFIG,
  SHAFT_OPTIONS,
  SHAFT_PALETTE,
  SavedSpecimen,
  TIP_OPTIONS,
  TIP_PALETTE,
} from '../data/antennae';
import { BugBallSpecimen } from './BugBallSpecimen';
import { serializeSpecimenSvg, triggerSvgDownload } from '../utils/antennaSvg';

interface WorkshopSectionProps {
  config: AntennaConfig;
  specimenName: string;
  specimenNotes: string;
  savedSpecimens: SavedSpecimen[];
  onChangeConfig: (next: AntennaConfig) => void;
  onChangeName: (name: string) => void;
  onChangeNotes: (notes: string) => void;
  onSaveSpecimen: () => void;
  onLoadSaved: (item: SavedSpecimen) => void;
  onDeleteSaved: (id: string) => void;
  onOpenCertificate: (payload: {
    name: string;
    notes: string;
    filingNumber: string;
    config: AntennaConfig;
  }) => void;
}

export function WorkshopSection({
  config,
  specimenName,
  specimenNotes,
  savedSpecimens,
  onChangeConfig,
  onChangeName,
  onChangeNotes,
  onSaveSpecimen,
  onLoadSaved,
  onDeleteSaved,
  onOpenCertificate,
}: WorkshopSectionProps) {
  const [wind, setWind] = useState(12);
  const [animateSway, setAnimateSway] = useState(true);
  const [showDimensions, setShowDimensions] = useState(true);
  const [burstKey, setBurstKey] = useState(0);
  const [saveNotice, setSaveNotice] = useState(false);

  const update = <K extends keyof AntennaConfig>(key: K, value: AntennaConfig[K]) => {
    onChangeConfig({ ...config, [key]: value });
  };

  const handleRandomize = () => {
    const shaft = SHAFT_OPTIONS[Math.floor(Math.random() * SHAFT_OPTIONS.length)].id;
    const tip = TIP_OPTIONS[Math.floor(Math.random() * TIP_OPTIONS.length)].id;
    const shaftColor = SHAFT_PALETTE[Math.floor(Math.random() * SHAFT_PALETTE.length)].hex;
    const tipColor = TIP_PALETTE[Math.floor(Math.random() * TIP_PALETTE.length)].hex;
    const height = Math.round(78 + Math.random() * 62);
    const curl = Math.round(35 + Math.random() * 65);
    const splay = Math.round(20 + Math.random() * 36);
    const asymmetry =
      Math.random() > 0.45 ? Math.round((Math.random() - 0.5) * 56) : 0;
    const strokeWidth = Number((3 + Math.random() * 2.5).toFixed(1));

    const adjectives = ['Wobbly', 'Grand', 'Bashful', 'Jubilant', 'Perplexed', 'Gallant', 'Bouncy', 'Pompous'];
    const nouns = ['Squiggle', 'Plume', 'Whisker', 'Curlicue', 'Trumpet', 'Spring', 'Frond', 'Flourish'];
    const randomName = `The ${adjectives[Math.floor(Math.random() * adjectives.length)]} ${
      nouns[Math.floor(Math.random() * nouns.length)]
    }`;

    onChangeConfig({
      shaft,
      tip,
      height,
      curl,
      splay,
      asymmetry,
      strokeWidth,
      shaftColor,
      tipColor,
    });
    onChangeName(randomName);
    setBurstKey((k) => k + 1);
  };

  const handleReset = () => {
    onChangeConfig({ ...DEFAULT_WORKSHOP_CONFIG });
    onChangeName('Untitled Field Specimen');
    onChangeNotes('');
    setWind(12);
    setBurstKey((k) => k + 1);
  };

  const handleSave = () => {
    onSaveSpecimen();
    setSaveNotice(true);
    window.setTimeout(() => setSaveNotice(false), 2200);
  };

  const handleDownloadCurrent = () => {
    const cleanName = specimenName.trim() || 'BUGAPP-005 Specimen';
    const svg = serializeSpecimenSvg(config, cleanName, 'WORKSHOP');
    const slug = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    triggerSvgDownload(svg, `bugapp-005-${slug || 'specimen'}.svg`);
  };

  const previewFilingNo = `MIN-005-${String(savedSpecimens.length + 1).padStart(3, '0')}`;

  return (
    <section id="workshop" className="border-b border-[#14181F]/10 bg-[#FFFFFF]">
      <div className="mx-auto max-w-[1200px] px-6 py-20">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wide text-[#525B68]">
              Section 02 <span aria-hidden="true">·</span> Drafting Bench
            </p>
            <h2
              className="font-display mt-2 text-[clamp(2rem,3.4vw,2.75rem)] font-semibold leading-tight tracking-tight text-[#14181F]"
              style={{ textWrap: 'balance' }}
            >
              Antenna Design Workshop
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#525B68]">
              Tune the geometry, curl, splay, and asymmetry atop a smooth matte{' '}
              <span className="font-mono text-[#0080FF]">#0080FF</span> Bug Ball. Save
              specimens to your browser registry, issue an official certificate, or export
              a clean vector SVG plate.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleRandomize}
              className="flex h-10 cursor-pointer items-center gap-2 rounded-md border border-[#14181F]/20 bg-[#F8F7F4] px-4 text-sm font-medium text-[#14181F] transition-colors hover:border-[#0080FF] hover:text-[#0080FF]"
            >
              <Shuffle className="h-4 w-4" />
              <span className="whitespace-nowrap">Randomize</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="flex h-10 cursor-pointer items-center gap-2 rounded-md border border-[#14181F]/20 bg-white px-4 text-sm font-medium text-[#525B68] transition-colors hover:border-[#14181F]/50 hover:text-[#14181F]"
            >
              <RotateCcw className="h-4 w-4" />
              <span className="whitespace-nowrap">Reset</span>
            </button>
          </div>
        </div>

        {/* Two-column drafting workspace */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Live Drafting Plate (sticky on desktop) */}
          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-[#14181F]/15">
              <div className="flex items-center justify-between border-b border-[#14181F]/10 bg-[#F8F7F4] px-4 py-2.5 text-xs">
                <span className="font-mono text-[#525B68]">
                  BUGAPP-005 <span aria-hidden="true">·</span> {previewFilingNo}
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setShowDimensions((v) => !v)}
                    className={`cursor-pointer font-mono text-xs transition-colors ${
                      showDimensions ? 'text-[#0080FF]' : 'text-[#525B68] hover:text-[#14181F]'
                    }`}
                  >
                    {showDimensions ? 'Hide measures' : 'Show measures'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setAnimateSway((v) => !v)}
                    className={`cursor-pointer font-mono text-xs transition-colors ${
                      animateSway ? 'text-[#0080FF]' : 'text-[#525B68] hover:text-[#14181F]'
                    }`}
                  >
                    {animateSway ? 'Sway on' : 'Sway off'}
                  </button>
                </div>
              </div>

              <div className="drafting-grid flex items-center justify-center px-4 py-8 sm:py-10">
                <BugBallSpecimen
                  config={config}
                  animate={animateSway}
                  burstKey={burstKey}
                  wind={wind}
                  showDimensions={showDimensions}
                  className="h-[310px] w-full max-w-[380px] sm:h-[360px]"
                  ariaLabel={`${specimenName || 'Custom specimen'} mounted on a smooth matte #0080FF faceless limbless Bug Ball`}
                />
              </div>

              {/* Wind Tester bar */}
              <div className="flex flex-col gap-3 border-t border-[#14181F]/10 bg-[#F8F7F4] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-1 items-center gap-3">
                  <Wind className="h-4 w-4 shrink-0 text-[#525B68]" />
                  <label htmlFor="workshop-wind" className="whitespace-nowrap font-mono text-xs text-[#525B68]">
                    Parlor draft
                  </label>
                  <input
                    id="workshop-wind"
                    type="range"
                    min={0}
                    max={100}
                    value={wind}
                    onChange={(e) => setWind(Number(e.target.value))}
                    className="ministry-slider flex-1"
                  />
                  <span className="w-10 text-right font-mono text-xs tabular-nums text-[#14181F]">
                    {wind}%
                  </span>
                </div>
              </div>
            </div>

            {/* Primary Output Actions */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <button
                type="button"
                onClick={handleSave}
                className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-md bg-[#0080FF] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0069D1]"
              >
                <Save className="h-4 w-4" />
                <span className="whitespace-nowrap">
                  {saveNotice ? 'Saved!' : 'Save specimen'}
                </span>
              </button>
              <button
                type="button"
                onClick={() =>
                  onOpenCertificate({
                    name: specimenName.trim() || 'Untitled Field Specimen',
                    notes: specimenNotes.trim(),
                    filingNumber: previewFilingNo,
                    config,
                  })
                }
                className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-md bg-[#14181F] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#2A303B]"
              >
                <Award className="h-4 w-4" />
                <span className="whitespace-nowrap">Certificate</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadCurrent}
                className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-md border border-[#14181F]/20 bg-white px-4 text-sm font-semibold text-[#14181F] transition-colors hover:border-[#14181F]/50 hover:bg-[#F8F7F4]"
              >
                <Download className="h-4 w-4" />
                <span className="whitespace-nowrap">Export SVG</span>
              </button>
            </div>
          </div>

          {/* Control Panel */}
          <div className="space-y-7 lg:col-span-6">
            {/* Naming */}
            <div className="space-y-3 border-b border-[#14181F]/10 pb-6">
              <div>
                <label htmlFor="specimen-name" className="block text-xs font-semibold text-[#14181F]">
                  Specimen name
                </label>
                <input
                  id="specimen-name"
                  type="text"
                  maxLength={54}
                  value={specimenName}
                  onChange={(e) => onChangeName(e.target.value)}
                  placeholder="e.g. The Suspicious Pretzel"
                  className="mt-1.5 w-full rounded-md border border-[#14181F]/20 bg-white px-3.5 py-2.5 text-sm text-[#14181F] placeholder:text-[#525B68]/60 focus:border-[#0080FF] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="specimen-notes" className="block text-xs font-semibold text-[#14181F]">
                  Field observation note (optional)
                </label>
                <input
                  id="specimen-notes"
                  type="text"
                  maxLength={120}
                  value={specimenNotes}
                  onChange={(e) => onChangeNotes(e.target.value)}
                  placeholder="e.g. Wobbles enthusiastically around toast crumbs"
                  className="mt-1.5 w-full rounded-md border border-[#14181F]/20 bg-white px-3.5 py-2.5 text-sm text-[#14181F] placeholder:text-[#525B68]/60 focus:border-[#0080FF] focus:outline-none"
                />
              </div>
            </div>

            {/* Shaft Style */}
            <div className="border-b border-[#14181F]/10 pb-6">
              <p className="text-xs font-semibold text-[#14181F]">Shaft geometry</p>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {SHAFT_OPTIONS.map((opt) => {
                  const active = config.shaft === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        update('shaft', opt.id);
                        setBurstKey((k) => k + 1);
                      }}
                      className={`h-10 cursor-pointer whitespace-nowrap rounded-md border px-2 text-xs font-medium transition-colors ${
                        active
                          ? 'border-[#0080FF] bg-[#0080FF] text-white'
                          : 'border-[#14181F]/15 bg-[#F8F7F4] text-[#14181F] hover:border-[#14181F]/40'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tip Ornament */}
            <div className="border-b border-[#14181F]/10 pb-6">
              <p className="text-xs font-semibold text-[#14181F]">Finial tip ornament</p>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {TIP_OPTIONS.map((opt) => {
                  const active = config.tip === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        update('tip', opt.id);
                        setBurstKey((k) => k + 1);
                      }}
                      className={`h-10 cursor-pointer whitespace-nowrap rounded-md border px-2 text-xs font-medium transition-colors ${
                        active
                          ? 'border-[#14181F] bg-[#14181F] text-white'
                          : 'border-[#14181F]/15 bg-[#F8F7F4] text-[#14181F] hover:border-[#14181F]/40'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Geometry Sliders */}
            <div className="grid grid-cols-1 gap-5 border-b border-[#14181F]/10 pb-6 sm:grid-cols-2">
              <SliderControl
                id="ctrl-height"
                label="Height"
                value={config.height}
                min={48}
                max={148}
                unit=" mm"
                onChange={(v) => update('height', v)}
              />
              <SliderControl
                id="ctrl-curl"
                label="Curl intensity"
                value={config.curl}
                min={0}
                max={100}
                unit="%"
                onChange={(v) => update('curl', v)}
              />
              <SliderControl
                id="ctrl-splay"
                label="Outward splay"
                value={config.splay}
                min={10}
                max={60}
                unit="°"
                onChange={(v) => update('splay', v)}
              />
              <SliderControl
                id="ctrl-asym"
                label="Asymmetry tilt"
                value={config.asymmetry}
                min={-35}
                max={35}
                unit="°"
                onChange={(v) => update('asymmetry', v)}
              />
              <div className="sm:col-span-2">
                <SliderControl
                  id="ctrl-stroke"
                  label="Filament thickness"
                  value={config.strokeWidth}
                  min={2}
                  max={7}
                  step={0.5}
                  unit=" px"
                  onChange={(v) => update('strokeWidth', v)}
                />
              </div>
            </div>

            {/* Colour selectors (Bug Ball stays strictly smooth matte #0080FF) */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold text-[#14181F]">Shaft ink</p>
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  {SHAFT_PALETTE.map((swatch) => {
                    const active = config.shaftColor.toLowerCase() === swatch.hex.toLowerCase();
                    return (
                      <button
                        key={swatch.hex}
                        type="button"
                        onClick={() => update('shaftColor', swatch.hex)}
                        title={swatch.name}
                        aria-label={`Shaft color ${swatch.name}`}
                        aria-pressed={active}
                        className={`h-8 w-8 cursor-pointer rounded-full border-2 transition-transform ${
                          active
                            ? 'scale-110 border-[#0080FF] ring-2 ring-[#0080FF]/25'
                            : 'border-[#14181F]/15 hover:scale-105'
                        }`}
                        style={{ backgroundColor: swatch.hex }}
                      />
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#14181F]">Tip finial ink</p>
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  {TIP_PALETTE.map((swatch) => {
                    const active = config.tipColor.toLowerCase() === swatch.hex.toLowerCase();
                    return (
                      <button
                        key={swatch.hex}
                        type="button"
                        onClick={() => update('tipColor', swatch.hex)}
                        title={swatch.name}
                        aria-label={`Tip color ${swatch.name}`}
                        aria-pressed={active}
                        className={`h-8 w-8 cursor-pointer rounded-full border-2 transition-transform ${
                          active
                            ? 'scale-110 border-[#14181F] ring-2 ring-[#14181F]/20'
                            : 'border-[#14181F]/15 hover:scale-105'
                        }`}
                        style={{ backgroundColor: swatch.hex }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            <p className="text-xs text-[#525B68]">
              Bug Ball finish is locked to smooth matte{' '}
              <span className="font-mono text-[#0080FF]">#0080FF</span> (faceless and limbless)
              per Ministry Bye-Law Article II.
            </p>
          </div>
        </div>

        {/* Saved Local Browser Registry */}
        <div className="mt-16 border-t border-[#14181F]/12 pt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-2xl font-semibold text-[#14181F]">
              Your Local Registry
            </h3>
            <p className="font-mono text-xs text-[#525B68]">
              Stored only in this browser <span aria-hidden="true">·</span>{' '}
              {savedSpecimens.length} saved
            </p>
          </div>

          {savedSpecimens.length === 0 ? (
            <p className="mt-4 rounded-lg border border-dashed border-[#14181F]/20 bg-[#F8F7F4] px-6 py-8 text-center text-sm text-[#525B68]">
              No specimens filed yet. Adjust the controls above and select{' '}
              <strong className="font-semibold text-[#14181F]">Save specimen</strong> to add
              your first design to the shelf.
            </p>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {savedSpecimens.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col rounded-lg border border-[#14181F]/12 bg-[#F8F7F4]"
                >
                  <div className="specimen-plate flex items-center justify-center border-b border-[#14181F]/10 p-4">
                    <BugBallSpecimen
                      config={item.config}
                      hoverAnimate={false}
                      className="h-[150px] w-full max-w-[180px]"
                      ariaLabel={`Saved specimen ${item.name}`}
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <p className="font-mono text-xs text-[#525B68]">
                        {item.filingNumber} <span aria-hidden="true">·</span> {item.createdAt}
                      </p>
                      <h4 className="font-display mt-1 text-base font-semibold text-[#14181F]">
                        {item.name}
                      </h4>
                      {item.notes && (
                        <p className="mt-1 text-xs leading-relaxed text-[#525B68]">
                          {item.notes}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#14181F]/10 pt-3">
                      <button
                        type="button"
                        onClick={() => onLoadSaved(item)}
                        className="inline-flex h-8 cursor-pointer items-center gap-1 rounded border border-[#14181F]/15 bg-white px-2.5 text-xs font-medium text-[#14181F] hover:border-[#0080FF] hover:text-[#0080FF]"
                      >
                        <Upload className="h-3 w-3" />
                        Load
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onOpenCertificate({
                            name: item.name,
                            notes: item.notes,
                            filingNumber: item.filingNumber,
                            config: item.config,
                          })
                        }
                        className="inline-flex h-8 cursor-pointer items-center gap-1 rounded border border-[#14181F]/15 bg-white px-2.5 text-xs font-medium text-[#14181F] hover:border-[#14181F]/50"
                      >
                        <Award className="h-3 w-3" />
                        Cert
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const svg = serializeSpecimenSvg(
                            item.config,
                            item.name,
                            item.filingNumber
                          );
                          triggerSvgDownload(svg, `bugapp-005-${item.filingNumber.toLowerCase()}.svg`);
                        }}
                        className="inline-flex h-8 cursor-pointer items-center gap-1 rounded border border-[#14181F]/15 bg-white px-2.5 text-xs font-medium text-[#14181F] hover:border-[#14181F]/50"
                      >
                        <Download className="h-3 w-3" />
                        SVG
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteSaved(item.id)}
                        aria-label={`Delete ${item.name}`}
                        className="ml-auto inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded border border-[#14181F]/15 bg-white text-[#525B68] hover:border-[#C2362B] hover:text-[#C2362B]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

interface SliderControlProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit: string;
  onChange: (value: number) => void;
}

function SliderControl({
  id,
  label,
  value,
  min,
  max,
  step = 1,
  unit,
  onChange,
}: SliderControlProps) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-xs">
        <label htmlFor={id} className="font-semibold text-[#14181F]">
          {label}
        </label>
        <span className="font-mono tabular-nums text-[#525B68]">
          {value}
          {unit}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="ministry-slider"
      />
    </div>
  );
}
