'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const CATEGORIES = [
  { id: 'mango', label: 'Mango' },
  { id: 'pickle', label: 'Pickle' },
  { id: 'organic', label: 'Organic' },
];

const FEE_OPTIONS = [
  { id: 'paid', label: 'Paid' },
  { id: 'free', label: 'Free' },
];

const QUALITY_OPTIONS = [
  { id: 'premium', label: 'Premium' },
  { id: 'standard', label: 'Standard' },
  { id: 'economy', label: 'Economy' },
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
      setError('Enter a name and a valid price.');
      return;
    }
    if (!isEdit && !coverFile) {
      setError('Select a cover image.');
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
        setError(data.error || 'Something went wrong, please try again.');
        setSubmitting(false);
        return;
      }

      router.push('/admin/products');
      router.refresh();
    } catch {
      setError('Network error.');
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6 space-y-5 max-w-2xl text-gray-900">
      <div>
        <label className="block font-semibold text-gray-700 mb-1">Category *</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className={inputClass}>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>{c.label}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block font-semibold text-gray-700 mb-1">Name *</label>
        <input type="text" value={nameBn} onChange={(e) => setNameBn(e.target.value)} className={inputClass} />
      </div>

      <div>
        <label className="block font-semibold text-gray-700 mb-1">Description</label>
        <textarea value={descriptionBn} onChange={(e) => setDescriptionBn(e.target.value)} rows={3} className={inputClass} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block font-semibold text-gray-700 mb-1">Price (৳) *</label>
          <input type="number" min="0" step="0.01" value={priceTaka} onChange={(e) => setPriceTaka(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className="block font-semibold text-gray-700 mb-1">Unit</label>
          <input type="text" value={unitLabel} onChange={(e) => setUnitLabel(e.target.value)} className={inputClass} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block font-semibold text-gray-700 mb-1">Stock Quantity</label>
          <input type="number" min="0" value={stockQty} onChange={(e) => setStockQty(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className="block font-semibold text-gray-700 mb-1">Minimum Order Quantity</label>
          <input type="number" min="1" value={minOrderQty} onChange={(e) => setMinOrderQty(e.target.value)} className={inputClass} />
        </div>
      </div>

      <div>
        <label className="block font-semibold text-gray-700 mb-2">Delivery Fee</label>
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
        <label className="block font-semibold text-gray-700 mb-2">Packaging Fee</label>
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
        <label className="block font-semibold text-gray-700 mb-1">Quality</label>
        <select value={quality} onChange={(e) => setQuality(e.target.value)} className={inputClass}>
          {QUALITY_OPTIONS.map((q) => (
            <option key={q.id} value={q.id}>{q.label}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block font-semibold text-gray-700 mb-2">Cover Image {!isEdit && '*'}</label>
        <label
          htmlFor="cover-upload"
          className="group relative flex w-40 h-40 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 transition-colors hover:border-orange-400 hover:bg-orange-50"
        >
          {coverPreview ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={coverPreview} alt="cover preview" className="h-full w-full object-cover" />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                <span className="text-sm font-semibold text-white">Change</span>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center gap-1 text-gray-500">
              <span className="text-3xl">📷</span>
              <span className="text-sm font-medium">Select Image</span>
            </div>
          )}
          <input id="cover-upload" type="file" accept="image/*" onChange={handleCoverChange} className="hidden" />
        </label>
      </div>

      <div>
        <label className="block font-semibold text-gray-700 mb-2">Additional Images</label>
        <div className="flex flex-wrap gap-3">
          {existingGalleryUrls.map((url) => (
            <div key={url} className="relative w-20 h-20 rounded-lg overflow-hidden border border-gray-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={url} alt="gallery" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => removeExistingGalleryImage(url)}
                className="absolute top-0 right-0 flex h-5 w-5 items-center justify-center rounded-bl-lg bg-red-600 text-xs text-white"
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
                className="absolute top-0 right-0 flex h-5 w-5 items-center justify-center rounded-bl-lg bg-red-600 text-xs text-white"
              >
                ×
              </button>
            </div>
          ))}
          <label
            htmlFor="gallery-upload"
            className="flex h-20 w-20 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-lg border-2 border-dashed border-gray-300 text-gray-500 transition-colors hover:border-orange-400 hover:bg-orange-50"
          >
            <span className="text-xl leading-none">+</span>
            <span className="text-[10px] font-medium">Add Image</span>
          </label>
          <input id="gallery-upload" type="file" accept="image/*" multiple onChange={handleGalleryChange} className="hidden" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block font-semibold text-gray-700 mb-1">Sort Order</label>
          <input type="number" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} className={inputClass} />
        </div>
        <div className="flex items-end pb-3">
          <label className="flex items-center gap-2 font-semibold text-gray-700">
            <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
            Active (shown on storefront)
          </label>
        </div>
      </div>

      {error && <p className="text-red-600 font-medium text-sm">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-orange-600 hover:bg-orange-700 disabled:opacity-60 text-white py-3 rounded-full font-bold transition-all duration-200"
      >
        {submitting ? 'Saving...' : isEdit ? 'Save Changes' : 'Create Product'}
      </button>
    </form>
  );
}
