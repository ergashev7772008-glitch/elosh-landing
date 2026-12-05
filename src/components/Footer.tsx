import { ClipboardList, ExternalLink, Instagram } from 'lucide-react';
import { LOGO_IMAGE, safeExternalHref, VENUE_INFO } from '../data/menu';
import { Translations } from '../data/translations';
import { Language } from '../types';

interface FooterProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onOpenAdmin: () => void;
  t: Translations;
}

export function Footer({ lang, onChangeLang, onOpenAdmin, t }: FooterProps) {
  const safeInstaHref = safeExternalHref(VENUE_INFO.instagramUrl);

  return (
    <footer className="bg-[#0E3B2E] text-[#FAF7F2] py-12 sm:py-16">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={LOGO_IMAGE}
                alt={t.brandName}
                className="w-11 h-11 rounded-full object-cover border border-white/25"
              />
              <div className="font-display text-3xl font-bold tracking-tight text-white">
                {t.brandName}
              </div>
            </div>
            <p className="text-sm text-[#CBD6D1] leading-relaxed max-w-sm">
              {t.footer.tagline}
            </p>
          </div>

          <div className="md:col-span-2 space-y-1.5">
            <div className="text-xs font-medium text-[#F3C57E]">
              {t.footer.hoursTitle}
            </div>
            <div className="text-sm text-white tabular-nums">
              {t.footer.hoursValue}
            </div>
          </div>

          <div className="md:col-span-3 space-y-1.5">
            <div className="text-xs font-medium text-[#F3C57E]">
              {t.footer.zonesTitle}
            </div>
            <div className="text-sm text-white leading-relaxed">
              {t.footer.zonesValue}
            </div>
            <a
              href={VENUE_INFO.yandexShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F3C57E] hover:text-white underline underline-offset-4 transition-colors"
            >
              <span>{t.footer.openMapLink}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <div className="text-xs font-medium text-[#F3C57E]">
              {t.footer.contactTitle}
            </div>
            <a
              href={VENUE_INFO.phoneHref}
              className="block text-sm font-semibold text-white hover:text-[#F3C57E] transition-colors tabular-nums"
            >
              {VENUE_INFO.phoneDisplay}
            </a>
            {safeInstaHref && (
              <a
                href={safeInstaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#CBD6D1] hover:text-white transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-[#F3C57E]" />
                <span>{t.footer.instagramLabel}</span>
                <ExternalLink className="w-3 h-3 opacity-75" />
              </a>
            )}
            <div className="pt-1">
              <button
                type="button"
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#FAF7F2] bg-white/10 hover:bg-white/20 border border-white/15 rounded-lg transition-colors cursor-pointer"
              >
                <ClipboardList className="w-3.5 h-3.5 text-[#F3C57E]" />
                <span>{t.footer.adminPortalBtn}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#CBD6D1]">
          <p>{t.footer.copyright}</p>

          <div className="flex items-center gap-3">
            {(['uz', 'ru', 'en'] as Language[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onChangeLang(code)}
                className={`px-2 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                  lang === code
                    ? 'bg-white/15 text-white'
                    : 'text-[#CBD6D1] hover:text-white'
                }`}
              >
                {code === 'uz' ? 'O‘zbek' : code === 'ru' ? 'Русский' : 'English'}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
