'use client';

import React from 'react';
import { useLocale } from '@/lib/i18n/LocaleProvider';

const ICONS = [
  <svg key="0" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>,
  <svg key="1" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>,
  <svg key="2" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m0 0h7m-7 0L17 18m0 0a2 2 0 104 0 2 2 0 00-4 0zm-8 0a2 2 0 104 0 2 2 0 00-4 0z" />
  </svg>,
];

const FeaturesCard = () => {
  const { t } = useLocale();

  const features = t.features.items.map((item, i) => ({
    id: i + 1,
    icon: ICONS[i],
    title: item.title,
    description: item.description,
  }));

  return (
    <section className="border-y border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-8 md:py-10">
        <div className="grid grid-cols-1 gap-6 divide-y divide-line md:grid-cols-3 md:gap-4 md:divide-y-0 md:divide-x">
          {features.map((feature) => (
            <div key={feature.id} className="flex items-center gap-4 pt-6 first:pt-0 md:justify-center md:pt-0 md:px-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-light text-orange-dark">
                {feature.icon}
              </div>
              <div>
                <p className="text-sm font-semibold text-ink md:text-base">{feature.title}</p>
                <p className="text-sm text-ink-muted">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesCard;
