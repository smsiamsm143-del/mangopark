'use client';

import Navbar from './components/Navbar';
import Carousel from './components/Carousel';
import MangoCard from './components/MangoCard';
import PickleCard from './components/PickleCard';
import FeaturesCard from './components/FeaturesCard';
import Footer from './components/Footer';
import OrganicProduct from './components/OrganicProduct';
import { useLocale } from '@/lib/i18n/LocaleProvider';

export default function HomeClient({ mangoes = [], pickles = [], organic = [] }) {
  const { t } = useLocale();

  return (
    <div className="min-h-screen bg-ground">
      <Navbar />
      <Carousel />

      {/* SEO h1 and intro paragraph */}
      <section className="px-4 py-8 text-center max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-semibold text-ink mb-3">
          {t.home.heroTitle}
        </h1>
        <p className="text-base md:text-lg text-ink-muted leading-relaxed">
          {t.home.heroSubtitle}
        </p>
      </section>

      <MangoCard products={mangoes} />
      <PickleCard products={pickles} />
      <OrganicProduct products={organic} />
      <FeaturesCard />

      <Footer />
    </div>
  );
}
