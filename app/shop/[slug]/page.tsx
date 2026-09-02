import { notFound } from 'next/navigation';
import Image from 'next/image';
import type { Metadata } from 'next';
import { getProductBySlug, products } from '@/lib/products';
import AddToCartButton from './AddToCartButton';
import ProductCard from '@/components/ProductCard';

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [{ url: product.images[0] }],
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.images,
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'INR',
      availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        // Escape "<" so product data can never break out of the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-400 mb-8">
          <a href="/" className="hover:text-[#3d1a6e]">Home</a>
          <span className="mx-2">/</span>
          <a href="/shop" className="hover:text-[#3d1a6e]">Shop</a>
          <span className="mx-2">/</span>
          <span className="text-gray-700">{product.name}</span>
        </nav>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          {/* Images */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#fdf8f3]">
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
              {product.badge && (
                <span className={`absolute top-4 left-4 text-sm font-bold px-3 py-1 rounded-full ${
                  product.badge === 'BESTSELLER' ? 'bg-[#c9902a] text-white' :
                  product.badge === 'NEW' ? 'bg-[#3d1a6e] text-white' : 'bg-red-500 text-white'
                }`}>
                  {product.badge}
                </span>
              )}
            </div>
            {product.images[1] && (
              <div className="relative aspect-video rounded-xl overflow-hidden bg-[#fdf8f3]">
                <Image src={product.images[1]} alt={product.name} fill className="object-cover" />
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <p className="text-[#c9902a] text-sm uppercase tracking-widest font-medium mb-2">
              {product.category === 'hair' ? 'Hair Care' : product.category === 'skin' ? 'Skin Care' : product.category === 'body' ? 'Body Care' : 'Combo Set'}
            </p>
            <h1 className="text-3xl md:text-4xl font-bold text-[#3d1a6e] mb-4 leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
              {product.name}
            </h1>

            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl font-bold text-gray-900">₹{product.price}</span>
              {product.originalPrice && (
                <>
                  <span className="text-xl text-gray-400 line-through">₹{product.originalPrice}</span>
                  <span className="text-sm bg-green-50 text-green-700 px-2 py-1 rounded-full font-medium">
                    {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% off
                  </span>
                </>
              )}
            </div>

            <div className="mb-6">
              <button
                type="button"
                className="text-sm font-semibold text-[#3d1a6e] bg-[#3d1a6e]/10 border border-[#3d1a6e]/20 px-4 py-2 rounded-full cursor-default"
              >
                {product.quantity}
              </button>
            </div>

            <p className="text-gray-600 leading-relaxed mb-8">{product.longDescription}</p>

            {/* Benefits */}
            <div className="mb-8">
              <h3 className="font-semibold text-gray-900 mb-3">Key Benefits</h3>
              <div className="grid grid-cols-2 gap-2">
                {product.benefits.map((b) => (
                  <div key={b} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="text-[#c9902a]">✓</span> {b}
                  </div>
                ))}
              </div>
            </div>

            {/* Add to cart */}
            <AddToCartButton product={product} />

            {/* Trust badges */}
            <div className="mt-6 pt-6 border-t border-gray-100 grid grid-cols-3 gap-4 text-center">
              {[
                { icon: '🌿', label: '100% Natural' },
                { icon: '🐰', label: 'Cruelty Free' },
                { icon: '🤲', label: 'Handmade' },
              ].map((b) => (
                <div key={b.label} className="text-sm text-gray-500">
                  <div className="text-2xl mb-1">{b.icon}</div>
                  {b.label}
                </div>
              ))}
            </div>

            {/* Ingredients */}
            <div className="mt-6 p-4 bg-[#fdf8f3] rounded-xl">
              <h3 className="font-semibold text-gray-900 mb-2 text-sm">Key Ingredients</h3>
              <p className="text-sm text-gray-600">{product.ingredients.join(' · ')}</p>
            </div>
          </div>
        </div>

        {/* Long-form description sections */}
        {product.sections && product.sections.length > 0 && (
          <section className="mt-16 max-w-3xl">
            <div className="space-y-10">
              {product.sections.map((s, si) => (
                <div key={si}>
                  {s.heading && (
                    <h2 className="text-xl md:text-2xl font-bold text-[#3d1a6e] mb-4" style={{ fontFamily: 'Georgia, serif' }}>
                      {s.heading}
                    </h2>
                  )}
                  {s.body &&
                    s.body.split('\n').filter(Boolean).map((para, pi) => (
                      <p key={pi} className="text-gray-600 leading-relaxed mb-3">{para}</p>
                    ))}
                  {s.items && s.items.length > 0 && (
                    <ul className="mt-2 space-y-2.5">
                      {s.items.map((item, ii) => {
                        const idx = item.indexOf(':');
                        const hasName = idx > 0 && idx <= 45;
                        return (
                          <li key={ii} className="flex gap-3 text-gray-600 leading-relaxed">
                            <span className="text-[#c9902a] mt-1 flex-shrink-0">✓</span>
                            <span>
                              {hasName ? (
                                <>
                                  <strong className="text-gray-900 font-semibold">{item.slice(0, idx)}</strong>
                                  {item.slice(idx)}
                                </>
                              ) : (
                                item
                              )}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Related products */}
        {related.length > 0 && (
          <section className="mt-20">
            <h2 className="text-2xl font-bold text-[#3d1a6e] mb-8" style={{ fontFamily: 'Georgia, serif' }}>
              You might also like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
