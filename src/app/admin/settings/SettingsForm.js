'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const METHOD_LABELS = { bkash: 'বিকাশ', nagad: 'নগদ', rocket: 'রকেট', upay: 'উপায়' };

const inputClass =
  'w-full border border-gray-300 rounded-xl px-4 py-3 text-base text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-400';

export default function SettingsForm({ delivery, accounts }) {
  const router = useRouter();
  const [hubFeeTaka, setHubFeeTaka] = useState(delivery.hubFeeCents / 100);
  const [homeFeeTaka, setHomeFeeTaka] = useState(delivery.homeFeeCents / 100);
  const [numbers, setNumbers] = useState(
    Object.fromEntries(accounts.map((a) => [a.method, a.receiveNumber || '']))
  );
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaved(false);
    setSubmitting(true);

    const res = await fetch('/api/admin/settings', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        hubFeeTaka,
        homeFeeTaka,
        paymentAccounts: Object.entries(numbers).map(([method, receiveNumber]) => ({ method, receiveNumber })),
      }),
    });

    setSubmitting(false);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || 'সংরক্ষণ ব্যর্থ হয়েছে।');
      return;
    }
    setSaved(true);
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6 space-y-6 max-w-xl text-gray-900">
      <div>
        <h2 className="font-bold text-gray-800 mb-3">ডেলিভারি ফি</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold text-gray-700 mb-1">হাব ডেলিভারি (৳)</label>
            <input type="number" min="0" step="0.01" value={hubFeeTaka} onChange={(e) => setHubFeeTaka(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className="block font-semibold text-gray-700 mb-1">হোম ডেলিভারি (৳)</label>
            <input type="number" min="0" step="0.01" value={homeFeeTaka} onChange={(e) => setHomeFeeTaka(e.target.value)} className={inputClass} />
          </div>
        </div>
      </div>

      <div>
        <h2 className="font-bold text-gray-800 mb-1">মোবাইল ব্যাংকিং নম্বর</h2>
        <p className="text-sm text-gray-500 mb-3">খালি রাখলে সেই পদ্ধতি চেকআউটে দেখানো হবে না।</p>
        <div className="space-y-3">
          {Object.keys(METHOD_LABELS).map((method) => (
            <div key={method}>
              <label className="block font-semibold text-gray-700 mb-1">{METHOD_LABELS[method]} নম্বর</label>
              <input
                type="text"
                value={numbers[method] || ''}
                onChange={(e) => setNumbers((n) => ({ ...n, [method]: e.target.value }))}
                placeholder="01XXXXXXXXX"
                className={inputClass}
              />
            </div>
          ))}
        </div>
      </div>

      {error && <p className="text-red-600 font-medium text-sm">{error}</p>}
      {saved && <p className="text-green-600 font-medium text-sm">সংরক্ষিত হয়েছে।</p>}

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-orange-600 hover:bg-orange-700 disabled:opacity-60 text-white py-3 rounded-full font-bold transition-all duration-200"
      >
        {submitting ? 'সংরক্ষণ হচ্ছে...' : 'সংরক্ষণ করুন'}
      </button>
    </form>
  );
}
