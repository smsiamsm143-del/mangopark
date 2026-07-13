import { notFound } from 'next/navigation';
import { getOrderById } from '@/lib/orders';
import { formatTaka, formatOrderItemLine } from '@/lib/format';
import OrderActions from './OrderActions';

export default async function AdminOrderDetailPage({ params }) {
  const { id } = await params;
  const result = await getOrderById(Number(id));
  if (!result) notFound();

  const { order, items } = result;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Order {order.orderNumber}</h1>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow p-6 space-y-2 text-gray-800">
          <h2 className="font-bold text-gray-800 mb-2">Customer</h2>
          <p><span className="text-gray-500">Name:</span> {order.customerName}</p>
          <p><span className="text-gray-500">Phone:</span> {order.customerPhone}</p>
          <p><span className="text-gray-500">Address:</span> {order.customerAddress}{order.district ? `, ${order.district}` : ''}</p>
          {order.notes && <p><span className="text-gray-500">Note:</span> {order.notes}</p>}
          <p><span className="text-gray-500">Delivery:</span> {order.deliveryMethod.toUpperCase()}</p>
          <p><span className="text-gray-500">Payment:</span> {order.paymentMethod.toUpperCase()}{order.transactionId ? ` (Txn: ${order.transactionId})` : ''}</p>
        </div>

        <div className="bg-white rounded-xl shadow p-6 text-gray-800">
          <h2 className="font-bold text-gray-800 mb-2">Items</h2>
          <div className="space-y-1 mb-4">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span>{formatOrderItemLine(item)}</span>
                <span className="font-semibold font-price">{formatTaka(item.lineTotalCents)}</span>
              </div>
            ))}
          </div>
          <div className="space-y-1 border-t pt-2">
            <div className="flex justify-between text-sm">
              <span>Subtotal</span>
              <span className="font-price">{formatTaka(order.subtotalCents)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Delivery Fee</span>
              <span className="font-price">{formatTaka(order.deliveryFeeCents)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Packaging Fee</span>
              <span className="font-price">{formatTaka(order.packagingFeeCents)}</span>
            </div>
            <div className="flex justify-between font-bold pt-1">
              <span>Total</span>
              <span className="text-orange-600 font-price">{formatTaka(order.totalCents)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow p-6 mt-6">
        <h2 className="font-bold text-gray-800 mb-4">Manage</h2>
        <OrderActions order={order} items={items} />
      </div>
    </div>
  );
}
