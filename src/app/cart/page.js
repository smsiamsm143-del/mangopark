'use client';

import Link from 'next/link';
import Image from 'next/image';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '@/lib/cart/CartContext';
import { formatTaka } from '@/lib/format';

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotalCents, isHydrated } = useCart();

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-green-50 via-orange-50 to-yellow-50 pt-24 pb-32 md:pb-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8 text-center">
            আপনার কার্ট
          </h1>

          {!isHydrated ? null : items.length === 0 ? (
            <div className="text-center bg-white rounded-2xl shadow-lg p-10">
              <p className="text-xl text-gray-600 mb-6">আপনার কার্ট খালি আছে।</p>
              <Link
                href="/products"
                className="inline-block bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300"
              >
                পণ্য দেখুন
              </Link>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.productId}
                    className="bg-white rounded-2xl shadow-lg p-4 flex items-center gap-4"
                  >
                    <div className="relative w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden">
                      <Image src={item.imageUrl} alt={item.nameBn} fill className="object-cover" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-gray-800 truncate">{item.nameBn}</h3>
                      <p className="text-orange-600 font-semibold">
                        {formatTaka(item.priceCents)} / {item.unitLabel}
                      </p>

                      <div className="flex items-center gap-3 mt-2">
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 active:scale-95 text-lg font-bold text-gray-900 border border-gray-300 flex items-center justify-center"
                          aria-label="কমান"
                        >
                          −
                        </button>
                        <span className="w-6 text-center font-bold text-gray-900">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 active:scale-95 text-lg font-bold text-gray-900 border border-gray-300 flex items-center justify-center"
                          aria-label="বাড়ান"
                        >
                          +
                        </button>
                        <button
                          onClick={() => removeItem(item.productId)}
                          className="ml-auto text-red-500 hover:text-red-700 text-sm font-semibold"
                        >
                          মুছে ফেলুন
                        </button>
                      </div>
                    </div>

                    <div className="text-right font-bold text-gray-800 whitespace-nowrap">
                      {formatTaka(item.priceCents * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop subtotal + checkout */}
              <div className="hidden md:flex justify-between items-center bg-white rounded-2xl shadow-lg p-6 mt-6">
                <span className="text-xl font-bold text-gray-800">সাবটোটাল</span>
                <span className="text-2xl font-bold text-orange-600">{formatTaka(subtotalCents)}</span>
              </div>
              <Link
                href="/checkout"
                className="hidden md:block text-center mt-4 bg-green-600 hover:bg-green-700 text-white py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-lg"
              >
                চেকআউট করুন
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Mobile sticky checkout bar */}
      {isHydrated && items.length > 0 && (
        <div className="md:hidden fixed bottom-16 left-0 right-0 z-40 bg-white border-t border-gray-200 shadow-lg px-4 py-3 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-gray-500">সাবটোটাল</p>
            <p className="text-lg font-bold text-orange-600">{formatTaka(subtotalCents)}</p>
          </div>
          <Link
            href="/checkout"
            className="flex-1 text-center bg-green-600 hover:bg-green-700 active:scale-95 text-white py-3 rounded-full font-bold transition-all duration-200"
          >
            চেকআউট করুন
          </Link>
        </div>
      )}

      <Footer />
    </>
  );
}
