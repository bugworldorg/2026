import { useCallback, useEffect, useRef, useState } from 'react';
import {
  RACER_PROFILES,
  loadStoredRecords,
  saveStoredRecords,
  type RaceEvent,
  type RacerState,
  type StoredRecords,
} from '../lib/racers';
import { BOOST_PADS, LANE_OFFSETS, getSectorForS, normalizeS, sampleTrack } from '../lib/track';
import { playBoostSound, playLaneTick, playLapChime, playStartBeep } from '../lib/audio';

function createInitialRacers(): RacerState[] {
  // Staggered grand prix starting grid just behind the Start/Finish line
  return RACER_PROFILES.map((profile, idx) => {
    const startProgress = -0.012 - idx * 0.018;
    const laneIdx = profile.preferredLane;
    return {
      id: profile.id,
      progress: startProgress,
      s: normalizeS(startProgress),
      lap: 0,
      speed: profile.baseSpeed * 0.9,
      displaySpeedKmh: 120,
      laneIndex: laneIdx,
      currentLaneOffset: LANE_OFFSETS[laneIdx],
      boostEnergy: 75 + (idx === 0 ? 25 : 0),
      isBoosting: false,
      boostTimer: 0,
      draftingBehind: null,
      lastLapTime: null,
      bestLapTime: null,
      lapStartClock: 0,
      lapHistory: [],
      sectorSplits: [null, null, null, null],
      currentSector: 4,
      sectorStartClock: 0,
      position: idx + 1,
      prevPosition: idx + 1,
      rankDelta: 0,
      wobblePhase: idx * 1.17,
      laneCooldown: 1 + idx * 0.35,
      padCooldown: 0,
      topSpeedKmh: 120,
      overtakes: 0,
    };
  });
}

function circularForwardGap(behindS: number, aheadS: number): number {
  let diff = aheadS - behindS;
  if (diff < 0) diff += 1;
  return diff;
}

export interface RaceSnapshot {
  racers: RacerState[];
  clock: number;
  events: RaceEvent[];
  fastestLap: { racerId: string; name: string; number: string; time: number } | null;
  totalLapsCompleted: number;
  leadLap: number;
  records: StoredRecords;
}

export function useRaceSimulation() {
  const [isRunning, setIsRunning] = useState(true);
  const [speedMultiplier, setSpeedMultiplier] = useState<0.5 | 1 | 2 | 4>(1);
  const [selectedRacerId, setSelectedRacerId] = useState<string>('bug-ball');
  const [cautionActive, setCautionActive] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const racersRef = useRef<RacerState[]>(createInitialRacers());
  const clockRef = useRef(0);
  const eventIdRef = useRef(2);
  const eventsRef = useRef<RaceEvent[]>([
    {
      id: 1,
      clock: 0,
      lap: 1,
      text: 'Lights out at The Infinity Grand Prix. Eight racers launch into the figure-eight loop.',
      kind: 'start',
      accentColor: '#0080FF',
    },
  ]);
  const fastestLapRef = useRef<{ racerId: string; name: string; number: string; time: number } | null>(null);
  const recordsRef = useRef<StoredRecords>(
    typeof window !== 'undefined'
      ? loadStoredRecords()
      : { bestLapTime: null, bestLapRacer: null, mostLapsHeat: 0, topSpeedKmh: 0 }
  );

  // Live mirrors for RAF closure without stale state
  const isRunningRef = useRef(isRunning);
  const speedRef = useRef(speedMultiplier);
  const selectedRef = useRef(selectedRacerId);
  const cautionRef = useRef(cautionActive);
  const soundRef = useRef(soundEnabled);

  useEffect(() => {
    isRunningRef.current = isRunning;
  }, [isRunning]);
  useEffect(() => {
    speedRef.current = speedMultiplier;
  }, [speedMultiplier]);
  useEffect(() => {
    selectedRef.current = selectedRacerId;
  }, [selectedRacerId]);
  useEffect(() => {
    cautionRef.current = cautionActive;
  }, [cautionActive]);
  useEffect(() => {
    soundRef.current = soundEnabled;
  }, [soundEnabled]);

  const [snapshot, setSnapshot] = useState<RaceSnapshot>(() => ({
    racers: racersRef.current.map((r) => ({ ...r })),
    clock: 0,
    events: eventsRef.current,
    fastestLap: null,
    totalLapsCompleted: 0,
    leadLap: 1,
    records: recordsRef.current,
  }));

  const pushEvent = useCallback((event: Omit<RaceEvent, 'id'>) => {
    const next: RaceEvent = { ...event, id: eventIdRef.current++ };
    eventsRef.current = [next, ...eventsRef.current].slice(0, 14);
  }, []);

  const triggerBoost = useCallback(
    (targetId?: string) => {
      const id = targetId ?? selectedRef.current;
      const racer = racersRef.current.find((r) => r.id === id);
      const profile = RACER_PROFILES.find((p) => p.id === id);
      if (!racer || !profile) return false;
      if (racer.boostEnergy < 22 || racer.isBoosting) return false;

      racer.isBoosting = true;
      racer.boostTimer = 1.65;
      racer.boostEnergy = Math.max(0, racer.boostEnergy - 38);
      pushEvent({
        clock: clockRef.current,
        lap: Math.max(1, racer.lap + 1),
        text: `#${profile.number} ${profile.name} engages boost surge.`,
        kind: 'boost',
        accentColor: profile.color,
      });
      if (soundRef.current) playBoostSound();
      return true;
    },
    [pushEvent]
  );

  const shiftLane = useCallback(
    (direction: -1 | 1, targetId?: string) => {
      const id = targetId ?? selectedRef.current;
      const racer = racersRef.current.find((r) => r.id === id);
      if (!racer) return;
      const nextLane = Math.max(0, Math.min(2, racer.laneIndex + direction));
      if (nextLane !== racer.laneIndex) {
        racer.laneIndex = nextLane;
        racer.laneCooldown = 3.2; // Give manual lane choice priority for a moment
        if (soundRef.current) playLaneTick();
      }
    },
    []
  );

  const toggleRunning = useCallback(() => {
    setIsRunning((prev) => {
      const next = !prev;
      if (next && soundRef.current) playStartBeep();
      return next;
    });
  }, []);

  const resetRace = useCallback(() => {
    racersRef.current = createInitialRacers();
    clockRef.current = 0;
    fastestLapRef.current = null;
    eventsRef.current = [
      {
        id: eventIdRef.current++,
        clock: 0,
        lap: 1,
        text: 'Fresh heat launched. All eight racers reset onto the grid.',
        kind: 'start',
        accentColor: '#0080FF',
      },
    ];
    setCautionActive(false);
    setIsRunning(true);
    if (soundRef.current) playStartBeep();
    setSnapshot({
      racers: racersRef.current.map((r) => ({ ...r })),
      clock: 0,
      events: eventsRef.current,
      fastestLap: null,
      totalLapsCompleted: 0,
      leadLap: 1,
      records: recordsRef.current,
    });
  }, []);

  const resetRecords = useCallback(() => {
    const empty: StoredRecords = {
      bestLapTime: null,
      bestLapRacer: null,
      mostLapsHeat: 0,
      topSpeedKmh: 0,
    };
    recordsRef.current = empty;
    saveStoredRecords(empty);
    setSnapshot((prev) => ({ ...prev, records: empty }));
  }, []);

  useEffect(() => {
    let rafId = 0;
    let lastFrameTime = performance.now();
    let lastReactCommit = 0;

    // Respect user reduced-motion preference on initial mount check
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const tick = (now: number) => {
      const rawDt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
      lastFrameTime = now;

      if (isRunningRef.current) {
        const effectiveMul = prefersReduced ? Math.min(speedRef.current, 0.75) : speedRef.current;
        const dt = rawDt * effectiveMul;
        clockRef.current += dt;
        const clock = clockRef.current;
        const racers = racersRef.current;
        const isCaution = cautionRef.current;

        // Track previous rank order for overtake detection
        const prevOrderMap = new Map<string, number>();
        for (const r of racers) {
          prevOrderMap.set(r.id, r.position);
        }

        let recordsDirty = false;

        for (let i = 0; i < racers.length; i++) {
          const r = racers[i];
          const prof = RACER_PROFILES[i];
          const trackPt = sampleTrack(r.s, r.currentLaneOffset);

          // Check slipstream drafting ahead
          let closestAheadGap = 1;
          let draftTarget: RacerState | null = null;
          for (let j = 0; j < racers.length; j++) {
            if (i === j) continue;
            const other = racers[j];
            const gap = circularForwardGap(r.s, other.s);
            const laneDiff = Math.abs(r.currentLaneOffset - other.currentLaneOffset);
            if (gap > 0.008 && gap < 0.058 && laneDiff < 14 && gap < closestAheadGap) {
              closestAheadGap = gap;
              draftTarget = other;
            }
          }
          r.draftingBehind = draftTarget ? draftTarget.id : null;

          // Curvature resistance (higher cornerGrip hugs hairpins faster)
          const absCurv = Math.abs(trackPt.curvature);
          const gripFactor = prof.cornerGrip / 100;
          const cornerSlow = 1 - Math.min(0.24, absCurv * 24 * (1.28 - gripFactor));

          // Drafting slipstream bonus + boost recharge
          const draftBonusFactor = draftTarget ? 1 + (0.04 + (prof.draftBonus / 100) * 0.055) : 1;

          // Organic rhythm oscillation so the pack ebbs and flows playfully
          const consistencySpread = 0.045 * (1.12 - prof.consistency / 100);
          const rhythm = 1 + Math.sin(clock * 0.52 + r.wobblePhase) * consistencySpread;

          // Autonomous lane decisions (except player's recently steered racer)
          r.laneCooldown -= dt;
          if (r.laneCooldown <= 0 && !isCaution) {
            // Look ahead for a boost pad
            const nearPad = BOOST_PADS.find((pad) => {
              const g = circularForwardGap(r.s, pad.s);
              return g > 0.01 && g < 0.1;
            });

            if (nearPad && Math.random() < (r.id === selectedRef.current ? 0.15 : 0.48)) {
              const targetIdx = LANE_OFFSETS.indexOf(nearPad.laneOffset as -17 | 0 | 17);
              if (targetIdx >= 0) r.laneIndex = targetIdx;
            } else if (draftTarget && closestAheadGap < 0.025) {
              // Pull out to overtake
              r.laneIndex = draftTarget.laneIndex === 1 ? (Math.random() > 0.5 ? 0 : 2) : 1;
            } else if (Math.random() < 0.28) {
              r.laneIndex = Math.floor(Math.random() * 3);
            }
            r.laneCooldown = 1.6 + Math.random() * 2.2;
          }

          // Autonomous rival boosts when charged
          if (r.id !== selectedRef.current && !isCaution && !r.isBoosting && r.boostEnergy >= 92 && Math.random() < 0.02) {
            r.isBoosting = true;
            r.boostTimer = 1.35;
            r.boostEnergy = Math.max(0, r.boostEnergy - 42);
          }

          // Boost state decay & energy regen
          if (r.isBoosting) {
            r.boostTimer -= dt;
            if (r.boostTimer <= 0) {
              r.isBoosting = false;
              r.boostTimer = 0;
            }
          } else {
            const regenRate = draftTarget ? 15.5 : 8.5;
            r.boostEnergy = Math.min(100, r.boostEnergy + regenRate * dt);
          }

          // Boost strip pickup detection
          r.padCooldown = Math.max(0, r.padCooldown - dt);
          if (r.padCooldown <= 0 && !isCaution) {
            for (const pad of BOOST_PADS) {
              const dS = Math.min(
                Math.abs(r.s - pad.s),
                1 - Math.abs(r.s - pad.s)
              );
              const dLane = Math.abs(r.currentLaneOffset - pad.laneOffset);
              if (dS < 0.014 && dLane < 11) {
                r.isBoosting = true;
                r.boostTimer = Math.max(r.boostTimer, 1.05);
                r.boostEnergy = Math.min(100, r.boostEnergy + 18);
                r.padCooldown = 2.0;
                if (r.id === selectedRef.current && soundRef.current) {
                  playBoostSound();
                }
                break;
              }
            }
          }

          const boostFactor = r.isBoosting ? 1 + (0.24 + (prof.boostPower / 100) * 0.14) : 1;
          const cautionFactor = isCaution ? 0.54 : 1;

          const targetSpeed = prof.baseSpeed * cornerSlow * draftBonusFactor * rhythm * boostFactor * cautionFactor;
          // Smooth acceleration inertia
          r.speed += (targetSpeed - r.speed) * Math.min(1, dt * 6.5);
          r.displaySpeedKmh = Math.round(r.speed * 1950);
          if (r.displaySpeedKmh > r.topSpeedKmh) {
            r.topSpeedKmh = r.displaySpeedKmh;
          }
          if (r.displaySpeedKmh > recordsRef.current.topSpeedKmh) {
            recordsRef.current.topSpeedKmh = r.displaySpeedKmh;
            recordsDirty = true;
          }

          // Smooth lateral lane transition
          const targetOffset = LANE_OFFSETS[r.laneIndex] ?? 0;
          r.currentLaneOffset += (targetOffset - r.currentLaneOffset) * Math.min(1, dt * 5.2);

          // Advance progress around the infinity loop
          const prevFloor = Math.floor(r.progress);
          r.progress += r.speed * dt;
          const nextFloor = Math.floor(r.progress);
          r.s = normalizeS(r.progress);

          // Sector timing updates
          const sec = getSectorForS(r.s);
          if (r.progress >= 0 && sec.id !== r.currentSector) {
            if (r.currentSector >= 1 && r.currentSector <= 4 && r.sectorStartClock > 0) {
              const split = clock - r.sectorStartClock;
              if (split > 0.8 && split < 15) {
                r.sectorSplits[r.currentSector - 1] = split;
              }
            }
            r.currentSector = sec.id;
            r.sectorStartClock = clock;
          }

          // Completed lap check
          if (nextFloor > prevFloor && nextFloor >= 1) {
            const completedLap = nextFloor;
            r.lap = completedLap;

            if (r.lapStartClock > 0) {
              const lapTime = clock - r.lapStartClock;
              if (lapTime > 4 && lapTime < 40) {
                r.lastLapTime = lapTime;
                r.lapHistory = [...r.lapHistory.slice(-9), lapTime];

                const isPersonalBest = r.bestLapTime === null || lapTime < r.bestLapTime;
                if (isPersonalBest) {
                  r.bestLapTime = lapTime;
                }

                const isSessionFastest =
                  !fastestLapRef.current || lapTime < fastestLapRef.current.time;
                if (isSessionFastest) {
                  fastestLapRef.current = {
                    racerId: r.id,
                    name: prof.name,
                    number: prof.number,
                    time: lapTime,
                  };
                  pushEvent({
                    clock,
                    lap: completedLap,
                    text: `Lap ${completedLap} · New fastest lap by #${prof.number} ${prof.name} (${lapTime.toFixed(2)}s).`,
                    kind: 'record',
                    accentColor: prof.color,
                  });
                  if (soundRef.current) playLapChime(true);
                } else if (r.id === selectedRef.current) {
                  pushEvent({
                    clock,
                    lap: completedLap,
                    text: `Lap ${completedLap} complete for #${prof.number} ${prof.name} in ${lapTime.toFixed(2)}s.`,
                    kind: 'lap',
                    accentColor: prof.color,
                  });
                  if (soundRef.current) playLapChime(false);
                }

                if (
                  recordsRef.current.bestLapTime === null ||
                  lapTime < recordsRef.current.bestLapTime
                ) {
                  recordsRef.current.bestLapTime = lapTime;
                  recordsRef.current.bestLapRacer = `#${prof.number} ${prof.name}`;
                  recordsDirty = true;
                }
              }
            }
            r.lapStartClock = clock;

            if (completedLap > recordsRef.current.mostLapsHeat) {
              recordsRef.current.mostLapsHeat = completedLap;
              recordsDirty = true;
            }
          } else if (prevFloor < 0 && nextFloor === 0) {
            // Crossed start/finish line on Lap 1 launch
            r.lapStartClock = clock;
            r.sectorStartClock = clock;
            r.currentSector = 1;
          }
        }

        // Compute sorted standings & detect overtakes
        const sorted = [...racers].sort((a, b) => b.progress - a.progress);
        sorted.forEach((r, idx) => {
          const newPos = idx + 1;
          const oldPos = prevOrderMap.get(r.id) ?? newPos;
          r.prevPosition = oldPos;
          r.position = newPos;
          if (newPos !== oldPos) {
            r.rankDelta = oldPos - newPos;
            if (newPos < oldPos) {
              r.overtakes += 1;
              if (newPos <= 3 && clock > 4) {
                const prof = RACER_PROFILES.find((p) => p.id === r.id);
                if (prof && Math.random() < 0.72) {
                  pushEvent({
                    clock,
                    lap: Math.max(1, r.lap + 1),
                    text: `#${prof.number} ${prof.name} climbs to P${newPos} on the infinity circuit.`,
                    kind: 'overtake',
                    accentColor: prof.color,
                  });
                }
              }
            }
          }
        });

        if (recordsDirty) {
          saveStoredRecords(recordsRef.current);
        }
      }

      // Throttle React state updates to ~24fps for smooth SVG movement with light CPU use
      if (now - lastReactCommit >= 40) {
        lastReactCommit = now;
        const racers = racersRef.current;
        let totalLaps = 0;
        let leadLap = 1;
        for (const r of racers) {
          totalLaps += r.lap;
          if (r.lap + 1 > leadLap) leadLap = r.lap + 1;
        }
        setSnapshot({
          racers: racers.map((r) => ({ ...r })),
          clock: clockRef.current,
          events: eventsRef.current,
          fastestLap: fastestLapRef.current ? { ...fastestLapRef.current } : null,
          totalLapsCompleted: totalLaps,
          leadLap,
          records: { ...recordsRef.current },
        });
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [pushEvent]);

  // Keyboard controls: Space = Boost, Up/Left = Inner lane, Down/Right = Outer lane, P = Pause
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (e.code === 'Space') {
        e.preventDefault();
        triggerBoost();
      } else if (e.code === 'ArrowUp' || e.code === 'ArrowLeft') {
        e.preventDefault();
        shiftLane(-1);
      } else if (e.code === 'ArrowDown' || e.code === 'ArrowRight') {
        e.preventDefault();
        shiftLane(1);
      } else if (e.key === 'p' || e.key === 'P') {
        toggleRunning();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [shiftLane, toggleRunning, triggerBoost]);

  return {
    snapshot,
    isRunning,
    speedMultiplier,
    setSpeedMultiplier,
    selectedRacerId,
    setSelectedRacerId,
    cautionActive,
    setCautionActive,
    soundEnabled,
    setSoundEnabled,
    toggleRunning,
    triggerBoost,
    shiftLane,
    resetRace,
    resetRecords,
  };
}
