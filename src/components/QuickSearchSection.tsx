import React, { useMemo, useState } from 'react';
import { ArrowUpRight, MapPin, Search, Sparkles } from 'lucide-react';
import {
  BRAND_INFO,
  MAIN_NAV_ITEMS,
  RECOMMENDED_LADIES_SALONS,
  RECOMMENDED_MENS_SALONS,
  SALON_LOCATIONS,
  SALON_TYPES,
} from '../data/clickBahrainData';

interface QuickSearchSectionProps {
  selectedType: string;
  onChangeType: (value: string) => void;
}

export const QuickSearchSection: React.FC<QuickSearchSectionProps> = ({
  selectedType,
  onChangeType,
}) => {
  const [selectedLocation, setSelectedLocation] = useState<string>('Anywhere');

  const allFeaturedSalons = useMemo(
    () => [...RECOMMENDED_LADIES_SALONS, ...RECOMMENDED_MENS_SALONS],
    []
  );

  const isFiltering = selectedType !== 'Any' || selectedLocation !== 'Anywhere';

  const matchingSalons = useMemo(() => {
    if (!isFiltering) return [];
    return allFeaturedSalons.filter((salon) => {
      const matchesType =
        selectedType === 'Any' ||
        salon.category.toLowerCase() === selectedType.toLowerCase() ||
        salon.services.toLowerCase().includes(selectedType.toLowerCase());

      const normalizedLoc = selectedLocation.trim().toLowerCase();
      const matchesLocation =
        selectedLocation === 'Anywhere' ||
        salon.locations.some((loc) => loc.toLowerCase().includes(normalizedLoc)) ||
        salon.location.toLowerCase().includes(normalizedLoc);

      return matchesType && matchesLocation;
    });
  }, [allFeaturedSalons, isFiltering, selectedLocation, selectedType]);

  const beautyCategories = MAIN_NAV_ITEMS.filter(
    (item) => item.label !== 'HOME' && item.label !== 'COMPETITORS' && item.label !== 'CONTACT US'
  );

  return (
    <section
      id="quick-search"
      aria-labelledby="quick-search-heading"
      className="px-3 pt-5 sm:px-6 sm:pt-6"
    >
      {/* Reference Band 2: Two-Column Rounded Split Cards */}
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Left White Card: Click Beauty Quick Search */}
        <div className="flex flex-col justify-between rounded-[24px] bg-white p-6 sm:p-9">
          <div>
            <div className="grid grid-cols-1 items-start gap-5 sm:grid-cols-12">
              <div className="sm:col-span-7">
                <p className="text-xs leading-relaxed text-[#555555]">
                  {BRAND_INFO.guideIntro}
                </p>
                <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#F21F32]/25 bg-[#F21F32]/5 px-3.5 py-1.5 text-xs font-medium text-[#F21F32]">
                  <span>{BRAND_INFO.name}</span>
                  <span aria-hidden="true">·</span>
                  <span>Bahrain Salons</span>
                </div>
              </div>

              <div className="flex justify-start sm:col-span-5 sm:justify-end">
                <div className="overflow-hidden rounded-2xl border border-black/5 bg-[#F3F4F5] p-1.5">
                  <img
                    src="/assets/clickbahrain/hbs_home_img.jpg"
                    alt="Click Beauty Guide"
                    className="h-32 w-auto rounded-xl object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>

            {/* Quick Search Form posting directly to Click Beauty Bahrain Salons */}
            <form
              name="hbssearch"
              id="hbssearch"
              action="https://clickbahrain.com/beauty/bahrain-salons"
              method="post"
              target="_blank"
              className="mt-7 rounded-2xl border border-black/10 bg-[#F3F4F5] p-4 sm:p-5"
            >
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-12 sm:items-end">
                <div className="sm:col-span-5">
                  <label
                    htmlFor="salontype-select"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#111111]"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#F21F32]" aria-hidden="true" />
                    <span>Select Type</span>
                  </label>
                  <select
                    id="salontype-select"
                    name="salontype"
                    value={selectedType === 'Any' ? ' ' : selectedType}
                    onChange={(e) => {
                      const val = e.target.value;
                      onChangeType(val.trim() === '' ? 'Any' : val);
                    }}
                    className="min-h-[44px] w-full rounded-xl border border-black/15 bg-white px-3 py-2 text-sm font-medium text-[#111111] focus:border-[#F21F32] focus:outline-none focus:ring-2 focus:ring-[#F21F32]/20"
                  >
                    {SALON_TYPES.map((typeOption) => (
                      <option key={typeOption} value={typeOption === 'Any' ? ' ' : typeOption}>
                        {typeOption}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-5">
                  <label
                    htmlFor="salonlocation-select"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#111111]"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#F21F32]" aria-hidden="true" />
                    <span>and Location</span>
                  </label>
                  <select
                    id="salonlocation-select"
                    name="salonlocation"
                    value={selectedLocation === 'Anywhere' ? ' ' : selectedLocation}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSelectedLocation(val.trim() === '' ? 'Anywhere' : val);
                    }}
                    className="min-h-[44px] w-full rounded-xl border border-black/15 bg-white px-3 py-2 text-sm font-medium text-[#111111] focus:border-[#F21F32] focus:outline-none focus:ring-2 focus:ring-[#F21F32]/20"
                  >
                    {SALON_LOCATIONS.map((locationOption) => (
                      <option
                        key={locationOption}
                        value={locationOption === 'Anywhere' ? ' ' : locationOption}
                      >
                        {locationOption}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#F21F32] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#D11728] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F21F32]"
                  >
                    <Search className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GO</span>
                  </button>
                </div>
              </div>
            </form>

            {isFiltering && (
              <div className="mt-4 rounded-2xl border border-[#F21F32]/20 bg-[#F21F32]/5 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
                  <p className="text-xs font-semibold text-[#111111]">
                    Matches for <span className="text-[#F21F32]">{selectedType}</span> in{' '}
                    <span>{selectedLocation}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onChangeType('Any');
                      setSelectedLocation('Anywhere');
                    }}
                    className="text-xs font-semibold text-[#F21F32] underline underline-offset-4"
                  >
                    Reset
                  </button>
                </div>

                {matchingSalons.length > 0 ? (
                  <ul className="divide-y divide-black/10">
                    {matchingSalons.map((salon) => (
                      <li
                        key={`${salon.category}-${salon.id}`}
                        className="flex flex-wrap items-center justify-between gap-2 py-2.5"
                      >
                        <div>
                          <div className="text-xs font-semibold text-[#111111]">{salon.name}</div>
                          <div className="text-[11px] text-[#555555]">
                            {salon.category} · {salon.location}
                          </div>
                        </div>
                        <a
                          href={salon.detailsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full bg-[#F21F32] px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-[#D11728]"
                        >
                          <span>View Details</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-[#555555]">
                    Press <strong className="text-[#F21F32]">GO</strong> above to search all 72+
                    salons on Click Beauty.
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="mt-8 border-t border-black/10 pt-5">
            <span className="text-xs font-medium text-[#F21F32]">Click Beauty Search</span>
            <h2
              id="quick-search-heading"
              className="mt-1 text-2xl font-medium tracking-tight text-[#111111] sm:text-3xl"
            >
              Quick <span className="editorial-italic">Search</span> across Bahrain
            </h2>
          </div>
        </div>

        {/* Right Editorial Card: Click Beauty Categories */}
        <div
          id="beauty-categories"
          className="relative flex flex-col justify-between overflow-hidden rounded-[24px] p-6 text-white sm:p-9"
          style={{
            background:
              'radial-gradient(circle at 80% 25%, rgba(242, 31, 50, 0.55), transparent 60%), linear-gradient(155deg, #24090C 0%, #14080A 55%, #0D0D0D 100%)',
          }}
        >
          <div>
            <span className="inline-block rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-medium text-white">
              Click Beauty
            </span>

            <h3 className="mt-5 text-2xl font-medium leading-tight text-white sm:text-4xl">
              Explore <span className="editorial-italic text-[#FF8A95]">Click Beauty</span>{' '}
              categories
            </h3>

            <p className="mt-4 max-w-md text-xs leading-relaxed text-white/80 sm:text-sm">
              Browse every category inside the Click Beauty portal—salons, spas, hair removal,
              wedding specialists, dermatologists, and stores.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {beautyCategories.map((cat) => (
                <a
                  key={cat.label}
                  href={cat.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[42px] items-center justify-between rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium uppercase tracking-wide text-white transition-colors hover:border-[#F21F32] hover:bg-[#F21F32]"
                >
                  <span className="truncate">{cat.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between pt-4">
            <span className="text-xs text-white/70">{BRAND_INFO.tagline}</span>
            <a
              href="https://clickbahrain.com/beauty/bahrain-salons"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Browse all salons on Click Beauty"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F21F32] text-white transition-colors hover:bg-[#D11728]"
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
