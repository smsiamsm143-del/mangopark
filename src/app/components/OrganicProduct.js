'use client';

import React from 'react';
import Image from 'next/image';
import { useCart } from '@/lib/cart/CartContext';
import { formatTaka } from '@/lib/format';
import ProductBadges from './ProductBadges';
import { useLocale } from '@/lib/i18n/LocaleProvider';

const FEATURE_ICONS = [
  <svg key="0" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>,
  <svg key="1" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3" />
  </svg>,
  <svg key="2" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>,
];

const OrganicProduct = ({ products = [] }) => {
  const { addItem } = useCart();
  const { t } = useLocale();

  if (products.length === 0) return null;

  return (
    <section className="bg-ground py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-8 text-center md:mb-12">
          <span className="mb-2 inline-block h-1 w-10 rounded-full bg-leaf" />
          <h2 className="text-2xl font-semibold text-ink md:text-3xl">{t.organicProduct.title}</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-ink-muted md:text-base">{t.organicProduct.subtitle}</p>
        </div>

        {/* Product Cards */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {products.map((product) => (
            <div key={product.id} className="group overflow-hidden rounded-2xl border border-line bg-surface transition-shadow hover:shadow-md">
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={product.imageUrl}
                  alt={product.nameBn}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 33vw"
                />
              </div>

              <div className="p-3 md:p-4">
                <h3 className="flex min-h-10 items-center justify-center text-center text-sm font-semibold leading-tight text-ink md:min-h-12 md:text-base">
                  {product.nameBn}
                </h3>
                <p className="mt-1 text-center text-sm font-semibold text-orange-dark font-price">
                  {formatTaka(product.priceCents)} / {product.unitLabel}
                </p>

                <ProductBadges product={product} />

                <button
                  onClick={() => addItem(product, product.minOrderQty || 1)}
                  className="mt-3 w-full rounded-xl bg-orange-dark py-2.5 text-sm font-semibold text-white transition-colors hover:brightness-90 active:scale-95"
                >
                  {t.common.addToCart}
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-ink-muted">{t.organicProduct.bottomLine}</p>

        {/* Features strip */}
        <div className="mt-14 rounded-2xl bg-leaf p-6 text-white md:mt-16 md:p-8">
          <div className="grid grid-cols-1 gap-6 text-center md:grid-cols-3">
            {t.organicProduct.features.map((feature, i) => (
              <div key={feature.title}>
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/15">
                  {FEATURE_ICONS[i]}
                </div>
                <h3 className="mb-1 font-semibold">{feature.title}</h3>
                <p className="text-sm opacity-90">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:mt-12 md:grid-cols-3">
          {t.organicProduct.details.map((detail) => (
            <div key={detail.title} className="rounded-xl border border-line bg-surface p-5 text-center">
              <h3 className="mb-1.5 font-semibold text-ink">{detail.title}</h3>
              <p className="text-sm text-ink-muted">{detail.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OrganicProduct;
