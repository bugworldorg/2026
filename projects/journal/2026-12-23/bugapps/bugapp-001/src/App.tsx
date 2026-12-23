/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnatomySection } from './components/AnatomySection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SeriesExplorer } from './components/SeriesExplorer';
import { SlugPlayground } from './components/SlugPlayground';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F6F7F9] text-[#111315]">
      <Header />
      <main>
        <Hero />
        <SlugPlayground />
        <AnatomySection />
        <SeriesExplorer />
      </main>
      <Footer />
    </div>
  );
}
