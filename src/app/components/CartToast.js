'use client';

import { useCart } from '@/lib/cart/CartContext';

export default function CartToast() {
  const { toast } = useCart();

  if (!toast) return null;

  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[60] bg-gray-900 text-white text-sm font-semibold px-5 py-3 rounded-full shadow-xl">
      {toast}
    </div>
  );
}
