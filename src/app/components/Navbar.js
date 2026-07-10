'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useCart } from '@/lib/cart/CartContext';
import { useLocale } from '@/lib/i18n/LocaleProvider';
import LanguageToggle from './LanguageToggle';

const Navbar = () => {
  const pathname = usePathname();
  const { itemCount } = useCart();
  const { t } = useLocale();

  const navLinks = [
    { id: 'home', href: '/', label: t.nav.home, active: pathname === '/' },
    { id: 'shop', href: '/products', label: t.nav.shop, active: pathname?.startsWith('/products') },
    { id: 'activities', href: '/activities', label: t.nav.activities, active: pathname === '/activities' },
    { id: 'about', href: '/about', label: t.nav.about, active: pathname === '/about' },
  ];

  return (
    <nav className="sticky top-0 z-sticky border-b border-line bg-surface">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 md:gap-3">
          <Image
            src="/logo.svg"
            alt="Mango Park"
            width={44}
            height={44}
            className="h-10 w-10 object-contain md:h-14 md:w-14"
            priority
          />
          <span className="hidden text-lg font-semibold text-ink sm:block md:text-xl">
            Mango Park
          </span>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              className={
                link.active
                  ? 'rounded-full bg-leaf px-5 py-2 text-sm font-bold uppercase tracking-wide text-white'
                  : 'rounded-full px-5 py-2 text-sm font-bold uppercase tracking-wide text-ink-muted transition-colors hover:text-orange-dark'
              }
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-1 md:gap-2">
          {/* Cart — desktop only, mobile owns it via bottom bar */}
          <Link
            href="/cart"
            className="relative hidden rounded-full p-2 text-ink-muted transition-colors hover:bg-orange-light hover:text-orange-dark md:flex"
            aria-label={t.nav.cart}
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {itemCount > 0 && (
              <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-orange-dark text-[10px] font-bold text-white">
                {itemCount > 9 ? '9+' : itemCount}
              </span>
            )}
          </Link>

          <LanguageToggle className="flex items-center gap-1 rounded-full border border-line px-2.5 py-1.5 text-xs font-bold text-ink-muted transition-colors hover:border-orange-dark hover:text-orange-dark" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
