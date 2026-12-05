import { ArrowDown } from 'lucide-react';
import { FLAGSHIP_PRODUCT, HERO_IMAGE, LOGO_IMAGE } from '../data/menu';
import { Translations } from '../data/translations';
import { Language } from '../types';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  t: Translations;
}

const LANG_OPTIONS: { code: Language; label: string }[] = [
  { code: 'uz', label: 'O‘Z' },
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
];

export function HeroSection({ lang, onChangeLang, t }: HeroSectionProps) {
  return (
    <section id="top" className="pt-8 pb-12 sm:pt-12 sm:pb-16">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: ELOSH Identity, Quote & Editorial Intro */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              {/* Language Switcher + Circular Brand Emblem */}
              <div className="flex items-center justify-between gap-4 mb-6">
                <div
                  role="group"
                  aria-label="Language"
                  className="inline-flex items-center p-1 bg-[#F2ECE1] border border-[#E4DCCD] rounded-lg"
                >
                  {LANG_OPTIONS.map((opt) => (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => onChangeLang(opt.code)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        lang === opt.code
                          ? 'bg-[#0E3B2E] text-white'
                          : 'text-[#55625D] hover:text-[#14211D]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Circular ELOSH Logo Lockup */}
              <div className="flex items-center gap-4 mb-5">
                <img
                  src={LOGO_IMAGE}
                  alt="ELOSH"
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border border-[#E4DCCD] shrink-0"
                />
                <p className="text-[13px] font-medium text-[#8C5A1B] leading-snug">
                  {t.hero.eyebrow}
                </p>
              </div>

              <h1
                className="font-display font-semibold text-[#0E3B2E] tracking-[-0.015em] leading-[1.04] mb-4"
                style={{ fontSize: 'clamp(2.5rem, 4.4vw, 4rem)' }}
              >
                {FLAGSHIP_PRODUCT.title[lang]}
              </h1>

              {/* Editorial Pull-Quote */}
              <blockquote className="py-3.5 my-4 border-t border-b border-[#E4DCCD]">
                <p className="font-display italic text-lg sm:text-[22px] font-medium text-[#0E3B2E] leading-snug">
                  {t.hero.quote}
                </p>
              </blockquote>

              <p className="text-[15px] sm:text-base text-[#55625D] leading-[1.65] mb-3">
                {FLAGSHIP_PRODUCT.subtitle[lang]}
              </p>

              <p className="text-xs font-medium text-[#0E3B2E]/85 mb-8">
                {FLAGSHIP_PRODUCT.ingredientsLine[lang]}
              </p>
            </div>

            {/* Navigation Anchors to Chef First, Order Directly After */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#order"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#C87A19] hover:bg-[#A9640E] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[48px]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <a
                href="#chef"
                className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-semibold text-[#0E3B2E] bg-[#F2ECE1] hover:bg-[#E8DFCE] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[48px]"
              >
                {t.hero.secondaryCta}
              </a>
            </div>
          </div>

          {/* Right Column: Dominant Single Illustrative Osh Photograph */}
          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[340px] sm:min-h-[460px] lg:min-h-[540px] rounded-2xl overflow-hidden border border-[#E4DCCD] bg-[#EFE9DF]">
              <ResilientImage
                src={HERO_IMAGE}
                alt={FLAGSHIP_PRODUCT.title[lang]}
                fallbackLabel={FLAGSHIP_PRODUCT.title[lang]}
                className="w-full h-full object-cover aspect-[4/3] lg:aspect-auto"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B2A21]/90 via-[#0B2A21]/40 to-transparent p-6 sm:p-8">
                <p className="font-display text-xl sm:text-2xl font-semibold text-white mb-1">
                  {t.hero.imageCaption}
                </p>
                <p className="text-xs sm:text-sm text-[#E8DFCE]">
                  {t.hero.imageSubcaption}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Quality Pillars Strip */}
        <div
          id="pillars"
          className="mt-12 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-[#E4DCCD] divide-y sm:divide-y-0 sm:divide-x divide-[#E4DCCD] scroll-mt-24"
        >
          {t.hero.pillars.map((pillar, idx) => (
            <div key={idx} className="py-5 sm:px-6 first:sm:pl-0 last:sm:pr-0">
              <div className="text-sm font-semibold text-[#0E3B2E] mb-1">
                {pillar.title}
              </div>
              <p className="text-xs sm:text-[13px] text-[#55625D] leading-relaxed">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
