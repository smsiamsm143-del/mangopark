import { getAllOrdersWithItems } from '@/lib/orders';
import { formatTaka, formatOrderItemLine } from '@/lib/format';
import PrintTrigger from './PrintTrigger';

const STATUS_LABELS = {
  all: 'All',
  pending: 'Pending',
  confirmed: 'Confirmed',
  shipped: 'Shipped',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

export default async function OrdersManifestPage({ searchParams }) {
  const params = await searchParams;
  const status = STATUS_LABELS[params?.status] ? params.status : 'pending';

  const allOrders = await getAllOrdersWithItems();
  const sorted = [...allOrders].reverse();
  const filtered = status === 'all' ? sorted : sorted.filter((o) => o.status === status);

  const codTotal = filtered
    .filter((o) => o.paymentMethod === 'cod')
    .reduce((sum, o) => sum + o.totalCents, 0);

  return (
    <div className="bg-white text-gray-900 print:p-0">
      <PrintTrigger />

      <p className="mb-4 text-sm text-gray-500 print:hidden">
        A print dialog should open automatically — choose &quot;Save as PDF&quot; as the destination to download.
      </p>

      <div className="mb-6">
        <h1 className="text-xl font-bold">Mango Park — Courier Manifest</h1>
        <p className="text-sm text-gray-600">
          Status: {STATUS_LABELS[status]} &middot; Generated: {new Date().toLocaleString('en-GB')} &middot; {filtered.length} orders &middot; COD total: <span className="font-price">{formatTaka(codTotal)}</span>
        </p>
      </div>

      <table className="w-full border-collapse text-xs">
        <thead>
          <tr className="border-b-2 border-gray-800 text-left">
            <th className="py-2 pr-2 w-8">SL</th>
            <th className="py-2 pr-2">Name</th>
            <th className="py-2 pr-2">Phone</th>
            <th className="py-2 pr-2">Address</th>
            <th className="py-2 pr-2">Product &amp; Weight</th>
            <th className="py-2 pr-2">Order #</th>
            <th className="py-2 pr-2">Payment</th>
            <th className="py-2 pr-2 text-right">COD Amount</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((order, i) => (
            <tr key={order.id} className="border-b border-gray-300 align-top">
              <td className="py-2 pr-2">{i + 1}</td>
              <td className="py-2 pr-2 font-semibold">{order.customerName}</td>
              <td className="py-2 pr-2">{order.customerPhone}</td>
              <td className="py-2 pr-2">
                {order.customerAddress}
                {order.district ? `, ${order.district}` : ''}
              </td>
              <td className="py-2 pr-2">
                {order.items.map((item) => (
                  <div key={item.id}>{formatOrderItemLine(item)}</div>
                ))}
              </td>
              <td className="py-2 pr-2">{order.orderNumber}</td>
              <td className="py-2 pr-2 uppercase">{order.paymentMethod}</td>
              <td className="py-2 pr-2 text-right font-semibold font-price">
                {order.paymentMethod === 'cod' ? formatTaka(order.totalCents) : '—'}
              </td>
            </tr>
          ))}
          {filtered.length === 0 && (
            <tr>
              <td colSpan={8} className="py-8 text-center text-gray-500">No orders in this view.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
