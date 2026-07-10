import { useLocale } from '@/lib/i18n/LocaleProvider';

const QUALITY_CLASSNAMES = {
  premium: 'bg-mango text-ink',
  standard: 'bg-orange-light text-orange-dark',
  economy: 'bg-ground text-ink-muted',
};

const ProductBadges = ({ product }) => {
  const { t } = useLocale();
  const qualityKey = QUALITY_CLASSNAMES[product.quality] ? product.quality : 'standard';

  return (
    <div className="flex flex-wrap items-center justify-center gap-1.5 mt-1.5">
      <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${QUALITY_CLASSNAMES[qualityKey]}`}>
        {t.productBadges.quality[qualityKey]}
      </span>
      {product.deliveryFee === 'free' && (
        <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-leaf-light text-leaf-dark">
          {t.productBadges.freeDelivery}
        </span>
      )}
      {product.packagingFee === 'free' && (
        <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-leaf-light text-leaf-dark">
          {t.productBadges.freePackaging}
        </span>
      )}
      {product.minOrderQty > 1 && (
        <span className="w-full text-center text-[11px] text-ink-muted mt-0.5">
          {t.productBadges.minOrder}: {product.minOrderQty} {product.unitLabel}
        </span>
      )}
    </div>
  );
};

export default ProductBadges;
