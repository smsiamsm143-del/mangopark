import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import MangoCard from '../../components/MangoCard';
import OrderCtaButtons from '../../components/OrderCtaButtons';
import { getProductsByCategory } from '@/lib/products';
import { getLocale } from '@/lib/i18n/getLocale';
import { getDictionary } from '@/lib/i18n/dictionaries';

export const metadata = {
  title: 'প্রাকৃতিক আম - Mango Park',
  description: '১১৭ বিঘা আমের বাগান থেকে সরাসরি সংগ্রহ করা বিভিন্ন জাতের প্রাকৃতিক আম।',
};

const MangoPage = async () => {
  const locale = await getLocale();
  const t = getDictionary(locale);
  const mangoes = await getProductsByCategory('mango');

  return (
    <>
      <Navbar />

      <div className="bg-ground">
        {/* Hero */}
        <section className="mx-auto max-w-3xl px-4 pt-10 pb-8 text-center md:pt-14">
          <h1 className="mb-3 text-3xl font-semibold text-ink md:text-4xl">{t.mangoPage.heroTitle}</h1>
          <p className="mb-5 text-base leading-relaxed text-ink-muted md:text-lg">{t.mangoPage.heroSubtitle}</p>
          <span className="inline-block rounded-full border border-line bg-surface px-5 py-2 text-sm font-semibold text-ink">
            {t.mangoPage.heroBadge}
          </span>
        </section>

        <MangoCard products={mangoes} />

        {/* Features */}
        <section className="bg-mango py-14 md:py-16">
          <div className="mx-auto max-w-4xl px-4">
            <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-3">
              {[
                [t.mangoPage.featureOrganic, t.mangoPage.featureOrganicDesc],
                [t.mangoPage.featureDelivery, t.mangoPage.featureDeliveryDesc],
                [t.mangoPage.featureQuality, t.mangoPage.featureQualityDesc],
              ].map(([title, desc]) => (
                <div key={title}>
                  <h3 className="mb-1.5 font-semibold text-ink">{title}</h3>
                  <p className="text-sm text-ink/80">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section className="py-14 md:py-16">
          <div className="mx-auto grid max-w-4xl grid-cols-1 items-center gap-8 px-4 md:grid-cols-2">
            <p className="text-base leading-relaxed text-ink md:text-lg">{t.mangoPage.aboutText}</p>
            <div className="flex justify-around rounded-2xl border border-line bg-surface p-8 text-center">
              <div>
                <span className="block text-3xl font-bold text-orange-dark">{mangoes.length}+</span>
                <p className="mt-1 text-sm text-ink-muted">{t.mangoPage.statVarieties}</p>
              </div>
              <div>
                <span className="block text-3xl font-bold text-orange-dark">117</span>
                <p className="mt-1 text-sm text-ink-muted">{t.mangoPage.statBigha}</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-line bg-surface py-14 md:py-16">
          <div className="mx-auto max-w-2xl px-4 text-center">
            <h2 className="mb-4 text-2xl font-semibold text-ink md:text-3xl">{t.mangoPage.ctaTitle}</h2>
            <p className="mb-8 leading-relaxed text-ink-muted">{t.mangoPage.ctaSubtitle}</p>
            <OrderCtaButtons message="Hello! I would like to order mangoes from Mango Park. Please let me know about availability and pricing." />
          </div>
        </section>

        <div className="h-20 md:h-0" />
      </div>

      <Footer />
    </>
  );
};

export default MangoPage;
