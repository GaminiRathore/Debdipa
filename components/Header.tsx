'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useCart } from '@/lib/CartContext';
import CartDrawer from './CartDrawer';

export default function Header() {
  const { totalItems, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/shop', label: 'Shop' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <>
      {/* Announcement ticker */}
      <div className="bg-[#3d1a6e] text-white text-xs py-2 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          {[1, 2].map((n) => (
            <span key={n} className="flex-shrink-0 flex items-center gap-8 pr-8">
              <span>FREE SHIPPING ON ORDERS ABOVE ₹999</span>
              <span className="text-[#c9902a]">•</span>
              <span>100% NATURAL</span>
              <span className="text-[#c9902a]">•</span>
              <span>CRUELTY FREE</span>
              <span className="text-[#c9902a]">•</span>
              <span>HANDCRAFTED WITH LOVE</span>
              <span className="text-[#c9902a]">•</span>
              <span>PARABEN FREE</span>
              <span className="text-[#c9902a]">•</span>
              <span>SMALL BATCH</span>
              <span className="text-[#c9902a]">•</span>
              <span>AYURVEDIC INSPIRED</span>
              <span className="text-[#c9902a]">•</span>
            </span>
          ))}
        </div>
      </div>

      <header className="bg-white border-b border-gray-100 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex flex-col leading-tight">
              <span className="text-[#3d1a6e] font-bold text-xl tracking-wide" style={{ fontFamily: 'Georgia, serif' }}>
                Debdipa&apos;s
              </span>
              <span className="text-[#c9902a] text-sm italic" style={{ fontFamily: 'Georgia, serif' }}>
                Healing Mantra
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-gray-700 hover:text-[#3d1a6e] text-sm font-medium transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-4">
              <Link href="/shop" className="hidden md:block text-gray-500 hover:text-[#3d1a6e] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </Link>

              <button
                onClick={openCart}
                className="relative text-gray-700 hover:text-[#3d1a6e] transition-colors"
                aria-label="Open cart"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#c9902a] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden text-gray-700"
                aria-label="Toggle menu"
              >
                {mobileOpen ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          {mobileOpen && (
            <div className="md:hidden border-t border-gray-100 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block py-2 px-2 text-gray-700 hover:text-[#3d1a6e] text-sm font-medium"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </header>

      <CartDrawer />
    </>
  );
}
