import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import MangoCard from '../../components/MangoCard';
import OrderCtaButtons from '../../components/OrderCtaButtons';
import { getProductsByCategory } from '@/lib/products';

export const metadata = {
  title: 'প্রাকৃতিক আম - Mango Park',
  description: '১১৭ বিঘা আমের বাগান থেকে সরাসরি সংগ্রহ করা বিভিন্ন জাতের প্রাকৃতিক আম।',
};

const MangoPage = async () => {
  const mangoes = await getProductsByCategory('mango');

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-100">

        {/* Hero Section */}
        <section className="pt-24 pb-12 md:pt-32 md:pb-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-600/10 to-yellow-600/10"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center max-w-4xl mx-auto">
              <div className="inline-flex items-center justify-center mb-6">
                <div className="w-16 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full"></div>
                <div className="mx-4">
                  <span className="text-5xl">🥭</span>
                </div>
                <div className="w-16 h-1 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full"></div>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6">
                আমাদের আমসমূহ
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 leading-relaxed mb-8">
                প্রকৃতির সেরা স্বাদের আম, সরাসরি ১১৭ বিঘা বাগান থেকে আপনার কাছে
              </p>

              <div className="flex justify-center">
                <div className="bg-white rounded-full px-8 py-4 shadow-lg border border-orange-200">
                  <span className="text-lg font-semibold text-gray-700">১০০% প্রাকৃতিক ও খাঁটি</span>
                  <span className="text-orange-600 ml-2">🌱</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <MangoCard products={mangoes} />

        {/* Features Section */}
        <section className="py-16 bg-gradient-to-r from-orange-600 to-yellow-600 text-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="group">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-2xl">🌱</span>
                </div>
                <h3 className="text-xl font-bold mb-2">১০০% জৈব</h3>
                <p className="opacity-90">কোনো রাসায়নিক সার বা কীটনাশক ব্যবহার করা হয় না</p>
              </div>

              <div className="group">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-2xl">🚚</span>
                </div>
                <h3 className="text-xl font-bold mb-2">দ্রুত ডেলিভারি</h3>
                <p className="opacity-90">বাগান থেকে সরাসরি ২-৫ দিনের মধ্যে আপনার ঘরে</p>
              </div>

              <div className="group">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-2xl">✨</span>
                </div>
                <h3 className="text-xl font-bold mb-2">সেরা মান</h3>
                <p className="opacity-90">অভিজ্ঞতায় উৎপাদিত সর্বোচ্চ মানের আম</p>
              </div>
            </div>
          </div>
        </section>

        {/* About Our Mangoes Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">
                আমাদের আম সম্পর্কে
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="text-left space-y-4">
                  <p className="text-lg text-gray-700 leading-relaxed">
                    আমাদের নিজস্ব ১১৭ বিঘা আমের বাগানে চাষ হয় দেশি-বিদেশি বিভিন্ন জাতের আম।
                    প্রতিটি গাছের যত্ন নেওয়া হয় পরিবারের সদস্যের মতো।
                  </p>
                </div>

                <div className="relative">
                  <div className="bg-gradient-to-br from-orange-100 to-yellow-100 rounded-2xl p-8 shadow-lg">
                    <div className="text-center space-y-6">
                      <div>
                        <span className="text-4xl font-bold text-orange-600">{mangoes.length}+</span>
                        <p className="text-gray-700 font-medium">জাতের আম</p>
                      </div>
                      <div>
                        <span className="text-4xl font-bold text-orange-600">১১৭</span>
                        <p className="text-gray-700 font-medium">বিঘা বাগান</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Order Section */}
        <section className="py-16 bg-gradient-to-r from-green-600 to-orange-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              আজই অর্ডার করুন
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              তাজা, প্রাকৃতিক আমের স্বাদ নিতে আজই অর্ডার করুন।
              কার্টে যোগ করে চেকআউট করুন, অথবা হোয়াটসঅ্যাপে মেসেজ করুন।
            </p>

            <OrderCtaButtons
              message="Hello! I would like to order mangoes from Mango Park. Please let me know about availability and pricing."
              callClassName="bg-white text-green-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
            />
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
};

export default MangoPage;
