import { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { AdminOrdersModal } from './components/AdminOrdersModal';
import { CartDrawer } from './components/CartDrawer';
import { ChefSection } from './components/ChefSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { OrderSection } from './components/OrderSection';
import { TopBar } from './components/TopBar';
import { DISTRICTS, FLAGSHIP_PRODUCT } from './data/menu';
import { TRANSLATIONS } from './data/translations';
import {
  CartEntry,
  Coordinates,
  FulfillmentType,
  Language,
  OrderConfirmation,
  PaymentMethod,
  StoredOrder,
} from './types';
import { formatPrice } from './utils/format';

const STORAGE_KEYS = {
  lang: 'elosh_lang_v1',
  cart: 'elosh_cart_v1',
};

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.lang);
      if (saved === 'uz' || saved === 'ru' || saved === 'en') return saved;
    } catch {
      // ignore storage errors
    }
    return 'uz';
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);
  const [orderSubmitError, setOrderSubmitError] = useState('');
  const [lastConfirmation, setLastConfirmation] =
    useState<OrderConfirmation | null>(null);

  const [pinnedCoords, setPinnedCoords] = useState<Coordinates>({
    lat: DISTRICTS[0].lat,
    lon: DISTRICTS[0].lon,
  });
  const [pinnedAddress, setPinnedAddress] = useState('');

  const [cart, setCart] = useState<CartEntry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.cart);
      if (raw) return JSON.parse(raw) as CartEntry[];
    } catch {
      // ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.lang, lang);
    } catch {
      // ignore
    }
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  const t = TRANSLATIONS[lang];

  const handleUpdatePin = (coords: Coordinates, address?: string) => {
    setPinnedCoords(coords);
    if (address !== undefined) {
      setPinnedAddress(address);
    }
  };

  const handleOrderToPinnedLocation = () => {
    setLastConfirmation(null);
    if (cart.length === 0) {
      const defaultVariant = FLAGSHIP_PRODUCT.variants[0];
      setCart([
        {
          key: `${FLAGSHIP_PRODUCT.id}:${defaultVariant.id}`,
          variantId: defaultVariant.id,
          title: FLAGSHIP_PRODUCT.title,
          variantLabel: defaultVariant.label,
          price: defaultVariant.price,
          quantity: 1,
        },
      ]);
    }
    setIsCartOpen(true);
  };

  const handleOrderNow = (
    variantId: string,
    quantity: number,
    openDrawer: boolean
  ) => {
    const variant =
      FLAGSHIP_PRODUCT.variants.find((v) => v.id === variantId) ||
      FLAGSHIP_PRODUCT.variants[0];
    const key = `${FLAGSHIP_PRODUCT.id}:${variant.id}`;

    setLastConfirmation(null);
    setCart((prev) => {
      const existing = prev.find((e) => e.key === key);
      if (existing) {
        return prev.map((e) =>
          e.key === key ? { ...e, quantity: e.quantity + quantity } : e
        );
      }
      return [
        ...prev,
        {
          key,
          variantId: variant.id,
          title: FLAGSHIP_PRODUCT.title,
          variantLabel: variant.label,
          price: variant.price,
          quantity,
        },
      ];
    });

    if (openDrawer) {
      setIsCartOpen(true);
    }
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((e) =>
          e.key === key ? { ...e, quantity: e.quantity + delta } : e
        )
        .filter((e) => e.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((e) => e.key !== key));
  };

  const handleSubmitOrder = async (payload: {
    fulfillmentType: FulfillmentType;
    customerName: string;
    phone: string;
    district: string;
    address: string;
    coordinates?: Coordinates;
    yandexLink?: string;
    paymentMethod: PaymentMethod;
    note: string;
  }) => {
    setIsSubmittingOrder(true);
    setOrderSubmitError('');
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...payload,
          items: cart.map((item) => ({
            variantId: item.variantId,
            quantity: item.quantity,
          })),
        }),
      });

      if (!res.ok) {
        setOrderSubmitError(t.cart.submitError);
        return;
      }

      const data = (await res.json()) as { order: StoredOrder };
      const created = data.order;
      const confirmedItems: CartEntry[] = created.items.map((item) => ({
        key: `${FLAGSHIP_PRODUCT.id}:${item.variantId}`,
        variantId: item.variantId,
        title: FLAGSHIP_PRODUCT.title,
        variantLabel: item.label,
        price: item.unitPrice,
        quantity: item.quantity,
      }));

      setLastConfirmation({
        orderNumber: created.orderNumber,
        fulfillmentType: created.fulfillmentType,
        customerName: created.customerName,
        phone: created.phone,
        district: created.district,
        address: created.address,
        coordinates: created.coordinates,
        yandexLink: created.yandexLink,
        paymentMethod: created.paymentMethod,
        items: confirmedItems,
        subtotal: created.subtotal,
        deliveryFee: created.deliveryFee,
        total: created.total,
      });
      setCart([]);
    } catch {
      setOrderSubmitError(t.cart.submitError);
    } finally {
      setIsSubmittingOrder(false);
    }
  };

  const cartCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);
  const cartSubtotal = cart.reduce(
    (sum, entry) => sum + entry.price * entry.quantity,
    0
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#14211D]">
      <TopBar
        t={t}
        cartCount={cartCount}
        onOpenCart={() => {
          setOrderSubmitError('');
          setIsCartOpen(true);
        }}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      <main className="flex-1">
        {/* 1. Osh rasmi va ELOSH kirish qismi */}
        <HeroSection lang={lang} onChangeLang={setLang} t={t} />

        {/* 2. Shu oshni tayyorlagan usta oshpaz Elyor Iskandarov (21 yil tajriba) */}
        <ChefSection t={t} />

        {/* 3. Undan keyin buyurtma berish qismi */}
        <OrderSection lang={lang} t={t} onOrderNow={handleOrderNow} />

        {/* 4. Manzil (Iso Shashliklari) va yetkazib berish xaritasi */}
        <LocationSection
          lang={lang}
          t={t}
          pinnedCoords={pinnedCoords}
          pinnedAddress={pinnedAddress}
          onUpdatePin={handleUpdatePin}
          onOrderToPinnedLocation={handleOrderToPinnedLocation}
        />
      </main>

      <Footer
        lang={lang}
        onChangeLang={setLang}
        onOpenAdmin={() => setIsAdminOpen(true)}
        t={t}
      />

      {/* Mobile Compact Sticky Cart Bar */}
      {cartCount > 0 && !isCartOpen && (
        <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#0E3B2E] text-white border-t border-white/15 px-4 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-sm tabular-nums">
            <ShoppingBag className="w-4 h-4 text-[#F3C57E]" />
            <span className="font-mono font-semibold">{cartCount}×</span>
            <span className="font-bold">{formatPrice(cartSubtotal, lang)}</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setOrderSubmitError('');
              setIsCartOpen(true);
            }}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#C87A19] rounded-lg whitespace-nowrap shrink-0 cursor-pointer min-h-[38px]"
          >
            {t.cart.mobileBarOpen}
          </button>
        </div>
      )}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        lang={lang}
        t={t}
        cart={cart}
        pinnedCoords={pinnedCoords}
        pinnedAddress={pinnedAddress}
        onUpdatePin={handleUpdatePin}
        lastConfirmation={lastConfirmation}
        onClearConfirmation={() => setLastConfirmation(null)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onSubmitOrder={handleSubmitOrder}
        isSubmitting={isSubmittingOrder}
        submitError={orderSubmitError}
      />

      <AdminOrdersModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        lang={lang}
        t={t}
      />
    </div>
  );
}
