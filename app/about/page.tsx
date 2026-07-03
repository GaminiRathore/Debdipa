import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    "Meet Debdipa S. Basu — founder of Debdipa's Nature Hub and Debdipa's Healing Mantra. A cosmetologist, beautician and entrepreneur crafting natural, science-backed skin and hair care products.",
};

const values = [
  {
    icon: '🌿',
    title: 'Nature-Inspired',
    desc: 'Every formula starts with thoughtfully chosen natural ingredients sourced for purity and efficacy.',
  },
  {
    icon: '🔬',
    title: 'Science-Backed',
    desc: 'Trained in cosmetic formulation from Formula Botanica, our products combine traditional wisdom with modern science.',
  },
  {
    icon: '🤲',
    title: 'Made with Care',
    desc: 'Small batches, personal attention, and years of hands-on experience go into every product we create.',
  },
  {
    icon: '💚',
    title: 'Safe & Responsible',
    desc: 'No harmful chemicals. Every ingredient is chosen with your long-term health and well-being in mind.',
  },
];


export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#3d1a6e] py-24 px-4 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#c9902a] italic text-xl mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            About Debdipa&apos;s Nature Hub
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight max-w-3xl" style={{ fontFamily: 'Georgia, serif' }}>
            Crafted with Nature,<br />Guided by Science
          </h1>
        </div>
      </section>

      {/* Founder story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                <Image src="/about me.webp" alt="Debdipa S. Basu — Founder" fill className="object-cover object-[30%_center]" />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-[#3d1a6e] text-white p-6 rounded-2xl hidden md:block max-w-52">
                <p className="text-2xl font-bold">B.Sc.</p>
                <p className="text-sm text-white/70 mt-1">Cosmetologist &amp; Salon Owner</p>
              </div>
            </div>

            <div>
              <p className="text-[#c9902a] italic text-lg mb-3" style={{ fontFamily: 'Georgia, serif' }}>
                Meet the founder
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#3d1a6e] mb-6 leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
                Debdipa S. Basu
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  I am Debdipa S. Basu, founder of <strong className="text-[#3d1a6e]">Debdipa&apos;s Nature Hub</strong> and <strong className="text-[#3d1a6e]">Debdipa&apos;s Healing Mantra</strong>. A B.Sc. graduate, professional beautician, cosmetologist, and salon owner, I have spent years understanding the everyday skin, hair, nail, and personal care concerns faced by men and women.
                </p>
                <p>
                  Debdipa&apos;s Nature Hub was born from a simple belief: <em>nature and science can work together to solve real-life problems.</em> Our products are thoughtfully created using natural ingredients, scientific knowledge, practical experience, and a deep understanding of customer needs.
                </p>
                <p>
                  My training in cosmetic formulation from <strong className="text-[#3d1a6e]">Formula Botanica</strong> helped me develop effective and responsible formulations. In 2024, I was selected for an international immersion program organised through MSME initiatives in collaboration with <strong className="text-[#3d1a6e]">Bradley University</strong> and <strong className="text-[#3d1a6e]">University of Calcutta</strong>, where I had the opportunity to showcase my products in the USA.
                </p>
                <p>
                  I am also a participant in the <strong className="text-[#3d1a6e]">Goldman Sachs 10,000 Women</strong> entrepreneurship program, receiving business education through Indian Institute of Management Lucknow.
                </p>
                <p>
                  Today, our products are available on{' '}
                  <a
                    href="https://www.amazon.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#c9902a] underline hover:text-[#b07820] transition-colors"
                  >
                    Amazon India
                  </a>
                  . My mission is to create safe, effective, and nature-inspired products that improve everyday well-being and help people feel confident in their own skin.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-[#fdf8f3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <p className="text-[#c9902a] text-sm font-semibold uppercase tracking-widest mb-2">OUR PHILOSOPHY</p>
            <h2 className="text-4xl font-bold text-[#3d1a6e]" style={{ fontFamily: 'Georgia, serif' }}>
              What we stand for
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v) => (
              <div key={v.title} className="bg-white rounded-2xl p-8 shadow-sm">
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="text-lg font-bold text-[#3d1a6e] mb-3">{v.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#3d1a6e] text-center px-4">
        <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: 'Georgia, serif' }}>
          Ready to start your ritual?
        </h2>
        <p className="text-white/70 mb-8 max-w-xl mx-auto">
          Explore our full collection of handcrafted, science-backed natural care products.
        </p>
        <Link
          href="/shop"
          className="inline-block bg-[#c9902a] text-white px-10 py-4 rounded-full font-medium hover:bg-[#b07820] transition-colors"
        >
          Shop All Products
        </Link>
      </section>
    </>
  );
}
