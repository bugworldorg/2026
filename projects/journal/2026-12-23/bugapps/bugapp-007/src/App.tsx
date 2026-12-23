/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { DOSSIERS, GADGETS, MISSIONS } from './data/bugappData';
import {
  GunbarrelHeroStage,
  MatteBugBall,
  type LightingAngle,
  type ReticleMode,
} from './components/BugBallVisuals';
import { MissionsSection } from './components/MissionsSection';
import { GadgetsSection } from './components/GadgetsSection';
import { DossiersSection } from './components/DossiersSection';
import { SeriesExplorer } from './components/SeriesExplorer';

const STORAGE_KEY = 'bugapp_007_local_state_v1';

interface LocalState {
  completedMissionIds: string[];
  checkedObjectives: Record<string, boolean>;
  equippedGadgetIds: string[];
}

const DEFAULT_STATE: LocalState = {
  completedMissionIds: [],
  checkedObjectives: {},
  equippedGadgetIds: ['chassis-mk7', 'matte-shield'],
};

function loadLocalState(): LocalState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<LocalState>;
    return {
      completedMissionIds: Array.isArray(parsed.completedMissionIds)
        ? parsed.completedMissionIds
        : DEFAULT_STATE.completedMissionIds,
      checkedObjectives:
        parsed.checkedObjectives && typeof parsed.checkedObjectives === 'object'
          ? parsed.checkedObjectives
          : DEFAULT_STATE.checkedObjectives,
      equippedGadgetIds: Array.isArray(parsed.equippedGadgetIds)
        ? parsed.equippedGadgetIds.slice(0, 3)
        : DEFAULT_STATE.equippedGadgetIds,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

const NAV_LINKS = [
  { href: '#overview', label: 'Overview' },
  { href: '#missions', label: 'Missions' },
  { href: '#gadgets', label: 'Gadgets' },
  { href: '#dossiers', label: 'Dossiers' },
  { href: '#series', label: 'Series' },
];

export default function App() {
  const [localState, setLocalState] = useState<LocalState>(loadLocalState);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hero stage interactive inspection controls
  const [apertureOpen, setApertureOpen] = useState(true);
  const [lighting, setLighting] = useState<LightingAngle>('overhead');
  const [reticle, setReticle] = useState<ReticleMode>('crosshair');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(localState));
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, [localState]);

  const handleToggleMissionComplete = (missionId: string) => {
    setLocalState((prev) => {
      const exists = prev.completedMissionIds.includes(missionId);
      return {
        ...prev,
        completedMissionIds: exists
          ? prev.completedMissionIds.filter((id) => id !== missionId)
          : [...prev.completedMissionIds, missionId],
      };
    });
  };

  const handleToggleObjective = (objectiveId: string) => {
    setLocalState((prev) => ({
      ...prev,
      checkedObjectives: {
        ...prev.checkedObjectives,
        [objectiveId]: !prev.checkedObjectives[objectiveId],
      },
    }));
  };

  const handleResetProgress = () => {
    setLocalState((prev) => ({
      ...prev,
      completedMissionIds: [],
      checkedObjectives: {},
    }));
  };

  const handleToggleEquip = (gadgetId: string) => {
    setLocalState((prev) => {
      const exists = prev.equippedGadgetIds.includes(gadgetId);
      if (exists) {
        return {
          ...prev,
          equippedGadgetIds: prev.equippedGadgetIds.filter((id) => id !== gadgetId),
        };
      }
      if (prev.equippedGadgetIds.length >= 3) {
        return prev;
      }
      return {
        ...prev,
        equippedGadgetIds: [...prev.equippedGadgetIds, gadgetId],
      };
    });
  };

  const scrollToSection = (selector: string) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-noir-950 text-ink-100 flex flex-col">
      {/* Top Bar Contract: exactly 3 zones (wordmark | 5 nav links | 1 primary action) */}
      <header className="sticky top-0 z-40 bg-noir-950/92 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[1160px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#overview"
            className="font-mono text-base font-semibold tracking-wider text-ink-100 whitespace-nowrap shrink-0 hover:text-brass-soft transition-colors"
          >
            BUGAPP-007
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-ink-300" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-ink-100 transition-colors whitespace-nowrap shrink-0 py-1 hover:underline underline-offset-4 decoration-brass/70"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('#dossiers')}
              className="hidden sm:inline-flex items-center px-4 py-2 text-xs font-semibold rounded-lg bg-bugball text-[#07111f] hover:brightness-110 transition whitespace-nowrap shrink-0 cursor-pointer"
            >
              Read Dossiers
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden p-2 rounded-lg text-ink-200 hover:bg-white/5 transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            className="md:hidden border-t border-white/10 bg-noir-950 px-6 py-4 flex flex-col gap-3"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-sm font-medium text-ink-200 hover:text-ink-100"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => scrollToSection('#dossiers')}
              className="mt-2 self-start px-4 py-2 text-xs font-semibold rounded-lg bg-bugball text-[#07111f] cursor-pointer"
            >
              Read Dossiers
            </button>
          </nav>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section id="overview" className="py-14 md:py-20 lg:py-24">
          <div className="max-w-[1160px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left Editorial Copy */}
              <div className="lg:col-span-6">
                <p className="text-xs font-mono text-brass tabular-nums">
                  BUGAPP-007 · Series 000–999 · Release 007 of 1,000
                </p>

                <h1 className="mt-4 font-serif text-[clamp(2.65rem,5vw,4.25rem)] font-semibold leading-[1.06] tracking-tight text-ink-100 text-balance">
                  Licence to Crawl
                </h1>

                <div className="mt-6 py-4 border-y border-white/15">
                  <p className="font-serif text-2xl sm:text-3xl font-semibold text-brass-soft tracking-tight">
                    Bugs are free !!!
                  </p>
                </div>

                <p className="mt-6 text-base text-ink-300 leading-relaxed max-w-[54ch]">
                  Meet <strong className="font-semibold text-ink-100">BUGAPP-007</strong> — a playful spy-agent field archive starring a smooth, matte blue Bug Ball (<span className="font-mono text-ink-200">#0080FF</span>), completely faceless and limbless, with zero billing, zero sign-in, and zero tracking.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => scrollToSection('#missions')}
                    className="px-6 py-3 text-sm font-semibold rounded-lg bg-bugball text-[#07111f] hover:brightness-110 transition whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Explore Missions
                  </button>

                  <a
                    href="#series"
                    className="text-sm font-medium text-ink-200 hover:text-ink-100 underline underline-offset-4 decoration-white/30 hover:decoration-brass transition-colors whitespace-nowrap shrink-0"
                  >
                    View Series 000–999
                  </a>
                </div>
              </div>

              {/* Right Interactive Gunbarrel Aperture & Matte Bug Ball Showcase */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl bg-noir-900 border border-white/10 p-5 sm:p-7">
                  <GunbarrelHeroStage
                    apertureOpen={apertureOpen}
                    lighting={lighting}
                    reticle={reticle}
                  />

                  <div className="mt-5 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-noir-950 border border-white/10">
                      <button
                        type="button"
                        onClick={() => setApertureOpen((v) => !v)}
                        className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                          apertureOpen ? 'bg-white/12 text-ink-100' : 'text-ink-400 hover:text-ink-100'
                        }`}
                      >
                        {apertureOpen ? 'Close Aperture' : 'Open Aperture'}
                      </button>

                      <span className="h-3.5 w-px bg-white/12 mx-0.5" aria-hidden="true" />

                      {(['overhead', 'side', 'rim'] as LightingAngle[]).map((angle) => (
                        <button
                          key={angle}
                          type="button"
                          onClick={() => setLighting(angle)}
                          className={`px-2.5 py-1 text-xs font-medium rounded capitalize transition-colors cursor-pointer whitespace-nowrap ${
                            lighting === angle ? 'bg-bugball text-[#07111f]' : 'text-ink-400 hover:text-ink-100'
                          }`}
                        >
                          {angle}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-1 p-1 rounded-lg bg-noir-950 border border-white/10 self-start sm:self-auto">
                      {(['clean', 'crosshair', 'grid'] as ReticleMode[]).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setReticle(mode)}
                          className={`px-2.5 py-1 text-xs font-medium rounded capitalize transition-colors cursor-pointer whitespace-nowrap ${
                            reticle === mode ? 'bg-white/12 text-ink-100' : 'text-ink-400 hover:text-ink-100'
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>

                  <p className="mt-3 text-xs font-serif italic text-ink-400 text-center">
                    Fig. 007 — Standard Issue Bug Ball · Smooth matte #0080FF · Faceless and limbless
                  </p>
                </div>
              </div>
            </div>

            {/* Full-width 4-column key facts row */}
            <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-8">
              <div>
                <p className="font-mono text-2xl md:text-3xl font-semibold text-ink-100 tabular-nums">
                  007 / 1,000
                </p>
                <p className="mt-1 text-xs text-ink-400">
                  Eighth release in series 000–999
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl md:text-3xl font-semibold text-ink-100 tabular-nums">
                  006 — 008
                </p>
                <p className="mt-1 text-xs text-ink-400">
                  Immediate neighboring slots
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl md:text-3xl font-semibold text-ink-100 flex items-center gap-2.5 tabular-nums">
                  <span className="inline-block w-4 h-4 rounded-full bg-bugball shrink-0" aria-hidden="true" />
                  #0080FF
                </p>
                <p className="mt-1 text-xs text-ink-400">
                  Smooth matte, faceless &amp; limbless
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl md:text-3xl font-semibold text-brass-soft">
                  Free
                </p>
                <p className="mt-1 text-xs text-ink-400">
                  No sign-in, tracking, or payment
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Missions Board */}
        <MissionsSection
          missions={MISSIONS}
          completedMissionIds={localState.completedMissionIds}
          checkedObjectives={localState.checkedObjectives}
          onToggleMissionComplete={handleToggleMissionComplete}
          onToggleObjective={handleToggleObjective}
          onResetProgress={handleResetProgress}
        />

        {/* Q-Branch Gadgets */}
        <GadgetsSection
          gadgets={GADGETS}
          equippedGadgetIds={localState.equippedGadgetIds}
          onToggleEquip={handleToggleEquip}
        />

        {/* Classified Dossiers */}
        <DossiersSection dossiers={DOSSIERS} />

        {/* Series 000–999 Locator */}
        <SeriesExplorer />

        {/* Closing Statement Band */}
        <section className="py-20 border-t border-white/10 bg-noir-900/55">
          <div className="max-w-[1160px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="max-w-xl text-center md:text-left">
              <p className="text-xs font-mono text-brass tabular-nums">
                BUGAPP-007 · Licence to Crawl · Series 000–999
              </p>
              <h2 className="mt-3 font-serif text-3xl md:text-5xl font-semibold text-ink-100 tracking-tight">
                Bugs are free !!!
              </h2>
              <p className="mt-4 text-sm md:text-base text-ink-300 leading-relaxed">
                Built purely with CSS and inline SVG code. No raster images, no analytics, no accounts, and nothing to pay for — just release 007 ready whenever you feel like crawling.
              </p>
              <div className="mt-7 flex flex-wrap justify-center md:justify-start gap-4">
                <a
                  href="#overview"
                  className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-bugball text-[#07111f] hover:brightness-110 transition whitespace-nowrap"
                >
                  Back to Top
                </a>
                <a
                  href="#dossiers"
                  className="px-5 py-2.5 text-sm font-medium rounded-lg border border-white/15 text-ink-100 hover:bg-white/5 transition whitespace-nowrap"
                >
                  Open Archive
                </a>
              </div>
            </div>

            <div className="shrink-0">
              <MatteBugBall size={184} lighting={lighting} />
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-white/10 bg-noir-950">
        <div className="max-w-[1160px] mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-400">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
            <span className="font-mono font-semibold text-ink-200">BUGAPP-007</span>
            <span aria-hidden="true">·</span>
            <span>Licence to Crawl</span>
            <span aria-hidden="true">·</span>
            <span className="text-brass-soft font-medium">Bugs are free !!!</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            <span className="font-mono tabular-nums">Release 007 of 000–999</span>
            <span aria-hidden="true">·</span>
            <span>CSS &amp; SVG Only</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
