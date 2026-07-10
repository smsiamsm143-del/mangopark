'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';

const LINKS = [
  { href: '/admin/orders', label: 'Orders' },
  { href: '/admin/products', label: 'Products' },
  { href: '/admin/cartons', label: 'Cartons' },
  { href: '/admin/settings', label: 'Settings' },
];

export default function AdminNav({ pendingOrderCount = 0 }) {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  if (pathname === '/admin/login') return null;

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  };

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm print:hidden">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/admin" className="font-bold text-gray-800 shrink-0" onClick={() => setMenuOpen(false)}>
          Mango Park Admin
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="flex items-center gap-1.5 text-gray-600 hover:text-orange-600 font-medium">
              {link.label}
              {link.href === '/admin/orders' && pendingOrderCount > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[11px] font-bold text-white">
                  {pendingOrderCount}
                </span>
              )}
            </Link>
          ))}
          <button onClick={handleLogout} className="text-sm font-semibold text-red-600 hover:text-red-800">
            Log Out
          </button>
        </div>

        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden flex w-9 h-9 shrink-0 flex-col items-center justify-center gap-1.5"
          aria-label="Menu"
          aria-expanded={menuOpen}
        >
          <span className={`block h-0.5 w-6 bg-gray-800 transition-transform ${menuOpen ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`block h-0.5 w-6 bg-gray-800 transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-6 bg-gray-800 transition-transform ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-gray-200 px-4 py-3 space-y-1">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-1.5 py-2 text-gray-700 hover:text-orange-600 font-medium"
            >
              {link.label}
              {link.href === '/admin/orders' && pendingOrderCount > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[11px] font-bold text-white">
                  {pendingOrderCount}
                </span>
              )}
            </Link>
          ))}
          <button
            onClick={handleLogout}
            className="block w-full py-2 text-left text-sm font-semibold text-red-600 hover:text-red-800"
          >
            Log Out
          </button>
        </div>
      )}
    </nav>
  );
}
