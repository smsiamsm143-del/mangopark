import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { getOrderByNumber } from '@/lib/orders';
import { formatTaka } from '@/lib/format';

const PAYMENT_LABELS = { cod: 'ক্যাশ অন ডেলিভারি', bkash: 'বিকাশ', nagad: 'নগদ', rocket: 'রকেট', upay: 'উপায়' };
const DELIVERY_LABELS = { hub: 'হাব ডেলিভারি', home: 'হোম ডেলিভারি' };

export default async function OrderConfirmationPage({ params }) {
  const { orderNumber } = await params;
  const result = await getOrderByNumber(orderNumber);

  if (!result) notFound();
  const { order, items } = result;

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-green-50 via-orange-50 to-yellow-50 pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <div className="text-6xl mb-4">✅</div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
              অর্ডার সফল হয়েছে!
            </h1>
            <p className="text-gray-600 mb-6">
              অর্ডার নম্বর: <span className="font-bold text-orange-600">{order.orderNumber}</span>
            </p>

            <div className="text-left space-y-2 border-t border-b py-4 mb-6">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-gray-700">
                  <span>{item.productNameSnapshot} x{item.quantity}</span>
                  <span className="font-medium">{formatTaka(item.lineTotalCents)}</span>
                </div>
              ))}
              <div className="flex justify-between text-gray-700">
                <span>সাবটোটাল</span>
                <span className="font-medium">{formatTaka(order.subtotalCents)}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>ডেলিভারি ফি</span>
                <span className="font-medium">{formatTaka(order.deliveryFeeCents)}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>প্যাকেজিং ফি</span>
                <span className="font-medium">{formatTaka(order.packagingFeeCents)}</span>
              </div>
              <div className="flex justify-between font-bold text-lg pt-2 text-gray-800">
                <span>মোট</span>
                <span className="text-orange-600">{formatTaka(order.totalCents)}</span>
              </div>
            </div>

            <div className="text-left text-sm text-gray-600 space-y-1 mb-6">
              <p><span className="font-semibold">নাম:</span> {order.customerName}</p>
              <p><span className="font-semibold">ফোন:</span> {order.customerPhone}</p>
              <p><span className="font-semibold">ঠিকানা:</span> {order.customerAddress}{order.district ? `, ${order.district}` : ''}</p>
              <p><span className="font-semibold">ডেলিভারি:</span> {DELIVERY_LABELS[order.deliveryMethod] || order.deliveryMethod}</p>
              <p><span className="font-semibold">পেমেন্ট:</span> {PAYMENT_LABELS[order.paymentMethod] || order.paymentMethod}</p>
            </div>

            <p className="text-gray-600 mb-6">
              আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব। ধন্যবাদ Mango Park থেকে অর্ডার করার জন্য!
            </p>

            <Link
              href="/products"
              className="inline-block bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300"
            >
              আরও কেনাকাটা করুন
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
