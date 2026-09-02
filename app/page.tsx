import Image from 'next/image';
import Link from 'next/link';
import { getFeaturedProducts } from '@/lib/products';
import ProductCard from '@/components/ProductCard';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Debdipa's Healing Mantra | Natural Ayurvedic Skin & Hair Care",
};

const trustBadges = [
  { icon: '🌿', label: '100% Natural' },
  { icon: '🚫', label: 'Paraben Free' },
  { icon: '🐰', label: 'Cruelty Free' },
  { icon: '🤲', label: 'Handmade' },
  { icon: '🪷', label: 'Ayurvedic Inspired' },
  { icon: '🌱', label: 'Small Batch' },
];

const testimonials = [
  {
    name: 'Sarbani Sen',
    location: 'Kolkata',
    rating: 5,
    text: "I have been using the hibiscus shampoo from past 5 years and I am very happy with it. I always have 2 bottles in my stock. The shampoo gives excellent results.",
    product: 'Hibiscus Hair Oil',
  },
  {
    name: 'Arardhana',
    location: 'Kolkata',
    rating: 5,
    text: "The French clay soap gives such a luxurious experience. The essential oils have made my skin extremely smooth, and I just love the smell of these.",
    product: 'French Green Clay Soap',
  },
  {
    name: 'Chitra',
    location: 'Kolkata',
    rating: 5,
    text: "I have 7 of Debdipa's products and trust me all are so high quality and natural. I am committed to these products for life. Highly highly recommend using them.",
    product: "Debdipa's Healing Mantra",
  },
];

const faqs = [
  {
    q: "Why choose Debdipa's Healing Mantra?",
    a: "Every product is built on a 100% natural, Ayurveda-inspired formula and made with premium-quality herbal ingredients. We keep our formulations free from mineral oil, parabens, and silicones, so what you put on your skin and hair is exactly what nature intended. Our products are gentle enough for both men and women, and each one is slow-crafted with care to nourish your hair and leave it healthy.",
  },
  {
    q: 'How do I store my products?',
    a: 'Store all products in a cool, dry place away from direct sunlight and heat. Most of our products are best kept below 30°C. Avoid storing in humid environments like bathrooms where possible — a bedroom dresser or vanity is ideal. Always close lids tightly after use.',
  },
  {
    q: 'Where do most of your ingredients come from?',
    a: 'We source our botanicals from trusted farmers and suppliers across India — herbs like Bhringraj and Brahmi from Kerala and Bengal, saffron from Kashmir, and sandalwood from Karnataka. We prioritise local, sustainably farmed ingredients wherever possible, and every supplier is vetted for purity and ethical practices.',
  },
  {
    q: 'Are the products suitable for all age groups?',
    a: 'No, we recommend our products from age 12 onwards.',
  },
  {
    q: 'How do I apply the shampoo?',
    a: "Do not dilute the shampoo in water. Dampen your hair, take a small amount of shampoo and apply it directly onto the scalp. Rub your scalp with the shampoo in clockwise and anti-clockwise motions, then rinse off. Repeat twice. Regular use is recommended for the best results.\n\nImportant: Do not leave the lid open, as the shampoo contains essential oil blends that are volatile in nature — if left open, they will evaporate.",
  },
  {
    q: 'Are the products recommended for use during pregnancy and breastfeeding?',
    a: 'Our products contain a 1.5% blend of essential oils. After application, you may feel a mild tingling sensation or slight itching on the skin, especially on sensitive or affected areas — this is quite natural. However, we always recommend consulting your gynaecologist or healthcare provider before using any new product during pregnancy or while breastfeeding.',
  },
];

export default function HomePage() {
  const featured = getFeaturedProducts().slice(0, 8);

  return (
    <>
      {/* Bleeding Hero */}
      <section className="relative min-h-[92vh] flex items-center w-full overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/mobile-hero.png"
            alt="Nature's healing touch"
            fill
            className="object-cover object-center block md:hidden"
            priority
          />
          <Image
            src="/hero image.png"
            alt="Nature's healing touch"
            fill
            className="object-cover object-center hidden md:block"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-transparent" />
        </div>

        {/* Circular logo — top-left corner */}
        <div className="absolute top-6 left-6 z-20">
          <div className="w-28 h-28 md:w-36 md:h-36 rounded-full border-2 border-white/40 shadow-xl bg-white overflow-hidden flex items-center justify-center">
            <Image
              src="/logo.JPG"
              alt="Debdipa's Healing Mantra"
              width={160}
              height={160}
              className="w-[76%] h-[76%] object-contain"
              style={{ transform: 'translateY(-4px)' }}
              priority
            />
          </div>
        </div>

        {/* Hero content */}
        <div className="relative z-10 w-full px-6 sm:px-12 lg:px-20 py-40">
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight max-w-3xl" style={{ fontFamily: 'Georgia, serif' }}>
            Crafted with Nature,<br />
            Guided by Science
          </h1>
          <p className="text-white/80 text-lg mt-6 max-w-lg leading-relaxed">
            Ayurveda-inspired rituals, slow-crafted in small batches with botanicals sourced from the gardens of India.
          </p>
          <div className="flex flex-wrap gap-4 mt-10">
            <Link
              href="/shop"
              className="bg-[#3d1a6e] text-white px-8 py-4 rounded-full font-medium text-base hover:bg-[#6b21a8] transition-colors flex items-center gap-2 shadow-lg"
            >
              Shop Collection →
            </Link>
            <Link
              href="/about"
              className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-full font-medium text-base hover:bg-white/30 transition-colors border border-white/40"
            >
              Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="bg-white border-b border-gray-100 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            {trustBadges.map((badge) => (
              <div key={badge.label} className="flex items-center gap-2 text-gray-600">
                <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-lg">
                  {badge.icon}
                </div>
                <span className="text-sm font-medium whitespace-nowrap">{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-[#fdf8f3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-[#c9902a] text-sm font-semibold uppercase tracking-widest mb-2">HAND-PICKED</p>
              <h2 className="text-4xl md:text-5xl font-bold text-[#3d1a6e]" style={{ fontFamily: 'Georgia, serif' }}>
                Our bestsellers
              </h2>
            </div>
            <Link href="/shop" className="hidden md:flex items-center gap-1 text-[#3d1a6e] font-medium hover:gap-2 transition-all">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-10 text-center md:hidden">
            <Link href="/shop" className="inline-block border border-[#3d1a6e] text-[#3d1a6e] px-8 py-3 rounded-full font-medium hover:bg-[#3d1a6e] hover:text-white transition-colors">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* About / Story banner */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                <Image src="/about me.webp" alt="Handcrafted with love" fill className="object-cover object-[30%_center]" />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-[#3d1a6e] text-white p-6 rounded-2xl max-w-48 hidden md:block">
                <p className="text-3xl font-bold">5+</p>
                <p className="text-sm text-white/70 mt-1">Years of crafting rituals</p>
              </div>
            </div>
            <div>
              <p className="text-[#c9902a] italic text-lg mb-4" style={{ fontFamily: 'Georgia, serif' }}>
                The story behind the brand
              </p>
              <h2 className="text-4xl font-bold text-[#3d1a6e] mb-6 leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
                Born from nature&apos;s lap
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Every formula at Debdipa&apos;s Healing Mantra begins with a memory — the smell of hibiscus hair oil warming on the stove, the turmeric stain on grandmother&apos;s palms, the rhythm of hand-grinding herbs at dawn.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                We believe that true beauty is an act of patience. That&apos;s why we slow-craft each product in small batches, never more than we can care for, never with ingredients we wouldn&apos;t put on our own skin.
              </p>
              <Link
                href="/about"
                className="inline-block bg-[#3d1a6e] text-white px-8 py-3 rounded-full font-medium hover:bg-[#6b21a8] transition-colors"
              >
                Read Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[#fdf8f3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#c9902a] text-sm font-semibold uppercase tracking-widest mb-2">REAL RESULTS</p>
            <h2 className="text-4xl font-bold text-[#3d1a6e]" style={{ fontFamily: 'Georgia, serif' }}>
              What our community says
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-8 shadow-sm">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <span key={i} className="text-[#c9902a] text-lg">★</span>
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed mb-6 italic">&ldquo;{t.text}&rdquo;</p>
                <div>
                  <p className="font-semibold text-gray-900">{t.name}</p>
                  <p className="text-sm text-gray-400">{t.location} · {t.product}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#c9902a] text-sm font-semibold uppercase tracking-widest mb-2">GOT QUESTIONS?</p>
            <h2 className="text-4xl font-bold text-[#3d1a6e]" style={{ fontFamily: 'Georgia, serif' }}>
              Frequently asked
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="group border border-gray-100 rounded-2xl overflow-hidden bg-[#fdf8f3] open:shadow-sm transition-all"
              >
                <summary className="flex items-center justify-between px-6 py-5 cursor-pointer list-none gap-4">
                  <span className="font-semibold text-gray-900 text-base">{faq.q}</span>
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#3d1a6e]/10 flex items-center justify-center text-[#3d1a6e] transition-transform group-open:rotate-45 font-bold text-lg">
                    +
                  </span>
                </summary>
                <div className="px-6 pb-6 text-gray-600 leading-relaxed text-sm">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
