'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { WHATSAPP_PHONE_NUMBER } from '@/lib/constants';
import { useLocale } from '@/lib/i18n/LocaleProvider';

const ReviewsPage = () => {
  const [selectedReview, setSelectedReview] = useState(null);
  const { t } = useLocale();

  const reviews = [1, 2, 3, 4, 5].map((id) => ({
    id,
    image: `/reviews/wa${id}.jpeg`,
    alt: `${t.reviews.customerReview} ${id}`,
  }));

  const openReview = (review) => setSelectedReview(review);
  const closeReview = () => setSelectedReview(null);

  const handleWhatsAppClick = () => {
    const message = 'Hello! I would like to share my experience with Mango Park products.';
    const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <>
      <Head>
        <title>{t.reviews.metaTitle}</title>
        <meta name="description" content="Positive reviews from our valuable customers about Mango Park's natural mangoes and pickles." />
      </Head>
      <Navbar />

      <div className="bg-ground">
        {/* Hero */}
        <section className="mx-auto max-w-3xl px-4 pt-10 pb-8 text-center md:pt-14">
          <h1 className="mb-3 text-3xl font-semibold text-ink md:text-4xl">{t.reviews.heroTitle}</h1>
          <p className="mb-6 text-base leading-relaxed text-ink-muted md:text-lg">{t.reviews.heroSubtitle}</p>

          <div className="inline-block rounded-2xl border border-line bg-surface px-6 py-4">
            <p className="text-lg font-semibold text-ink">{t.reviews.satisfiedCustomers}</p>
            <p className="text-sm text-ink-muted">{t.reviews.happyReviews}</p>
          </div>
        </section>

        {/* Reviews Grid */}
        <section className="border-t border-line bg-surface py-14 md:py-20">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mb-10 text-center">
              <h2 className="mb-3 text-2xl font-semibold text-ink md:text-3xl">{t.reviews.gridTitle}</h2>
              <p className="mx-auto max-w-2xl text-ink-muted">{t.reviews.gridSubtitle}</p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="group cursor-pointer overflow-hidden rounded-2xl border border-line bg-ground transition-shadow hover:shadow-md"
                  onClick={() => openReview(review)}
                >
                  <div className="flex items-center gap-3 border-b border-line p-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-leaf">
                      <svg className="h-4.5 w-4.5 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.106" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink">{t.reviews.customerReview}</p>
                      <p className="text-xs text-ink-muted">{t.reviews.fromWhatsapp}</p>
                    </div>
                    <span className="ml-auto text-xs font-semibold text-leaf">{t.reviews.positive}</span>
                  </div>

                  <div className="relative h-64 overflow-hidden md:h-72">
                    <Image
                      src={review.image}
                      alt={review.alt}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-200 group-hover:bg-black/20 group-hover:opacity-100">
                      <span className="rounded-full bg-surface px-4 py-2 text-sm font-semibold text-ink shadow-sm">
                        {t.reviews.viewFull}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-leaf py-14 text-white md:py-16">
          <div className="mx-auto max-w-2xl px-4 text-center">
            <h2 className="mb-4 text-2xl font-semibold md:text-3xl">{t.reviews.ctaTitle}</h2>
            <p className="mb-8 opacity-90">{t.reviews.ctaSubtitle}</p>
            <button
              onClick={handleWhatsAppClick}
              className="rounded-full bg-white px-8 py-3.5 text-base font-semibold text-leaf-dark transition-colors hover:bg-white/90"
            >
              {t.reviews.ctaButton}
            </button>
          </div>
        </section>

        {/* Why reviews matter */}
        <section className="py-14 md:py-16">
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 px-4 text-center md:grid-cols-3">
            {[
              [t.reviews.whyTitle1, t.reviews.whyDesc1],
              [t.reviews.whyTitle2, t.reviews.whyDesc2],
              [t.reviews.whyTitle3, t.reviews.whyDesc3],
            ].map(([title, desc]) => (
              <div key={title}>
                <h3 className="mb-2 font-semibold text-ink">{title}</h3>
                <p className="text-sm text-ink-muted">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="h-16 md:h-0" />
      </div>

      {/* Modal */}
      {selectedReview && (
        <div className="fixed inset-0 z-modal-backdrop flex items-center justify-center bg-black/70 p-4" onClick={closeReview}>
          <div className="relative w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={closeReview}
              aria-label={t.common.hide}
              className="absolute -top-3 -right-3 z-modal flex h-11 w-11 items-center justify-center rounded-full bg-surface text-ink shadow-md transition-colors hover:text-orange-dark"
            >
              <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="overflow-hidden rounded-2xl bg-surface">
              <div className="relative h-[70vh]">
                <Image src={selectedReview.image} alt={selectedReview.alt} fill className="object-contain" sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
              <div className="p-5 text-center">
                <p className="font-semibold text-ink">{t.reviews.customerReview} #{selectedReview.id}</p>
                <p className="mt-1 text-sm text-leaf">{t.reviews.modalPositiveReview}</p>
              </div>
            </div>
          </div>
        </div>
      )}
      <Footer />
    </>
  );
};

export default ReviewsPage;
