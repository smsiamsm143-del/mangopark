'use client';

import { useRouter } from 'next/navigation';

export default function DeleteCartonButton({ cartonId }) {
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm('Delete this carton size?')) return;
    const res = await fetch(`/api/admin/cartons/${cartonId}`, { method: 'DELETE' });
    if (res.ok) router.refresh();
  };

  return (
    <button onClick={handleDelete} className="text-red-600 hover:text-red-800 text-sm font-semibold">
      Delete
    </button>
  );
}
