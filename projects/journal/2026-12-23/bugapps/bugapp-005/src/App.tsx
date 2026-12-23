/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  AntennaConfig,
  DEFAULT_WORKSHOP_CONFIG,
  SPECIMENS,
  SavedSpecimen,
  Specimen,
} from './data/antennae';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SeriesIndexSection } from './components/SeriesIndexSection';
import { CatalogueSection } from './components/CatalogueSection';
import { WorkshopSection } from './components/WorkshopSection';
import { RegulationsSection } from './components/RegulationsSection';
import { Footer } from './components/Footer';
import { SpecimenModal } from './components/SpecimenModal';
import { CertificateModal, CertificatePayload } from './components/CertificateModal';

const STORAGE_SAVED_KEY = 'bugapp-005-saved-specimens';
const STORAGE_STAMPS_KEY = 'bugapp-005-stamped-ids';

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [selectedSpecimen, setSelectedSpecimen] = useState<Specimen | null>(null);
  const [certificate, setCertificate] = useState<CertificatePayload | null>(null);

  const [workshopConfig, setWorkshopConfig] = useState<AntennaConfig>({
    ...DEFAULT_WORKSHOP_CONFIG,
  });
  const [specimenName, setSpecimenName] = useState('The Grand Pom-Pom Spiral');
  const [specimenNotes, setSpecimenNotes] = useState('');

  const [savedSpecimens, setSavedSpecimens] = useState<SavedSpecimen[]>(() =>
    loadJson<SavedSpecimen[]>(STORAGE_SAVED_KEY, [])
  );
  const [stampedIds, setStampedIds] = useState<string[]>(() =>
    loadJson<string[]>(STORAGE_STAMPS_KEY, ['reluctant-question'])
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(savedSpecimens));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [savedSpecimens]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_STAMPS_KEY, JSON.stringify(stampedIds));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [stampedIds]);

  const scrollToWorkshop = () => {
    document.getElementById('workshop')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleToggleStamp = (id: string) => {
    setStampedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleLoadIntoWorkshop = (specimen: Specimen) => {
    setWorkshopConfig({ ...specimen.config });
    setSpecimenName(`${specimen.name} (Draft)`);
    setSpecimenNotes(specimen.sightingHabit);
    setSelectedSpecimen(null);
    window.setTimeout(scrollToWorkshop, 60);
  };

  const handleSaveSpecimen = () => {
    const filingNumber = `MIN-005-${String(savedSpecimens.length + 1).padStart(3, '0')}`;
    const entry: SavedSpecimen = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      filingNumber,
      name: specimenName.trim() || 'Untitled Field Specimen',
      notes: specimenNotes.trim(),
      createdAt: new Date().toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      config: { ...workshopConfig },
    };
    setSavedSpecimens((prev) => [entry, ...prev]);
  };

  const handleLoadSaved = (item: SavedSpecimen) => {
    setWorkshopConfig({ ...item.config });
    setSpecimenName(item.name);
    setSpecimenNotes(item.notes);
    scrollToWorkshop();
  };

  const handleDeleteSaved = (id: string) => {
    setSavedSpecimens((prev) => prev.filter((item) => item.id !== id));
  };

  const handleBoostSilliness = () => {
    setWorkshopConfig((prev) => ({
      ...prev,
      shaft: prev.shaft === 'arch' || prev.shaft === 'stepped' ? 'spiral' : prev.shaft,
      tip: prev.tip === 'orb' ? 'pompom' : prev.tip,
      height: Math.max(prev.height, 114),
      curl: Math.max(prev.curl, 85),
      asymmetry: Math.abs(prev.asymmetry) < 8 ? 16 : prev.asymmetry,
    }));
    scrollToWorkshop();
  };

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#14181F]">
      <Header onJumpToWorkshop={scrollToWorkshop} />

      <main>
        <HeroSection
          specimens={SPECIMENS}
          onInspectSpecimen={setSelectedSpecimen}
          onJumpToWorkshop={scrollToWorkshop}
        />

        <SeriesIndexSection />

        <CatalogueSection
          specimens={SPECIMENS}
          stampedIds={stampedIds}
          onInspectSpecimen={setSelectedSpecimen}
        />

        <WorkshopSection
          config={workshopConfig}
          specimenName={specimenName}
          specimenNotes={specimenNotes}
          savedSpecimens={savedSpecimens}
          onChangeConfig={setWorkshopConfig}
          onChangeName={setSpecimenName}
          onChangeNotes={setSpecimenNotes}
          onSaveSpecimen={handleSaveSpecimen}
          onLoadSaved={handleLoadSaved}
          onDeleteSaved={handleDeleteSaved}
          onOpenCertificate={setCertificate}
        />

        <RegulationsSection
          workshopConfig={workshopConfig}
          onBoostSilliness={handleBoostSilliness}
        />
      </main>

      <Footer />

      <SpecimenModal
        specimen={selectedSpecimen}
        isStamped={selectedSpecimen ? stampedIds.includes(selectedSpecimen.id) : false}
        onClose={() => setSelectedSpecimen(null)}
        onToggleStamp={handleToggleStamp}
        onLoadIntoWorkshop={handleLoadIntoWorkshop}
      />

      <CertificateModal
        payload={certificate}
        onClose={() => setCertificate(null)}
      />
    </div>
  );
}
