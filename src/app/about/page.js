import Image from 'next/image';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { WHATSAPP_PHONE_NUMBER, CONTACT_EMAIL } from '@/lib/constants';
import { getLocale } from '@/lib/i18n/getLocale';
import { getDictionary } from '@/lib/i18n/dictionaries';

export const metadata = {
  title: 'আমাদের সম্পর্কে - Mango Park',
  description: 'ম্যাঙ্গো পার্কের গল্প, আমাদের ১১৭ বিঘা বাগান এবং আম প্রক্রিয়াজাতকরণ সম্পর্কে জানুন।',
};

const AboutPage = async () => {
  const locale = await getLocale();
  const t = getDictionary(locale);
  const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(
    'Hello! I would like to know more about Mango Park.'
  )}`;

  return (
    <>
      <Navbar />
      <div className="bg-ground">
        {/* Hero */}
        <section className="mx-auto max-w-3xl px-4 pt-12 pb-8 text-center md:pt-16">
          <h1 className="mb-4 text-3xl font-semibold text-ink md:text-4xl">{t.about.heroTitle}</h1>
          <p className="text-base leading-relaxed text-ink-muted md:text-lg">{t.footer.description}</p>
        </section>

        {/* No-middlemen positioning */}
        <section className="border-y border-line bg-surface">
          <div className="mx-auto max-w-3xl px-4 py-10 text-center">
            <p className="text-base leading-relaxed text-ink md:text-lg">{t.features.footer}</p>
          </div>
        </section>

        {/* Our Garden */}
        <section className="py-14 md:py-20">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mb-10 max-w-2xl">
              <h2 className="mb-3 text-2xl font-semibold text-ink md:text-3xl">{t.about.baganTitle}</h2>
              <p className="text-base text-ink-muted md:text-lg">{t.about.baganSubtitle}</p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((num) => (
                <div key={num} className="relative aspect-4/3 overflow-hidden rounded-2xl bg-surface">
                  <Image
                    src={`/activities/bagan${num}.png`}
                    alt={`${t.about.baganAlt} ${num}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process & Packaging */}
        <section className="border-t border-line bg-surface py-14 md:py-20">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mb-10 max-w-2xl">
              <h2 className="mb-3 text-2xl font-semibold text-ink md:text-3xl">{t.about.prokriaTitle}</h2>
              <p className="text-base text-ink-muted md:text-lg">{t.about.prokriaSubtitle}</p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {t.about.prokriaSteps.map((step, i) => (
                <div key={step.title} className="overflow-hidden rounded-2xl bg-ground">
                  <div className="relative aspect-4/3">
                    <Image
                      src={`/activities/prokria${i + 1}.png`}
                      alt={step.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                    <span className="absolute top-3 left-3 flex h-7 w-7 items-center justify-center rounded-full bg-surface text-sm font-semibold text-orange-dark">
                      {i + 1}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="mb-1 font-semibold text-ink">{step.title}</h3>
                    <p className="text-sm text-ink-muted">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust strip */}
        <section className="py-14 md:py-16">
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-8 px-4 text-center sm:grid-cols-2">
            <div>
              <div className="mb-3 flex justify-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-leaf-light text-leaf">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m6-1.13a4 4 0 10-4-4 4 4 0 004 4zm6-4a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </span>
              </div>
              <h3 className="mb-1 font-semibold text-ink">{t.productsPage.qualityFamily}</h3>
              <p className="text-sm text-ink-muted">{t.productsPage.qualityFamilyDesc}</p>
            </div>
            <div>
              <div className="mb-3 flex justify-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-light text-orange-dark">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
              </div>
              <h3 className="mb-1 font-semibold text-ink">{t.productsPage.qualityAward}</h3>
              <p className="text-sm text-ink-muted">{t.productsPage.qualityAwardDesc}</p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="border-t border-line bg-surface py-14 md:py-16">
          <div className="mx-auto max-w-2xl px-4 text-center">
            <h2 className="mb-6 text-2xl font-semibold text-ink md:text-3xl">{t.footer.contactUs}</h2>
            <div className="mb-8 flex flex-col items-center gap-2 text-ink-muted">
              <p>{t.footer.addressLine1} {t.footer.addressLine2}</p>
              <p>+88 01324 115617 &middot; +88 01755 856892</p>
              <p>{CONTACT_EMAIL}</p>
            </div>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-leaf px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-leaf-dark"
              >
                {t.activities.ctaWhatsapp}
              </a>
              <a
                href={`tel:+${WHATSAPP_PHONE_NUMBER}`}
                className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-orange-dark hover:text-orange-dark"
              >
                {t.activities.ctaCall}
              </a>
            </div>
          </div>
        </section>

        <div className="h-16 md:h-0" />
      </div>
      <Footer />
    </>
  );
};

export default AboutPage;
