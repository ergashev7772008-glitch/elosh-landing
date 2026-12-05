import { useState } from 'react';
import {
  Clock,
  ExternalLink,
  Instagram,
  LocateFixed,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';
import {
  buildYandexWidgetUrl,
  haversineKm,
  safeExternalHref,
  VENUE_INFO,
} from '../data/menu';
import { Translations } from '../data/translations';
import { Coordinates, Language } from '../types';
import { InteractiveDeliveryMap } from './InteractiveDeliveryMap';

interface LocationSectionProps {
  lang: Language;
  t: Translations;
  pinnedCoords: Coordinates;
  pinnedAddress: string;
  onUpdatePin: (coords: Coordinates, address?: string) => void;
  onOrderToPinnedLocation: () => void;
}

export function LocationSection({
  lang,
  t,
  pinnedCoords,
  pinnedAddress,
  onUpdatePin,
  onOrderToPinnedLocation,
}: LocationSectionProps) {
  const [activeTab, setActiveTab] = useState<'venue' | 'delivery'>('venue');
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState(false);

  const widgetUrl = buildYandexWidgetUrl(VENUE_INFO.lat, VENUE_INFO.lon, 16);
  const safeInstaHref = safeExternalHref(VENUE_INFO.instagramUrl);
  const distanceKm = haversineKm(
    VENUE_INFO.lat,
    VENUE_INFO.lon,
    pinnedCoords.lat,
    pinnedCoords.lon
  );

  const handleDetectGps = () => {
    if (!navigator.geolocation) {
      setGpsError(true);
      return;
    }
    setGpsLoading(true);
    setGpsError(false);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const coords = {
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
        };
        onUpdatePin(coords);
        setGpsLoading(false);
        try {
          const acceptLang =
            lang === 'ru' ? 'ru' : lang === 'en' ? 'en' : 'uz,ru';
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${coords.lat}&lon=${coords.lon}&accept-language=${acceptLang}`
          );
          if (res.ok) {
            const data = await res.json();
            const addr = data?.address;
            const label = [addr?.road, addr?.house_number]
              .filter(Boolean)
              .join(', ');
            if (label) {
              onUpdatePin(coords, label);
            }
          }
        } catch {
          // keep coordinates even if reverse geocode fails
        }
      },
      () => {
        setGpsLoading(false);
        setGpsError(true);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  return (
    <section
      id="location"
      className="py-16 sm:py-24 bg-[#FAF7F2] border-t border-[#E4DCCD] scroll-mt-24"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Top Row: Heading & Mode Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#8C5A1B] mb-2">
              {t.location.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0E3B2E] tracking-tight leading-[1.12] mb-2.5">
              {t.location.title}
            </h2>
            <p className="text-[15px] text-[#55625D] leading-relaxed">
              {t.location.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            className="inline-flex items-center p-1 bg-[#F2ECE1] border border-[#E4DCCD] rounded-xl self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'venue'}
              onClick={() => setActiveTab('venue')}
              className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer min-h-[40px] ${
                activeTab === 'venue'
                  ? 'bg-white text-[#0E3B2E] shadow-xs'
                  : 'text-[#55625D] hover:text-[#14211D]'
              }`}
            >
              {t.location.tabVenue}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'delivery'}
              onClick={() => setActiveTab('delivery')}
              className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer min-h-[40px] ${
                activeTab === 'delivery'
                  ? 'bg-white text-[#0E3B2E] shadow-xs'
                  : 'text-[#55625D] hover:text-[#14211D]'
              }`}
            >
              {t.location.tabDeliveryPin}
            </button>
          </div>
        </div>

        {activeTab === 'venue' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Column: Iso Shashliklari Details */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div className="bg-white border border-[#E4DCCD] rounded-2xl p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C87A19] mt-1 shrink-0" />
                  <div>
                    <div className="text-xs text-[#55625D] mb-0.5">
                      {t.location.addressLabel} · {VENUE_INFO.name}
                    </div>
                    <div className="text-sm sm:text-base font-semibold text-[#0E3B2E]">
                      {VENUE_INFO.address[lang]}
                    </div>
                    <div className="text-xs text-[#55625D] mt-1">
                      {t.location.landmarkLabel}: {VENUE_INFO.landmark[lang]}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-[#F2ECE1]">
                  <Clock className="w-4 h-4 text-[#0E3B2E] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs text-[#55625D] mb-0.5">
                      {t.location.hoursLabel}
                    </div>
                    <div className="text-sm font-medium text-[#14211D] tabular-nums">
                      {t.location.hoursValue}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-[#F2ECE1]">
                  <Phone className="w-4 h-4 text-[#0E3B2E] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs text-[#55625D] mb-0.5">
                      {t.location.phoneLabel}
                    </div>
                    <a
                      href={VENUE_INFO.phoneHref}
                      className="text-sm font-semibold text-[#0E3B2E] hover:text-[#C87A19] transition-colors tabular-nums"
                    >
                      {VENUE_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                {safeInstaHref && (
                  <div className="flex items-start gap-3 pt-3 border-t border-[#F2ECE1]">
                    <Instagram className="w-4 h-4 text-[#C87A19] mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs text-[#55625D] mb-0.5">
                        {t.location.instagramLabel}
                      </div>
                      <a
                        href={safeInstaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E3B2E] hover:text-[#C87A19] transition-colors"
                      >
                        <span>{VENUE_INFO.instagramHandle}</span>
                        <ExternalLink className="w-3.5 h-3.5 opacity-75" />
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={VENUE_INFO.yandexShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#C87A19] hover:bg-[#A9640E] rounded-xl transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <Navigation className="w-4 h-4" />
                  <span>{t.location.openYandexBtn}</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-85" />
                </a>

                <button
                  type="button"
                  onClick={() => setActiveTab('delivery')}
                  className="inline-flex items-center px-4 py-3 text-sm font-semibold text-[#0E3B2E] bg-[#F2ECE1] hover:bg-[#E8DFCE] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
                >
                  {t.location.tabDeliveryPin}
                </button>
              </div>
            </div>

            {/* Right Column: Embedded Yandex Map for Iso Shashliklari */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="flex-1 min-h-[340px] sm:min-h-[420px] rounded-2xl overflow-hidden border border-[#E4DCCD] bg-[#EFE9DF]">
                <iframe
                  title={t.location.mapTitle}
                  src={widgetUrl}
                  className="w-full h-full min-h-[340px] sm:min-h-[420px] border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between gap-4 text-xs text-[#55625D]">
                <span className="font-mono tabular-nums">
                  {VENUE_INFO.lat.toFixed(6)}, {VENUE_INFO.lon.toFixed(6)}
                </span>
                <a
                  href={VENUE_INFO.yandexShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0E3B2E] underline underline-offset-4 transition-colors"
                >
                  {t.location.mapFallback}
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Column: Customer Delivery Pin Controls */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div className="bg-white border border-[#E4DCCD] rounded-2xl p-6 space-y-5">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#0E3B2E] mb-1">
                    {t.location.deliveryMapTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#55625D] leading-relaxed">
                    {t.location.deliveryMapHint}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleDetectGps}
                  disabled={gpsLoading}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#0E3B2E] bg-[#F2ECE1] hover:bg-[#E8DFCE] rounded-xl transition-colors cursor-pointer min-h-[44px]"
                >
                  <LocateFixed className="w-4 h-4 text-[#C87A19]" />
                  <span>
                    {gpsLoading ? t.cart.detectingGps : t.cart.detectGpsBtn}
                  </span>
                </button>

                {gpsError && (
                  <p className="text-xs text-[#8C5A1B]">{t.cart.gpsDenied}</p>
                )}

                <div className="pt-3 border-t border-[#F2ECE1] space-y-2.5">
                  <div className="flex justify-between text-xs text-[#55625D] tabular-nums">
                    <span>{t.location.distanceFromKitchen}</span>
                    <span className="font-semibold text-[#0E3B2E]">
                      {distanceKm.toFixed(1)} {t.location.kmUnit}
                    </span>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#55625D] mb-1">
                      {t.cart.addressLabel}
                    </label>
                    <input
                      type="text"
                      value={pinnedAddress}
                      onChange={(e) => onUpdatePin(pinnedCoords, e.target.value)}
                      placeholder={t.cart.addressPlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E4DCCD] rounded-lg text-[#14211D] placeholder:text-[#98A39E] focus:border-[#0E3B2E] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onOrderToPinnedLocation}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#C87A19] hover:bg-[#A9640E] rounded-xl transition-colors cursor-pointer min-h-[48px]"
              >
                <MapPin className="w-4 h-4" />
                <span>{t.location.orderToPinnedBtn}</span>
              </button>
            </div>

            {/* Right Column: Full Interactive Clickable Map */}
            <div className="lg:col-span-7 flex flex-col">
              <InteractiveDeliveryMap
                selectedCoords={pinnedCoords}
                onSelectCoords={(coords, resolved) =>
                  onUpdatePin(coords, resolved)
                }
                lang={lang}
                heightClassName="h-[360px] sm:h-[420px]"
              />
              <div className="mt-2.5 flex items-center justify-between text-xs text-[#55625D] font-mono tabular-nums">
                <span>
                  {pinnedCoords.lat.toFixed(5)}, {pinnedCoords.lon.toFixed(5)}
                </span>
                <span>{VENUE_INFO.name} → Pin</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
