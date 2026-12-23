import { formatLapTime, type RacerProfile, type RacerState } from '../lib/racers';

interface LapChartProps {
  selectedRacer: RacerState;
  selectedProfile: RacerProfile;
  leaderRacer: RacerState;
  leaderProfile: RacerProfile;
}

export function LapChart({
  selectedRacer,
  selectedProfile,
  leaderRacer,
  leaderProfile,
}: LapChartProps) {
  const selHistory = selectedRacer.lapHistory;
  const leadHistory = leaderRacer.lapHistory;
  const maxLen = Math.max(selHistory.length, leadHistory.length);

  if (maxLen < 2) {
    return (
      <div className="flex h-44 items-center justify-center rounded-lg border border-dashed border-[#CBD2C7] bg-[#F8F9F7] px-6 text-center">
        <p className="max-w-xs text-sm text-[#525D57]">
          Lap split comparison appears after two completed laps on the infinity circuit.
        </p>
      </div>
    );
  }

  const allTimes = [...selHistory, ...leadHistory];
  const minT = Math.max(4, Math.floor((Math.min(...allTimes) - 0.8) * 10) / 10);
  const maxT = Math.ceil((Math.max(...allTimes) + 0.8) * 10) / 10;
  const range = Math.max(1, maxT - minT);

  const w = 640;
  const h = 180;
  const padL = 44;
  const padR = 16;
  const padT = 18;
  const padB = 28;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const toX = (i: number, len: number) =>
    padL + (len <= 1 ? plotW / 2 : (i / (Math.max(maxLen - 1, 1))) * plotW);
  const toY = (t: number) => padT + ((t - minT) / range) * plotH;

  const buildPolyline = (arr: number[]) =>
    arr.map((t, i) => `${toX(i, arr.length).toFixed(1)},${toY(t).toFixed(1)}`).join(' ');

  const gridTicks = [minT, minT + range * 0.5, maxT];

  return (
    <div className="w-full">
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="block h-auto w-full"
        role="img"
        aria-label="Recent lap time comparison chart"
      >
        {/* Horizontal guide lines */}
        {gridTicks.map((tick, idx) => {
          const y = toY(tick);
          return (
            <g key={idx}>
              <line x1={padL} y1={y} x2={w - padR} y2={y} stroke="#E2E7DF" strokeWidth="1" />
              <text
                x={padL - 8}
                y={y + 4}
                textAnchor="end"
                fontSize="10"
                fontFamily="IBM Plex Mono, monospace"
                fill="#525D57"
              >
                {tick.toFixed(1)}s
              </text>
            </g>
          );
        })}

        {/* Leader series */}
        {leaderRacer.id !== selectedRacer.id && leadHistory.length >= 2 && (
          <g>
            <polyline
              fill="none"
              stroke={leaderProfile.color}
              strokeWidth="2"
              strokeDasharray="5 4"
              points={buildPolyline(leadHistory)}
              opacity="0.78"
            />
            {leadHistory.map((t, i) => (
              <circle
                key={`lead-${i}`}
                cx={toX(i, leadHistory.length)}
                cy={toY(t)}
                r="3"
                fill={leaderProfile.color}
                opacity="0.82"
              />
            ))}
          </g>
        )}

        {/* Selected racer series */}
        {selHistory.length >= 2 && (
          <g>
            <polyline
              fill="none"
              stroke={selectedProfile.color}
              strokeWidth="2.6"
              strokeLinejoin="round"
              strokeLinecap="round"
              points={buildPolyline(selHistory)}
            />
            {selHistory.map((t, i) => (
              <circle
                key={`sel-${i}`}
                cx={toX(i, selHistory.length)}
                cy={toY(t)}
                r="3.8"
                fill={selectedProfile.color}
              />
            ))}
          </g>
        )}

        {/* X-axis labels */}
        {Array.from({ length: maxLen }).map((_, i) => (
          <text
            key={`x-${i}`}
            x={toX(i, maxLen)}
            y={h - 8}
            textAnchor="middle"
            fontSize="10"
            fontFamily="IBM Plex Mono, monospace"
            fill="#525D57"
          >
            L{Math.max(1, selectedRacer.lap - maxLen + i + 1)}
          </text>
        ))}
      </svg>

      {/* Clean unboxed legend */}
      <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-[#525D57]">
        <span className="flex items-center gap-2">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: selectedProfile.color }}
            aria-hidden="true"
          />
          <span className="font-medium text-[#141A17]">
            #{selectedProfile.number} {selectedProfile.name}
          </span>
          <span className="font-mono-num">Last {formatLapTime(selectedRacer.lastLapTime)}</span>
        </span>
        {leaderRacer.id !== selectedRacer.id && (
          <span className="flex items-center gap-2">
            <span
              className="inline-block h-0.5 w-4 border-t-2 border-dashed"
              style={{ borderColor: leaderProfile.color }}
              aria-hidden="true"
            />
            <span className="font-medium text-[#141A17]">
              Leader: #{leaderProfile.number} {leaderProfile.name}
            </span>
            <span className="font-mono-num">Last {formatLapTime(leaderRacer.lastLapTime)}</span>
          </span>
        )}
      </div>
    </div>
  );
}
