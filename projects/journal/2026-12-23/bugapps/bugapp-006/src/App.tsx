import { useEffect, useMemo, useState } from 'react';
import { BugBall } from './components/BugBall';
import { DispatchDesk } from './components/DispatchDesk';
import { HeroScene } from './components/HeroScene';
import { ParcelGlyph, PostmarkStamp } from './components/ParcelArtwork';
import { RouteMap } from './components/RouteMap';
import { SeriesDirectory } from './components/SeriesDirectory';
import { SortingOffice } from './components/SortingOffice';
import {
  COURIERS,
  INITIAL_PARCELS,
  getChuteById,
  getCourierById,
  getRouteById,
} from './data/department';
import type { ChuteId, ParcelFormat, ParcelStatus, TinyParcel } from './types/delivery';

const STORAGE_KEY = 'bugapp_006_parcels_v1';

const NEXT_STATUS: Record<ParcelStatus, ParcelStatus | null> = {
  ready: 'sorted',
  sorted: 'transit',
  transit: 'delivered',
  delivered: null,
};

function loadInitialParcels(): TinyParcel[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PARCELS;
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed as TinyParcel[];
    }
  } catch {
    // Fall back to default parcels when storage is unavailable
  }
  return INITIAL_PARCELS;
}

export default function App() {
  const [parcels, setParcels] = useState<TinyParcel[]>(() => loadInitialParcels());
  const [selectedParcelId, setSelectedParcelId] = useState<string | null>(INITIAL_PARCELS[0].id);
  const [preselectedRecipient, setPreselectedRecipient] = useState<string | undefined>(undefined);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(parcels));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [parcels]);

  const metrics = useMemo(() => {
    const delivered = parcels.filter((p) => p.status === 'delivered').length;
    const active = parcels.length - delivered;
    return { active, delivered, total: parcels.length };
  }, [parcels]);

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function handleAdvanceParcel(id: string) {
    setParcels((prev) =>
      prev.map((parcel) => {
        if (parcel.id !== id) return parcel;
        const next = NEXT_STATUS[parcel.status];
        if (!next) return parcel;
        const chute = getChuteById(parcel.chuteId);
        const route = getRouteById(parcel.routeId);
        const courier = getCourierById(parcel.courierId);

        const event =
          next === 'sorted'
            ? {
                stage: 'Sorted',
                location: `Chute ${chute.code}`,
                note: `Queued for ${route.name}.`,
              }
            : next === 'transit'
            ? {
                stage: 'In transit',
                location: route.name,
                note: `Carried by ${courier.name}.`,
              }
            : {
                stage: 'Delivered',
                location: parcel.recipient,
                note: 'Placed gently at destination shelf. Free delivery complete.',
              };

        return {
          ...parcel,
          status: next,
          history: [...parcel.history, event],
        };
      })
    );
  }

  function handleAssignChute(id: string, chuteId: ChuteId) {
    const chute = getChuteById(chuteId);
    const route = getRouteById(chute.routeId);
    setParcels((prev) =>
      prev.map((parcel) => {
        if (parcel.id !== id) return parcel;
        return {
          ...parcel,
          chuteId,
          routeId: route.id,
          courierId: route.courierId,
          postmarkCode: `006-${chute.code}`,
          history: [
            ...parcel.history,
            {
              stage: 'Re-routed',
              location: `Chute ${chute.code}`,
              note: `Assigned to ${chute.name} (${route.name}).`,
            },
          ],
        };
      })
    );
  }

  function handleAutoSortAll() {
    setParcels((prev) =>
      prev.map((parcel) => {
        if (parcel.status !== 'ready') return parcel;
        const chute = getChuteById(parcel.chuteId);
        const route = getRouteById(parcel.routeId);
        return {
          ...parcel,
          status: 'sorted',
          history: [
            ...parcel.history,
            {
              stage: 'Sorted',
              location: `Chute ${chute.code}`,
              note: `Batch-sorted onto ${route.name}.`,
            },
          ],
        };
      })
    );
  }

  function handleCreateParcel(input: {
    item: string;
    format: ParcelFormat;
    weightMg: number;
    sender: string;
    recipient: string;
    chuteId: ChuteId;
    fragile: boolean;
    keepDry: boolean;
  }): TinyParcel {
    const chute = getChuteById(input.chuteId);
    const route = getRouteById(chute.routeId);
    const maxSerial = parcels.reduce((max, p) => {
      const match = p.id.match(/(\d+)$/);
      const num = match ? Number(match[1]) : 1047;
      return Math.max(max, num);
    }, 1047);
    const id = `DTD-006-${maxSerial + 1}`;

    const newParcel: TinyParcel = {
      id,
      item: input.item,
      format: input.format,
      weightMg: input.weightMg,
      sender: input.sender,
      recipient: input.recipient,
      chuteId: input.chuteId,
      routeId: route.id,
      courierId: route.courierId,
      status: 'ready',
      fragile: input.fragile,
      keepDry: input.keepDry,
      postmarkCode: `006-${chute.code}`,
      history: [
        {
          stage: 'Logged',
          location: 'Central Sorting Office',
          note: 'Stamped BUGAPP-006 · Postage free (Bugs are free !!!).',
        },
      ],
    };

    setParcels((prev) => [newParcel, ...prev]);
    return newParcel;
  }

  function handleRemoveParcel(id: string) {
    setParcels((prev) => prev.filter((p) => p.id !== id));
    if (selectedParcelId === id) {
      setSelectedParcelId(null);
    }
  }

  function handleResetDemo() {
    setParcels(INITIAL_PARCELS);
    setSelectedParcelId(INITIAL_PARCELS[0].id);
  }

  function handleInspectCreated(id: string) {
    setSelectedParcelId(id);
    scrollToSection('sorting-office');
  }

  function handleSendToStation(stationName: string) {
    setPreselectedRecipient(stationName);
    scrollToSection('dispatch');
  }

  return (
    <div id="overview" className="min-h-screen flex flex-col bg-[#F5F6F8] text-[#141923]">
      {/* Strict 3-zone Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-[#F5F6F8]/95 backdrop-blur-xs border-b border-[#D8DCE3]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single wordmark */}
          <a
            href="#overview"
            className="font-display text-xl font-semibold tracking-tight text-[#141923] whitespace-nowrap shrink-0"
          >
            BUGAPP-006
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#526073]"
          >
            <a
              href="#overview"
              className="hover:text-[#141923] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Overview
            </a>
            <a
              href="#sorting-office"
              className="hover:text-[#141923] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Sorting Office
            </a>
            <a
              href="#dispatch"
              className="hover:text-[#141923] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Dispatch
            </a>
            <a
              href="#routes"
              className="hover:text-[#141923] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Routes
            </a>
            <a
              href="#series"
              className="hover:text-[#141923] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Series
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('dispatch')}
              className="px-4 py-2 text-sm font-medium rounded-lg bg-[#005FCC] text-white hover:bg-[#004CA3] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Send Parcel
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-10 pb-14 md:pt-14 md:pb-20">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Left Copy Column */}
              <div className="lg:col-span-6 flex flex-col justify-between py-2">
                <div>
                  <p className="text-xs font-mono text-[#526073]">
                    Department of Tiny Deliveries · Series 006 of 000–999
                  </p>

                  <h1 className="font-display text-[clamp(2.5rem,5vw,4rem)] leading-[1.04] font-semibold tracking-tight text-[#141923] mt-4">
                    BUGAPP-006
                  </h1>

                  <p className="mt-4 text-base sm:text-lg text-[#526073] leading-relaxed max-w-xl">
                    A playful fictional postal bureau moving matchbox crates, clover maps, and dewdrop vials across miniature brass rails — run by smooth matte blue couriers.
                  </p>

                  {/* Prominent Exact Required Phrase */}
                  <div className="mt-7 p-5 sm:p-6 bg-white border border-[#141923] rounded-xl flex items-center justify-between gap-4 max-w-xl">
                    <div>
                      <p className="text-[11px] font-mono text-[#526073]">Official Franking Notice</p>
                      <p className="font-display text-2xl sm:text-3xl font-semibold text-[#005FCC] tracking-tight mt-1">
                        Bugs are free !!!
                      </p>
                    </div>
                    <BugBall size={44} withShadow className="shrink-0" />
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() => scrollToSection('dispatch')}
                      className="px-5 py-2.5 text-sm font-medium rounded-lg bg-[#141923] text-white hover:bg-[#005FCC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Stamp a tiny parcel
                    </button>
                    <a
                      href="#sorting-office"
                      className="text-sm font-medium text-[#141923] underline underline-offset-4 hover:text-[#005FCC] transition-colors whitespace-nowrap shrink-0"
                    >
                      Open sorting office
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Interactive SVG Cutaway Column */}
              <div className="lg:col-span-6">
                <HeroScene />
              </div>
            </div>

            {/* Operational Utility Strip */}
            <div className="mt-10 pt-6 border-t border-[#D8DCE3] grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <p className="text-xs text-[#526073]">Series position</p>
                <p className="font-mono text-2xl font-semibold text-[#141923] tabular-nums mt-1">
                  006 / 999
                </p>
                <p className="text-xs text-[#64748B] mt-0.5">Release 7 of 1,000</p>
              </div>
              <div>
                <p className="text-xs text-[#526073]">Standard postage</p>
                <p className="font-display text-2xl font-semibold text-[#005FCC] mt-1">
                  Bugs are free !!!
                </p>
                <p className="text-xs text-[#64748B] mt-0.5">Zero fees or checkout</p>
              </div>
              <div>
                <p className="text-xs text-[#526073]">Active parcels</p>
                <p className="font-mono text-2xl font-semibold text-[#141923] tabular-nums mt-1">
                  {metrics.active}
                </p>
                <p className="text-xs text-[#64748B] mt-0.5">Ready, sorted, or in transit</p>
              </div>
              <div>
                <p className="text-xs text-[#526073]">Delivered</p>
                <p className="font-mono text-2xl font-semibold text-[#141923] tabular-nums mt-1">
                  {metrics.delivered}
                </p>
                <p className="text-xs text-[#64748B] mt-0.5">Out of {metrics.total} logged locally</p>
              </div>
            </div>
          </div>
        </section>

        {/* 01 · Sorting Office */}
        <SortingOffice
          parcels={parcels}
          selectedParcelId={selectedParcelId}
          onSelectParcel={setSelectedParcelId}
          onAdvanceParcel={handleAdvanceParcel}
          onAssignChute={handleAssignChute}
          onAutoSortAll={handleAutoSortAll}
          onResetDemo={handleResetDemo}
          onRemoveParcel={handleRemoveParcel}
        />

        {/* 02 · Dispatch Desk */}
        <DispatchDesk
          preselectedRecipient={preselectedRecipient}
          onCreateParcel={handleCreateParcel}
          onInspectCreated={handleInspectCreated}
        />

        {/* 03 · Postal Route Map */}
        <RouteMap parcels={parcels} onSendToStation={handleSendToStation} />

        {/* 04 · 000–999 Series Directory */}
        <SeriesDirectory />

        {/* 05 · Courier Roll & Department Handbook */}
        <section className="py-16 md:py-24 border-t border-[#D8DCE3]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-mono text-[#526073] mb-2">05 · Courier Roll</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141923]">
                Four smooth matte couriers on duty
              </h2>
              <p className="mt-3 text-[15px] text-[#526073] leading-relaxed">
                Every courier in the Department of Tiny Deliveries is a smooth matte blue Bug Ball (<span className="font-mono text-[#141923]">#0080FF</span>) — completely faceless and limbless, travelling cleanly along brass rails beside its parcel format.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {COURIERS.map((courier) => (
                <article
                  key={courier.id}
                  className="bg-white border border-[#D8DCE3] rounded-xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="h-24 rounded-lg bg-[#F5F6F8] postal-grid-bg border border-[#ECEFF4] flex items-end justify-center gap-4 pb-3 px-4 mb-5">
                      <BugBall size={42} withShadow label={`${courier.name} smooth matte blue Bug Ball`} />
                      <ParcelGlyph format={courier.specialtyFormat} className="w-12 h-10 mb-1" />
                    </div>
                    <p className="text-xs font-mono text-[#526073]">
                      {courier.code} · Max {courier.maxLoadMg} mg
                    </p>
                    <h3 className="font-display text-xl font-semibold text-[#141923] mt-1">
                      {courier.name}
                    </h3>
                    <p className="text-xs font-medium text-[#005FCC] mt-0.5">{courier.routeLabel}</p>
                    <p className="text-sm text-[#526073] leading-relaxed mt-3">{courier.note}</p>
                  </div>
                  <p className="mt-5 pt-3 border-t border-[#ECEFF4] text-xs font-mono text-[#64748B] tabular-nums">
                    {courier.completedCount} logged runs
                  </p>
                </article>
              ))}
            </div>

            {/* Closing Department Notice */}
            <div className="mt-12 p-6 sm:p-8 rounded-xl bg-white border border-[#D8DCE3] flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <p className="font-display text-2xl sm:text-3xl font-semibold text-[#005FCC]">
                  Bugs are free !!!
                </p>
                <p className="mt-2 text-sm text-[#526073] leading-relaxed">
                  BUGAPP-006 runs entirely in your browser with CSS and SVG graphics only. There is no tracking, no analytics, no sign-in, no user account, and no payment or checkout of any kind. Parcels you create stay locally in this browser.
                </p>
              </div>
              <div className="shrink-0">
                <PostmarkStamp code="006" size={92} />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#D8DCE3] bg-white py-10">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="font-display text-lg font-semibold text-[#141923]">BUGAPP-006</p>
            <p className="text-xs text-[#526073] mt-1">
              Department of Tiny Deliveries · Series 006 of 000–999 · Bugs are free !!!
            </p>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 text-xs text-[#526073]">
            <a href="#overview" className="hover:text-[#141923] whitespace-nowrap">Overview</a>
            <a href="#sorting-office" className="hover:text-[#141923] whitespace-nowrap">Sorting Office</a>
            <a href="#dispatch" className="hover:text-[#141923] whitespace-nowrap">Dispatch</a>
            <a href="#routes" className="hover:text-[#141923] whitespace-nowrap">Routes</a>
            <a href="#series" className="hover:text-[#141923] whitespace-nowrap">Series</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
