import React, { useMemo, useState } from 'react';
import { Check, Plus } from 'lucide-react';
import type { Gadget } from '../data/bugappData';
import { GadgetSchematicSvg } from './BugBallVisuals';

interface GadgetsSectionProps {
  gadgets: Gadget[];
  equippedGadgetIds: string[];
  onToggleEquip: (gadgetId: string) => void;
}

type DetailTab = 'overview' | 'notes' | 'deployment';

export const GadgetsSection: React.FC<GadgetsSectionProps> = ({
  gadgets,
  equippedGadgetIds,
  onToggleEquip,
}) => {
  const [selectedGadgetId, setSelectedGadgetId] = useState<string>(gadgets[0].id);
  const [detailTab, setDetailTab] = useState<DetailTab>('overview');

  const selectedGadget = useMemo(
    () => gadgets.find((g) => g.id === selectedGadgetId) ?? gadgets[0],
    [gadgets, selectedGadgetId]
  );

  return (
    <section id="gadgets" className="py-20 md:py-24 border-t border-white/10">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-mono text-brass mb-2">
              02. Q-Branch Blueprints · {equippedGadgetIds.length} of 3 equipped
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-ink-100 tracking-tight text-balance">
              Standard Issue Gadgets
            </h2>
            <p className="mt-2.5 text-sm md:text-base text-ink-300 max-w-xl leading-relaxed">
              Engineered specifically around a smooth matte #0080FF sphere with zero eyes, zero mouth, zero arms, and zero legs. Select any blueprint to inspect its notes or add up to three to your local kit.
            </p>
          </div>

          <p className="text-xs font-mono text-ink-400">
            Kit Status: Always Free · Zero Checkout
          </p>
        </div>

        {/* Asymmetric bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gadgets.map((gadget) => {
            const isSelected = gadget.id === selectedGadget.id;
            const isEquipped = equippedGadgetIds.includes(gadget.id);
            const atLimit = equippedGadgetIds.length >= 3 && !isEquipped;

            return (
              <div
                key={gadget.id}
                onClick={() => {
                  setSelectedGadgetId(gadget.id);
                  setDetailTab('overview');
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedGadgetId(gadget.id);
                    setDetailTab('overview');
                  }
                }}
                className={`flex flex-col rounded-xl p-5 border transition-colors text-left cursor-pointer ${
                  gadget.colSpan === 'wide' ? 'lg:col-span-2' : ''
                } ${
                  isSelected
                    ? 'bg-noir-850 border-bugball/70'
                    : 'bg-noir-900 border-white/10 hover:border-white/25'
                }`}
              >
                <div className="h-[148px] w-full">
                  <GadgetSchematicSvg type={gadget.schematicType} />
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 text-xs font-mono text-ink-400">
                  <span>
                    {gadget.code} · {gadget.role}
                  </span>
                  {isEquipped && <span className="text-brass-soft">Equipped</span>}
                </div>

                <h3 className="mt-1.5 font-serif text-xl font-semibold text-ink-100">
                  {gadget.name}
                </h3>
                <p className="mt-1.5 text-sm text-ink-300 leading-relaxed flex-1">
                  {gadget.summary}
                </p>

                <div className="mt-4 pt-3.5 border-t border-white/8 flex items-center justify-between gap-4">
                  <span className="text-xs text-ink-400 font-mono">
                    {isSelected ? 'Viewing specs below' : 'Select blueprint'}
                  </span>

                  <button
                    type="button"
                    disabled={atLimit}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleEquip(gadget.id);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                      isEquipped
                        ? 'bg-bugball text-[#07111f]'
                        : 'border border-white/15 text-ink-100 hover:bg-white/5'
                    }`}
                  >
                    {isEquipped ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        Remove
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        Equip
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected gadget technical inspection sheet */}
        <div className="mt-8 rounded-xl bg-noir-900 border border-white/10 p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-white/10">
            <div>
              <p className="text-xs font-mono text-brass">
                Specification Sheet · {selectedGadget.code} · {selectedGadget.role}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-ink-100">
                {selectedGadget.name}
              </h3>
            </div>

            <div className="flex items-center gap-1 p-1 rounded-lg bg-noir-950 border border-white/10 self-start">
              {(
                [
                  { id: 'overview', label: 'Overview' },
                  { id: 'notes', label: 'Field Notes' },
                  { id: 'deployment', label: 'Deployment' },
                ] as Array<{ id: DetailTab; label: string }>
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setDetailTab(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    detailTab === tab.id
                      ? 'bg-white/12 text-ink-100'
                      : 'text-ink-400 hover:text-ink-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 text-sm md:text-base text-ink-200 leading-relaxed max-w-[65ch]">
              {detailTab === 'overview' && <p>{selectedGadget.description}</p>}
              {detailTab === 'notes' && <p>{selectedGadget.fieldNotes}</p>}
              {detailTab === 'deployment' && <p>{selectedGadget.deployment}</p>}
            </div>

            <dl className="lg:col-span-5 grid grid-cols-2 gap-x-6 gap-y-4">
              {selectedGadget.specs.map((spec) => (
                <div key={spec.label} className="pb-3 border-b border-white/8">
                  <dt className="text-xs text-ink-400">{spec.label}</dt>
                  <dd className="mt-1 text-sm font-mono text-ink-100 tabular-nums">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};
