import { ClipboardList, ShoppingBag } from 'lucide-react';
import { LOGO_IMAGE } from '../data/menu';
import { Translations } from '../data/translations';

interface TopBarProps {
  t: Translations;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAdmin: () => void;
}

export function TopBar({ t, cartCount, onOpenCart, onOpenAdmin }: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-sm border-b border-[#E4DCCD]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single circular logo + ELOSH wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 font-display text-2xl sm:text-[28px] font-bold tracking-tight text-[#0E3B2E] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <img
            src={LOGO_IMAGE}
            alt={t.brandName}
            className="w-9 h-9 rounded-full object-cover border border-[#E4DCCD]"
          />
          <span>{t.brandName}</span>
        </a>

        {/* Zone 2: Concise single-line nav links matching page order + Orders desk */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#55625D]"
        >
          <a
            href="#chef"
            className="hover:text-[#0E3B2E] hover:underline underline-offset-4 decoration-[#C87A19] transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.chef}
          </a>
          <a
            href="#order"
            className="hover:text-[#0E3B2E] hover:underline underline-offset-4 decoration-[#C87A19] transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.order}
          </a>
          <a
            href="#location"
            className="hover:text-[#0E3B2E] hover:underline underline-offset-4 decoration-[#C87A19] transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.location}
          </a>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="hover:text-[#0E3B2E] hover:underline underline-offset-4 decoration-[#C87A19] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.admin}
          </button>
        </nav>

        {/* Zone 3: 1 primary action + compact mobile orders trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenAdmin}
            aria-label={t.nav.admin}
            title={t.nav.admin}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg border border-[#E4DCCD] text-[#0E3B2E] hover:bg-[#F2ECE1] transition-colors cursor-pointer"
          >
            <ClipboardList className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2.5 px-4 py-2.5 text-sm font-semibold text-white bg-[#0E3B2E] hover:bg-[#195141] rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
          >
            <ShoppingBag className="w-4 h-4 text-[#F3C57E]" strokeWidth={1.8} />
            <span>{t.nav.cart}</span>
            {cartCount > 0 && (
              <span className="tabular-nums font-mono text-xs px-1.5 py-0.5 rounded bg-[#C87A19] text-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
