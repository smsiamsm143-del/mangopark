'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { formatTaka, formatOrderItemLine } from '@/lib/format';

const STATUSES = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];

const STATUS_COLORS = {
  pending: 'bg-yellow-100 text-yellow-800',
  confirmed: 'bg-blue-100 text-blue-800',
  shipped: 'bg-purple-100 text-purple-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
};

export default function OrdersTable({ orders }) {
  const router = useRouter();
  const [updatingId, setUpdatingId] = useState(null);

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdatingId(orderId);
    const res = await fetch(`/api/admin/orders/${orderId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus }),
    });
    setUpdatingId(null);
    if (res.ok) router.refresh();
  };

  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-left text-gray-600">
            <tr>
              <th className="px-4 py-3">Order #</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Address</th>
              <th className="px-4 py-3">Items (product &amp; weight)</th>
              <th className="px-4 py-3">Payment</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-t hover:bg-gray-50 cursor-pointer align-top"
                onClick={() => router.push(`/admin/orders/${order.id}`)}
              >
                <td className="px-4 py-3">
                  <Link
                    href={`/admin/orders/${order.id}`}
                    onClick={(e) => e.stopPropagation()}
                    className="text-orange-600 font-semibold hover:underline"
                  >
                    {order.orderNumber}
                  </Link>
                </td>
                <td className="px-4 py-3 text-gray-800">
                  {order.customerName}
                  <br />
                  <span className="text-gray-500">{order.customerPhone}</span>
                </td>
                <td className="px-4 py-3 text-gray-800 max-w-[16rem]">
                  {order.customerAddress}
                  {order.district ? `, ${order.district}` : ''}
                </td>
                <td className="px-4 py-3 text-gray-800">
                  {(order.items || []).map((item) => (
                    <div key={item.id}>{formatOrderItemLine(item)}</div>
                  ))}
                </td>
                <td className="px-4 py-3 uppercase text-gray-800">{order.paymentMethod}</td>
                <td className="px-4 py-3 font-semibold text-gray-900 font-price">{formatTaka(order.totalCents)}</td>
                <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                  <select
                    value={order.status}
                    disabled={updatingId === order.id}
                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    className={`rounded-full border-0 px-2 py-1 text-xs font-semibold disabled:opacity-60 ${STATUS_COLORS[order.status] || ''}`}
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-gray-500">No orders in this view.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
