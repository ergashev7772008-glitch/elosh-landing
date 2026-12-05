import { ArrowDown } from 'lucide-react';
import { CHEF_PHOTO, LOGO_IMAGE } from '../data/menu';
import { Translations } from '../data/translations';
import { ResilientImage } from './ResilientImage';

interface ChefSectionProps {
  t: Translations;
}

export function ChefSection({ t }: ChefSectionProps) {
  return (
    <section
      id="chef"
      className="py-16 sm:py-24 bg-[#F2ECE1]/65 border-t border-[#E4DCCD] scroll-mt-24"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Sharp Unobstructed Portrait of Elyor Iskandarov */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-[#E4DCCD] rounded-2xl overflow-hidden">
              <div className="aspect-[3/4] w-full bg-[#EFE9DF]">
                <ResilientImage
                  src={CHEF_PHOTO}
                  alt={t.chef.imageAlt}
                  fallbackLabel={t.chef.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="px-5 py-4 border-t border-[#E4DCCD] flex items-center gap-3.5 bg-white">
                <img
                  src={LOGO_IMAGE}
                  alt={t.brandName}
                  className="w-11 h-11 rounded-full object-cover border border-[#E4DCCD] shrink-0"
                />
                <div>
                  <div className="font-display text-xl font-semibold text-[#0E3B2E] leading-tight">
                    {t.chef.name}
                  </div>
                  <div className="text-xs text-[#8C5A1B] font-medium">
                    {t.chef.experienceTitle}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Elyor Iskandarov Story & 21 Years Experience */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-medium text-[#8C5A1B] mb-2.5">
                {t.chef.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#0E3B2E] tracking-tight leading-[1.1] mb-2">
                {t.chef.name}
              </h2>
              <p className="text-base sm:text-lg font-medium text-[#C87A19] mb-5">
                {t.chef.experienceTitle}
              </p>

              <p className="text-[15px] sm:text-base text-[#55625D] leading-[1.7] mb-3.5">
                {t.chef.bio1}
              </p>
              <p className="text-[15px] sm:text-base text-[#55625D] leading-[1.7]">
                {t.chef.bio2}
              </p>
            </div>

            <blockquote className="py-4 border-t border-b border-[#E4DCCD]">
              <p className="font-display italic text-lg sm:text-xl text-[#0E3B2E] leading-snug">
                {t.chef.quote}
              </p>
            </blockquote>

            {/* 3-Column Chef & Brand Highlights */}
            <div className="grid grid-cols-3 gap-4 py-2">
              {t.chef.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-[#E4DCCD] rounded-xl p-4"
                >
                  <div className="font-display text-2xl sm:text-3xl font-semibold text-[#0E3B2E] tabular-nums">
                    {stat.value}
                  </div>
                  <div className="text-xs text-[#55625D] mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-1">
              <a
                href="#order"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#0E3B2E] hover:bg-[#195141] rounded-xl transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
              >
                <span>{t.chef.orderPromptBtn}</span>
                <ArrowDown className="w-4 h-4 text-[#F3C57E]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
