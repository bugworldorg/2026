import React from 'react';
import { Pause, Play, Volume2, RotateCcw } from 'lucide-react';
import {
  BEETLE_MUSICIANS,
  CONCERT_PIECES,
  type ConcertPiece,
  type InstrumentId,
} from '../data/bandstandData';
import { BeetleMusicianSprite } from './BeetleMusicianSprite';
import { BugBall } from './BugBall';
import { PavilionBackdropSvg } from './PavilionBackdropSvg';

interface BandstandStageProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
  activePiece: ConcertPiece;
  onSelectPiece: (piece: ConcertPiece) => void;
  bpm: number;
  onChangeBpm: (bpm: number) => void;
  volume: number;
  onChangeVolume: (vol: number) => void;
  enabledVoices: Set<InstrumentId>;
  onToggleVoice: (id: InstrumentId) => void;
  onSetAllVoices: () => void;
  onSoloLead: () => void;
  onClearVoices: () => void;
  currentStep: number;
  pulsingVoices: Set<InstrumentId>;
  bugBallBounce: boolean;
  onTapBugBall: () => void;
  tapMessage: string | null;
}

export const BandstandStage: React.FC<BandstandStageProps> = ({
  isPlaying,
  onTogglePlay,
  activePiece,
  onSelectPiece,
  bpm,
  onChangeBpm,
  volume,
  onChangeVolume,
  enabledVoices,
  onToggleVoice,
  onSetAllVoices,
  onSoloLead,
  onClearVoices,
  currentStep,
  pulsingVoices,
  bugBallBounce,
  onTapBugBall,
  tapMessage,
}) => {
  const activeCount = enabledVoices.size;
  const steps = Array.from({ length: activePiece.totalSteps }, (_, i) => i);

  // Stage placement aligned cleanly across the inline SVG pavilion deck
  const stageCoords: Record<InstrumentId, { left: string; top: string }> = {
    brass: { left: '33.5%', top: '57.5%' },
    drum: { left: '41%', top: '57.5%' },
    fiddle: { left: '47%', top: '56.5%' },
    reed: { left: '53.5%', top: '56.5%' },
    flute: { left: '60%', top: '57.5%' },
    chime: { left: '66.5%', top: '57.5%' },
  };

  return (
    <div className="border border-[#DDD6C7] bg-[#F9F7F2] rounded-xl overflow-hidden shadow-[0_8px_32px_rgba(23,42,36,0.06)]">
      {/* Main Outdoor Bandstand Pavilion Viewport (Pure inline SVG) */}
      <div className="relative w-full aspect-[16/9] bg-[#E8E4D3] overflow-hidden">
        <PavilionBackdropSvg isPlaying={isPlaying} />

        {/* Interactive Beetle Musicians positioned on the pavilion floor */}
        {BEETLE_MUSICIANS.map((musician) => {
          const coords = stageCoords[musician.id];
          return (
            <div
              key={musician.id}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-10 scale-[0.58] sm:scale-[0.78] md:scale-[0.9] lg:scale-100 transition-transform"
              style={{ left: coords.left, top: coords.top }}
            >
              <BeetleMusicianSprite
                musician={musician}
                enabled={enabledVoices.has(musician.id)}
                isPulsing={isPlaying && pulsingVoices.has(musician.id)}
                onToggle={() => onToggleVoice(musician.id)}
                size={54}
              />
            </div>
          );
        })}

        {/* Smooth matte #0080FF Bug Ball — completely faceless and limbless — on center front walkway */}
        <div
          className="absolute -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center"
          style={{ left: '50%', top: '78.5%' }}
        >
          <BugBall
            size={48}
            showShadow={true}
            bounce={bugBallBounce}
            onClick={onTapBugBall}
            ariaLabel="Tap the Bug Ball to chime and set tempo"
            className="scale-75 sm:scale-90 lg:scale-100"
          />
          {tapMessage && (
            <span className="mt-1 px-2 py-0.5 rounded bg-[#172A24] text-[#F9F7F2] text-xs font-mono tabular-nums whitespace-nowrap shadow-sm">
              {tapMessage}
            </span>
          )}
        </div>

        {/* Quiet bottom caption strip with strong measured scrim */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#172A24]/70 via-[#172A24]/25 to-transparent flex items-end justify-between px-4 sm:px-6 pb-3">
          <p className="text-xs sm:text-sm text-[#F9F7F2] font-medium tracking-wide">
            Click beetles to play or rest · Tap the Bug Ball to set tempo
          </p>
          <p className="hidden sm:block text-xs text-[#F9F7F2]/90 font-mono tabular-nums">
            {activeCount} of {BEETLE_MUSICIANS.length} musicians active
          </p>
        </div>
      </div>

      {/* Unified Conductor Console below the pavilion */}
      <div className="bg-[#F0ECE3] border-t border-[#DDD6C7] px-5 py-5 sm:px-6 sm:py-6 space-y-5">
        {/* Top Row: Play button, Piece selector, Quick actions */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onTogglePlay}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#172A24] text-[#F9F7F2] text-sm font-semibold hover:bg-[#233E35] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0080FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F0ECE3]"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
                  Pause Concert
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                  Play Concert
                </>
              )}
            </button>

            <div className="flex items-center gap-1 p-1 bg-[#E5E0D5] rounded-lg overflow-x-auto max-w-full">
              {CONCERT_PIECES.map((piece) => {
                const isActive = piece.id === activePiece.id;
                return (
                  <button
                    key={piece.id}
                    type="button"
                    onClick={() => onSelectPiece(piece)}
                    className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0080FF] ${
                      isActive
                        ? 'bg-[#F9F7F2] text-[#172A24] shadow-sm'
                        : 'text-[#45544E] hover:text-[#172A24]'
                    }`}
                  >
                    {piece.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium text-[#45544E]">
            <button
              type="button"
              onClick={onSetAllVoices}
              className="hover:text-[#172A24] underline underline-offset-4 decoration-[#DDD6C7] hover:decoration-[#172A24] cursor-pointer whitespace-nowrap shrink-0"
            >
              All On
            </button>
            <button
              type="button"
              onClick={onSoloLead}
              className="hover:text-[#172A24] underline underline-offset-4 decoration-[#DDD6C7] hover:decoration-[#172A24] cursor-pointer whitespace-nowrap shrink-0"
            >
              Solo Fiddle
            </button>
            <button
              type="button"
              onClick={onClearVoices}
              className="inline-flex items-center gap-1 hover:text-[#172A24] underline underline-offset-4 decoration-[#DDD6C7] hover:decoration-[#172A24] cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              Rest All
            </button>
          </div>
        </div>

        {/* Middle Row: Beat Indicator Strip */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-[#45544E]">
            <span>
              Now playing: <strong className="font-semibold text-[#172A24]">{activePiece.title}</strong>
              <span className="mx-1.5" aria-hidden="true">·</span>
              {activePiece.keyLabel}
              <span className="mx-1.5" aria-hidden="true">·</span>
              {activePiece.meter} meter
            </span>
            <span className="font-mono tabular-nums">
              {isPlaying ? `Beat ${Math.floor(currentStep / 2) + 1}` : 'Ready'}
              {' / '}
              {activePiece.totalSteps / 2}
            </span>
          </div>
          <div
            className="grid gap-1.5"
            style={{ gridTemplateColumns: `repeat(${activePiece.totalSteps}, minmax(0, 1fr))` }}
            aria-label="Measure beat progress"
          >
            {steps.map((stepIdx) => {
              const isCurrent = isPlaying && stepIdx === currentStep;
              const isDownbeat = stepIdx % activePiece.stepsPerBar === 0;
              const isQuarter = stepIdx % 2 === 0;
              return (
                <div
                  key={stepIdx}
                  className={`h-2.5 rounded-sm transition-colors duration-100 ${
                    isCurrent
                      ? 'bg-[#0080FF]'
                      : isDownbeat
                        ? 'bg-[#172A24]/30'
                        : isQuarter
                          ? 'bg-[#172A24]/16'
                          : 'bg-[#172A24]/8'
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Bottom Row: Tempo & Volume sliders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-1">
          <label className="flex items-center gap-3 text-sm text-[#172A24]">
            <span className="font-medium w-16 shrink-0">Tempo</span>
            <input
              type="range"
              min={70}
              max={150}
              step={1}
              value={bpm}
              onChange={(e) => onChangeBpm(Number(e.target.value))}
              aria-label="Tempo in beats per minute"
              className="bandstand-slider bandstand-slider-blue flex-1"
            />
            <span className="font-mono text-xs tabular-nums text-[#45544E] w-16 text-right shrink-0">
              {bpm} BPM
            </span>
          </label>

          <label className="flex items-center gap-3 text-sm text-[#172A24]">
            <span className="inline-flex items-center gap-1.5 font-medium w-16 shrink-0">
              <Volume2 className="w-4 h-4 text-[#45544E]" aria-hidden="true" />
              Level
            </span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={(e) => onChangeVolume(Number(e.target.value))}
              aria-label="Master volume"
              className="bandstand-slider flex-1"
            />
            <span className="font-mono text-xs tabular-nums text-[#45544E] w-16 text-right shrink-0">
              {Math.round(volume * 100)}%
            </span>
          </label>
        </div>
      </div>
    </div>
  );
};
