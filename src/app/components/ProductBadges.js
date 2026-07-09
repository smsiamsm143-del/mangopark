const QUALITY_LABELS = {
  premium: { label: 'প্রিমিয়াম', className: 'bg-yellow-100 text-yellow-800' },
  standard: { label: 'স্ট্যান্ডার্ড', className: 'bg-blue-100 text-blue-800' },
  economy: { label: 'ইকোনমি', className: 'bg-gray-200 text-gray-700' },
};

const ProductBadges = ({ product }) => {
  const quality = QUALITY_LABELS[product.quality] || QUALITY_LABELS.standard;

  return (
    <div className="flex flex-wrap items-center justify-center gap-1.5 mt-1.5">
      <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${quality.className}`}>
        {quality.label}
      </span>
      {product.deliveryFee === 'free' && (
        <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-green-100 text-green-800">
          ফ্রি ডেলিভারি
        </span>
      )}
      {product.packagingFee === 'free' && (
        <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-green-100 text-green-800">
          ফ্রি প্যাকেজিং
        </span>
      )}
      {product.minOrderQty > 1 && (
        <span className="w-full text-center text-[11px] text-gray-500 mt-0.5">
          সর্বনিম্ন অর্ডার: {product.minOrderQty} {product.unitLabel}
        </span>
      )}
    </div>
  );
};

export default ProductBadges;
