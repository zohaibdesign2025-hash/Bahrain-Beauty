import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { BRAND_INFO, CLICK_BEAUTY_FOOTER_COLUMNS } from '../data/clickBahrainData';

export const FooterSection: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="click-beauty-footer"
      className="mt-8 border-t border-black/10 bg-[#ECEEEF] text-[#111111]"
    >
      <div className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6 lg:py-14">
        {/* Top Row matching Reference Band 7 Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-black/10 pb-10 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-2xl font-medium tracking-tight text-[#111111] sm:text-3xl">
              {BRAND_INFO.name}, <span className="editorial-italic">Hair, Beauty &amp; Spa</span>.
            </h2>
            <p className="mt-1.5 text-xs text-[#555555] sm:text-sm">{BRAND_INFO.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://clickbahrain.com/beauty/bahrain-salons"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-full bg-[#F21F32] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#D11728]"
            >
              <span>Browse Bahrain Salons</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="#quick-search"
              className="inline-flex min-h-[42px] items-center whitespace-nowrap rounded-full border border-black/15 bg-white px-5 py-2 text-xs font-semibold text-[#111111] transition-colors hover:border-[#F21F32] hover:text-[#F21F32]"
            >
              Quick Search
            </a>
          </div>
        </div>

        {/* Click Beauty Footer Columns ONLY (No parent Click Bahrain directory/restaurants) */}
        <div className="grid grid-cols-1 gap-10 border-b border-black/10 py-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <a
              href="https://clickbahrain.com/beauty/bahrain-salons"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pr-4 pl-2 shadow-xs"
            >
              <img
                src="/assets/clickbahrain/cb_logo_0.gif"
                alt="Click Beauty"
                className="h-8 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
              <span className="text-sm font-semibold text-[#111111]">{BRAND_INFO.name}</span>
            </a>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#555555]">
              {BRAND_INFO.welcome} {BRAND_INFO.tagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-5 lg:col-span-9">
            {CLICK_BEAUTY_FOOTER_COLUMNS.map((group) => (
              <div key={group.title}>
                <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#F21F32]">
                  {group.title}
                </h3>
                <ul className="mt-3 space-y-1.5">
                  {group.links.map((link) => {
                    const isInternal = link.href.startsWith('#');
                    return (
                      <li key={`${group.title}-${link.label}`}>
                        <a
                          href={link.href}
                          target={isInternal ? undefined : '_blank'}
                          rel={isInternal ? undefined : 'noopener noreferrer'}
                          className="block py-0.5 text-xs text-[#333333] transition-colors hover:text-[#F21F32]"
                        >
                          {link.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & Back to Top Row */}
        <div className="flex flex-col justify-between gap-4 pt-7 text-xs text-[#555555] sm:flex-row sm:items-center">
          <p className="font-medium text-[#111111]">
            &copy; 2003 - 2026 {BRAND_INFO.name}. All Rights Reserved.
          </p>

          <p className="text-xs text-[#555555]">{BRAND_INFO.tagline}</p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex w-fit items-center gap-1 rounded-full bg-[#F21F32] px-3.5 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#D11728]"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};
