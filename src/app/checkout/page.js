'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '@/lib/cart/CartContext';
import { formatTaka } from '@/lib/format';
import { calculateCartonPacking } from '@/lib/packaging';

const DISTRICTS = [
  'নওগাঁ', 'রাজশাহী', 'ঢাকা', 'চট্টগ্রাম', 'খুলনা', 'সিলেট', 'বরিশাল', 'রংপুর', 'ময়মনসিংহ', 'অন্যান্য',
];

const inputClass =
  'w-full border border-gray-300 rounded-xl px-4 py-3 text-base text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-400';

export default function CheckoutPage() {
  const { items, subtotalCents, clearCart, isHydrated } = useCart();
  const router = useRouter();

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
    district: DISTRICTS[0],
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
      setError('অনুগ্রহ করে নাম, ফোন নম্বর এবং ঠিকানা পূরণ করুন।');
      return;
    }
    if (form.paymentMethod !== 'cod' && !form.transactionId.trim()) {
      setError('অনুগ্রহ করে পেমেন্টের ট্রানজেকশন আইডি দিন।');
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
        setError(data.error || 'অর্ডার করতে সমস্যা হয়েছে, আবার চেষ্টা করুন।');
        setSubmitting(false);
        return;
      }

      clearCart();
      router.push(`/order-confirmation/${data.orderNumber}`);
    } catch {
      setError('নেটওয়ার্ক সমস্যা হয়েছে, আবার চেষ্টা করুন।');
      setSubmitting(false);
    }
  };

  if (isHydrated && items.length === 0) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center pt-24 pb-16 bg-gradient-to-br from-green-50 via-orange-50 to-yellow-50">
          <div className="text-center bg-white rounded-2xl shadow-lg p-10">
            <p className="text-xl text-gray-600 mb-6">আপনার কার্ট খালি আছে।</p>
            <a href="/products" className="inline-block bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-full font-bold text-lg">
              পণ্য দেখুন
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

      <div className="min-h-screen bg-gradient-to-br from-green-50 via-orange-50 to-yellow-50 pt-24 pb-32 md:pb-16">
        <div className="container mx-auto px-4 max-w-2xl">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8 text-center">চেকআউট</h1>

          <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-6 space-y-5">
            <div>
              <label className="block font-semibold text-gray-700 mb-1">নাম *</label>
              <input type="text" value={form.name} onChange={update('name')} required className={inputClass} />
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1">ফোন নম্বর *</label>
              <input type="tel" value={form.phone} onChange={update('phone')} required placeholder="01XXXXXXXXX" className={inputClass} />
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1">ঠিকানা *</label>
              <textarea value={form.address} onChange={update('address')} required rows={3} className={inputClass} />
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1">জেলা</label>
              <select value={form.district} onChange={update('district')} className={inputClass}>
                {DISTRICTS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1">নোট (ঐচ্ছিক)</label>
              <textarea value={form.note} onChange={update('note')} rows={2} className={inputClass} />
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-2">ডেলিভারি পদ্ধতি *</label>
              <div className="space-y-2">
                {[
                  { id: 'hub', label: 'হাব ডেলিভারি', feeCents: config?.hubFeeCents ?? 0 },
                  { id: 'home', label: 'হোম ডেলিভারি', feeCents: config?.homeFeeCents ?? 0 },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex items-center justify-between border rounded-xl px-4 py-3 cursor-pointer ${
                      form.deliveryMethod === opt.id ? 'border-orange-500 bg-orange-50' : 'border-gray-300'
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
                      <span className="font-medium text-gray-800">{opt.label}</span>
                    </span>
                    <span className="text-sm font-semibold text-gray-600">
                      {allFreeDelivery ? 'ফ্রি' : formatTaka(opt.feeCents)}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-2">পেমেন্ট পদ্ধতি *</label>
              <div className="space-y-2">
                {[{ id: 'cod', label: 'ক্যাশ অন ডেলিভারি' }, ...(config?.paymentAccounts || [])].map((opt) => (
                  <label
                    key={opt.id || opt.method}
                    className={`flex items-center gap-3 border rounded-xl px-4 py-3 cursor-pointer ${
                      form.paymentMethod === (opt.id || opt.method) ? 'border-orange-500 bg-orange-50' : 'border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={opt.id || opt.method}
                      checked={form.paymentMethod === (opt.id || opt.method)}
                      onChange={update('paymentMethod')}
                    />
                    <span className="font-medium text-gray-800">{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {form.paymentMethod !== 'cod' && selectedAccount && (
              <div className="bg-yellow-50 border border-yellow-300 rounded-xl p-4 space-y-3">
                <p className="text-sm text-gray-700">
                  এই নম্বরে {selectedAccount.label} করুন: <span className="font-bold">{selectedAccount.receiveNumber}</span>
                </p>
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">ট্রানজেকশন আইডি *</label>
                  <input type="text" value={form.transactionId} onChange={update('transactionId')} required className={inputClass} />
                </div>
              </div>
            )}

            <div className="border-t pt-4 space-y-2 text-gray-800">
              <div className="flex justify-between">
                <span>সাবটোটাল</span>
                <span>{formatTaka(subtotalCents)}</span>
              </div>
              <div className="flex justify-between">
                <span>ডেলিভারি ফি</span>
                <span>{formatTaka(deliveryFeeCents)}</span>
              </div>
              <div className="flex justify-between">
                <span>প্যাকেজিং ফি</span>
                <span>{formatTaka(packagingFeeCents)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold pt-2 border-t">
                <span>মোট</span>
                <span className="text-orange-600">{formatTaka(totalCents)}</span>
              </div>
            </div>

            {error && <p className="text-red-600 font-medium text-sm">{error}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-green-600 hover:bg-green-700 active:scale-95 disabled:opacity-60 text-white py-4 rounded-full font-bold text-lg transition-all duration-200 shadow-lg"
            >
              {submitting ? 'অর্ডার হচ্ছে...' : 'অর্ডার নিশ্চিত করুন'}
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </>
  );
}
