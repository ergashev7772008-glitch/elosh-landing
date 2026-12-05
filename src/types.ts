export type Language = 'uz' | 'ru' | 'en';

export interface LocalizedText {
  uz: string;
  ru: string;
  en: string;
}

export interface ProductVariant {
  id: string;
  label: LocalizedText;
  weight: LocalizedText;
  servings: LocalizedText;
  price: number;
}

export interface CartEntry {
  key: string;
  variantId: string;
  title: LocalizedText;
  variantLabel: LocalizedText;
  price: number;
  quantity: number;
}

export type PaymentMethod = 'cash' | 'card' | 'payme';

export type FulfillmentType = 'delivery' | 'pickup';

export interface Coordinates {
  lat: number;
  lon: number;
}

export interface OrderConfirmation {
  orderNumber: string;
  fulfillmentType: FulfillmentType;
  customerName: string;
  phone: string;
  district: string;
  address: string;
  coordinates?: Coordinates;
  yandexLink?: string;
  paymentMethod: PaymentMethod;
  items: CartEntry[];
  subtotal: number;
  deliveryFee: number;
  total: number;
}

export type OrderStatus = 'new' | 'preparing' | 'on_way' | 'delivered';

export interface StoredOrderItem {
  variantId: string;
  quantity: number;
  unitPrice: number;
  label: LocalizedText;
}

export interface StoredOrder {
  id: string;
  orderNumber: string;
  fulfillmentType: FulfillmentType;
  customerName: string;
  phone: string;
  district: string;
  address: string;
  coordinates?: Coordinates;
  yandexLink?: string;
  paymentMethod: PaymentMethod;
  note?: string;
  items: StoredOrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  createdAt: number;
}
