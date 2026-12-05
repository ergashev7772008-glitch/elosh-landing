import { useState } from 'react';
import { ArrowRight, Check, Clock, Minus, Plus } from 'lucide-react';
import { FLAGSHIP_PRODUCT, LOGO_IMAGE } from '../data/menu';
import { Translations } from '../data/translations';
import { Language } from '../types';
import { formatPrice } from '../utils/format';

interface OrderSectionProps {
  lang: Language;
  t: Translations;
  onOrderNow: (variantId: string, quantity: number, openDrawer: boolean) => void;
}

export function OrderSection({ lang, t, onOrderNow }: OrderSectionProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    FLAGSHIP_PRODUCT.variants[0].id
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [justAdded, setJustAdded] = useState<boolean>(false);

  const activeVariant =
    FLAGSHIP_PRODUCT.variants.find((v) => v.id === selectedVariantId) ||
    FLAGSHIP_PRODUCT.variants[0];

  const handleAddOnly = () => {
    onOrderNow(activeVariant.id, quantity, false);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <section
      id="order"
      className="py-16 sm:py-24 bg-[#FAF7F2] border-t border-[#E4DCCD] scroll-mt-24"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Dedicated Order & Portion Selection Card */}
          <div className="lg:col-span-6 bg-white border border-[#E4DCCD] rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#F2ECE1]">
              <div>
                <p className="text-xs font-medium text-[#8C5A1B] mb-1.5">
                  {t.order.eyebrow}
                </p>
                <h2 className="font-display text-3xl sm:text-[34px] font-semibold text-[#0E3B2E] leading-tight mb-2">
                  {t.order.title}
                </h2>
                <p className="text-sm text-[#55625D] leading-relaxed">
                  {t.order.subtitle}
                </p>
              </div>
              <img
                src={LOGO_IMAGE}
                alt={t.brandName}
                className="w-14 h-14 rounded-full object-cover border border-[#E4DCCD] shrink-0"
              />
            </div>

            <div>
              <div className="text-xs font-semibold text-[#55625D] mb-2.5">
                {t.order.selectSizeLabel}
              </div>
              <div className="grid grid-cols-2 gap-3">
                {FLAGSHIP_PRODUCT.variants.map((variant) => {
                  const isSelected = variant.id === activeVariant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`px-4 py-3 rounded-xl border text-left transition-colors duration-150 cursor-pointer min-h-[58px] ${
                        isSelected
                          ? 'border-[#0E3B2E] bg-[#0E3B2E]/[0.05] text-[#0E3B2E]'
                          : 'border-[#E4DCCD] bg-[#FAF7F2]/60 text-[#55625D] hover:border-[#C87A19]'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-semibold text-[#14211D] whitespace-nowrap">
                          {variant.label[lang]}
                        </span>
                        <span className="text-xs text-[#55625D] tabular-nums whitespace-nowrap">
                          {variant.weight[lang]}
                        </span>
                      </div>
                      <div className="text-sm font-bold text-[#0E3B2E] tabular-nums mt-1">
                        {formatPrice(variant.price, lang)}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity Stepper & Order Action */}
            <div className="space-y-3.5 pt-2">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center p-1 rounded-xl bg-[#F2ECE1] border border-[#E4DCCD] shrink-0">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-11 h-11 flex items-center justify-center rounded-lg text-[#14211D] hover:bg-white transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="tabular-nums font-mono text-base font-semibold px-3.5 min-w-[36px] text-center">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-11 h-11 flex items-center justify-center rounded-lg text-[#14211D] hover:bg-white transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onOrderNow(activeVariant.id, quantity, true)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#C87A19] hover:bg-[#A9640E] rounded-xl transition-colors duration-150 whitespace-nowrap cursor-pointer min-h-[52px]"
                >
                  <span>{t.order.orderBtn}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {formatPrice(activeVariant.price * quantity, lang)}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="button"
                  onClick={handleAddOnly}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0E3B2E] hover:text-[#C87A19] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4 text-[#0E3B2E]" />
                      <span>{t.order.addedNotice}</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      <span>{t.order.addOnlyBtn}</span>
                    </>
                  )}
                </button>

                <span className="inline-flex items-center gap-1.5 text-xs text-[#55625D]">
                  <Clock className="w-3.5 h-3.5 text-[#C87A19] shrink-0" />
                  <span>{t.order.deliveryNote}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Craft & Ingredients Breakdown */}
          <div className="lg:col-span-6 space-y-6 lg:pt-2">
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E3B2E]">
              {t.order.craftHeading}
            </h3>

            <div className="divide-y divide-[#E4DCCD] border-t border-b border-[#E4DCCD]">
              {t.order.steps.map((step) => (
                <div key={step.index} className="py-5 space-y-1.5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-medium text-[#C87A19] tabular-nums">
                      {step.index}.
                    </span>
                    <h4 className="font-display text-xl sm:text-2xl font-semibold text-[#0E3B2E]">
                      {step.title}
                    </h4>
                  </div>
                  <p className="text-sm text-[#55625D] leading-relaxed pl-7">
                    {step.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
