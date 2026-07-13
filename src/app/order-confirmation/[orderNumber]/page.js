import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { getOrderByNumber } from '@/lib/orders';
import { formatTaka, formatOrderItemLine } from '@/lib/format';
import { getLocale } from '@/lib/i18n/getLocale';
import { getDictionary } from '@/lib/i18n/dictionaries';

export default async function OrderConfirmationPage({ params }) {
  const { orderNumber } = await params;
  const locale = await getLocale();
  const t = getDictionary(locale);
  const result = await getOrderByNumber(orderNumber);

  if (!result) notFound();
  const { order, items } = result;

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-ground pt-8 pb-16">
        <div className="mx-auto max-w-2xl px-4">
          <div className="rounded-2xl border border-line bg-surface p-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-leaf-light text-leaf">
              <svg className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h1 className="mb-2 text-2xl font-semibold text-ink md:text-3xl">{t.orderConfirmation.title}</h1>
            <p className="mb-6 text-ink-muted">
              {t.orderConfirmation.orderNumberLabel} <span className="font-bold text-orange-dark">{order.orderNumber}</span>
            </p>

            <div className="mb-6 space-y-2 border-t border-b border-line py-4 text-left">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-ink-muted">
                  <span>{formatOrderItemLine(item)}</span>
                  <span className="font-medium text-ink font-price">{formatTaka(item.lineTotalCents)}</span>
                </div>
              ))}
              <div className="flex justify-between text-ink-muted">
                <span>{t.common.subtotal}</span>
                <span className="font-medium text-ink font-price">{formatTaka(order.subtotalCents)}</span>
              </div>
              <div className="flex justify-between text-ink-muted">
                <span>{t.common.deliveryFee}</span>
                <span className="font-medium text-ink font-price">{formatTaka(order.deliveryFeeCents)}</span>
              </div>
              <div className="flex justify-between text-ink-muted">
                <span>{t.common.packagingFee}</span>
                <span className="font-medium text-ink font-price">{formatTaka(order.packagingFeeCents)}</span>
              </div>
              <div className="flex justify-between border-t border-line pt-2 text-lg font-bold text-ink">
                <span>{t.common.total}</span>
                <span className="text-orange-dark font-price">{formatTaka(order.totalCents)}</span>
              </div>
            </div>

            <div className="mb-6 space-y-1 text-left text-sm text-ink-muted">
              <p><span className="font-semibold text-ink">{t.orderConfirmation.name}</span> {order.customerName}</p>
              <p><span className="font-semibold text-ink">{t.orderConfirmation.phone}</span> {order.customerPhone}</p>
              <p><span className="font-semibold text-ink">{t.orderConfirmation.address}</span> {order.customerAddress}{order.district ? `, ${order.district}` : ''}</p>
              <p><span className="font-semibold text-ink">{t.orderConfirmation.delivery}</span> {t.orderConfirmation.deliveryLabels[order.deliveryMethod] || order.deliveryMethod}</p>
              <p><span className="font-semibold text-ink">{t.orderConfirmation.payment}</span> {t.orderConfirmation.paymentLabels[order.paymentMethod] || order.paymentMethod}</p>
            </div>

            <p className="mb-6 text-ink-muted">{t.orderConfirmation.thankYou}</p>

            <Link
              href="/products"
              className="inline-block rounded-full bg-orange-dark px-8 py-3.5 text-base font-semibold text-white transition-colors hover:brightness-90"
            >
              {t.orderConfirmation.continueShopping}
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
