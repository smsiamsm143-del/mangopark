'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const inputClass =
  'w-full border border-gray-300 rounded-xl px-4 py-3 text-base text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-400';

export default function CartonForm({ mode, carton }) {
  const router = useRouter();
  const isEdit = mode === 'edit';

  const [capacityKg, setCapacityKg] = useState(carton?.capacityKg ?? '');
  const [priceTaka, setPriceTaka] = useState(carton ? carton.priceCents / 100 : '');
  const [isActive, setIsActive] = useState(carton?.isActive ?? true);
  const [sortOrder, setSortOrder] = useState(carton?.sortOrder ?? 0);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!capacityKg || Number(capacityKg) <= 0 || !priceTaka || Number(priceTaka) < 0) {
      setError('সঠিক ধারণক্ষমতা ও মূল্য দিন।');
      return;
    }

    setSubmitting(true);
    const url = isEdit ? `/api/admin/cartons/${carton.id}` : '/api/admin/cartons';
    const res = await fetch(url, {
      method: isEdit ? 'PATCH' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ capacityKg, priceTaka, isActive, sortOrder }),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || 'সমস্যা হয়েছে।');
      setSubmitting(false);
      return;
    }

    router.push('/admin/cartons');
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6 space-y-5 max-w-md text-gray-900">
      <div>
        <label className="block font-semibold text-gray-700 mb-1">ধারণক্ষমতা (কেজি) *</label>
        <input type="number" min="1" value={capacityKg} onChange={(e) => setCapacityKg(e.target.value)} className={inputClass} />
      </div>

      <div>
        <label className="block font-semibold text-gray-700 mb-1">মূল্য (৳) *</label>
        <input type="number" min="0" step="0.01" value={priceTaka} onChange={(e) => setPriceTaka(e.target.value)} className={inputClass} />
      </div>

      <div>
        <label className="block font-semibold text-gray-700 mb-1">সর্ট অর্ডার</label>
        <input type="number" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} className={inputClass} />
      </div>

      <label className="flex items-center gap-2 font-semibold text-gray-700">
        <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
        সক্রিয়
      </label>

      {error && <p className="text-red-600 font-medium text-sm">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-orange-600 hover:bg-orange-700 disabled:opacity-60 text-white py-3 rounded-full font-bold transition-all duration-200"
      >
        {submitting ? 'সংরক্ষণ হচ্ছে...' : isEdit ? 'পরিবর্তন সংরক্ষণ করুন' : 'বক্স তৈরি করুন'}
      </button>
    </form>
  );
}
