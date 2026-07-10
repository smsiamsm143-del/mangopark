'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/lib/cart/CartContext';
import { useLocale } from '@/lib/i18n/LocaleProvider';

const MobileBottomNavbar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const pathname = usePathname();
  const { itemCount } = useCart();
  const { t } = useLocale();
  const isAdminRoute = pathname?.startsWith('/admin');

  // Auto-hide on scroll down, show on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const handleTabPress = () => {
    if (navigator.vibrate) navigator.vibrate(30);
  };

  const navItems = [
    {
      id: 'home',
      href: '/',
      label: t.mobileNav.home,
      active: pathname === '/',
      icon: (active) => (
        <svg className="h-5 w-5" fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={active ? 0 : 2} viewBox="0 0 24 24">
          {active ? (
            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          )}
        </svg>
      ),
    },
    {
      id: 'shop',
      href: '/products',
      label: t.mobileNav.products,
      active: pathname?.startsWith('/products'),
      icon: (active) => (
        <svg className="h-5 w-5" fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={active ? 0 : 2} viewBox="0 0 24 24">
          {active ? (
            <path d="M19 7h-3V6a4 4 0 0 0-8 0v1H5a1 1 0 0 0-1 1v11a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V8a1 1 0 0 0-1-1zM10 6a2 2 0 0 1 4 0v1h-4V6zm8 15a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V9h2v1a1 1 0 0 0 2 0V9h4v1a1 1 0 0 0 2 0V9h2v12z" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          )}
        </svg>
      ),
    },
    {
      id: 'activities',
      href: '/activities',
      label: t.mobileNav.activities,
      active: pathname === '/activities',
      icon: (active) => (
        <svg className="h-5 w-5" fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={active ? 0 : 2} viewBox="0 0 24 24">
          {active ? (
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
          )}
        </svg>
      ),
    },
    {
      id: 'about',
      href: '/about',
      label: t.mobileNav.about,
      active: pathname === '/about',
      icon: (active) => (
        <svg className="h-5 w-5" fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={active ? 0 : 2} viewBox="0 0 24 24">
          {active ? (
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          )}
        </svg>
      ),
    },
  ];

  if (isAdminRoute) return null;

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-sticky transition-transform duration-300 ease-out md:hidden ${
        isVisible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="border-t border-line bg-surface/95 backdrop-blur-md">
        <div className="grid h-16 grid-cols-5">
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={`relative flex flex-col items-center justify-center gap-1 transition-colors active:scale-95 ${
                item.active ? 'text-leaf' : 'text-ink-muted'
              }`}
              onClick={handleTabPress}
            >
              {item.icon(item.active)}
              <span className={`text-[11px] leading-none ${item.active ? 'font-semibold' : 'font-medium'}`}>
                {item.label}
              </span>
              {item.active && <div className="absolute bottom-0 h-1 w-6 rounded-t-full bg-leaf" />}
            </Link>
          ))}

          <Link
            href="/cart"
            className={`relative flex flex-col items-center justify-center gap-1 transition-colors active:scale-95 ${
              pathname === '/cart' ? 'text-leaf' : 'text-ink-muted'
            }`}
            onClick={handleTabPress}
          >
            <div className="relative">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-orange-dark text-[10px] font-bold text-white">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </div>
            <span className={`text-[11px] leading-none ${pathname === '/cart' ? 'font-semibold' : 'font-medium'}`}>
              {t.mobileNav.cart}
            </span>
            {pathname === '/cart' && <div className="absolute bottom-0 h-1 w-6 rounded-t-full bg-leaf" />}
          </Link>
        </div>
      </div>

      {/* Safe area for devices with a home indicator */}
      <div className="h-[env(safe-area-inset-bottom,0px)] bg-surface/95 backdrop-blur-md" />
    </div>
  );
};

export default MobileBottomNavbar;
