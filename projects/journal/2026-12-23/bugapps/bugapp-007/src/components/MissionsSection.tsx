import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Check, RotateCcw, X } from 'lucide-react';
import { GADGETS, type Mission, type MissionCategory } from '../data/bugappData';
import { MissionRouteSvg } from './BugBallVisuals';

type FilterValue = 'all' | MissionCategory | 'completed';

interface MissionsSectionProps {
  missions: Mission[];
  completedMissionIds: string[];
  checkedObjectives: Record<string, boolean>;
  onToggleMissionComplete: (missionId: string) => void;
  onToggleObjective: (objectiveId: string) => void;
  onResetProgress: () => void;
}

const FILTERS: Array<{ value: FilterValue; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'recon', label: 'Recon' },
  { value: 'infiltration', label: 'Infiltration' },
  { value: 'recovery', label: 'Recovery' },
  { value: 'escort', label: 'Escort' },
  { value: 'completed', label: 'Completed' },
];

export const MissionsSection: React.FC<MissionsSectionProps> = ({
  missions,
  completedMissionIds,
  checkedObjectives,
  onToggleMissionComplete,
  onToggleObjective,
  onResetProgress,
}) => {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [activeMissionId, setActiveMissionId] = useState<string | null>(null);

  const filteredMissions = useMemo(() => {
    if (filter === 'all') return missions;
    if (filter === 'completed') {
      return missions.filter((m) => completedMissionIds.includes(m.id));
    }
    return missions.filter((m) => m.category === filter);
  }, [filter, missions, completedMissionIds]);

  const activeMission = useMemo(
    () => missions.find((m) => m.id === activeMissionId) ?? null,
    [missions, activeMissionId]
  );

  const assignedGadget = useMemo(() => {
    if (!activeMission) return null;
    return GADGETS.find((g) => g.id === activeMission.gadgetId) ?? null;
  }, [activeMission]);

  return (
    <section id="missions" className="py-20 md:py-24 border-t border-white/10">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-mono text-brass mb-2">
              01. Field Operations · {completedMissionIds.length} of {missions.length} completed
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-ink-100 tracking-tight text-balance">
              Missions on File
            </h2>
            <p className="mt-2.5 text-sm md:text-base text-ink-300 max-w-xl leading-relaxed">
              Six quiet domestic dispatches written for a smooth matte Bug Ball. Progress stays locally in your browser with zero accounts and zero tracking.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-noir-900 border border-white/10"
              role="tablist"
              aria-label="Filter missions"
            >
              {FILTERS.map((item) => {
                const isActive = filter === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setFilter(item.value)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-bugball text-[#07111f]'
                        : 'text-ink-300 hover:text-ink-100'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {completedMissionIds.length > 0 && (
              <button
                type="button"
                onClick={onResetProgress}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-ink-300 hover:text-ink-100 border border-white/10 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>
        </div>

        {filteredMissions.length === 0 ? (
          <div className="py-16 text-center rounded-xl border border-white/10 bg-noir-900/50">
            <p className="font-serif text-xl text-ink-100 mb-2">No missions in this view yet</p>
            <p className="text-sm text-ink-300 mb-5">
              Switch back to all dispatches or mark a briefing complete from the board.
            </p>
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-bugball text-[#07111f] hover:brightness-110 transition cursor-pointer"
            >
              Show All
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMissions.map((mission) => {
              const isDone = completedMissionIds.includes(mission.id);
              const doneObjectives = mission.objectives.filter((o) => checkedObjectives[o.id]).length;

              return (
                <article
                  key={mission.id}
                  className="flex flex-col rounded-xl bg-noir-900 border border-white/10 p-5 transition-colors hover:border-white/20"
                >
                  <MissionRouteSvg
                    points={mission.routePoints}
                    activeNodeIndex={mission.activeNodeIndex}
                    completed={isDone}
                  />

                  <div className="mt-4 flex items-center gap-2 text-xs font-mono text-ink-400 tabular-nums">
                    <span>{mission.number}</span>
                    <span aria-hidden="true">·</span>
                    <span className="capitalize">{mission.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{mission.duration}</span>
                  </div>

                  <h3 className="mt-2 font-serif text-xl font-semibold text-ink-100 leading-snug">
                    {mission.codename}
                  </h3>
                  <p className="mt-1 text-sm text-ink-300 leading-relaxed flex-1">
                    {mission.summary}
                  </p>

                  <div className="mt-4 pt-3.5 border-t border-white/8 flex items-center justify-between gap-3 text-xs">
                    <span className="text-ink-400 font-mono tabular-nums">
                      {isDone ? 'Completed' : `${doneObjectives}/${mission.objectives.length} steps`}
                    </span>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onToggleMissionComplete(mission.id)}
                        className="text-ink-300 hover:text-ink-100 font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {isDone ? 'Reopen' : 'Mark Done'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveMissionId(mission.id)}
                        className="inline-flex items-center gap-1 text-brass-soft hover:text-ink-100 font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Inspect
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Mission Brief Modal */}
      {activeMission && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mission-modal-title"
          onClick={() => setActiveMissionId(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-noir-900 border border-white/15 p-6 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-brass tabular-nums">
                  Mission {activeMission.number} · {activeMission.coordinates} · {activeMission.difficulty}
                </p>
                <h3
                  id="mission-modal-title"
                  className="mt-1.5 font-serif text-2xl md:text-3xl font-semibold text-ink-100"
                >
                  {activeMission.codename}
                </h3>
                <p className="mt-1 text-sm text-ink-300">{activeMission.title}</p>
              </div>

              <button
                type="button"
                onClick={() => setActiveMissionId(null)}
                aria-label="Close mission brief"
                className="p-2 rounded-lg text-ink-300 hover:text-ink-100 hover:bg-white/5 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5">
              <MissionRouteSvg
                points={activeMission.routePoints}
                activeNodeIndex={activeMission.activeNodeIndex}
                completed={completedMissionIds.includes(activeMission.id)}
              />
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-white/10 text-sm">
              <div>
                <p className="text-xs text-ink-400">Location</p>
                <p className="mt-0.5 text-ink-100 font-medium">{activeMission.location}</p>
              </div>
              <div>
                <p className="text-xs text-ink-400">Assigned Gadget</p>
                <p className="mt-0.5 text-ink-100 font-medium">
                  {assignedGadget ? assignedGadget.name : 'Standard Issue'}
                </p>
              </div>
              <div>
                <p className="text-xs text-ink-400">Estimated Time</p>
                <p className="mt-0.5 text-ink-100 font-mono tabular-nums">{activeMission.duration}</p>
              </div>
            </div>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink-200">
              <p>{activeMission.briefing}</p>
              <p className="text-ink-300">
                <span className="text-brass font-medium">Cover Story:</span> {activeMission.coverStory}
              </p>
            </div>

            <div className="mt-6">
              <p className="text-xs font-mono text-ink-400 mb-3">Field Checklist</p>
              <ul className="space-y-2.5">
                {activeMission.objectives.map((objective) => {
                  const checked = Boolean(checkedObjectives[objective.id]);
                  return (
                    <li key={objective.id}>
                      <button
                        type="button"
                        onClick={() => onToggleObjective(objective.id)}
                        className="w-full flex items-center gap-3 text-left px-3.5 py-2.5 rounded-lg border border-white/10 bg-noir-950/60 hover:border-white/25 transition-colors cursor-pointer"
                      >
                        <span
                          className={`w-5 h-5 rounded flex items-center justify-center shrink-0 border transition-colors ${
                            checked
                              ? 'bg-bugball border-bugball text-[#07111f]'
                              : 'border-white/30 bg-transparent'
                          }`}
                          aria-hidden="true"
                        >
                          {checked && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                        </span>
                        <span className={`text-sm ${checked ? 'line-through text-ink-400' : 'text-ink-100'}`}>
                          {objective.label}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={() => onToggleMissionComplete(activeMission.id)}
                className={`px-4 py-2.5 text-sm font-semibold rounded-lg transition cursor-pointer ${
                  completedMissionIds.includes(activeMission.id)
                    ? 'border border-white/15 text-ink-100 hover:bg-white/5'
                    : 'bg-bugball text-[#07111f] hover:brightness-110'
                }`}
              >
                {completedMissionIds.includes(activeMission.id)
                  ? 'Mark Active Again'
                  : 'Complete Mission'}
              </button>

              <button
                type="button"
                onClick={() => setActiveMissionId(null)}
                className="px-4 py-2.5 text-sm font-medium text-ink-300 hover:text-ink-100 transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
