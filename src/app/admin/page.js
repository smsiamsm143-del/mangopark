import { getAllOrders } from '@/lib/orders';
import { formatTaka } from '@/lib/format';

export default async function AdminDashboardPage() {
  const allOrders = await getAllOrders();

  const counts = allOrders.reduce(
    (acc, o) => {
      acc[o.status] = (acc[o.status] || 0) + 1;
      return acc;
    },
    { pending: 0, confirmed: 0, shipped: 0, delivered: 0, cancelled: 0 }
  );

  const todayTotal = allOrders
    .filter((o) => new Date(o.createdAt).toDateString() === new Date().toDateString())
    .reduce((sum, o) => sum + o.totalCents, 0);

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
        {Object.entries(counts).map(([status, count]) => (
          <div key={status} className="bg-white rounded-xl shadow p-4">
            <p className="text-sm text-gray-500 capitalize">{status}</p>
            <p className="text-2xl font-bold text-gray-800">{count}</p>
          </div>
        ))}
        <div className="bg-white rounded-xl shadow p-4">
          <p className="text-sm text-gray-500">Today&apos;s Revenue</p>
          <p className="text-2xl font-bold text-orange-600 font-price">{formatTaka(todayTotal)}</p>
        </div>
      </div>
    </div>
  );
}
