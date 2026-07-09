'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const CATEGORIES = [
  { id: 'mango', label: 'আম' },
  { id: 'pickle', label: 'আচার' },
  { id: 'organic', label: 'অর্গানিক' },
];

const FEE_OPTIONS = [
  { id: 'paid', label: 'পেইড' },
  { id: 'free', label: 'ফ্রি' },
];

const QUALITY_OPTIONS = [
  { id: 'premium', label: 'প্রিমিয়াম' },
  { id: 'standard', label: 'স্ট্যান্ডার্ড' },
  { id: 'economy', label: 'ইকোনমি' },
];

const inputClass =
  'w-full border border-gray-300 rounded-xl px-4 py-3 text-base text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-400';

export default function ProductForm({ mode, product }) {
  const router = useRouter();
  const isEdit = mode === 'edit';

  const [category, setCategory] = useState(product?.category || 'mango');
  const [nameBn, setNameBn] = useState(product?.nameBn || '');
  const [descriptionBn, setDescriptionBn] = useState(product?.descriptionBn || '');
  const [priceTaka, setPriceTaka] = useState(product ? product.priceCents / 100 : '');
  const [unitLabel, setUnitLabel] = useState(product?.unitLabel || 'কেজি');
  const [stockQty, setStockQty] = useState(product?.stockQty ?? 0);
  const [minOrderQty, setMinOrderQty] = useState(product?.minOrderQty ?? 1);
  const [deliveryFee, setDeliveryFee] = useState(product?.deliveryFee || 'paid');
  const [packagingFee, setPackagingFee] = useState(product?.packagingFee || 'paid');
  const [quality, setQuality] = useState(product?.quality || 'standard');
  const [isActive, setIsActive] = useState(product?.isActive ?? true);
  const [sortOrder, setSortOrder] = useState(product?.sortOrder ?? 0);

  const [coverFile, setCoverFile] = useState(null);
  const [coverPreview, setCoverPreview] = useState(product?.imageUrl || '');
  const [existingGalleryUrls, setExistingGalleryUrls] = useState(product?.galleryImageUrls || []);
  const [newGalleryFiles, setNewGalleryFiles] = useState([]);

  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleCoverChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setCoverFile(file);
    setCoverPreview(URL.createObjectURL(file));
  };

  const handleGalleryChange = (e) => {
    const files = Array.from(e.target.files || []);
    setNewGalleryFiles((prev) => [...prev, ...files]);
  };

  const removeExistingGalleryImage = (url) => {
    setExistingGalleryUrls((prev) => prev.filter((u) => u !== url));
  };

  const removeNewGalleryFile = (index) => {
    setNewGalleryFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!nameBn.trim() || !priceTaka || Number(priceTaka) <= 0) {
      setError('নাম ও সঠিক মূল্য দিন।');
      return;
    }
    if (!isEdit && !coverFile) {
      setError('কভার ছবি নির্বাচন করুন।');
      return;
    }

    const formData = new FormData();
    formData.set('category', category);
    formData.set('nameBn', nameBn.trim());
    formData.set('descriptionBn', descriptionBn.trim());
    formData.set('priceTaka', String(priceTaka));
    formData.set('unitLabel', unitLabel.trim());
    formData.set('stockQty', String(stockQty));
    formData.set('minOrderQty', String(minOrderQty));
    formData.set('deliveryFee', deliveryFee);
    formData.set('packagingFee', packagingFee);
    formData.set('quality', quality);
    formData.set('isActive', String(isActive));
    formData.set('sortOrder', String(sortOrder));

    if (coverFile) formData.set('coverImage', coverFile);
    if (isEdit) {
      formData.set('existingCoverUrl', coverPreview);
      formData.set('existingGalleryUrls', JSON.stringify(existingGalleryUrls));
      newGalleryFiles.forEach((f) => formData.append('newGalleryImages', f));
    } else {
      newGalleryFiles.forEach((f) => formData.append('galleryImages', f));
    }

    setSubmitting(true);
    try {
      const url = isEdit ? `/api/admin/products/${product.id}` : '/api/admin/products';
      const res = await fetch(url, { method: isEdit ? 'PATCH' : 'POST', body: formData });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'সমস্যা হয়েছে, আবার চেষ্টা করুন।');
        setSubmitting(false);
        return;
      }

      router.push('/admin/products');
      router.refresh();
    } catch {
      setError('নেটওয়ার্ক সমস্যা হয়েছে।');
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6 space-y-5 max-w-2xl text-gray-900">
      <div>
        <label className="block font-semibold text-gray-700 mb-1">ক্যাটাগরি *</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className={inputClass}>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>{c.label}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block font-semibold text-gray-700 mb-1">নাম *</label>
        <input type="text" value={nameBn} onChange={(e) => setNameBn(e.target.value)} className={inputClass} />
      </div>

      <div>
        <label className="block font-semibold text-gray-700 mb-1">বিবরণ</label>
        <textarea value={descriptionBn} onChange={(e) => setDescriptionBn(e.target.value)} rows={3} className={inputClass} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block font-semibold text-gray-700 mb-1">মূল্য (৳) *</label>
          <input type="number" min="0" step="0.01" value={priceTaka} onChange={(e) => setPriceTaka(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className="block font-semibold text-gray-700 mb-1">একক</label>
          <input type="text" value={unitLabel} onChange={(e) => setUnitLabel(e.target.value)} className={inputClass} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block font-semibold text-gray-700 mb-1">স্টক পরিমাণ</label>
          <input type="number" min="0" value={stockQty} onChange={(e) => setStockQty(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className="block font-semibold text-gray-700 mb-1">সর্বনিম্ন অর্ডার পরিমাণ</label>
          <input type="number" min="1" value={minOrderQty} onChange={(e) => setMinOrderQty(e.target.value)} className={inputClass} />
        </div>
      </div>

      <div>
        <label className="block font-semibold text-gray-700 mb-2">ডেলিভারি ফি</label>
        <div className="flex gap-3">
          {FEE_OPTIONS.map((opt) => (
            <label
              key={opt.id}
              className={`flex-1 text-center border rounded-xl px-4 py-2 cursor-pointer font-medium ${
                deliveryFee === opt.id ? 'border-orange-500 bg-orange-50 text-gray-900' : 'border-gray-300 text-gray-700'
              }`}
            >
              <input type="radio" name="deliveryFee" className="mr-2" checked={deliveryFee === opt.id} onChange={() => setDeliveryFee(opt.id)} />
              {opt.label}
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block font-semibold text-gray-700 mb-2">প্যাকেজিং ফি</label>
        <div className="flex gap-3">
          {FEE_OPTIONS.map((opt) => (
            <label
              key={opt.id}
              className={`flex-1 text-center border rounded-xl px-4 py-2 cursor-pointer font-medium ${
                packagingFee === opt.id ? 'border-orange-500 bg-orange-50 text-gray-900' : 'border-gray-300 text-gray-700'
              }`}
            >
              <input type="radio" name="packagingFee" className="mr-2" checked={packagingFee === opt.id} onChange={() => setPackagingFee(opt.id)} />
              {opt.label}
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block font-semibold text-gray-700 mb-1">কোয়ালিটি</label>
        <select value={quality} onChange={(e) => setQuality(e.target.value)} className={inputClass}>
          {QUALITY_OPTIONS.map((q) => (
            <option key={q.id} value={q.id}>{q.label}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block font-semibold text-gray-700 mb-1">কভার ছবি {!isEdit && '*'}</label>
        {coverPreview && (
          <div className="w-24 h-24 rounded-xl overflow-hidden mb-2 border border-gray-200">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={coverPreview} alt="cover preview" className="w-full h-full object-cover" />
          </div>
        )}
        <input type="file" accept="image/*" onChange={handleCoverChange} className="text-gray-900" />
      </div>

      <div>
        <label className="block font-semibold text-gray-700 mb-1">অতিরিক্ত ছবি</label>
        <div className="flex flex-wrap gap-3 mb-2">
          {existingGalleryUrls.map((url) => (
            <div key={url} className="relative w-20 h-20 rounded-lg overflow-hidden border border-gray-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={url} alt="gallery" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => removeExistingGalleryImage(url)}
                className="absolute top-0 right-0 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-bl-lg"
              >
                ×
              </button>
            </div>
          ))}
          {newGalleryFiles.map((file, i) => (
            <div key={i} className="relative w-20 h-20 rounded-lg overflow-hidden border border-gray-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={URL.createObjectURL(file)} alt="new gallery" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => removeNewGalleryFile(i)}
                className="absolute top-0 right-0 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-bl-lg"
              >
                ×
              </button>
            </div>
          ))}
        </div>
        <input type="file" accept="image/*" multiple onChange={handleGalleryChange} className="text-gray-900" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block font-semibold text-gray-700 mb-1">সর্ট অর্ডার</label>
          <input type="number" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} className={inputClass} />
        </div>
        <div className="flex items-end pb-3">
          <label className="flex items-center gap-2 font-semibold text-gray-700">
            <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
            সক্রিয় (স্টোরফ্রন্টে দেখাবে)
          </label>
        </div>
      </div>

      {error && <p className="text-red-600 font-medium text-sm">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-orange-600 hover:bg-orange-700 disabled:opacity-60 text-white py-3 rounded-full font-bold transition-all duration-200"
      >
        {submitting ? 'সংরক্ষণ হচ্ছে...' : isEdit ? 'পরিবর্তন সংরক্ষণ করুন' : 'পণ্য তৈরি করুন'}
      </button>
    </form>
  );
}
