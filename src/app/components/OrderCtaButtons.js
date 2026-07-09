'use client';

import { WHATSAPP_PHONE_NUMBER } from '@/lib/constants';

const OrderCtaButtons = ({ message, whatsappClassName, callClassName }) => {
  const handleWhatsApp = () => {
    const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleCall = () => {
    window.location.href = `tel:+${WHATSAPP_PHONE_NUMBER}`;
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <button
        onClick={handleWhatsApp}
        className={whatsappClassName || 'bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg'}
      >
        <span className="mr-2">📱</span>
        হোয়াটসঅ্যাপে অর্ডার করুন
      </button>

      <button
        onClick={handleCall}
        className={callClassName || 'bg-white text-orange-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg'}
      >
        <span className="mr-2">📞</span>
        ফোন করুন
      </button>
    </div>
  );
};

export default OrderCtaButtons;
