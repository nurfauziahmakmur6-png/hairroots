import { Link } from 'react-router-dom';
import FadeIn from '../components/ui/FadeIn';
import PageTransition from '../components/ui/PageTransition';

export default function Home() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="bg-white px-6 lg:px-16 py-16 lg:py-28">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
          <FadeIn className="flex-1 flex flex-col gap-6 items-start justify-center max-w-xl">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight tracking-tight">
              Nourish Your Roots. Transform Your Hair.
            </h1>
            <p className="text-lg leading-relaxed">
              A single, powerful natural serum crafted to restore shine, strengthen strands, and revive your scalp — the way nature intended.
            </p>
            <div className="flex gap-6">
              <Link to="/shop" className="bg-black text-white rounded-pill px-8 py-4 text-lg font-bold hover:bg-forest transition-colors">
                Shop Now
              </Link>
              <Link to="/how-it-works" className="border border-forest text-forest rounded-pill px-8 py-4 text-lg font-bold hover:bg-forest hover:text-white transition-colors">
                How It Works
              </Link>
            </div>
          </FadeIn>
          <FadeIn delay={0.15} className="flex-1 w-full">
            <div className="bg-cream rounded-[40px] aspect-square w-full max-w-[600px] mx-auto overflow-hidden">
              <img src={`${import.meta.env.BASE_URL}images/hero-image.png`} alt="Rooted hair serum" className="w-full h-full object-cover" />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Why Choose Rooted - feature cards */}
      <section className="bg-gray px-6 lg:px-16 py-16 lg:py-28">
        <div className="max-w-7xl mx-auto flex flex-col gap-16 items-center">
          <FadeIn>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-center tracking-tight max-w-3xl">
              Why Choose Rooted?
            </h2>
          </FadeIn>
          <div className="flex flex-col lg:flex-row gap-5 w-full">
            <FadeIn delay={0.1} className="bg-white rounded-2xl overflow-hidden relative flex-1 min-h-[420px] lg:min-h-[700px]">
              <img src={`${import.meta.env.BASE_URL}images/whychoose-card-1.png`} alt="Restores softness and shine" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black" />
              <div className="absolute bottom-0 left-0 right-0 p-8 flex flex-col gap-3 text-white">
                <h3 className="font-bold text-2xl lg:text-3xl tracking-tight">Restores Softness &amp; Shine</h3>
                <p className="text-lg leading-relaxed">
                  Lightweight and non-greasy, Rooted brings dull, dry hair back to life with smoother texture, natural radiance, and lasting hydration.
                </p>
              </div>
            </FadeIn>

            <div className="flex flex-col gap-5 flex-1">
              <FadeIn delay={0.2} className="bg-cream rounded-2xl overflow-hidden relative p-8 flex items-center justify-between gap-4 min-h-[280px] lg:min-h-[340px]">
                <div className="flex flex-col gap-3 max-w-[300px]">
                  <h3 className="font-bold text-2xl tracking-tight">100% Natural Ingredients</h3>
                  <p className="text-lg leading-relaxed">
                    Crafted from pure, plant-powered botanicals that nourish your scalp and hair without harsh chemicals or synthetic additives.
                  </p>
                </div>
                <img src={`${import.meta.env.BASE_URL}images/whychoose-card-2.png`} alt="" className="h-full w-auto max-w-[180px] object-contain shrink-0" />
              </FadeIn>
              <FadeIn delay={0.3} className="bg-forest text-white rounded-2xl overflow-hidden relative p-8 flex items-center justify-between gap-4 min-h-[280px] lg:min-h-[340px]">
                <img src={`${import.meta.env.BASE_URL}images/whychoose-card-3.png`} alt="" className="h-full w-auto max-w-[220px] object-contain shrink-0" />
                <div className="flex flex-col gap-3 max-w-[300px] items-end text-right">
                  <h3 className="font-bold text-2xl tracking-tight">Strengthens From the Root</h3>
                  <p className="text-lg leading-relaxed">
                    Formulated to support healthier hair growth by deeply feeding the scalp and reinforcing each strand from within.
                  </p>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Product grid */}
      <section className="bg-white px-6 lg:px-16 py-16 lg:py-28">
        <div className="max-w-7xl mx-auto flex flex-col gap-16 items-center">
          <FadeIn>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-center tracking-tight max-w-3xl">
              Our Bestsellers
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
            {[
              { name: 'Rooted Hair Growth Serum', price: '$39', desc: 'Nourishes scalp and boosts natural hair growth.', image: 'product-hair-growth-serum.png' },
              { name: 'Rooted Botanical Hair Serum', price: '$42', desc: 'Pure plant oils for stronger, healthier hair.', image: 'product-botanical-hair-serum.png' },
              { name: 'Rooted Serum', price: '$194', desc: 'Strengthens roots and supports thicker hair.', image: 'product-serum.png' },
            ].map((product, i) => (
              <FadeIn key={product.name} delay={i * 0.1} className="flex flex-col gap-6">
                <div className="bg-cream rounded-xl aspect-square overflow-hidden">
                  <img src={`${import.meta.env.BASE_URL}images/${product.image}`} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-bold text-xl tracking-tight">{product.name}</h3>
                  <p className="text-charcoal font-bold text-4xl tracking-tight">{product.price}</p>
                  <p className="text-lg">{product.desc}</p>
                </div>
                <button className="bg-forest text-white rounded-pill px-8 py-4 text-lg font-semibold hover:bg-charcoal transition-colors">
                  Add to Cart
                </button>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Ingredients section */}
      <section className="bg-cream px-6 lg:px-16 py-16 lg:py-28">
        <div className="max-w-7xl mx-auto flex flex-col gap-16 items-center">
          <FadeIn className="flex flex-col gap-5 items-center text-center max-w-3xl">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-tight">
              Powered by Pure Botanical Ingredients
            </h2>
            <p className="text-lg leading-relaxed">
              Rooted is crafted using a careful blend of natural, plant-based oils chosen for their proven benefits in supporting scalp health, hair strength, and overall vitality — without harsh chemicals.
            </p>
            <Link to="/about" className="bg-black text-white rounded-pill px-8 py-4 text-lg font-bold hover:bg-forest transition-colors">
              Learn More
            </Link>
          </FadeIn>
          <FadeIn delay={0.15} className="w-full flex justify-center">
            <img src={`${import.meta.env.BASE_URL}images/section-4-image.png`} alt="Botanical ingredients" className="w-full max-w-xl h-auto object-contain" />
          </FadeIn>
        </div>
      </section>

      {/* Scalp section */}
      <section className="bg-white px-6 lg:px-16 py-16 lg:py-28">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
          <FadeIn className="flex-1 flex flex-col gap-6 items-start justify-center max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-tight tracking-tight">
              Healthy hair starts with a healthy foundation — the scalp.
            </h2>
            <p className="text-lg leading-relaxed">
              Rooted improves circulation, reduces buildup, strengthens roots, and restores hair softness through a simple, consistent routine.
            </p>
            <Link to="/about" className="bg-black text-white rounded-pill px-8 py-4 text-lg font-bold hover:bg-forest transition-colors">
              Learn More
            </Link>
          </FadeIn>
          <FadeIn delay={0.15} className="flex-1 w-full">
            <div className="bg-cream rounded-[40px] aspect-square w-full max-w-[600px] mx-auto overflow-hidden">
              <img src={`${import.meta.env.BASE_URL}images/section-5-image.png`} alt="Scalp care routine" className="w-full h-full object-cover" />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA banner */}
      <section className="bg-forest px-6 lg:px-16 py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute left-[5%] top-[15%] w-32 lg:w-48 aspect-square rounded-3xl overflow-hidden hidden sm:block">
          <img src={`${import.meta.env.BASE_URL}images/cta-image-1.png`} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute right-[5%] bottom-[15%] w-24 lg:w-36 aspect-square rounded-2xl overflow-hidden hidden sm:block">
          <img src={`${import.meta.env.BASE_URL}images/cta-image-2.png`} alt="" className="w-full h-full object-cover" />
        </div>
        <FadeIn className="max-w-2xl mx-auto flex flex-col gap-6 items-center text-center text-white relative z-10">
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight tracking-tight">
            Your Hair. Your Confidence. Powered by Nature.
          </h2>
          <p className="text-lg leading-relaxed">
            Rooted Hair Serum — the only product you need for natural, long-term hair nourishment.
          </p>
          <Link to="/shop" className="bg-black text-white rounded-pill px-8 py-4 text-lg font-bold hover:bg-white hover:text-forest transition-colors">
            Shop Now
          </Link>
        </FadeIn>
      </section>
    </PageTransition>
  );
}
