import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  LocateFixed,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  buildYandexDirectUrl,
  DISTRICTS,
  FREE_DELIVERY_THRESHOLD,
  haversineKm,
  safeExternalHref,
  STANDARD_DELIVERY_FEE,
  VENUE_INFO,
} from '../data/menu';
import { Translations } from '../data/translations';
import {
  CartEntry,
  Coordinates,
  FulfillmentType,
  Language,
  OrderConfirmation,
  PaymentMethod,
} from '../types';
import { formatPrice } from '../utils/format';
import { InteractiveDeliveryMap } from './InteractiveDeliveryMap';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  t: Translations;
  cart: CartEntry[];
  pinnedCoords: Coordinates;
  pinnedAddress: string;
  onUpdatePin: (coords: Coordinates, address?: string) => void;
  lastConfirmation: OrderConfirmation | null;
  onClearConfirmation: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onSubmitOrder: (payload: {
    fulfillmentType: FulfillmentType;
    customerName: string;
    phone: string;
    district: string;
    address: string;
    coordinates?: Coordinates;
    yandexLink?: string;
    paymentMethod: PaymentMethod;
    note: string;
  }) => Promise<void> | void;
  isSubmitting: boolean;
  submitError: string;
}

export function CartDrawer({
  isOpen,
  onClose,
  lang,
  t,
  cart,
  pinnedCoords,
  pinnedAddress,
  onUpdatePin,
  lastConfirmation,
  onClearConfirmation,
  onUpdateQuantity,
  onRemoveItem,
  onSubmitOrder,
  isSubmitting,
  submitError,
}: CartDrawerProps) {
  const [fulfillmentType, setFulfillmentType] =
    useState<FulfillmentType>('delivery');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [districtIdx, setDistrictIdx] = useState(0);
  const [yandexLinkInput, setYandexLinkInput] = useState('');
  const [gpsStatus, setGpsStatus] = useState<'idle' | 'loading' | 'ok' | 'denied'>('idle');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cash');
  const [note, setNote] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const isFreeDelivery =
    fulfillmentType === 'pickup' || subtotal >= FREE_DELIVERY_THRESHOLD;
  const deliveryFee =
    subtotal === 0 ? 0 : isFreeDelivery ? 0 : STANDARD_DELIVERY_FEE;
  const total = subtotal + deliveryFee;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const freeProgressPct = Math.min(
    100,
    Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100)
  );

  const selectedDistrict = DISTRICTS[districtIdx] || DISTRICTS[0];
  const distanceKm = haversineKm(
    VENUE_INFO.lat,
    VENUE_INFO.lon,
    pinnedCoords.lat,
    pinnedCoords.lon
  );

  const handleDetectGps = () => {
    if (!navigator.geolocation) {
      setGpsStatus('denied');
      return;
    }
    setGpsStatus('loading');
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const coords: Coordinates = {
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
        };
        onUpdatePin(coords);
        setGpsStatus('ok');
        setYandexLinkInput(buildYandexDirectUrl(coords.lat, coords.lon));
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
          // ignore geocode failure
        }
      },
      () => {
        setGpsStatus('denied');
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = customerName.trim();
    const cleanPhone = phone.replace(/\s+/g, '');
    const cleanAddress = pinnedAddress.trim();

    if (
      cleanName.length < 2 ||
      cleanPhone.length < 9 ||
      (fulfillmentType === 'delivery' &&
        cleanAddress.length < 3 &&
        !yandexLinkInput.trim())
    ) {
      setErrorMsg(t.cart.validationError);
      return;
    }

    setErrorMsg('');
    if (fulfillmentType === 'pickup') {
      onSubmitOrder({
        fulfillmentType: 'pickup',
        customerName: cleanName,
        phone: phone.trim(),
        district: VENUE_INFO.name,
        address: VENUE_INFO.address[lang],
        coordinates: { lat: VENUE_INFO.lat, lon: VENUE_INFO.lon },
        yandexLink: VENUE_INFO.yandexShareUrl,
        paymentMethod,
        note: note.trim(),
      });
      return;
    }

    const finalLink =
      yandexLinkInput.trim() ||
      buildYandexDirectUrl(pinnedCoords.lat, pinnedCoords.lon);

    onSubmitOrder({
      fulfillmentType: 'delivery',
      customerName: cleanName,
      phone: phone.trim(),
      district: selectedDistrict[lang],
      address:
        cleanAddress ||
        `${pinnedCoords.lat.toFixed(5)}, ${pinnedCoords.lon.toFixed(5)}`,
      coordinates: pinnedCoords,
      yandexLink: finalLink,
      paymentMethod,
      note: note.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={t.cart.title}
    >
      <div
        className="fixed inset-0 bg-[#0E241C]/50 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-md bg-[#FAF7F2] h-full flex flex-col border-l border-[#E4DCCD] shadow-2xl">
        {/* Header */}
        <div className="px-6 py-4 bg-white border-b border-[#E4DCCD] flex items-center justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold text-[#0E3B2E]">
            {t.cart.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-10 h-10 rounded-lg flex items-center justify-center text-[#55625D] hover:text-[#14211D] hover:bg-[#F2ECE1] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {lastConfirmation && cart.length === 0 ? (
            <div className="py-6 space-y-5">
              <div className="bg-white border border-[#E4DCCD] rounded-2xl p-6 text-center space-y-3">
                <div className="w-12 h-12 mx-auto rounded-full bg-[#0E3B2E] text-white flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" strokeWidth={1.8} />
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#0E3B2E]">
                  {t.cart.confirmedTitle}
                </h3>
                <p className="text-sm text-[#55625D] leading-relaxed">
                  {t.cart.confirmedSubtitle}
                </p>
              </div>

              <div className="bg-white border border-[#E4DCCD] rounded-2xl p-5 space-y-3 text-sm">
                <div className="flex justify-between gap-3 pb-2.5 border-b border-[#F2ECE1]">
                  <span className="text-[#55625D]">
                    {t.cart.confirmedOrderNum}
                  </span>
                  <span className="font-mono font-semibold text-[#0E3B2E] tabular-nums">
                    #{lastConfirmation.orderNumber}
                  </span>
                </div>

                <div className="text-xs font-medium text-[#C87A19]">
                  {lastConfirmation.fulfillmentType === 'pickup'
                    ? t.cart.confirmedPickupReady
                    : t.cart.confirmedEta}
                </div>

                <div className="text-xs text-[#55625D] space-y-1.5">
                  <div>
                    <span className="font-semibold text-[#14211D]">
                      {t.cart.confirmedAddress}:{' '}
                    </span>
                    {lastConfirmation.district}, {lastConfirmation.address}
                  </div>
                  {safeExternalHref(lastConfirmation.yandexLink) && (
                    <a
                      href={safeExternalHref(lastConfirmation.yandexLink)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E3B2E] hover:text-[#C87A19] underline underline-offset-4"
                    >
                      <span>{t.cart.confirmedYandexOpen}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                <div className="pt-2 border-t border-[#F2ECE1] space-y-1.5">
                  {lastConfirmation.items.map((item) => (
                    <div
                      key={item.key}
                      className="flex justify-between text-xs text-[#14211D] tabular-nums"
                    >
                      <span>
                        {item.quantity}× {item.title[lang]} (
                        {item.variantLabel[lang]})
                      </span>
                      <span className="font-medium">
                        {formatPrice(item.price * item.quantity, lang)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2.5 border-t border-[#E4DCCD] flex justify-between font-bold text-[#0E3B2E] tabular-nums">
                  <span>{t.cart.total}</span>
                  <span>{formatPrice(lastConfirmation.total, lang)}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onClearConfirmation();
                    onClose();
                  }}
                  className="flex-1 py-3 px-4 text-sm font-semibold text-white bg-[#0E3B2E] hover:bg-[#195141] rounded-xl transition-colors cursor-pointer"
                >
                  {t.cart.confirmedClose}
                </button>
                <button
                  type="button"
                  onClick={onClearConfirmation}
                  className="py-3 px-4 text-sm font-medium text-[#0E3B2E] bg-[#F2ECE1] hover:bg-[#E8DFCE] rounded-xl transition-colors cursor-pointer"
                >
                  {t.cart.confirmedNew}
                </button>
              </div>
            </div>
          ) : cart.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#F2ECE1] flex items-center justify-center text-[#0E3B2E]">
                <ShoppingBag className="w-6 h-6" strokeWidth={1.6} />
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#0E3B2E] mb-1.5">
                  {t.cart.emptyTitle}
                </h3>
                <p className="text-sm text-[#55625D] max-w-xs mx-auto">
                  {t.cart.emptyDesc}
                </p>
              </div>
              <a
                href="#order"
                onClick={onClose}
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#C87A19] hover:bg-[#A9640E] rounded-lg transition-colors"
              >
                {t.cart.browseOrder}
              </a>
            </div>
          ) : (
            <>
              {/* Free Delivery Progress */}
              {fulfillmentType === 'delivery' && (
                <div className="bg-white border border-[#E4DCCD] rounded-xl p-4">
                  <div className="text-xs font-medium text-[#14211D] mb-2 tabular-nums">
                    {isFreeDelivery ? (
                      <span className="text-[#0E3B2E] font-semibold">
                        {t.cart.freeDeliveryUnlocked}
                      </span>
                    ) : (
                      <span>
                        {t.cart.freeDeliveryRemaining}{' '}
                        <strong className="text-[#C87A19]">
                          {formatPrice(remainingForFree, lang)}
                        </strong>
                      </span>
                    )}
                  </div>
                  <div className="w-full h-1.5 bg-[#F2ECE1] rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-[width] duration-300 ${
                        isFreeDelivery ? 'bg-[#0E3B2E]' : 'bg-[#C87A19]'
                      }`}
                      style={{ width: `${freeProgressPct}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Cart Items List */}
              <div className="space-y-3">
                {cart.map((entry) => (
                  <div
                    key={entry.key}
                    className="bg-white border border-[#E4DCCD] rounded-xl p-4 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-[#0E3B2E] truncate">
                        {entry.title[lang]}
                      </div>
                      <div className="text-xs text-[#55625D]">
                        {entry.variantLabel[lang]}
                      </div>
                      <div className="text-sm font-bold text-[#14211D] mt-1 tabular-nums">
                        {formatPrice(entry.price * entry.quantity, lang)}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#F2ECE1]">
                        <button
                          type="button"
                          aria-label="Decrease"
                          onClick={() => onUpdateQuantity(entry.key, -1)}
                          className="w-8 h-8 flex items-center justify-center rounded-md text-[#14211D] hover:bg-white transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="tabular-nums font-mono text-xs font-semibold px-1.5 min-w-[20px] text-center">
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase"
                          onClick={() => onUpdateQuantity(entry.key, 1)}
                          className="w-8 h-8 flex items-center justify-center rounded-md text-[#14211D] hover:bg-white transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(entry.key)}
                        aria-label={t.cart.removeItem}
                        className="w-8 h-8 flex items-center justify-center text-[#8E9994] hover:text-red-700 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Express Checkout Form */}
              <form
                id="checkout-form"
                onSubmit={handleCheckoutSubmit}
                className="pt-4 border-t border-[#E4DCCD] space-y-4"
              >
                <h3 className="font-display text-xl font-semibold text-[#0E3B2E]">
                  {t.cart.checkoutHeading}
                </h3>

                {/* Delivery vs Self-Pickup Toggle */}
                <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F2ECE1] border border-[#E4DCCD] rounded-lg">
                  <button
                    type="button"
                    onClick={() => setFulfillmentType('delivery')}
                    className={`py-2 px-3 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      fulfillmentType === 'delivery'
                        ? 'bg-white text-[#0E3B2E] shadow-xs'
                        : 'text-[#55625D] hover:text-[#14211D]'
                    }`}
                  >
                    {t.cart.fulfillmentDelivery}
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillmentType('pickup')}
                    className={`py-2 px-3 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      fulfillmentType === 'pickup'
                        ? 'bg-white text-[#0E3B2E] shadow-xs'
                        : 'text-[#55625D] hover:text-[#14211D]'
                    }`}
                  >
                    {t.cart.fulfillmentPickup}
                  </button>
                </div>

                {(errorMsg || submitError) && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMsg || submitError}</span>
                  </div>
                )}

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-[#55625D] mb-1">
                      {t.cart.nameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={t.cart.namePlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4DCCD] rounded-lg text-[#14211D] placeholder:text-[#98A39E] focus:border-[#0E3B2E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#55625D] mb-1">
                      {t.cart.phoneLabel}
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.cart.phonePlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-white border border-[#E4DCCD] rounded-lg text-[#14211D] placeholder:text-[#98A39E] focus:border-[#0E3B2E] focus:outline-none"
                    />
                  </div>

                  {fulfillmentType === 'pickup' ? (
                    <div className="bg-white border border-[#E4DCCD] rounded-xl p-4 space-y-2.5">
                      <div className="flex items-start gap-2.5">
                        <MapPin className="w-4 h-4 text-[#C87A19] mt-0.5 shrink-0" />
                        <div>
                          <div className="text-xs font-semibold text-[#0E3B2E]">
                            {t.cart.pickupTitle}
                          </div>
                          <div className="text-xs text-[#55625D] mt-0.5">
                            {VENUE_INFO.address[lang]}
                          </div>
                          <div className="text-[11px] text-[#55625D] mt-0.5">
                            {VENUE_INFO.landmark[lang]}
                          </div>
                        </div>
                      </div>
                      <a
                        href={VENUE_INFO.yandexShareUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C87A19] hover:text-[#A9640E] underline underline-offset-4"
                      >
                        <span>{t.cart.pickupOpenMap}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  ) : (
                    <>
                      <div>
                        <label className="block text-xs font-medium text-[#55625D] mb-1">
                          {t.cart.districtLabel}
                        </label>
                        <select
                          value={districtIdx}
                          onChange={(e) => {
                            const nextIdx = Number(e.target.value);
                            setDistrictIdx(nextIdx);
                            const dist = DISTRICTS[nextIdx] || DISTRICTS[0];
                            onUpdatePin({ lat: dist.lat, lon: dist.lon });
                            setGpsStatus('idle');
                          }}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4DCCD] rounded-lg text-[#14211D] focus:border-[#0E3B2E] focus:outline-none"
                        >
                          {DISTRICTS.map((dist, idx) => (
                            <option key={idx} value={idx}>
                              {dist[lang]}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Interactive Clickable / Draggable Delivery Map */}
                      <div className="bg-white border border-[#E4DCCD] rounded-xl p-3 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={handleDetectGps}
                            disabled={gpsStatus === 'loading'}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0E3B2E] bg-[#F2ECE1] hover:bg-[#E8DFCE] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <LocateFixed className="w-3.5 h-3.5 text-[#C87A19]" />
                            <span>
                              {gpsStatus === 'loading'
                                ? t.cart.detectingGps
                                : t.cart.detectGpsBtn}
                            </span>
                          </button>

                          <span className="font-mono text-[11px] text-[#55625D] tabular-nums">
                            {distanceKm.toFixed(1)} {t.location.kmUnit}
                          </span>
                        </div>

                        <p className="text-[11px] text-[#55625D]">
                          {t.cart.mapTapHint}
                        </p>

                        {gpsStatus === 'ok' && (
                          <p className="text-[11px] font-medium text-[#0E3B2E]">
                            {t.cart.gpsDetected}
                          </p>
                        )}
                        {gpsStatus === 'denied' && (
                          <p className="text-[11px] text-[#8C5A1B]">
                            {t.cart.gpsDenied}
                          </p>
                        )}

                        <InteractiveDeliveryMap
                          selectedCoords={pinnedCoords}
                          onSelectCoords={(coords, resolved) => {
                            onUpdatePin(coords, resolved);
                            setYandexLinkInput(
                              buildYandexDirectUrl(coords.lat, coords.lon)
                            );
                          }}
                          lang={lang}
                          heightClassName="h-48"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#55625D] mb-1">
                          {t.cart.addressLabel}
                        </label>
                        <input
                          type="text"
                          required={!yandexLinkInput.trim()}
                          value={pinnedAddress}
                          onChange={(e) =>
                            onUpdatePin(pinnedCoords, e.target.value)
                          }
                          placeholder={t.cart.addressPlaceholder}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4DCCD] rounded-lg text-[#14211D] placeholder:text-[#98A39E] focus:border-[#0E3B2E] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#55625D] mb-1">
                          {t.cart.yandexLinkLabel}
                        </label>
                        <input
                          type="url"
                          value={yandexLinkInput}
                          onChange={(e) => setYandexLinkInput(e.target.value)}
                          placeholder={t.cart.yandexLinkPlaceholder}
                          className="w-full px-3.5 py-2 text-xs font-mono bg-white border border-[#E4DCCD] rounded-lg text-[#14211D] placeholder:text-[#98A39E] focus:border-[#0E3B2E] focus:outline-none"
                        />
                      </div>
                    </>
                  )}

                  <div>
                    <label className="block text-xs font-medium text-[#55625D] mb-1.5">
                      {t.cart.paymentLabel}
                    </label>
                    <div className="space-y-1.5">
                      {(['cash', 'card', 'payme'] as PaymentMethod[]).map(
                        (method) => (
                          <label
                            key={method}
                            className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm cursor-pointer transition-colors ${
                              paymentMethod === method
                                ? 'border-[#0E3B2E] bg-[#0E3B2E]/[0.04] font-semibold text-[#0E3B2E]'
                                : 'border-[#E4DCCD] bg-white text-[#55625D]'
                            }`}
                          >
                            <input
                              type="radio"
                              name="paymentMethod"
                              checked={paymentMethod === method}
                              onChange={() => setPaymentMethod(method)}
                              className="accent-[#0E3B2E]"
                            />
                            <span>{t.cart.payments[method]}</span>
                          </label>
                        )
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#55625D] mb-1">
                      {t.cart.noteLabel}
                    </label>
                    <input
                      type="text"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder={t.cart.notePlaceholder}
                      className="w-full px-3.5 py-2 text-sm bg-white border border-[#E4DCCD] rounded-lg text-[#14211D] placeholder:text-[#98A39E] focus:border-[#0E3B2E] focus:outline-none"
                    />
                  </div>
                </div>
              </form>
            </>
          )}
        </div>

        {/* Sticky Drawer Footer Summary */}
        {cart.length > 0 && (
          <div className="px-6 py-4 bg-white border-t border-[#E4DCCD] space-y-3">
            <div className="space-y-1 text-xs sm:text-sm">
              <div className="flex justify-between text-[#55625D] tabular-nums">
                <span>{t.cart.subtotal}</span>
                <span>{formatPrice(subtotal, lang)}</span>
              </div>
              <div className="flex justify-between text-[#55625D] tabular-nums">
                <span>{t.cart.delivery}</span>
                <span
                  className={isFreeDelivery ? 'text-[#0E3B2E] font-medium' : ''}
                >
                  {isFreeDelivery ? t.cart.free : formatPrice(deliveryFee, lang)}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#0E3B2E] pt-1.5 border-t border-[#F2ECE1] tabular-nums">
                <span>{t.cart.total}</span>
                <span>{formatPrice(total, lang)}</span>
              </div>
            </div>

            <button
              type="submit"
              form="checkout-form"
              disabled={isSubmitting}
              className="w-full py-3.5 px-5 text-sm font-semibold text-white bg-[#C87A19] hover:bg-[#A9640E] disabled:opacity-60 rounded-lg transition-colors cursor-pointer min-h-[44px]"
            >
              {isSubmitting ? t.cart.submittingOrder : t.cart.submitOrder}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
