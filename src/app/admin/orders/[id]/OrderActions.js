'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { WHATSAPP_PHONE_NUMBER } from '@/lib/constants';
import { formatOrderItemLine } from '@/lib/format';

const STATUSES = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];

export default function OrderActions({ order, items }) {
  const router = useRouter();
  const [status, setStatus] = useState(order.status);
  const [paymentVerified, setPaymentVerified] = useState(order.paymentVerified);
  const [saving, setSaving] = useState(false);

  const patch = async (fields) => {
    setSaving(true);
    const res = await fetch(`/api/admin/orders/${order.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(fields),
    });
    setSaving(false);
    if (res.ok) router.refresh();
  };

  const handleShare = () => {
    const lines = items.map((i) => `- ${formatOrderItemLine(i)}`).join('\n');
    const message =
      `অর্ডার ${order.orderNumber}\n` +
      `নাম: ${order.customerName}\n` +
      `ফোন: ${order.customerPhone}\n` +
      `ঠিকানা: ${order.customerAddress}${order.district ? ', ' + order.district : ''}\n\n` +
      `পণ্য:\n${lines}\n\n` +
      `মোট: ৳${(order.totalCents / 100).toLocaleString('bn-BD')}`;
    window.open(`https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block font-semibold text-gray-700 mb-1">Status</label>
        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            patch({ status: e.target.value });
          }}
          disabled={saving}
          className="border border-gray-300 rounded-lg px-3 py-2 text-gray-900"
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {order.paymentMethod !== 'cod' && (
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={paymentVerified}
            disabled={saving}
            onChange={(e) => {
              setPaymentVerified(e.target.checked);
              patch({ paymentVerified: e.target.checked });
            }}
          />
          <span className="font-semibold text-gray-700">Payment verified</span>
        </label>
      )}

      <button
        onClick={handleShare}
        className="bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-full font-semibold text-sm"
      >
        📱 Share
      </button>
    </div>
  );
}
