import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { AntennaConfig, SERIES_CODE } from '../data/antennae';
import { BugBallSpecimen } from './BugBallSpecimen';
import { serializeSpecimenSvg, triggerSvgDownload } from '../utils/antennaSvg';

export interface CertificatePayload {
  name: string;
  notes: string;
  filingNumber: string;
  config: AntennaConfig;
}

interface CertificateModalProps {
  payload: CertificatePayload | null;
  onClose: () => void;
}

export function CertificateModal({ payload, onClose }: CertificateModalProps) {
  useEffect(() => {
    if (!payload) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [payload, onClose]);

  if (!payload) return null;

  const today = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const handleDownload = () => {
    const svg = serializeSpecimenSvg(
      payload.config,
      payload.name,
      payload.filingNumber
    );
    triggerSvgDownload(svg, `bugapp-005-${payload.filingNumber.toLowerCase()}.svg`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#14181F]/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-title"
      onClick={onClose}
    >
      <div
        className="certificate-printable relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-[#14181F]/20 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print flex items-center justify-between border-b border-[#14181F]/10 bg-[#F8F7F4] px-5 py-3">
          <span className="font-mono text-xs text-[#525B68]">
            Official Vector Certificate · {SERIES_CODE}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[#14181F]/15 bg-white text-[#14181F] hover:border-[#14181F]/50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Certificate inner frame */}
        <div className="p-6 sm:p-10">
          <div className="rounded-md border-2 border-[#14181F]/80 p-6 sm:p-8">
            <div className="border-b border-[#14181F]/15 pb-4 text-center">
              <p className="font-mono text-[11px] tracking-widest text-[#525B68]">
                {SERIES_CODE} <span aria-hidden="true">·</span> SERIES 005 OF 000–999
              </p>
              <h2
                id="certificate-title"
                className="font-display mt-2 text-2xl font-semibold text-[#14181F] sm:text-3xl"
              >
                The Ministry of Silly Antennae
              </h2>
              <p className="mt-1 text-xs text-[#525B68]">
                Certificate of Delightful Compliance
              </p>
            </div>

            <div className="my-6 flex flex-col items-center">
              <BugBallSpecimen
                config={payload.config}
                animate={false}
                className="h-[220px] w-full max-w-[260px]"
                ariaLabel={`Registered specimen ${payload.name}`}
              />
              <h3 className="font-display mt-2 text-center text-xl font-semibold text-[#14181F]">
                {payload.name}
              </h3>
              {payload.notes && (
                <p className="mt-1 max-w-md text-center text-xs italic text-[#525B68]">
                  “{payload.notes}”
                </p>
              )}
            </div>

            <div className="border-y border-[#14181F]/12 py-4 text-center">
              <p className="font-display text-2xl font-semibold text-[#0080FF]">
                Bugs are free !!!
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs">
              <div>
                <p className="font-mono text-[#525B68]">Filing No.</p>
                <p className="font-mono font-semibold text-[#14181F]">
                  {payload.filingNumber}
                </p>
                <p className="mt-2 font-mono text-[#525B68]">Issued</p>
                <p className="font-medium text-[#14181F]">{today}</p>
              </div>

              {/* Pure SVG Ministry wax/ink seal */}
              <svg
                viewBox="0 0 112 112"
                className="h-24 w-24 shrink-0"
                role="img"
                aria-label="Official vermilion Ministry seal"
              >
                <circle
                  cx="56"
                  cy="56"
                  r="50"
                  fill="none"
                  stroke="#C2362B"
                  strokeWidth="2.5"
                />
                <circle
                  cx="56"
                  cy="56"
                  r="42"
                  fill="none"
                  stroke="#C2362B"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <text
                  x="56"
                  y="49"
                  textAnchor="middle"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="9"
                  fontWeight="600"
                  fill="#C2362B"
                >
                  BUGAPP-005
                </text>
                <text
                  x="56"
                  y="64"
                  textAnchor="middle"
                  fontFamily="Fraunces, Georgia, serif"
                  fontSize="12"
                  fontWeight="600"
                  fill="#C2362B"
                >
                  APPROVED
                </text>
              </svg>
            </div>
          </div>

          <div className="no-print mt-6 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={handleDownload}
              className="flex h-10 cursor-pointer items-center gap-2 rounded-md border border-[#14181F]/20 bg-white px-4 text-sm font-medium text-[#14181F] hover:border-[#14181F]/50"
            >
              <Download className="h-4 w-4" />
              <span>Export SVG</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="flex h-10 cursor-pointer items-center gap-2 rounded-md bg-[#0080FF] px-4 text-sm font-semibold text-white hover:bg-[#0069D1]"
            >
              <Printer className="h-4 w-4" />
              <span>Print certificate</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
