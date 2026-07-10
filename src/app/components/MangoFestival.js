'use client';

import React from 'react';
import Image from 'next/image';
import { useLocale } from '@/lib/i18n/LocaleProvider';

const IMAGE_SRCS = ['/activities/festival1.png', '/activities/festival2.png', '/activities/festival3.png', '/activities/festival4.jpeg'];

const MangoFestival = () => {
  const { t } = useLocale();

  const festivalImages = t.mangoFestival.images.map((image, i) => ({
    id: i + 1,
    src: IMAGE_SRCS[i],
    alt: image.title,
    title: image.title,
    description: image.description,
    badge: image.badge,
  }));

  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        {/* Header */}
        <div className="mb-10 max-w-2xl">
          <span className="mb-2 inline-block rounded-full bg-mango px-3 py-1 text-xs font-bold uppercase tracking-wide text-ink">
            {t.mangoFestival.eventName}
          </span>
          <h2 className="mb-3 text-2xl font-semibold text-ink md:text-3xl">{t.mangoFestival.title}</h2>
          <p className="text-base text-ink-muted md:text-lg">
            <span className="font-semibold text-ink">{t.mangoFestival.eventDescBold}</span> {t.mangoFestival.eventDescRest}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start">
          {/* Story */}
          <div className="space-y-5 rounded-2xl border border-line bg-surface p-6 md:p-8">
            <p className="leading-relaxed text-ink">
              {t.mangoFestival.paragraph1Pre}
              <span className="font-semibold text-orange-dark">{t.mangoFestival.paragraph1Proud}</span>
              {t.mangoFestival.paragraph1Mid1}
              <span className="font-semibold text-orange-dark">{t.mangoFestival.paragraph1Happy}</span>
              {t.mangoFestival.paragraph1Mid2}
              <span className="font-semibold text-orange-dark">{t.mangoFestival.paragraph1Love}</span>
              {t.mangoFestival.paragraph1Post}
            </p>

            <p className="rounded-xl bg-ground p-4 leading-relaxed text-ink-muted italic">{t.mangoFestival.quote}</p>

            <p className="leading-relaxed text-ink">
              {t.mangoFestival.thanksPre}
              <span className="font-semibold text-leaf">{t.mangoFestival.grateful}</span>
              {t.mangoFestival.thanksMid}
              <span className="font-semibold text-leaf">{t.mangoFestival.proud}</span>
              {t.mangoFestival.thanksMid2}
              <span className="font-semibold text-leaf">{t.mangoFestival.committed}</span>
              {t.mangoFestival.thanksPost}
            </p>

            <div className="rounded-xl bg-orange-dark px-5 py-4 text-center text-white">
              <p className="font-semibold">{t.mangoFestival.banner}</p>
            </div>
          </div>

          {/* Photo grid */}
          <div>
            <div className="grid grid-cols-2 gap-4">
              {festivalImages.map((image) => (
                <div key={image.id} className="overflow-hidden rounded-2xl border border-line bg-surface">
                  <div className="relative aspect-square">
                    <Image src={image.src} alt={image.alt} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
                    <span className="absolute top-2 left-2 rounded-full bg-surface/90 px-2 py-0.5 text-[11px] font-semibold text-ink">
                      {image.badge}
                    </span>
                  </div>
                  <div className="p-3">
                    <h3 className="mb-0.5 text-sm font-semibold text-ink">{image.title}</h3>
                    <p className="text-xs text-ink-muted">{image.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-center text-sm text-ink-muted">{t.mangoFestival.gridCaption}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MangoFestival;
