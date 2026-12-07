import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { BRAND_INFO, MAIN_NAV_ITEMS } from '../data/clickBahrainData';

export const HomepageDirectoryContent: React.FC = () => {
  const specialtyLinks = MAIN_NAV_ITEMS.filter(
    (item) => item.label !== 'HOME' && item.label !== 'COMPETITORS' && item.label !== 'CONTACT US'
  );

  return (
    <section
      aria-label="Click Beauty Salons Directory Spotlight"
      className="px-3 py-6 sm:px-6 sm:py-8"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Reference Band 6: Wide Rounded Banner strictly for Click Beauty */}
        <div
          className="relative overflow-hidden rounded-[28px] p-7 text-white sm:p-11"
          style={{
            background:
              'radial-gradient(ellipse 65% 80% at 85% 40%, rgba(242, 31, 50, 0.45), transparent 65%), linear-gradient(135deg, #17090B 0%, #1F0D10 50%, #101010 100%)',
          }}
        >
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#F21F32]">
                {BRAND_INFO.name}
              </p>
              <h2 className="mt-2 text-3xl font-medium leading-tight text-white sm:text-4xl">
                Find your next <span className="editorial-italic">Salon &amp; Spa</span> in
                Bahrain.
              </h2>
              <p className="mt-3 max-w-lg text-xs leading-relaxed text-white/80 sm:text-sm">
                {BRAND_INFO.guideIntro}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {specialtyLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-white backdrop-blur-md transition-colors hover:border-[#F21F32] hover:bg-[#F21F32]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {/* Bottom-Right Frosted Glass Callout matching Reference Band 6 */}
            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <div className="w-full max-w-sm rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F21F32] text-white">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white">
                      {BRAND_INFO.name} Directory
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-white/80">
                      {BRAND_INFO.tagline}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
