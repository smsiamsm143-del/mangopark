'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function DeleteProductButton({ productId }) {
  const router = useRouter();
  const [error, setError] = useState('');

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this product?')) return;

    const res = await fetch(`/api/admin/products/${productId}`, { method: 'DELETE' });
    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      setError(data.error || 'Could not delete.');
      return;
    }
    router.refresh();
  };

  return (
    <div>
      <button onClick={handleDelete} className="text-red-600 hover:text-red-800 text-sm font-semibold">
        Delete
      </button>
      {error && <p className="text-red-600 text-xs mt-1 max-w-[150px]">{error}</p>}
    </div>
  );
}
