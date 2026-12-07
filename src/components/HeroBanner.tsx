import React from 'react';
import { ChevronRight, Sparkles } from 'lucide-react';
import { BRAND_INFO, MAIN_NAV_ITEMS } from '../data/clickBahrainData';
import { HeaderNav } from './HeaderNav';

interface HeroBannerProps {
  onSelectCategory?: (categoryKey: string) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onSelectCategory }) => {
  const featuredServices = MAIN_NAV_ITEMS.slice(1, 5);

  return (
    <div className="px-3 pt-3 sm:px-6 sm:pt-5">
      <section
        aria-label="Click Beauty Hero Banner"
        className="relative mx-auto max-w-[1360px] overflow-hidden rounded-[28px] bg-[#16080A] text-white"
      >
        {/* Editorial dark crimson studio backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 68% at 24% 38%, rgba(242, 31, 50, 0.30), transparent 72%), radial-gradient(ellipse 55% 65% at 76% 42%, rgba(242, 31, 50, 0.16), transparent 72%), linear-gradient(135deg, #1E0A0D 0%, #12080A 55%, #0D0B0C 100%)',
          }}
        />

        {/* Integrated Click Beauty Header + 12-Item Navigation */}
        <HeaderNav onSelectCategory={onSelectCategory} />

        {/* Hero Content Grid matching Reference Band 1 */}
        <div className="relative px-5 pt-10 pb-8 sm:px-9 sm:pt-14 sm:pb-10 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Editorial Headline & Intro */}
            <div className="lg:col-span-5">
              <p className="mb-3 text-xs font-medium tracking-wide text-white/75 sm:text-sm">
                {BRAND_INFO.welcome}
              </p>

              <h1 className="text-3xl font-medium leading-[1.08] tracking-tight text-white sm:text-5xl">
                Bahrain&apos;s FIRST{' '}
                <span className="editorial-italic text-[#FF7A86]">Hair, Beauty</span> &amp; Spa
                Portal !!
              </h1>

              <p className="mt-5 max-w-md text-sm leading-relaxed text-white/80">
                {BRAND_INFO.guideIntro}
              </p>
            </div>

            {/* Center Original Click Beauty Hero Banner Image */}
            <div className="flex justify-center lg:col-span-3">
              <a
                href="https://clickbahrain.com/beauty/bahrain-salons"
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden rounded-[22px] border border-white/20 bg-white/10 p-2 backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5"
                title="Click Beauty - Hair, Beauty & Spa"
              >
                <div className="overflow-hidden rounded-[16px] bg-black">
                  <img
                    src="/assets/clickbahrain/hbs_home_img.jpg"
                    alt="Click Beauty Hair, Beauty and Spa Portal"
                    className="h-auto w-[230px] max-w-full object-contain sm:w-[250px]"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </a>
            </div>

            {/* Right-Side Frosted Glass Beauty Portal Callout (Mirrors Reference Glass Box) */}
            <div className="lg:col-span-4">
              <div className="rounded-[22px] border border-white/20 bg-white/10 p-5 backdrop-blur-md">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F21F32] text-white">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{BRAND_INFO.name}</div>
                    <p className="mt-1 text-xs leading-relaxed text-white/80">
                      {BRAND_INFO.tagline}
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 border-t border-white/15 pt-4">
                  {featuredServices.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[40px] items-center justify-between rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-[11px] font-medium uppercase tracking-wide text-white transition-colors hover:border-[#F21F32] hover:bg-[#F21F32]"
                    >
                      <span className="truncate">{item.label}</span>
                      <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-75" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Frosted Pill Action Bar + Right Caption */}
          <div className="mt-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="inline-flex w-fit items-center gap-4 rounded-full border border-white/20 bg-white/10 py-1.5 pr-1.5 pl-5 backdrop-blur-md">
              <span className="text-xs font-medium text-white">Explore all salons</span>
              <a
                href="https://clickbahrain.com/beauty/bahrain-salons"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1 whitespace-nowrap rounded-full bg-[#F21F32] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#D11728]"
              >
                <span>Explore</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <p className="max-w-xs text-left text-xs leading-relaxed text-white/75 sm:text-right">
              {BRAND_INFO.welcome} {BRAND_INFO.tagline}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
