import React from 'react';
import { ArrowUpRight, ChevronRight, Sparkles } from 'lucide-react';
import {
  BRAND_INFO,
  RECOMMENDED_LADIES_SALONS,
  RECOMMENDED_MENS_SALONS,
} from '../data/clickBahrainData';

export const SalonRecommendations: React.FC = () => {
  return (
    <>
      {/* Section 05 – Recommended Ladies Salon (Mirrors Reference Band 3) */}
      <section
        id="recommended-ladies"
        aria-labelledby="ladies-salon-heading"
        className="px-3 pt-12 pb-6 sm:px-6 sm:pt-16"
      >
        <div className="mx-auto max-w-[1360px]">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#F21F32]">
                {BRAND_INFO.name}
              </p>
              <h2
                id="ladies-salon-heading"
                className="mt-1.5 text-3xl font-medium tracking-tight text-[#111111] sm:text-4xl"
              >
                Recommended Ladies <span className="editorial-italic">Salon</span>
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="https://clickbahrain.com/beauty/bahrain-salons/ladies_salon"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-[#555555] transition-colors hover:text-[#F21F32]"
              >
                View all salons
              </a>
              <a
                href="https://clickbahrain.com/beauty/bahrain-salons/ladies_salon"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1 whitespace-nowrap rounded-full bg-[#F21F32] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#D11728]"
              >
                <span>Explore</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {RECOMMENDED_LADIES_SALONS.map((salon) => (
              <article
                key={salon.id}
                className="group flex flex-col justify-between rounded-[20px] bg-white p-4 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] text-[#777777]">
                    <span>Ladies Salon</span>
                    <span className="font-semibold text-[#F21F32] tabular-nums">
                      {String(salon.rank).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="my-5 flex h-36 items-center justify-center rounded-2xl bg-[#F8F9FA] p-4">
                    <img
                      src={salon.image}
                      alt={salon.name}
                      className="max-h-24 w-auto max-w-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold leading-snug text-[#111111]">
                      {salon.name}
                    </h3>
                    <a
                      href={salon.detailsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-0.5 whitespace-nowrap text-xs font-semibold text-[#F21F32] hover:underline"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>

                  <p className="mt-1.5 text-xs text-[#666666]">
                    {salon.location} · <span className="tabular-nums">{salon.contact}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Reference Band 4: Dark Rounded Container ("Where beauty meets intention.") */}
      <section aria-label="Click Beauty Overview" className="px-3 py-8 sm:px-6 sm:py-10">
        <div className="mx-auto max-w-[1360px] rounded-[28px] bg-[#080808] p-6 text-white sm:p-11">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#F21F32]">
                {BRAND_INFO.name}
              </p>
              <h2 className="mt-2 text-3xl font-medium tracking-tight text-white sm:text-4xl">
                Where beauty meets <span className="editorial-italic">Bahrain</span>.
              </h2>
            </div>

            <p className="max-w-sm text-xs leading-relaxed text-white/75 sm:text-sm">
              {BRAND_INFO.tagline}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left Showcase Card */}
            <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden rounded-[22px] bg-[#140A0C] p-6 lg:col-span-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 30% 50%, rgba(242, 31, 50, 0.25), transparent 65%)',
                }}
              />
              <div className="relative flex flex-col items-center gap-6 sm:flex-row">
                <img
                  src="/assets/clickbahrain/hbs_home_img.jpg"
                  alt="Click Beauty Portal"
                  className="h-56 w-auto rounded-2xl object-contain"
                  referrerPolicy="no-referrer"
                />

                <div className="max-w-xs rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F21F32] text-white">
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white">
                        Hair, Beauty &amp; Spa Guide
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed text-white/75">
                        {BRAND_INFO.guideIntro}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Click Beauty Spotlight Card */}
            <div className="flex flex-col justify-between rounded-[22px] bg-[#121212] p-6 lg:col-span-5">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#F21F32]">
                  Featured Salons
                </span>
                <h3 className="mt-2 text-xl font-medium text-white">
                  Ladies &amp; Mens Salons Directory
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/70">
                  Direct access to salon profiles, timings, phone contacts, and treatments across
                  Manama, Adliya, Seef, Saar, and Muharraq.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href="https://clickbahrain.com/beauty/bahrain-salons/ladies_salon"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#F21F32] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#D11728]"
                >
                  <span>Ladies Salon</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href="https://clickbahrain.com/beauty/bahrain-salons/mens_salon"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/15"
                >
                  <span>Mens Salon</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom 3-Column Stat Row */}
          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-white/15 pt-7 sm:grid-cols-3">
            <div>
              <div className="text-3xl font-medium text-[#F21F32] tabular-nums sm:text-4xl">
                72+
              </div>
              <p className="mt-1.5 text-xs text-white/70">
                salons, spas &amp; beauty stores listed in Click Beauty
              </p>
            </div>
            <div>
              <div className="text-3xl font-medium text-white tabular-nums sm:text-4xl">12</div>
              <p className="mt-1.5 text-xs text-white/70">
                dedicated beauty categories from Ladies Salon to Cosmetic Surgery
              </p>
            </div>
            <div>
              <div className="text-3xl font-medium text-white tabular-nums sm:text-4xl">34</div>
              <p className="mt-1.5 text-xs text-white/70">
                locations across Bahrain searchable via Quick Search
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 06 – Recommended Mens Salon (Mirrors Reference Band 5) */}
      <section
        id="recommended-mens"
        aria-labelledby="mens-salon-heading"
        className="px-3 py-10 sm:px-6 sm:py-14"
      >
        <div className="mx-auto max-w-[1360px]">
          <div className="mx-auto max-w-xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#F21F32]">
              Grooming &amp; Barbering
            </p>
            <h2
              id="mens-salon-heading"
              className="mt-2 text-3xl font-medium tracking-tight text-[#111111] sm:text-4xl"
            >
              Recommended Mens <span className="editorial-italic">Salon</span>
            </h2>
            <p className="mt-2.5 text-xs leading-relaxed text-[#555555] sm:text-sm">
              Featured men&apos;s hair studios, grooming lounges, and barber shops across Bahrain.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {RECOMMENDED_MENS_SALONS.map((salon) => (
              <article key={salon.id} className="group flex flex-col">
                <div className="flex h-48 items-center justify-center rounded-[20px] bg-white p-6 transition-transform duration-200 group-hover:-translate-y-0.5">
                  <img
                    src={salon.image}
                    alt={salon.name}
                    className="max-h-28 w-auto max-w-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="mt-3.5 px-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#F21F32] tabular-nums">
                      {String(salon.rank).padStart(2, '0')}
                    </span>
                    <span className="text-[11px] text-[#666666]">{salon.location}</span>
                  </div>

                  <h3 className="mt-1 text-base font-semibold text-[#111111]">{salon.name}</h3>

                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#555555]">
                    {salon.services}
                  </p>

                  <div className="mt-3">
                    <a
                      href={salon.detailsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#F21F32] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#D11728]"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
