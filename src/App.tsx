import React, { useState } from 'react';
import { HeroBanner } from './components/HeroBanner';
import { QuickSearchSection } from './components/QuickSearchSection';
import { SalonRecommendations } from './components/SalonRecommendations';
import { HomepageDirectoryContent } from './components/HomepageDirectoryContent';
import { FooterSection } from './components/FooterSection';

export default function App() {
  const [selectedType, setSelectedType] = useState<string>('Any');

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F3F4F5] text-[#111111]">
      <main>
        {/* Section 01 – Header, Section 02 – Main Navigation, Section 03 – Main Hero Banner */}
        <HeroBanner onSelectCategory={setSelectedType} />

        {/* Section 04 – Quick Search */}
        <QuickSearchSection selectedType={selectedType} onChangeType={setSelectedType} />

        {/* Section 05 – Recommended Ladies Salon & Section 06 – Recommended Mens Salon */}
        <SalonRecommendations />

        {/* Section 07 – Existing Homepage Content (Bahrain News & Directory) */}
        <HomepageDirectoryContent />
      </main>

      {/* Section 08 – Footer */}
      <FooterSection />
    </div>
  );
}
