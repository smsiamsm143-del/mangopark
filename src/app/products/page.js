import Navbar from '../components/Navbar';
import Carousel from '../components/Carousel';
import Footer from '../components/Footer';
import MangoCard from '../components/MangoCard';
import PickleCard from '../components/PickleCard';
import OrganicProduct from '../components/OrganicProduct';
import OrderCtaButtons from '../components/OrderCtaButtons';
import { getProductsByCategory } from '@/lib/products';
import { getLocale } from '@/lib/i18n/getLocale';
import { getDictionary } from '@/lib/i18n/dictionaries';

export const metadata = {
  title: 'আমাদের পণ্যসমূহ - Mango Park',
  description: 'ম্যাঙ্গো পার্কের সব ধরনের প্রাকৃতিক পণ্য - আম, আচার এবং জৈব পণ্য। ১১৭ বিঘা বাগান থেকে সরাসরি সংগ্রহ।',
  keywords: 'আম, আচার, প্রাকৃতিক পণ্য, জৈব খাবার, আমসত্ত্ব, মধু, খেজুরের গুড়',
};

const ProductsPage = async () => {
  const locale = await getLocale();
  const t = getDictionary(locale);

  const [mangoes, pickles, organic] = await Promise.all([
    getProductsByCategory('mango'),
    getProductsByCategory('pickle'),
    getProductsByCategory('organic'),
  ]);

  return (
    <>
      <Navbar />
      <Carousel />

      <div className="bg-ground">
        {/* Hero */}
        <section className="mx-auto max-w-3xl px-4 pt-10 pb-6 text-center md:pt-14">
          <h1 className="mb-3 text-3xl font-semibold text-ink md:text-4xl">{t.productsPage.heroTitle}</h1>
          <p className="text-base leading-relaxed text-ink-muted md:text-lg">{t.productsPage.heroSubtitle}</p>
        </section>

        <div id="mangoes">
          <MangoCard products={mangoes} />
        </div>
        <div id="pickles">
          <PickleCard products={pickles} />
        </div>
        <div id="organic">
          <OrganicProduct products={organic} />
        </div>

        {/* Product Statistics */}
        <section className="bg-orange-dark py-14 text-white md:py-16">
          <div className="mx-auto max-w-4xl px-4">
            <div className="mb-10 text-center">
              <h2 className="text-2xl font-semibold md:text-3xl">{t.productsPage.statsTitle}</h2>
              <p className="mt-1 opacity-90">{t.productsPage.statsSubtitle}</p>
            </div>
            <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
              <div>
                <div className="text-3xl font-bold md:text-4xl">{mangoes.length}</div>
                <div className="mt-1 text-sm opacity-90 md:text-base">{t.productsPage.statMangoVarieties}</div>
              </div>
              <div>
                <div className="text-3xl font-bold md:text-4xl">{pickles.length}</div>
                <div className="mt-1 text-sm opacity-90 md:text-base">{t.productsPage.statPickleTypes}</div>
              </div>
              <div>
                <div className="text-3xl font-bold md:text-4xl">{organic.length}</div>
                <div className="mt-1 text-sm opacity-90 md:text-base">{t.productsPage.statOrganicProducts}</div>
              </div>
              <div>
                <div className="text-3xl font-bold md:text-4xl">100%</div>
                <div className="mt-1 text-sm opacity-90 md:text-base">{t.productsPage.statNatural}</div>
              </div>
            </div>
          </div>
        </section>

        {/* Quality Assurance */}
        <section className="py-14 md:py-16">
          <div className="mx-auto max-w-4xl px-4 text-center">
            <h2 className="mb-8 text-2xl font-semibold text-ink md:text-3xl">{t.productsPage.qualityTitle}</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-line bg-surface p-6">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-orange-light text-orange-dark">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="mb-2 font-semibold text-ink">{t.productsPage.qualityAward}</h3>
                <p className="text-sm text-ink-muted">{t.productsPage.qualityAwardDesc}</p>
              </div>
              <div className="rounded-2xl border border-line bg-surface p-6">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-leaf-light text-leaf">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m6-1.13a4 4 0 10-4-4 4 4 0 004 4zm6-4a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h3 className="mb-2 font-semibold text-ink">{t.productsPage.qualityFamily}</h3>
                <p className="text-sm text-ink-muted">{t.productsPage.qualityFamilyDesc}</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-line bg-surface py-14 md:py-16">
          <div className="mx-auto max-w-2xl px-4 text-center">
            <h2 className="mb-4 text-2xl font-semibold text-ink md:text-3xl">{t.productsPage.ctaTitle}</h2>
            <p className="mb-8 leading-relaxed text-ink-muted">{t.productsPage.ctaSubtitle}</p>
            <OrderCtaButtons message="Hello! I would like to order products from Mango Park. Please let me know about availability and pricing." />
          </div>
        </section>

        <div className="h-20 md:h-0" />
      </div>

      <Footer />
    </>
  );
};

export default ProductsPage;
