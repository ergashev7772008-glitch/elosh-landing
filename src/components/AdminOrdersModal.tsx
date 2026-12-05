import { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  ClipboardList,
  ExternalLink,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  MapPin,
  Phone,
  RefreshCw,
  Trash2,
  X,
} from 'lucide-react';
import { safeExternalHref } from '../data/menu';
import { Translations } from '../data/translations';
import { Language, OrderStatus, StoredOrder } from '../types';
import { formatPrice } from '../utils/format';

interface AdminOrdersModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  t: Translations;
}

const ORDER_STATUSES: OrderStatus[] = ['new', 'preparing', 'on_way', 'delivered'];

function formatOrderTimestamp(ts: number, lang: Language): string {
  const locale = lang === 'ru' ? 'ru-RU' : lang === 'en' ? 'en-US' : 'uz-UZ';
  try {
    return new Intl.DateTimeFormat(locale, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(ts));
  } catch {
    return new Date(ts).toLocaleTimeString();
  }
}

export function AdminOrdersModal({
  isOpen,
  onClose,
  lang,
  t,
}: AdminOrdersModalProps) {
  // Keep admin Bearer token strictly in React state memory (never localStorage)
  const [token, setToken] = useState<string | null>(null);
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [statusLoading, setStatusLoading] = useState(false);

  const [passcodeInput, setPasscodeInput] = useState('');
  const [confirmPasscodeInput, setConfirmPasscodeInput] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [orders, setOrders] = useState<StoredOrder[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus>('all');
  const [mutatingId, setMutatingId] = useState<string | null>(null);

  const checkAdminStatus = useCallback(async () => {
    setStatusLoading(true);
    setAuthError('');
    try {
      const res = await fetch('/api/admin/status');
      if (!res.ok) throw new Error('status error');
      const data = (await res.json()) as { configured: boolean };
      setConfigured(Boolean(data.configured));
    } catch {
      setAuthError(t.admin.networkError);
    } finally {
      setStatusLoading(false);
    }
  }, [t.admin.networkError]);

  const fetchOrders = useCallback(
    async (activeToken: string) => {
      setOrdersLoading(true);
      setOrdersError('');
      try {
        const res = await fetch('/api/orders', {
          headers: { Authorization: `Bearer ${activeToken}` },
        });
        if (res.status === 401) {
          setToken(null);
          setAuthError(t.admin.invalidPasscode);
          return;
        }
        if (!res.ok) throw new Error('orders fetch failed');
        const data = (await res.json()) as { orders: StoredOrder[] };
        setOrders(Array.isArray(data.orders) ? data.orders : []);
      } catch {
        setOrdersError(t.admin.networkError);
      } finally {
        setOrdersLoading(false);
      }
    },
    [t.admin.invalidPasscode, t.admin.networkError]
  );

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    if (!token) {
      checkAdminStatus();
    } else {
      fetchOrders(token);
    }
  }, [isOpen, token, checkAdminStatus, fetchOrders]);

  // Auto-refresh incoming orders every 10 seconds while authenticated and open
  useEffect(() => {
    if (!isOpen || !token) return;
    const interval = window.setInterval(() => {
      fetchOrders(token);
    }, 10000);
    return () => window.clearInterval(interval);
  }, [isOpen, token, fetchOrders]);

  if (!isOpen) return null;

  const handleFirstRunSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = passcodeInput.trim();
    if (trimmed.length < 4) {
      setAuthError(t.admin.setupTooShort);
      return;
    }
    if (trimmed !== confirmPasscodeInput.trim()) {
      setAuthError(t.admin.setupMismatch);
      return;
    }

    setAuthSubmitting(true);
    setAuthError('');
    try {
      const res = await fetch('/api/admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: trimmed }),
      });
      if (!res.ok) {
        const errData = (await res.json().catch(() => ({}))) as { error?: string };
        setAuthError(errData.error || t.admin.networkError);
        if (res.status === 409) {
          setConfigured(true);
        }
        return;
      }
      const data = (await res.json()) as { token: string };
      setConfigured(true);
      setToken(data.token);
      setPasscodeInput('');
      setConfirmPasscodeInput('');
    } catch {
      setAuthError(t.admin.networkError);
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = passcodeInput.trim();
    if (!trimmed) {
      setAuthError(t.admin.invalidPasscode);
      return;
    }

    setAuthSubmitting(true);
    setAuthError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: trimmed }),
      });
      if (res.status === 401) {
        setAuthError(t.admin.invalidPasscode);
        return;
      }
      if (res.status === 412) {
        setConfigured(false);
        return;
      }
      if (!res.ok) {
        setAuthError(t.admin.networkError);
        return;
      }
      const data = (await res.json()) as { token: string };
      setToken(data.token);
      setPasscodeInput('');
    } catch {
      setAuthError(t.admin.networkError);
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogout = async () => {
    if (token) {
      try {
        await fetch('/api/admin/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
        });
      } catch {
        // ignore network error on logout
      }
    }
    setToken(null);
    setOrders([]);
    setAuthError('');
  };

  const handleUpdateStatus = async (orderId: string, status: OrderStatus) => {
    if (!token) return;
    setMutatingId(orderId);
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(orderId)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      if (res.ok) {
        const data = (await res.json()) as { order: StoredOrder };
        setOrders((prev) =>
          prev.map((item) => (item.id === orderId ? data.order : item))
        );
      }
    } finally {
      setMutatingId(null);
    }
  };

  const handleDeleteOrder = async (orderId: string) => {
    if (!token) return;
    setMutatingId(orderId);
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(orderId)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      if (res.ok) {
        setOrders((prev) => prev.filter((item) => item.id !== orderId));
      }
    } finally {
      setMutatingId(null);
    }
  };

  const filteredOrders =
    statusFilter === 'all'
      ? orders
      : orders.filter((o) => o.status === statusFilter);

  const activeOrdersCount = orders.filter((o) => o.status !== 'delivered').length;
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={t.admin.title}
    >
      <div
        className="fixed inset-0 bg-[#0E241C]/60 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-4xl max-h-[90vh] bg-[#FAF7F2] rounded-2xl border border-[#E4DCCD] shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-white border-b border-[#E4DCCD] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#0E3B2E] text-[#F3C57E] flex items-center justify-center shrink-0">
              <ClipboardList className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#0E3B2E] truncate">
                {t.admin.title}
              </h2>
              <p className="text-xs text-[#55625D] truncate">{t.admin.subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {token && (
              <>
                <button
                  type="button"
                  onClick={() => fetchOrders(token)}
                  disabled={ordersLoading}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#0E3B2E] bg-[#F2ECE1] hover:bg-[#E8DFCE] rounded-lg transition-colors cursor-pointer"
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 ${ordersLoading ? 'animate-spin' : ''}`}
                  />
                  <span className="hidden sm:inline">{t.admin.refreshBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#8C5A1B] bg-[#F2ECE1] hover:bg-[#E8DFCE] rounded-lg transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t.admin.logoutBtn}</span>
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={t.admin.closeBtn}
              className="w-10 h-10 rounded-lg flex items-center justify-center text-[#55625D] hover:text-[#14211D] hover:bg-[#F2ECE1] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {!token ? (
            <div className="max-w-md mx-auto py-8">
              <div className="bg-white border border-[#E4DCCD] rounded-2xl p-6 sm:p-8 space-y-5">
                <div className="w-12 h-12 rounded-full bg-[#0E3B2E] text-[#F3C57E] flex items-center justify-center">
                  <Lock className="w-5 h-5" />
                </div>

                {statusLoading || configured === null ? (
                  <p className="text-sm text-[#55625D]">{t.admin.loadingStatus}</p>
                ) : !configured ? (
                  <form onSubmit={handleFirstRunSetup} className="space-y-4">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#0E3B2E]">
                        {t.admin.setupTitle}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#55625D] mt-1 leading-relaxed">
                        {t.admin.setupSubtitle}
                      </p>
                    </div>

                    {authError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{authError}</span>
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-medium text-[#55625D] mb-1">
                        {t.admin.setupPasscodeLabel}
                      </label>
                      <div className="relative">
                        <input
                          type={showPasscode ? 'text' : 'password'}
                          value={passcodeInput}
                          onChange={(e) => setPasscodeInput(e.target.value)}
                          placeholder={t.admin.setupPasscodePlaceholder}
                          autoComplete="new-password"
                          required
                          className="w-full px-3.5 py-2.5 pr-10 text-sm bg-[#FAF7F2] border border-[#E4DCCD] rounded-lg text-[#14211D] focus:border-[#0E3B2E] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPasscode((v) => !v)}
                          aria-label="Toggle passcode visibility"
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#55625D] hover:text-[#14211D] cursor-pointer"
                        >
                          {showPasscode ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#55625D] mb-1">
                        {t.admin.setupPasscodeConfirmLabel}
                      </label>
                      <input
                        type={showPasscode ? 'text' : 'password'}
                        value={confirmPasscodeInput}
                        onChange={(e) => setConfirmPasscodeInput(e.target.value)}
                        placeholder={t.admin.setupPasscodePlaceholder}
                        autoComplete="new-password"
                        required
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E4DCCD] rounded-lg text-[#14211D] focus:border-[#0E3B2E] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={authSubmitting}
                      className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#C87A19] hover:bg-[#A9640E] disabled:opacity-60 rounded-xl transition-colors cursor-pointer min-h-[44px]"
                    >
                      {t.admin.setupBtn}
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#0E3B2E]">
                        {t.admin.loginTitle}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#55625D] mt-1 leading-relaxed">
                        {t.admin.loginSubtitle}
                      </p>
                    </div>

                    {authError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{authError}</span>
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-medium text-[#55625D] mb-1">
                        {t.admin.passcodeLabel}
                      </label>
                      <div className="relative">
                        <input
                          type={showPasscode ? 'text' : 'password'}
                          value={passcodeInput}
                          onChange={(e) => setPasscodeInput(e.target.value)}
                          placeholder={t.admin.passcodePlaceholder}
                          autoComplete="current-password"
                          required
                          className="w-full px-3.5 py-2.5 pr-10 text-sm bg-[#FAF7F2] border border-[#E4DCCD] rounded-lg text-[#14211D] focus:border-[#0E3B2E] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPasscode((v) => !v)}
                          aria-label="Toggle passcode visibility"
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#55625D] hover:text-[#14211D] cursor-pointer"
                        >
                          {showPasscode ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={authSubmitting}
                      className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#0E3B2E] hover:bg-[#195141] disabled:opacity-60 rounded-xl transition-colors cursor-pointer min-h-[44px]"
                    >
                      {t.admin.loginBtn}
                    </button>
                  </form>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Summary Metrics */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                <div className="bg-white border border-[#E4DCCD] rounded-xl p-4">
                  <div className="text-xs text-[#55625D]">{t.admin.statsTotal}</div>
                  <div className="font-mono text-xl sm:text-2xl font-bold text-[#0E3B2E] tabular-nums mt-1">
                    {orders.length}
                  </div>
                </div>
                <div className="bg-white border border-[#E4DCCD] rounded-xl p-4">
                  <div className="text-xs text-[#55625D]">{t.admin.statsActive}</div>
                  <div className="font-mono text-xl sm:text-2xl font-bold text-[#C87A19] tabular-nums mt-1">
                    {activeOrdersCount}
                  </div>
                </div>
                <div className="bg-white border border-[#E4DCCD] rounded-xl p-4">
                  <div className="text-xs text-[#55625D]">{t.admin.statsRevenue}</div>
                  <div className="font-mono text-base sm:text-xl font-bold text-[#0E3B2E] tabular-nums mt-1 truncate">
                    {formatPrice(totalRevenue, lang)}
                  </div>
                </div>
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap items-center gap-2">
                {(['all', ...ORDER_STATUSES] as const).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setStatusFilter(key)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                      statusFilter === key
                        ? 'bg-[#0E3B2E] text-white border-[#0E3B2E]'
                        : 'bg-white text-[#55625D] border-[#E4DCCD] hover:text-[#14211D]'
                    }`}
                  >
                    {t.admin.filters[key]}
                  </button>
                ))}
              </div>

              {ordersError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{ordersError}</span>
                </div>
              )}

              {filteredOrders.length === 0 ? (
                <div className="bg-white border border-[#E4DCCD] rounded-2xl p-10 text-center space-y-2">
                  <h3 className="font-display text-2xl font-semibold text-[#0E3B2E]">
                    {t.admin.emptyTitle}
                  </h3>
                  <p className="text-sm text-[#55625D] max-w-md mx-auto">
                    {t.admin.emptyDesc}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredOrders.map((order) => {
                    const safeMapLink = safeExternalHref(order.yandexLink);
                    const isBusy = mutatingId === order.id;

                    return (
                      <article
                        key={order.id}
                        className="bg-white border border-[#E4DCCD] rounded-2xl p-5 space-y-4"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#F2ECE1]">
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <span className="font-mono text-sm font-bold text-[#0E3B2E] tabular-nums">
                                #{order.orderNumber}
                              </span>
                              <span className="text-xs font-semibold text-[#8C5A1B] bg-[#FAF7F2] border border-[#E4DCCD] px-2 py-0.5 rounded">
                                {order.fulfillmentType === 'pickup'
                                  ? t.admin.pickupBadge
                                  : t.admin.deliveryBadge}
                              </span>
                              <span className="text-xs text-[#55625D] tabular-nums">
                                {formatOrderTimestamp(order.createdAt, lang)}
                              </span>
                            </div>

                            <div className="text-base font-semibold text-[#14211D]">
                              {order.customerName}
                            </div>
                          </div>

                          <div className="text-right">
                            <div className="font-mono text-base font-bold text-[#0E3B2E] tabular-nums">
                              {formatPrice(order.total, lang)}
                            </div>
                            <div className="text-xs text-[#55625D]">
                              {t.admin.paymentLabel}: {t.cart.payments[order.paymentMethod]}
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                          <div className="space-y-1.5">
                            <a
                              href={`tel:${order.phone.replace(/\s+/g, '')}`}
                              className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#0E3B2E] hover:text-[#C87A19] tabular-nums"
                            >
                              <Phone className="w-3.5 h-3.5" />
                              <span>{order.phone}</span>
                            </a>

                            <div className="flex items-start gap-1.5 text-[#55625D]">
                              <MapPin className="w-3.5 h-3.5 text-[#C87A19] mt-0.5 shrink-0" />
                              <span>
                                {order.district ? `${order.district}, ` : ''}
                                {order.address}
                              </span>
                            </div>

                            {safeMapLink && (
                              <a
                                href={safeMapLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E3B2E] hover:text-[#C87A19] underline underline-offset-4"
                              >
                                <span>{t.admin.yandexOpen}</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            )}

                            {order.note && (
                              <div className="text-xs text-[#8C5A1B] bg-[#FAF7F2] border border-[#E4DCCD] rounded-lg px-2.5 py-1.5">
                                <span className="font-semibold">{t.admin.noteLabel}: </span>
                                {order.note}
                              </div>
                            )}
                          </div>

                          <div className="bg-[#FAF7F2] border border-[#E4DCCD] rounded-xl p-3 space-y-1.5">
                            {order.items.map((item, idx) => (
                              <div
                                key={`${order.id}-${item.variantId}-${idx}`}
                                className="flex justify-between gap-2 text-xs text-[#14211D] tabular-nums"
                              >
                                <span>
                                  {item.quantity}× {item.label[lang]}
                                </span>
                                <span className="font-semibold">
                                  {formatPrice(item.unitPrice * item.quantity, lang)}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Status Controls + Delete */}
                        <div className="pt-3 border-t border-[#F2ECE1] flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {ORDER_STATUSES.map((st) => (
                              <button
                                key={st}
                                type="button"
                                disabled={isBusy}
                                onClick={() => handleUpdateStatus(order.id, st)}
                                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                                  order.status === st
                                    ? 'bg-[#C87A19] text-white border-[#C87A19]'
                                    : 'bg-white text-[#55625D] border-[#E4DCCD] hover:border-[#0E3B2E] hover:text-[#0E3B2E]'
                                }`}
                              >
                                {t.admin.statuses[st]}
                              </button>
                            ))}
                          </div>

                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleDeleteOrder(order.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>{t.admin.deleteBtn}</span>
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
