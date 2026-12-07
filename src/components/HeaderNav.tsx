import React, { useState } from 'react';
import { Menu, Search, X, ExternalLink } from 'lucide-react';
import { BRAND_INFO, MAIN_NAV_ITEMS } from '../data/clickBahrainData';

interface HeaderNavProps {
  onSelectCategory?: (categoryKey: string) => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({ onSelectCategory }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="relative z-30">
      {/* Top Overlay Header Bar inside Rounded Hero (Reference Band 1) */}
      <div className="flex items-center justify-between gap-4 border-b border-white/15 px-4 py-3.5 sm:px-7 sm:py-4">
        {/* Left: Click Beauty Brand Lockup */}
        <a
          href="https://clickbahrain.com/beauty/bahrain-salons"
          target="_blank"
          rel="noopener noreferrer"
          className="flex shrink-0 items-center gap-2.5 rounded-full bg-white/10 py-1 pr-4 pl-1.5 backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F21F32]"
          aria-label="Click Beauty Home"
        >
          <span className="flex items-center rounded-full bg-white px-2.5 py-1">
            <img
              src="/assets/clickbahrain/cb_logo_0.gif"
              alt="Click Beauty"
              className="h-6 w-auto object-contain sm:h-7"
              referrerPolicy="no-referrer"
            />
          </span>
          <span className="text-sm font-semibold tracking-tight text-white">
            {BRAND_INFO.name}
          </span>
        </a>

        {/* Center: Clean Beauty Portal Quick Links (Reference Center Translucent Nav) */}
        <nav
          aria-label="Click Beauty Section Links"
          className="hidden items-center gap-1 rounded-full border border-white/15 bg-black/25 px-2 py-1 backdrop-blur-md md:flex"
        >
          <a
            href="#quick-search"
            className="whitespace-nowrap shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium text-white/90 transition-colors hover:bg-white/15 hover:text-white"
          >
            Quick Search
          </a>
          <a
            href="#recommended-ladies"
            className="whitespace-nowrap shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium text-white/90 transition-colors hover:bg-white/15 hover:text-white"
          >
            Ladies Salon
          </a>
          <a
            href="#recommended-mens"
            className="whitespace-nowrap shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium text-white/90 transition-colors hover:bg-white/15 hover:text-white"
          >
            Mens Salon
          </a>
          <a
            href="#beauty-categories"
            className="whitespace-nowrap shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium text-white/90 transition-colors hover:bg-white/15 hover:text-white"
          >
            Categories
          </a>
        </nav>

        {/* Right: Primary #F21F32 Pill CTA + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-2.5">
          <a
            href="#quick-search"
            className="inline-flex min-h-[38px] items-center gap-2 whitespace-nowrap shrink-0 rounded-full bg-[#F21F32] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#D11728] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Quick Search</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20 lg:hidden"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Main Click Beauty Navigation (All 12 Original Items in Exact Order) */}
      <nav
        aria-label="Click Beauty Main Navigation"
        className="hidden border-b border-white/10 bg-black/25 px-4 py-2 backdrop-blur-md sm:px-7 lg:block"
      >
        <ul className="flex flex-wrap items-center justify-between gap-x-1.5 gap-y-1">
          {MAIN_NAV_ITEMS.map((item, idx) => {
            const isInternal = item.href.startsWith('#');
            return (
              <li key={item.label} className="shrink-0">
                <a
                  href={item.href}
                  target={isInternal ? undefined : '_blank'}
                  rel={isInternal ? undefined : 'noopener noreferrer'}
                  onClick={() => {
                    if (item.categoryKey && onSelectCategory) {
                      onSelectCategory(item.categoryKey);
                    }
                  }}
                  className={`inline-block whitespace-nowrap shrink-0 rounded-full px-2.5 py-1.5 text-[11px] font-medium uppercase tracking-wide transition-colors duration-150 ${
                    idx === 0
                      ? 'bg-[#F21F32] text-white'
                      : 'text-white/90 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Mobile Responsive Navigation Drawer (Click Beauty 12 Items Only) */}
      {mobileMenuOpen && (
        <div className="border-b border-white/15 bg-[#121212]/95 px-4 py-4 backdrop-blur-lg lg:hidden">
          <p className="mb-3 text-xs font-medium text-[#F21F32]">{BRAND_INFO.tagline}</p>
          <nav aria-label="Mobile Click Beauty Navigation">
            <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {MAIN_NAV_ITEMS.map((item, idx) => {
                const isInternal = item.href.startsWith('#');
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={isInternal ? undefined : '_blank'}
                      rel={isInternal ? undefined : 'noopener noreferrer'}
                      onClick={() => {
                        if (item.categoryKey && onSelectCategory) {
                          onSelectCategory(item.categoryKey);
                        }
                        setMobileMenuOpen(false);
                      }}
                      className={`flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2 text-xs font-semibold uppercase tracking-wide transition-colors ${
                        idx === 0
                          ? 'bg-[#F21F32] text-white'
                          : 'text-white/90 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
};
