'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '@/lib/cart/CartContext';
import { formatTaka } from '@/lib/format';
import { calculateCartonPacking } from '@/lib/packaging';
import { useLocale } from '@/lib/i18n/LocaleProvider';

// Stored/submitted district value stays in Bangla regardless of display language
// (matches DB + English-only admin panel expectations). Index-aligned with
// t.checkout.districts, which supplies the display label per language.
const DISTRICT_VALUES = ['নওগাঁ', 'রাজশাহী', 'ঢাকা', 'চট্টগ্রাম', 'খুলনা', 'সিলেট', 'বরিশাল', 'রংপুর', 'ময়মনসিংহ', 'অন্যান্য'];

const inputClass =
  'w-full border border-line rounded-xl px-4 py-3 text-base text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-orange';

export default function CheckoutPage() {
  const { items, subtotalCents, clearCart, isHydrated } = useCart();
  const router = useRouter();
  const { t } = useLocale();

  const [config, setConfig] = useState(null);

  useEffect(() => {
    fetch('/api/checkout-config')
      .then((res) => res.json())
      .then(setConfig)
      .catch(() => setConfig({ hubFeeCents: 0, homeFeeCents: 0, paymentAccounts: [], cartonSizes: [] }));
  }, []);

  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    district: DISTRICT_VALUES[0],
    note: '',
    deliveryMethod: 'home',
    paymentMethod: 'cod',
    transactionId: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const allFreeDelivery = items.length > 0 && items.every((i) => i.deliveryFee === 'free');

  const { deliveryFeeCents, packagingFeeCents, totalCents } = useMemo(() => {
    if (!config) return { deliveryFeeCents: 0, packagingFeeCents: 0, totalCents: subtotalCents };

    const delivery = allFreeDelivery
      ? 0
      : form.deliveryMethod === 'hub'
      ? config.hubFeeCents
      : config.homeFeeCents;

    const totalKg = items
      .filter((i) => i.packagingFee === 'paid' && i.unitLabel === 'কেজি')
      .reduce((sum, i) => sum + i.quantity, 0);
    const packaging = calculateCartonPacking(totalKg, config.cartonSizes).totalCostCents;

    return {
      deliveryFeeCents: delivery,
      packagingFeeCents: packaging,
      totalCents: subtotalCents + delivery + packaging,
    };
  }, [config, items, allFreeDelivery, form.deliveryMethod, subtotalCents]);

  const selectedAccount = config?.paymentAccounts.find((a) => a.method === form.paymentMethod);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) {
      setError(t.checkout.errorRequired);
      return;
    }
    if (form.paymentMethod !== 'cod' && !form.transactionId.trim()) {
      setError(t.checkout.errorTransactionId);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
          customer: {
            name: form.name.trim(),
            phone: form.phone.trim(),
            address: form.address.trim(),
            district: form.district,
            note: form.note.trim(),
          },
          deliveryMethod: form.deliveryMethod,
          paymentMethod: form.paymentMethod,
          transactionId: form.transactionId.trim() || null,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || t.checkout.errorGeneric);
        setSubmitting(false);
        return;
      }

      clearCart();
      router.push(`/order-confirmation/${data.orderNumber}`);
    } catch {
      setError(t.checkout.errorNetwork);
      setSubmitting(false);
    }
  };

  if (isHydrated && items.length === 0) {
    return (
      <>
        <Navbar />
        <div className="flex min-h-screen items-center justify-center bg-ground pt-8 pb-16">
          <div className="rounded-2xl border border-line bg-surface p-10 text-center">
            <p className="mb-6 text-lg text-ink-muted">{t.cart.empty}</p>
            <a href="/products" className="inline-block rounded-full bg-orange-dark px-8 py-3.5 text-base font-semibold text-white hover:brightness-90">
              {t.common.viewProducts}
            </a>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-ground pt-8 pb-32 md:pb-16">
        <div className="mx-auto max-w-2xl px-4">
          <h1 className="mb-8 text-center text-3xl font-semibold text-ink md:text-4xl">{t.checkout.title}</h1>

          <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-line bg-surface p-6">
            <div>
              <label className="mb-1 block font-semibold text-ink">{t.checkout.name}</label>
              <input type="text" value={form.name} onChange={update('name')} required className={inputClass} />
            </div>

            <div>
              <label className="mb-1 block font-semibold text-ink">{t.checkout.phone}</label>
              <input type="tel" value={form.phone} onChange={update('phone')} required placeholder="01XXXXXXXXX" className={inputClass} />
            </div>

            <div>
              <label className="mb-1 block font-semibold text-ink">{t.checkout.address}</label>
              <textarea value={form.address} onChange={update('address')} required rows={3} className={inputClass} />
            </div>

            <div>
              <label className="mb-1 block font-semibold text-ink">{t.checkout.district}</label>
              <select value={form.district} onChange={update('district')} className={inputClass}>
                {DISTRICT_VALUES.map((value, i) => (
                  <option key={value} value={value}>{t.checkout.districts[i]}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block font-semibold text-ink">{t.checkout.note}</label>
              <textarea value={form.note} onChange={update('note')} rows={2} className={inputClass} />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-ink">{t.checkout.deliveryMethod}</label>
              <div className="space-y-2">
                {[
                  { id: 'hub', label: t.checkout.hubDelivery, feeCents: config?.hubFeeCents ?? 0 },
                  { id: 'home', label: t.checkout.homeDelivery, feeCents: config?.homeFeeCents ?? 0 },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3 cursor-pointer ${
                      form.deliveryMethod === opt.id ? 'border-orange-dark bg-orange-light' : 'border-line'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="deliveryMethod"
                        value={opt.id}
                        checked={form.deliveryMethod === opt.id}
                        onChange={update('deliveryMethod')}
                      />
                      <span className="font-medium text-ink">{opt.label}</span>
                    </span>
                    <span className="text-sm font-semibold text-ink-muted font-price">
                      {allFreeDelivery ? t.common.free : formatTaka(opt.feeCents)}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2 block font-semibold text-ink">{t.checkout.paymentMethod}</label>
              <div className="space-y-2">
                {[
                  { id: 'cod', label: t.checkout.cod },
                  ...(config?.paymentAccounts || []).map((a) => ({ ...a, label: t.checkout.paymentMethods[a.method] || a.label })),
                ].map((opt) => (
                  <label
                    key={opt.id || opt.method}
                    className={`flex items-center gap-3 rounded-xl border px-4 py-3 cursor-pointer ${
                      form.paymentMethod === (opt.id || opt.method) ? 'border-orange-dark bg-orange-light' : 'border-line'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={opt.id || opt.method}
                      checked={form.paymentMethod === (opt.id || opt.method)}
                      onChange={update('paymentMethod')}
                    />
                    <span className="font-medium text-ink">{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {form.paymentMethod !== 'cod' && selectedAccount && (
              <div className="space-y-3 rounded-xl border border-mango-dark/40 bg-mango/20 p-4">
                <p className="text-sm text-ink">
                  {t.checkout.payToNumber.replace('{method}', t.checkout.paymentMethods[selectedAccount.method] || selectedAccount.label)} <span className="font-bold">{selectedAccount.receiveNumber}</span>
                </p>
                <div>
                  <label className="mb-1 block font-semibold text-ink">{t.checkout.transactionId}</label>
                  <input type="text" value={form.transactionId} onChange={update('transactionId')} required className={inputClass} />
                </div>
              </div>
            )}

            <div className="space-y-2 border-t border-line pt-4 text-ink">
              <div className="flex justify-between">
                <span>{t.common.subtotal}</span>
                <span className="font-price">{formatTaka(subtotalCents)}</span>
              </div>
              <div className="flex justify-between">
                <span>{t.common.deliveryFee}</span>
                <span className="font-price">{formatTaka(deliveryFeeCents)}</span>
              </div>
              <div className="flex justify-between">
                <span>{t.common.packagingFee}</span>
                <span className="font-price">{formatTaka(packagingFeeCents)}</span>
              </div>
              <div className="flex justify-between border-t border-line pt-2 text-lg font-bold">
                <span>{t.common.total}</span>
                <span className="text-orange-dark font-price">{formatTaka(totalCents)}</span>
              </div>
            </div>

            {error && <p className="text-sm font-medium text-red-600">{error}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-full bg-leaf py-4 text-lg font-semibold text-white transition-all duration-200 hover:bg-leaf-dark active:scale-95 disabled:opacity-60"
            >
              {submitting ? t.checkout.submitting : t.checkout.submit}
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </>
  );
}
