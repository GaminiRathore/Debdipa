'use client';

import { useState } from 'react';
import { useCart } from '@/lib/CartContext';
import { Product } from '@/lib/products';

export default function AddToCartButton({ product }: { product: Product }) {
  const { addItem, openCart } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    for (let i = 0; i < qty; i++) addItem(product);
    setAdded(true);
    openCart();
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3 border border-gray-200 rounded-full px-4 py-2">
          <button
            onClick={() => setQty(Math.max(1, qty - 1))}
            className="text-gray-600 hover:text-[#3d1a6e] font-bold text-lg w-6 flex items-center justify-center"
          >
            −
          </button>
          <span className="font-semibold text-gray-900 w-6 text-center">{qty}</span>
          <button
            onClick={() => setQty(Math.min(product.stock, qty + 1))}
            className="text-gray-600 hover:text-[#3d1a6e] font-bold text-lg w-6 flex items-center justify-center"
          >
            +
          </button>
        </div>
        <p className="text-sm text-gray-400">{product.stock} in stock</p>
      </div>

      <button
        onClick={handleAdd}
        disabled={product.stock === 0}
        className={`w-full py-4 rounded-full font-semibold text-base transition-all ${
          added
            ? 'bg-green-600 text-white'
            : 'bg-[#3d1a6e] text-white hover:bg-[#6b21a8]'
        } disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed`}
      >
        {added ? '✓ Added to Cart!' : product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
      </button>
    </div>
  );
}
