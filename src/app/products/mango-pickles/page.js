import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import PickleCard from '../../components/PickleCard';
import OrderCtaButtons from '../../components/OrderCtaButtons';
import { getProductsByCategory } from '@/lib/products';

export const metadata = {
  title: 'ঐতিহ্যবাহী আম আচার - Mango Park',
  description: 'পারিবারিক রেসিপি দিয়ে তৈরি ঐতিহ্যবাহী আম আচার। ১০০% প্রাকৃতিক উপাদান ও খাঁটি মসলা দিয়ে প্রস্তুতকৃত।',
};

const MangoPicklePage = async () => {
  const pickles = await getProductsByCategory('pickle');

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50">

        {/* Hero Section */}
        <section className="pt-24 pb-12 md:pt-32 md:pb-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-red-600/10 to-orange-600/10"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center max-w-4xl mx-auto">
              <div className="inline-flex items-center justify-center mb-6">
                <div className="w-16 h-1 bg-gradient-to-r from-red-500 to-orange-500 rounded-full"></div>
                <div className="mx-4">
                  <span className="text-5xl">🥒</span>
                </div>
                <div className="w-16 h-1 bg-gradient-to-r from-orange-500 to-red-500 rounded-full"></div>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6">
                আমাদের আচারসমূহ
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 leading-relaxed mb-8">
                ঐতিহ্যবাহী স্বাদের খাঁটি আচার, প্রাকৃতিক উপাদান ও পারিবারিক রেসিপি দিয়ে তৈরি
              </p>

              <div className="flex justify-center">
                <div className="bg-white rounded-full px-8 py-4 shadow-lg border border-red-200">
                  <span className="text-lg font-semibold text-gray-700">হোমমেইড কোয়ালিটি ১০০% প্রাকৃতিক</span>
                  <span className="text-red-600 ml-2">🌶️</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <PickleCard products={pickles} />

        {/* Features Section */}
        <section className="py-16 bg-gradient-to-r from-red-600 to-orange-600 text-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="group">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-2xl">👨‍👩‍👧‍👦</span>
                </div>
                <h3 className="text-xl font-bold mb-2">পারিবারিক রেসিপি</h3>
                <p className="opacity-90">ঐতিহ্যবাহী পারিবারিক রেসিপি</p>
              </div>

              <div className="group">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-2xl">🌿</span>
                </div>
                <h3 className="text-xl font-bold mb-2">প্রাকৃতিক উপাদান</h3>
                <p className="opacity-90">শুধুমাত্র খাঁটি মসলা ও প্রাকৃতিক উপাদান ব্যবহার</p>
              </div>

              <div className="group">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-2xl">🏺</span>
                </div>
                <h3 className="text-xl font-bold mb-2">দীর্ঘস্থায়ী</h3>
                <p className="opacity-90">বিশেষ প্রক্রিয়ায় তৈরি, দীর্ঘদিন সংরক্ষণযোগ্য</p>
              </div>
            </div>
          </div>
        </section>

        {/* About Our Pickles Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">
                আমাদের আচার সম্পর্কে
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="text-left space-y-4">
                  <p className="text-lg text-gray-700 leading-relaxed">
                    আমাদের নিজস্ব বাগানের তাজা আম দিয়ে ঐতিহ্যবাহী পদ্ধতিতে আচার তৈরি করা হয়।
                    প্রতিটি আচার তৈরিতে ব্যবহার করা হয় খাঁটি মসলা ও প্রাকৃতিক উপাদান।
                  </p>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    কোনো কৃত্রিম রং, স্বাদ বা সংরক্ষণকারী ব্যবহার করা হয় না।
                    দাদি-নানির পুরাতন রেসিপি অনুসরণ করে হাতে তৈরি করা হয় প্রতিটি আচার।
                  </p>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    আমাদের আচারে রয়েছে অনন্য স্বাদ ও সুগন্ধ। টক-ঝাল-মিষ্টির
                    সুন্দর সমন্বয় যা আপনার খাবারে এনে দেবে নতুন মাত্রা।
                  </p>
                </div>

                <div className="relative">
                  <div className="bg-gradient-to-br from-red-100 to-orange-100 rounded-2xl p-8 shadow-lg">
                    <div className="text-center space-y-6">
                      <div>
                        <span className="text-4xl font-bold text-red-600">{pickles.length}</span>
                        <p className="text-gray-700 font-medium">ধরনের আচার</p>
                      </div>
                      <div>
                        <span className="text-4xl font-bold text-red-600">১০০%</span>
                        <p className="text-gray-700 font-medium">প্রাকৃতিক</p>
                      </div>
                      <div>
                        <span className="text-4xl font-bold text-red-600">ঐতিহ্যবাহী</span>
                        <p className="text-gray-700 font-medium">প্রেসিপি</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pickle Types Details */}
        <section className="py-16 bg-gradient-to-br from-orange-50 to-red-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                আচারের বিশেষত্ব
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-red-500 to-orange-500 mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="text-center mb-4">
                  <span className="text-4xl">🌶️</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3 text-center">ঝাল আচার</h3>
                <p className="text-gray-600 text-center">তীব্র ঝালের সাথে আমের মিষ্টি স্বাদের অপূর্ব মেলবন্ধন</p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="text-center mb-4">
                  <span className="text-4xl">🍯</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3 text-center">মিষ্টি আচার</h3>
                <p className="text-gray-600 text-center">প্রাকৃতিক মিষ্টতার সাথে হালকা টক ও ঝালের স্বাদ</p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="text-center mb-4">
                  <span className="text-4xl">🧄</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3 text-center">পিয়াজি আচার</h3>
                <p className="text-gray-600 text-center">আম ও পিয়াজের অনন্য কম্বিনেশন, বিশেষ মসলার সাথে</p>
              </div>
            </div>
          </div>
        </section>

        {/* Order Section */}
        <section className="py-16 bg-gradient-to-r from-green-600 to-red-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              আজই অর্ডার করুন
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              ঐতিহ্যবাহী স্বাদের খাঁটি আচার পেতে আজই অর্ডার করুন।
              কার্টে যোগ করে চেকআউট করুন, অথবা হোয়াটসঅ্যাপে মেসেজ করুন।
            </p>

            <OrderCtaButtons
              message="Hello! I would like to order mango pickles from Mango Park. Please let me know about availability and pricing."
              callClassName="bg-white text-red-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
            />
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
};

export default MangoPicklePage;
