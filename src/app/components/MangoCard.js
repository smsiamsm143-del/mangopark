'use client';

import React from 'react';
import Image from 'next/image';
import { useCart } from '@/lib/cart/CartContext';
import { formatTaka } from '@/lib/format';
import ProductBadges from './ProductBadges';
import { useLocale } from '@/lib/i18n/LocaleProvider';

const MangoCard = ({ products = [] }) => {
  const { addItem } = useCart();
  const { t } = useLocale();

  if (products.length === 0) return null;

  return (
    <section className="bg-ground py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-8 text-center md:mb-12">
          <span className="mb-2 inline-block h-1 w-10 rounded-full bg-mango" />
          <h2 className="text-2xl font-semibold text-ink md:text-3xl">{t.mangoCard.title}</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-ink-muted md:text-base">{t.mangoCard.subtitle}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4 xl:grid-cols-6">
          {products.map((mango) => (
            <div key={mango.id} className="group overflow-hidden rounded-2xl border border-line bg-surface transition-shadow hover:shadow-md">
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={mango.imageUrl}
                  alt={mango.nameBn}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 16vw"
                />
              </div>

              <div className="p-3 md:p-4">
                <h3 className="text-center text-sm font-semibold leading-tight text-ink md:text-base">{mango.nameBn}</h3>
                <p className="mt-1 text-center text-sm font-semibold text-orange-dark font-price">
                  {formatTaka(mango.priceCents)} / {mango.unitLabel}
                </p>

                <ProductBadges product={mango} />

                <button
                  onClick={() => addItem(mango, mango.minOrderQty || 1)}
                  className="mt-3 w-full rounded-xl bg-orange-dark py-2.5 text-sm font-semibold text-white transition-colors hover:brightness-90 active:scale-95"
                >
                  {t.common.addToCart}
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-ink-muted md:mt-10">{t.mangoCard.bottomLine}</p>
      </div>
    </section>
  );
};

export default MangoCard;
