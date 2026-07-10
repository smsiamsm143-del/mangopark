import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import PickleCard from '../../components/PickleCard';
import OrderCtaButtons from '../../components/OrderCtaButtons';
import { getProductsByCategory } from '@/lib/products';
import { getLocale } from '@/lib/i18n/getLocale';
import { getDictionary } from '@/lib/i18n/dictionaries';

export const metadata = {
  title: 'ঐতিহ্যবাহী আম আচার - Mango Park',
  description: 'পারিবারিক রেসিপি দিয়ে তৈরি ঐতিহ্যবাহী আম আচার। ১০০% প্রাকৃতিক উপাদান ও খাঁটি মসলা দিয়ে প্রস্তুতকৃত।',
};

const MangoPicklePage = async () => {
  const locale = await getLocale();
  const t = getDictionary(locale);
  const pickles = await getProductsByCategory('pickle');

  return (
    <>
      <Navbar />

      <div className="bg-ground">
        {/* Hero */}
        <section className="mx-auto max-w-3xl px-4 pt-10 pb-8 text-center md:pt-14">
          <h1 className="mb-3 text-3xl font-semibold text-ink md:text-4xl">{t.picklePage.heroTitle}</h1>
          <p className="mb-5 text-base leading-relaxed text-ink-muted md:text-lg">{t.picklePage.heroSubtitle}</p>
          <span className="inline-block rounded-full border border-line bg-surface px-5 py-2 text-sm font-semibold text-ink">
            {t.picklePage.heroBadge}
          </span>
        </section>

        <PickleCard products={pickles} />

        {/* Features */}
        <section className="bg-orange-dark py-14 text-white md:py-16">
          <div className="mx-auto max-w-4xl px-4">
            <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-3">
              {[
                [t.picklePage.featureRecipe, t.picklePage.featureRecipeDesc],
                [t.picklePage.featureIngredients, t.picklePage.featureIngredientsDesc],
                [t.picklePage.featureLasting, t.picklePage.featureLastingDesc],
              ].map(([title, desc]) => (
                <div key={title}>
                  <h3 className="mb-1.5 font-semibold">{title}</h3>
                  <p className="text-sm opacity-90">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section className="py-14 md:py-16">
          <div className="mx-auto grid max-w-4xl grid-cols-1 items-center gap-8 px-4 md:grid-cols-2">
            <div className="space-y-4 text-base leading-relaxed text-ink md:text-lg">
              <p>{t.picklePage.aboutText1}</p>
              <p>{t.picklePage.aboutText2}</p>
              <p>{t.picklePage.aboutText3}</p>
            </div>
            <div className="flex justify-around rounded-2xl border border-line bg-surface p-8 text-center">
              <div>
                <span className="block text-3xl font-bold text-orange-dark">{pickles.length}</span>
                <p className="mt-1 text-sm text-ink-muted">{t.picklePage.statTypes}</p>
              </div>
              <div>
                <span className="block text-3xl font-bold text-orange-dark">100%</span>
                <p className="mt-1 text-sm text-ink-muted">{t.picklePage.statNatural}</p>
              </div>
              <div>
                <span className="block text-3xl font-bold text-orange-dark">{t.picklePage.statTraditionalLabel}</span>
                <p className="mt-1 text-sm text-ink-muted">{t.picklePage.statTraditionalCaption}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Specialty types */}
        <section className="border-t border-line bg-surface py-14 md:py-16">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="mb-8 text-center text-2xl font-semibold text-ink md:text-3xl">{t.picklePage.specialtyTitle}</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {[
                [t.picklePage.specialtySpicy, t.picklePage.specialtySpicyDesc],
                [t.picklePage.specialtySweet, t.picklePage.specialtySweetDesc],
                [t.picklePage.specialtyOnion, t.picklePage.specialtyOnionDesc],
              ].map(([title, desc]) => (
                <div key={title} className="rounded-xl border border-line bg-ground p-6 text-center">
                  <h3 className="mb-2 font-semibold text-ink">{title}</h3>
                  <p className="text-sm text-ink-muted">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-14 md:py-16">
          <div className="mx-auto max-w-2xl px-4 text-center">
            <h2 className="mb-4 text-2xl font-semibold text-ink md:text-3xl">{t.picklePage.ctaTitle}</h2>
            <p className="mb-8 leading-relaxed text-ink-muted">{t.picklePage.ctaSubtitle}</p>
            <OrderCtaButtons message="Hello! I would like to order mango pickles from Mango Park. Please let me know about availability and pricing." />
          </div>
        </section>

        <div className="h-20 md:h-0" />
      </div>

      <Footer />
    </>
  );
};

export default MangoPicklePage;
