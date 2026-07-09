'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export default function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === '/admin/login') return null;

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  };

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/admin" className="font-bold text-gray-800">Mango Park Admin</Link>
          <Link href="/admin/orders" className="text-gray-600 hover:text-orange-600 font-medium">Orders</Link>
          <Link href="/admin/products" className="text-gray-600 hover:text-orange-600 font-medium">Products</Link>
          <Link href="/admin/cartons" className="text-gray-600 hover:text-orange-600 font-medium">Cartons</Link>
          <Link href="/admin/settings" className="text-gray-600 hover:text-orange-600 font-medium">Settings</Link>
        </div>
        <button onClick={handleLogout} className="text-sm font-semibold text-red-600 hover:text-red-800">
          Log Out
        </button>
      </div>
    </nav>
  );
}
