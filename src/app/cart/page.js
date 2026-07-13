'use client';

import Link from 'next/link';
import Image from 'next/image';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '@/lib/cart/CartContext';
import { formatTaka } from '@/lib/format';
import { useLocale } from '@/lib/i18n/LocaleProvider';

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotalCents, isHydrated } = useCart();
  const { t } = useLocale();

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-ground pt-8 pb-32 md:pb-16">
        <div className="mx-auto max-w-3xl px-4">
          <h1 className="mb-8 text-center text-3xl font-semibold text-ink md:text-4xl">{t.cart.title}</h1>

          {!isHydrated ? null : items.length === 0 ? (
            <div className="rounded-2xl border border-line bg-surface p-10 text-center">
              <p className="mb-6 text-lg text-ink-muted">{t.cart.empty}</p>
              <Link
                href="/products"
                className="inline-block rounded-full bg-orange-dark px-8 py-3.5 text-base font-semibold text-white transition-colors hover:brightness-90"
              >
                {t.common.viewProducts}
              </Link>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {items.map((item) => (
                  <div key={item.productId} className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4">
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                      <Image src={item.imageUrl} alt={item.nameBn} fill className="object-cover" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-semibold text-ink">{item.nameBn}</h3>
                      <p className="font-semibold text-orange-dark font-price">
                        {formatTaka(item.priceCents)} / {item.unitLabel}
                      </p>

                      <div className="mt-2 flex items-center gap-3">
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-lg font-bold text-ink transition-colors hover:bg-ground active:scale-95"
                          aria-label={t.cart.decrease}
                        >
                          −
                        </button>
                        <span className="w-6 text-center font-semibold text-ink">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-lg font-bold text-ink transition-colors hover:bg-ground active:scale-95"
                          aria-label={t.cart.increase}
                        >
                          +
                        </button>
                        <button
                          onClick={() => removeItem(item.productId)}
                          className="ml-auto text-sm font-semibold text-orange-dark hover:text-orange-dark"
                        >
                          {t.cart.remove}
                        </button>
                      </div>
                    </div>

                    <div className="whitespace-nowrap font-semibold text-ink font-price">
                      {formatTaka(item.priceCents * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop subtotal + checkout */}
              <div className="mt-6 hidden items-center justify-between rounded-2xl border border-line bg-surface p-6 md:flex">
                <span className="text-lg font-semibold text-ink">{t.common.subtotal}</span>
                <span className="text-xl font-bold text-orange-dark font-price">{formatTaka(subtotalCents)}</span>
              </div>
              <Link
                href="/checkout"
                className="mt-4 hidden rounded-full bg-leaf py-4 text-center text-base font-semibold text-white transition-colors hover:bg-leaf-dark md:block"
              >
                {t.cart.checkout}
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Mobile sticky checkout bar */}
      {isHydrated && items.length > 0 && (
        <div className="fixed bottom-16 left-0 right-0 z-sticky flex items-center justify-between gap-4 border-t border-line bg-surface px-4 py-3 md:hidden">
          <div>
            <p className="text-xs text-ink-muted">{t.common.subtotal}</p>
            <p className="text-lg font-bold text-orange-dark font-price">{formatTaka(subtotalCents)}</p>
          </div>
          <Link
            href="/checkout"
            className="flex-1 rounded-full bg-leaf py-3 text-center font-semibold text-white transition-transform active:scale-95"
          >
            {t.cart.checkout}
          </Link>
        </div>
      )}

      <Footer />
    </>
  );
}
