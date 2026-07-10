'use client';

import React from 'react';
import Image from 'next/image';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MangoFestival from '../components/MangoFestival';
import Head from 'next/head';
import { WHATSAPP_PHONE_NUMBER } from '@/lib/constants';
import { useLocale } from '@/lib/i18n/LocaleProvider';

const ActivitiesPage = () => {
  const { t } = useLocale();

  return (
    <>
      <Navbar />

      <Head>
        <title>{t.activities.metaTitle}</title>
        <meta name="description" content="ম্যাঙ্গো পার্কের বিভিন্ন কৃষি কার্যক্রম সম্পর্কে জানুন। ১১৭ বিঘা আমের বাগানে আমাদের দৈনন্দিন কাজকর্ম।" />
      </Head>

      <div className="bg-ground">
        {/* Hero */}
        <section className="mx-auto max-w-3xl px-4 pt-12 pb-8 text-center md:pt-16">
          <h1 className="mb-3 text-3xl font-semibold text-ink md:text-4xl">{t.activities.heroTitle}</h1>
          <p className="mb-2 text-base font-medium text-orange-dark md:text-lg">{t.activities.heroTagline}</p>
          <p className="text-base leading-relaxed text-ink-muted md:text-lg">{t.activities.heroSubtitle}</p>
        </section>

        {/* Mango Festival — the event feed */}
        <div className="border-t border-line">
          <MangoFestival />
        </div>

        {/* Mango-related activities */}
        <section className="border-t border-line bg-surface py-14 md:py-20">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="mb-8 text-2xl font-semibold text-ink md:text-3xl">{t.activities.karjokromTitle}</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {[1, 2, 3].map((num) => (
                <div key={num} className="relative aspect-4/3 overflow-hidden rounded-2xl bg-ground">
                  <Image
                    src={`/activities/karjokrom${num}.png`}
                    alt={`${t.activities.karjokromAlt} ${num}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-leaf py-12 text-white md:py-16">
          <div className="mx-auto grid max-w-4xl grid-cols-3 gap-6 px-4 text-center">
            <div>
              <div className="text-3xl font-bold md:text-4xl">117</div>
              <div className="text-sm opacity-90 md:text-base">{t.activities.statBigha}</div>
            </div>
            <div>
              <div className="text-3xl font-bold md:text-4xl">5</div>
              <div className="text-sm opacity-90 md:text-base">{t.activities.statPickleTypes}</div>
            </div>
            <div>
              <div className="text-3xl font-bold md:text-4xl">8+</div>
              <div className="text-sm opacity-90 md:text-base">{t.activities.statMangoVarieties}</div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-14 md:py-16">
          <div className="mx-auto max-w-2xl px-4 text-center">
            <h2 className="mb-4 text-2xl font-semibold text-ink md:text-3xl">{t.activities.ctaTitle}</h2>
            <p className="mb-8 leading-relaxed text-ink-muted">{t.activities.ctaSubtitle}</p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <button
                onClick={() => {
                  const message = 'Hello! I would like to know more about your activities and visit your farm.';
                  window.open(`https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
                }}
                className="rounded-full bg-leaf px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-leaf-dark"
              >
                {t.activities.ctaWhatsapp}
              </button>
              <button
                onClick={() => (window.location.href = `tel:+${WHATSAPP_PHONE_NUMBER}`)}
                className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-orange-dark hover:text-orange-dark"
              >
                {t.activities.ctaCall}
              </button>
            </div>
          </div>
        </section>

        <div className="h-16 md:h-0" />
      </div>
      <Footer />
    </>
  );
};

export default ActivitiesPage;
