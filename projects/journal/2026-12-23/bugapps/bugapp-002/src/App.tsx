import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUp, Pause, Play, Volume2 } from 'lucide-react';
import { bandstandAudio } from './audio/bandstandAudio';
import { BandstandStage } from './components/BandstandStage';
import { BugBall } from './components/BugBall';
import { IronworkStudySvg, SheetMusicStudySvg } from './components/EditorialStudiesSvg';
import { SeriesIndex } from './components/SeriesIndex';
import {
  BEETLE_MUSICIANS,
  CONCERT_PIECES,
  SERIES_INFO,
  type ConcertPiece,
  type InstrumentId,
} from './data/bandstandData';

const ALL_VOICES: InstrumentId[] = BEETLE_MUSICIANS.map((m) => m.id);

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activePiece, setActivePiece] = useState<ConcertPiece>(CONCERT_PIECES[0]);
  const [bpm, setBpm] = useState(CONCERT_PIECES[0].defaultBpm);
  const [volume, setVolume] = useState(0.68);
  const [enabledVoices, setEnabledVoices] = useState<Set<InstrumentId>>(
    () => new Set(ALL_VOICES),
  );
  const [currentStep, setCurrentStep] = useState(0);
  const [pulsingVoices, setPulsingVoices] = useState<Set<InstrumentId>>(() => new Set());
  const [bugBallBounce, setBugBallBounce] = useState(false);
  const [tapMessage, setTapMessage] = useState<string | null>(null);

  const tapTimestampsRef = useRef<number[]>([]);
  const tapTimeoutRef = useRef<number | null>(null);
  const pulseTimeoutRef = useRef<number | null>(null);
  const bounceTimeoutRef = useRef<number | null>(null);

  // Sync Web Audio step callbacks for beat visual feedback
  useEffect(() => {
    bandstandAudio.setOnStep((step, activeVoices) => {
      setCurrentStep(step);
      setPulsingVoices(new Set(activeVoices));

      // Bounce the matte #0080FF Bug Ball cleanly on every quarter-note beat
      if (step % 2 === 0) {
        setBugBallBounce(false);
        requestAnimationFrame(() => {
          setBugBallBounce(true);
        });
        if (bounceTimeoutRef.current) {
          window.clearTimeout(bounceTimeoutRef.current);
        }
        bounceTimeoutRef.current = window.setTimeout(() => {
          setBugBallBounce(false);
        }, 320);
      }

      if (pulseTimeoutRef.current) {
        window.clearTimeout(pulseTimeoutRef.current);
      }
      pulseTimeoutRef.current = window.setTimeout(() => {
        setPulsingVoices(new Set());
      }, 240);
    });

    return () => {
      bandstandAudio.stop();
      if (tapTimeoutRef.current) window.clearTimeout(tapTimeoutRef.current);
      if (pulseTimeoutRef.current) window.clearTimeout(pulseTimeoutRef.current);
      if (bounceTimeoutRef.current) window.clearTimeout(bounceTimeoutRef.current);
    };
  }, []);

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      if (prev) {
        bandstandAudio.stop();
        setPulsingVoices(new Set());
        return false;
      }
      bandstandAudio.start(activePiece, bpm, enabledVoices, volume);
      return true;
    });
  }, [activePiece, bpm, enabledVoices, volume]);

  const handleSelectPiece = useCallback(
    (piece: ConcertPiece, autoPlay = false) => {
      setActivePiece(piece);
      setBpm(piece.defaultBpm);
      setCurrentStep(0);
      bandstandAudio.setPiece(piece);
      bandstandAudio.setBpm(piece.defaultBpm);
      if (autoPlay && !isPlaying) {
        setIsPlaying(true);
        bandstandAudio.start(piece, piece.defaultBpm, enabledVoices, volume);
      }
    },
    [enabledVoices, isPlaying, volume],
  );

  const handleChangeBpm = useCallback((nextBpm: number) => {
    setBpm(nextBpm);
    bandstandAudio.setBpm(nextBpm);
  }, []);

  const handleChangeVolume = useCallback((nextVol: number) => {
    setVolume(nextVol);
    bandstandAudio.setVolume(nextVol);
  }, []);

  const handleToggleVoice = useCallback(
    (id: InstrumentId) => {
      setEnabledVoices((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
        } else {
          next.add(id);
          if (!isPlaying) {
            bandstandAudio.previewInstrument(id);
          }
        }
        bandstandAudio.setEnabledVoices(next);
        return next;
      });
    },
    [isPlaying],
  );

  const handleSetAllVoices = useCallback(() => {
    const next = new Set(ALL_VOICES);
    setEnabledVoices(next);
    bandstandAudio.setEnabledVoices(next);
  }, []);

  const handleSoloLead = useCallback(() => {
    const next = new Set<InstrumentId>(['fiddle']);
    setEnabledVoices(next);
    bandstandAudio.setEnabledVoices(next);
    if (!isPlaying) {
      bandstandAudio.previewInstrument('fiddle');
    }
  }, [isPlaying]);

  const handleClearVoices = useCallback(() => {
    const next = new Set<InstrumentId>();
    setEnabledVoices(next);
    bandstandAudio.setEnabledVoices(next);
  }, []);

  const handleTapBugBall = useCallback(() => {
    bandstandAudio.playBugBallChime();
    setBugBallBounce(false);
    requestAnimationFrame(() => setBugBallBounce(true));

    const now = performance.now();
    const recent = tapTimestampsRef.current.filter((t) => now - t < 2400);
    recent.push(now);
    tapTimestampsRef.current = recent;

    if (recent.length >= 2) {
      const intervals: number[] = [];
      for (let i = 1; i < recent.length; i++) {
        intervals.push(recent[i] - recent[i - 1]);
      }
      const avgMs = intervals.reduce((acc, v) => acc + v, 0) / intervals.length;
      const estimated = Math.max(70, Math.min(150, Math.round(60000 / avgMs)));
      setBpm(estimated);
      bandstandAudio.setBpm(estimated);
      setTapMessage(`${estimated} BPM`);
    } else {
      setTapMessage('Chime');
    }

    if (tapTimeoutRef.current) window.clearTimeout(tapTimeoutRef.current);
    tapTimeoutRef.current = window.setTimeout(() => {
      setTapMessage(null);
      setBugBallBounce(false);
    }, 1100);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F9F7F2] text-[#172A24] flex flex-col">
      {/* Top Bar Contract: strictly 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-[#F9F7F2]/95 backdrop-blur-sm border-b border-[#DDD6C7]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single wordmark */}
          <a
            href="#bandstand"
            className="font-mono text-base font-semibold tracking-tight text-[#172A24] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0080FF] rounded"
          >
            {SERIES_INFO.appName}
          </a>

          {/* Zone 2: 4 concise single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#45544E]"
          >
            <a
              href="#bandstand"
              className="hover:text-[#172A24] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Bandstand
            </a>
            <a
              href="#ensemble"
              className="hover:text-[#172A24] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Ensemble
            </a>
            <a
              href="#program"
              className="hover:text-[#172A24] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Program
            </a>
            <a
              href="#series"
              className="hover:text-[#172A24] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Series
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleTogglePlay}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#172A24] text-[#F9F7F2] text-xs font-semibold hover:bg-[#233E35] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0080FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F7F2]"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  Pause Concert
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  Play Concert
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero & Central Interactive Beetle Bandstand */}
        <section id="bandstand" className="scroll-mt-20 pt-10 pb-16 sm:pt-14 sm:pb-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
            {/* Editorial Marquee Header */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#DDD6C7] pb-7">
              <div className="space-y-3 max-w-2xl">
                <p className="text-xs font-mono tracking-wider text-[#45544E]">
                  {SERIES_INFO.appName}
                  <span className="mx-2" aria-hidden="true">·</span>
                  Release 002 of 1,000
                  <span className="mx-2" aria-hidden="true">·</span>
                  Series 000–999
                </p>
                <h1 className="font-serif text-[clamp(2.4rem,5vw,3.9rem)] font-semibold text-[#172A24] leading-[1.06] tracking-tight">
                  The Beetle Bandstand
                </h1>
                <p className="text-base sm:text-lg text-[#45544E] leading-relaxed max-w-xl">
                  An open-air botanical park pavilion where six beetle musicians play live meadow
                  arrangements directly in your browser.
                </p>
              </div>

              {/* Prominent exact required slogan paired with the smooth matte #0080FF Bug Ball */}
              <div className="flex items-center gap-4 shrink-0 lg:text-right">
                <BugBall
                  size={44}
                  showShadow={true}
                  bounce={bugBallBounce}
                  onClick={handleTapBugBall}
                  ariaLabel="Bug Ball — smooth matte blue ball"
                />
                <div>
                  <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#0055B3] tracking-tight leading-tight">
                    {SERIES_INFO.exactSlogan}
                  </p>
                  <p className="text-xs text-[#45544E] mt-1">
                    No accounts · No tracking · No fees
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Outdoor Bandstand Stage */}
            <BandstandStage
              isPlaying={isPlaying}
              onTogglePlay={handleTogglePlay}
              activePiece={activePiece}
              onSelectPiece={(p) => handleSelectPiece(p, false)}
              bpm={bpm}
              onChangeBpm={handleChangeBpm}
              volume={volume}
              onChangeVolume={handleChangeVolume}
              enabledVoices={enabledVoices}
              onToggleVoice={handleToggleVoice}
              onSetAllVoices={handleSetAllVoices}
              onSoloLead={handleSoloLead}
              onClearVoices={handleClearVoices}
              currentStep={currentStep}
              pulsingVoices={pulsingVoices}
              bugBallBounce={bugBallBounce}
              onTapBugBall={handleTapBugBall}
              tapMessage={tapMessage}
            />

            {/* Quiet Operational Utility Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-2 text-sm border-b border-[#DDD6C7] pb-8">
              <div>
                <p className="text-xs text-[#45544E]">Catalog Entry</p>
                <p className="font-mono font-semibold text-[#172A24] tabular-nums mt-0.5">
                  BUGAPP-002
                </p>
              </div>
              <div>
                <p className="text-xs text-[#45544E]">Series Position</p>
                <p className="font-mono font-semibold text-[#172A24] tabular-nums mt-0.5">
                  002 of 000–999
                </p>
              </div>
              <div>
                <p className="text-xs text-[#45544E]">Admission</p>
                <p className="font-semibold text-[#172A24] mt-0.5">
                  {SERIES_INFO.exactSlogan}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#45544E]">Audio Engine</p>
                <p className="font-semibold text-[#172A24] mt-0.5">
                  Local Web Audio
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Ensemble Section: The Six Beetle Musicians */}
        <section id="ensemble" className="scroll-mt-24 py-14 sm:py-18">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-mono tracking-wider text-[#45544E]">
                  Pavilion Ensemble · Six Acoustic Parts
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#172A24] tracking-tight">
                  Meet the Bandstand Musicians
                </h2>
              </div>
              <p className="text-sm text-[#45544E] max-w-sm">
                Toggle any chair below to arrange your own duet, brass section, or full evening concert.
              </p>
            </div>

            {/* Clean hairline-divided grid without nested card clutter */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#DDD6C7]">
              {BEETLE_MUSICIANS.map((musician) => {
                const isOn = enabledVoices.has(musician.id);
                return (
                  <div
                    key={musician.id}
                    className={`p-6 sm:p-7 border-r border-b border-[#DDD6C7] flex flex-col justify-between gap-5 transition-colors ${
                      isOn ? 'bg-[#F9F7F2]' : 'bg-[#F0ECE3]/65'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-mono text-[#45544E] tabular-nums">
                            Chair 0{musician.order} · {musician.section}
                          </p>
                          <h3 className="font-serif text-xl font-semibold text-[#172A24] mt-1">
                            {musician.stageName}
                          </h3>
                          <p className="text-xs text-[#45544E] mt-0.5">
                            {musician.instrument} · {musician.species}
                          </p>
                        </div>
                        <span
                          aria-hidden="true"
                          className="w-4 h-4 rounded-full shrink-0 mt-1 border border-[#172A24]/20"
                          style={{ backgroundColor: musician.shellColor }}
                        />
                      </div>
                      <p className="text-sm text-[#45544E] leading-relaxed">{musician.bio}</p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#DDD6C7]/70">
                      <button
                        type="button"
                        onClick={() => bandstandAudio.previewInstrument(musician.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#45544E] hover:text-[#172A24] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0080FF] rounded"
                      >
                        <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Hear note
                      </button>

                      <button
                        type="button"
                        onClick={() => handleToggleVoice(musician.id)}
                        aria-pressed={isOn}
                        className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0080FF] ${
                          isOn
                            ? 'bg-[#172A24] text-[#F9F7F2] hover:bg-[#233E35]'
                            : 'bg-[#E5E0D5] text-[#45544E] hover:text-[#172A24]'
                        }`}
                      >
                        {isOn ? 'Playing' : 'Resting'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Program Playbill & Architectural Notes */}
        <section id="program" className="scroll-mt-24 py-16 sm:py-20 border-t border-[#DDD6C7] bg-[#F0ECE3]/50">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left: Evening Playbill */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <p className="text-xs font-mono tracking-wider text-[#45544E]">
                    Evening Playbill · Four Original Arrangements
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#172A24] tracking-tight">
                    Concert Program
                  </h2>
                </div>

                <div className="divide-y divide-[#DDD6C7] border-t border-b border-[#DDD6C7]">
                  {CONCERT_PIECES.map((piece) => {
                    const selected = piece.id === activePiece.id;
                    return (
                      <div
                        key={piece.id}
                        className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1 max-w-lg">
                          <div className="flex items-baseline gap-3">
                            <span className="font-mono text-xs text-[#45544E] tabular-nums">
                              {piece.number}
                            </span>
                            <h3 className="font-serif text-xl font-semibold text-[#172A24]">
                              {piece.title}
                            </h3>
                            <span className="text-xs font-mono text-[#45544E] tabular-nums">
                              {piece.meter} · {piece.keyLabel} · {piece.defaultBpm} BPM
                            </span>
                          </div>
                          <p className="text-sm text-[#45544E] leading-relaxed pl-7">
                            {piece.description}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            if (selected && isPlaying) {
                              handleTogglePlay();
                            } else if (selected && !isPlaying) {
                              handleTogglePlay();
                            } else {
                              handleSelectPiece(piece, true);
                            }
                          }}
                          className={`self-start sm:self-center inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0080FF] ${
                            selected && isPlaying
                              ? 'bg-[#0080FF] text-[#04100D]'
                              : 'bg-[#172A24] text-[#F9F7F2] hover:bg-[#233E35]'
                          }`}
                        >
                          {selected && isPlaying ? (
                            <>
                              <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                              Pause
                            </>
                          ) : (
                            <>
                              <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                              Play
                            </>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Curatorial Bug Ball Specification Note */}
                <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center gap-5">
                  <BugBall
                    size={56}
                    showShadow={true}
                    bounce={false}
                    onClick={handleTapBugBall}
                    ariaLabel="Smooth matte #0080FF Bug Ball specimen"
                  />
                  <div className="space-y-1">
                    <h3 className="font-serif text-lg font-semibold text-[#172A24]">
                      About the Bug Ball
                    </h3>
                    <p className="text-sm text-[#45544E] leading-relaxed max-w-xl">
                      Placed at the center step of the pavilion, the Bug Ball is strictly a smooth
                      matte sphere in exact color{' '}
                      <span className="font-mono text-[#0055B3] font-medium">#0080FF</span> — completely
                      faceless and limbless. Click it anytime to ring a soft C5 chime and tap your own
                      bandstand tempo.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right: Inline SVG Archival Studies */}
              <div className="lg:col-span-5 space-y-6">
                <figure className="space-y-2">
                  <div className="aspect-[4/3] w-full rounded-lg overflow-hidden bg-[#E5E0D5] border border-[#DDD6C7]">
                    <SheetMusicStudySvg />
                  </div>
                  <figcaption className="text-xs font-serif italic text-[#45544E]">
                    Fig. 1 — Cotton folio score notes, brass tuning fork, and pressed meadow fern.
                  </figcaption>
                </figure>

                <figure className="space-y-2">
                  <div className="aspect-[4/3] w-full rounded-lg overflow-hidden bg-[#E5E0D5] border border-[#DDD6C7]">
                    <IronworkStudySvg />
                  </div>
                  <figcaption className="text-xs font-serif italic text-[#45544E]">
                    Fig. 2 — Verdigris wrought-iron balustrade and timber eave acoustics study.
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Series Catalog Locator (000–999) */}
        <SeriesIndex />
      </main>

      {/* Quiet Archival Footer */}
      <footer className="border-t border-[#DDD6C7] bg-[#F0ECE3]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="font-mono text-sm font-semibold text-[#172A24]">
              {SERIES_INFO.appName} — {SERIES_INFO.motifTitle}
            </p>
            <p className="text-xs text-[#45544E]">
              Release 002 of 1,000 (Series 000–999)
              <span className="mx-2" aria-hidden="true">·</span>
              <span className="font-semibold text-[#0055B3]">{SERIES_INFO.exactSlogan}</span>
            </p>
            <p className="text-xs text-[#45544E]">
              Zero tracking · Zero analytics · No accounts · No payments
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#172A24] hover:text-[#0055B3] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0080FF] rounded"
          >
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            Back to Bandstand
          </button>
        </div>
      </footer>
    </div>
  );
}
