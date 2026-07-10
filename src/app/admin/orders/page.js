import Link from 'next/link';
import { getAllOrdersWithItems } from '@/lib/orders';
import OrdersTable from './OrdersTable';

const FILTERS = [
  { id: 'pending', label: 'Pending' },
  { id: 'confirmed', label: 'Confirmed' },
  { id: 'shipped', label: 'Shipped' },
  { id: 'delivered', label: 'Delivered' },
  { id: 'cancelled', label: 'Cancelled' },
  { id: 'all', label: 'All' },
];

export default async function AdminOrdersPage({ searchParams }) {
  const params = await searchParams;
  const status = FILTERS.some((f) => f.id === params?.status) ? params.status : 'pending';

  const allOrders = await getAllOrdersWithItems();
  const sorted = [...allOrders].reverse();

  const counts = { all: sorted.length };
  for (const f of FILTERS) {
    if (f.id === 'all') continue;
    counts[f.id] = sorted.filter((o) => o.status === f.id).length;
  }

  const filtered = status === 'all' ? sorted : sorted.filter((o) => o.status === status);

  return (
    <div>
      <div className="flex items-start justify-between gap-4 mb-2">
        <h1 className="text-2xl font-bold text-gray-800">Orders</h1>
        <Link
          href={`/admin/orders/manifest?status=${status}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex shrink-0 items-center gap-2 rounded-full bg-gray-800 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-900"
        >
          ⬇ Download PDF
        </Link>
      </div>
      <p className="text-gray-600 mb-6">
        {counts.pending} pending &middot; {counts.confirmed} confirmed
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {FILTERS.map((f) => (
          <Link
            key={f.id}
            href={`/admin/orders?status=${f.id}`}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold transition-colors ${
              status === f.id ? 'bg-orange-600 text-white' : 'bg-white text-gray-700 hover:bg-orange-50 border border-gray-200'
            }`}
          >
            {f.label}
            <span className={`text-xs ${status === f.id ? 'text-orange-100' : 'text-gray-400'}`}>{counts[f.id]}</span>
          </Link>
        ))}
      </div>

      <OrdersTable orders={filtered} />
    </div>
  );
}
