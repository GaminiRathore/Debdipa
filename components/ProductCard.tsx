'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/lib/CartContext';
import { Product } from '@/lib/products';

const badgeColors: Record<string, string> = {
  BESTSELLER: 'bg-[#c9902a] text-white',
  NEW: 'bg-[#3d1a6e] text-white',
  SALE: 'bg-red-500 text-white',
};

export default function ProductCard({ product }: { product: Product }) {
  const { addItem, openCart } = useCart();

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault();
    addItem(product);
    openCart();
  }

  return (
    <Link href={`/shop/${product.slug}`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
        {/* Image */}
        <div className="relative aspect-square bg-[#fdf8f3] overflow-hidden">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {product.badge && (
            <span className={`absolute top-3 left-3 text-xs font-bold px-2 py-1 rounded-full ${badgeColors[product.badge]}`}>
              {product.badge}
            </span>
          )}
          <button
            onClick={handleAddToCart}
            className="absolute bottom-3 right-3 bg-white text-[#3d1a6e] rounded-full p-2 opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-md hover:bg-[#3d1a6e] hover:text-white"
            aria-label="Add to cart"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </button>
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="text-xs text-[#c9902a] uppercase tracking-wider mb-1 font-medium">
            {product.category === 'hair' ? 'Hair Care' : product.category === 'skin' ? 'Skin Care' : product.category === 'body' ? 'Body Care' : 'Combo Set'}
          </p>
          <h3 className="text-gray-900 font-semibold text-sm leading-snug line-clamp-2 mb-2">
            {product.name}
          </h3>
          <span className="inline-block text-xs font-medium text-[#3d1a6e] bg-[#3d1a6e]/10 px-2.5 py-1 rounded-full mb-2">
            {product.quantity}
          </span>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-[#3d1a6e] font-bold text-base">₹{product.price}</span>
              {product.originalPrice && (
                <span className="text-gray-400 text-sm line-through">₹{product.originalPrice}</span>
              )}
            </div>
            {product.originalPrice && (
              <span className="text-xs text-green-600 font-medium">
                {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% off
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
