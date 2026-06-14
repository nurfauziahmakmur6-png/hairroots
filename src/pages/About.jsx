import { useState } from 'react';
import { Link } from 'react-router-dom';
import FadeIn from '../components/ui/FadeIn';
import PageTransition from '../components/ui/PageTransition';

const formulaPoints = [
  { title: 'Restores Shine & Smoothness', desc: 'Leaves hair looking healthier and feeling softer to the touch.', side: 'left', y: 8 },
  { title: 'Nourishes the Scalp', desc: 'Deeply hydrates and balances the scalp for a healthier foundation.', side: 'right', y: 6 },
  { title: 'Strengthens Hair Roots', desc: 'Fortifies strands from the root to reduce breakage over time.', side: 'left', y: 29 },
  { title: 'Improves Circulation', desc: 'Stimulates blood flow to support natural hair growth.', side: 'right', y: 28 },
];

const ingredients = [
  { name: 'Rosemary Oil', desc: 'Stimulates scalp circulation.', image: 'ingredient-rosemary-oil.png' },
  { name: 'Saw Palmetto', desc: 'Supports thicker, fuller-looking hair.', image: 'ingredient-saw-palmetto.png' },
  { name: 'Peppermint Oil', desc: 'Refreshes and energizes the scalp.', image: 'ingredient-peppermint-oil.png' },
  { name: 'Pumpkin Seed Oil', desc: 'Rich in nutrients that strengthen hair.', image: 'ingredient-pumpkin-seed-oil.png' },
  { name: 'Jojoba Oil', desc: 'Balances natural scalp oils.', image: 'ingredient-jojoba-oil.png' },
  { name: 'Jamaican Castor Oil', desc: 'Deeply hydrates and supports growth.', image: 'ingredient-jamaican-castor-oil.png' },
  { name: 'Tea Tree Oil', desc: 'Clarifies and maintains scalp health.', image: 'ingredient-tea-tree-oil.png' },
  { name: 'Lavender Oil', desc: 'Soothes the scalp with a calming aroma.', image: 'ingredient-lavender-oil.png' },
];

export default function About() {
  const [activePoint, setActivePoint] = useState(null);

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative bg-nearblack px-6 lg:px-16 py-28 lg:py-40 min-h-[560px] flex items-center overflow-hidden">
        <img
          src={`${import.meta.env.BASE_URL}images/about-hero.png`}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
        <FadeIn className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-6 items-center text-center text-white">
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-tight tracking-tight">
            Rooted in Nature.<br />Driven by Results.
          </h1>
          <p className="text-lg leading-relaxed max-w-xl mx-auto text-white/90">
            From the first drop to the last, every Rooted product is formulated with intention — blending traditional botanical wisdom with modern science to deliver results you can actually feel.
          </p>
          <Link to="/shop" className="bg-white text-black rounded-pill px-8 py-4 text-lg font-bold hover:bg-sage transition-colors">
            Shop Now
          </Link>
        </FadeIn>
      </section>

      {/* Where It All Began */}
      <section className="bg-white px-6 lg:px-16 py-16 lg:py-28">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
          <FadeIn className="flex-1 flex flex-col gap-6 items-start justify-center max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-tight tracking-tight">
              Where It All Began
            </h2>
            <p className="text-lg leading-relaxed">
              Rooted began with a simple frustration: too many haircare products were full of synthetic fillers, harsh sulfates, and ingredients that did more harm than good. We wanted something different — something honest.
            </p>
            <p className="text-lg leading-relaxed">
              So we went back to basics. We partnered with botanical experts to source the purest plant oils we could find, and spent years perfecting a formula that actually delivers on its promise — stronger, healthier hair, naturally.
            </p>
          </FadeIn>
          <FadeIn delay={0.15} className="flex-1 w-full">
            <div className="bg-cream rounded-[40px] aspect-square w-full max-w-[600px] mx-auto overflow-hidden">
              <img src={`${import.meta.env.BASE_URL}images/about-origin.png`} alt="Rooted serum bottle" className="w-full h-full object-cover scale-[1.6]" />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Simple. Clean. Effective. */}
      <section className="bg-gray px-6 lg:px-16 py-16 lg:py-28">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
          <FadeIn className="flex-1 w-full order-2 lg:order-1">
            <div className="bg-cream rounded-[40px] aspect-square w-full max-w-[600px] mx-auto overflow-hidden">
              <img src={`${import.meta.env.BASE_URL}images/about-rosemary.png`} alt="Rosemary oil infusion" className="w-full h-full object-cover object-top scale-[1.6] origin-top" />
            </div>
          </FadeIn>
          <FadeIn delay={0.15} className="flex-1 flex flex-col gap-6 items-start justify-center max-w-xl order-1 lg:order-2">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-tight tracking-tight">
              Simple. Clean. Effective.
            </h2>
            <p className="text-lg leading-relaxed">
              No fillers. No fluff. Just a concentrated blend of rosemary, castor, and jojoba oils — chosen for their proven ability to nourish the scalp and strengthen hair from root to tip.
            </p>
            <p className="text-lg leading-relaxed">
              One bottle, one routine, real results.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white px-6 lg:px-16 py-16 lg:py-28">
        <div className="max-w-7xl mx-auto flex flex-col gap-16">
          <FadeIn className="flex flex-col gap-5 items-center text-center max-w-3xl mx-auto">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-tight">
              Why Choose Us
            </h2>
          </FadeIn>
          <div className="flex flex-col lg:flex-row gap-5 w-full">
            <FadeIn delay={0.1} className="bg-white rounded-2xl overflow-hidden relative flex-1 min-h-[420px] lg:min-h-[640px]">
              <img src={`${import.meta.env.BASE_URL}images/whychoose-card-1.png`} alt="A formula made for all hair types" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black" />
              <div className="absolute bottom-0 left-0 right-0 p-8 flex flex-col gap-3 text-white">
                <h3 className="font-bold text-2xl lg:text-3xl tracking-tight">A Formula Made for All Hair Types</h3>
                <p className="text-lg leading-relaxed">
                  Curly, straight, fine, or thick — Rooted adapts beautifully to every texture and routine.
                </p>
              </div>
            </FadeIn>

            <div className="flex flex-col gap-5 flex-1">
              <FadeIn delay={0.2} className="bg-cream rounded-2xl overflow-hidden relative p-8 flex items-center justify-between gap-4 min-h-[280px] lg:min-h-[310px]">
                <div className="flex flex-col gap-3 max-w-[300px]">
                  <h3 className="font-bold text-2xl tracking-tight">100% Natural Ingredients</h3>
                  <p className="text-lg leading-relaxed">
                    Every oil is chosen for its proven ability to nourish, strengthen, and revive hair from the root.
                  </p>
                </div>
                <img src={`${import.meta.env.BASE_URL}images/whychoose-card-2.png`} alt="" className="h-full w-auto max-w-[180px] object-contain shrink-0" />
              </FadeIn>
              <FadeIn delay={0.3} className="bg-forest text-white rounded-2xl overflow-hidden relative p-8 flex items-center justify-between gap-4 min-h-[280px] lg:min-h-[310px]">
                <div className="flex flex-col gap-3 max-w-[300px]">
                  <h3 className="font-bold text-2xl tracking-tight">Results You Can Feel</h3>
                  <p className="text-lg leading-relaxed">
                    Lightweight, non-greasy, and deeply penetrating — our serum brings softness, shine, and vitality back to dull hair.
                  </p>
                </div>
                <img src={`${import.meta.env.BASE_URL}images/whychoose-card-3.png`} alt="" className="h-full w-auto max-w-[160px] object-contain shrink-0" />
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* How Our Formula Supports Healthy Hair */}
      <section className="bg-cream px-6 lg:px-16 py-16 lg:py-28">
        <div className="max-w-7xl mx-auto flex flex-col gap-16 items-center">
          <FadeIn className="flex flex-col gap-5 items-center text-center max-w-3xl">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-tight">
              How Our Formula Supports Healthy Hair
            </h2>
            <p className="text-lg leading-relaxed">
              Rooted supports the scalp with botanical oils that improve circulation, balance natural oils, and strengthen hair strands from the root. With consistent use, your scalp becomes nourished and your hair regains its strength, softness, and shine.
            </p>
            <Link to="/how-it-works" className="bg-black text-white rounded-pill px-8 py-4 text-lg font-bold hover:bg-forest transition-colors">
              Learn More
            </Link>
          </FadeIn>
          <FadeIn delay={0.15} className="relative w-full max-w-md xl:max-w-lg mx-auto">
            <img
              src={`${import.meta.env.BASE_URL}images/formula-points-image.png`}
              alt="Scalp care routine"
              className="w-full aspect-[787/973] object-cover"
            />

            {/* Desktop: side labels with connector lines */}
            {formulaPoints.map((point, i) => (
              <div
                key={point.title}
                className={`hidden xl:flex absolute items-center gap-2 ${point.side === 'left' ? 'right-full' : 'left-full'}`}
                style={{ top: `${point.y}%` }}
              >
                {point.side === 'left' ? (
                  <>
                    <button type="button" onClick={() => setActivePoint(activePoint === i ? null : i)} aria-expanded={activePoint === i} className="flex items-center gap-2 group">
                      <span className="text-sm whitespace-nowrap group-hover:text-forest transition-colors">{point.title}</span>
                      <span className="w-2.5 h-2.5 rounded-full bg-forest shrink-0 group-hover:scale-125 transition-transform" />
                    </button>
                    <div className="h-px w-16 lg:w-24 bg-forest shrink-0" />
                  </>
                ) : (
                  <>
                    <div className="h-px w-16 lg:w-24 bg-forest shrink-0" />
                    <button type="button" onClick={() => setActivePoint(activePoint === i ? null : i)} aria-expanded={activePoint === i} className="flex items-center gap-2 group">
                      <span className="w-2.5 h-2.5 rounded-full bg-forest shrink-0 group-hover:scale-125 transition-transform" />
                      <span className="text-sm whitespace-nowrap group-hover:text-forest transition-colors">{point.title}</span>
                    </button>
                  </>
                )}
                {activePoint === i && (
                  <div className={`absolute z-20 top-full mt-3 w-56 bg-white rounded-xl shadow-xl p-4 flex flex-col gap-1 ${point.side === 'left' ? 'right-0' : 'left-0'}`}>
                    <div className={`absolute -top-1.5 w-3 h-3 bg-white rotate-45 ${point.side === 'left' ? 'right-6' : 'left-6'}`} />
                    <p className="text-sm leading-relaxed">{point.desc}</p>
                  </div>
                )}
              </div>
            ))}

            {/* Mobile/tablet: numbered hotspot dots */}
            {formulaPoints.map((point, i) => (
              <div key={`mobile-${point.title}`} className="xl:hidden absolute" style={{ top: `${point.y + 6}%`, left: point.side === 'left' ? '35%' : '65%' }}>
                <button
                  type="button"
                  onClick={() => setActivePoint(activePoint === i ? null : i)}
                  aria-label={point.title}
                  aria-expanded={activePoint === i}
                  className="relative z-10 w-7 h-7 -translate-x-1/2 -translate-y-1/2 rounded-full bg-forest text-white border-2 border-white shadow-lg flex items-center justify-center font-bold text-xs hover:scale-110 transition-transform"
                >
                  <span className="absolute inset-0 rounded-full bg-forest animate-ping opacity-60" />
                  <span className="relative">{i + 1}</span>
                </button>
                {activePoint === i && (
                  <div className="absolute z-20 left-1/2 -translate-x-1/2 top-full mt-3 w-48 bg-white rounded-xl shadow-xl p-3 flex flex-col gap-1">
                    <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rotate-45" />
                    <h4 className="font-bold text-sm tracking-tight">{point.title}</h4>
                    <p className="text-xs leading-relaxed">{point.desc}</p>
                  </div>
                )}
              </div>
            ))}
          </FadeIn>
        </div>
      </section>

      {/* Powered by Nature's Best */}
      <section className="bg-white px-6 lg:px-16 py-16 lg:py-28">
        <div className="max-w-7xl mx-auto flex flex-col gap-16 items-center">
          <FadeIn className="flex flex-col gap-5 items-center text-center max-w-3xl">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-tight">
              Powered by Nature&apos;s Best
            </h2>
            <p className="text-lg leading-relaxed">
              Our serum is crafted from a pure blend of plant-based oils — each one chosen for its ability to nourish the scalp, support stronger roots, and promote healthier, fuller-looking hair.
            </p>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            {ingredients.map((item, i) => (
              <FadeIn key={item.name} delay={(i % 3) * 0.1} className="relative rounded-2xl overflow-hidden aspect-[410/483]">
                <img src={`${import.meta.env.BASE_URL}images/${item.image}`} alt={item.name} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/90" />
                <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col gap-1 text-white">
                  <h3 className="font-bold text-xl tracking-tight">{item.name}</h3>
                  <p className="text-base leading-relaxed">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-forest px-6 lg:px-16 py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute left-[5%] top-[15%] w-32 lg:w-48 aspect-square rounded-3xl overflow-hidden hidden sm:block">
          <img src={`${import.meta.env.BASE_URL}images/cta-image-1.png`} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute right-[5%] bottom-[15%] w-24 lg:w-36 aspect-square rounded-2xl overflow-hidden hidden sm:block">
          <img src={`${import.meta.env.BASE_URL}images/cta-image-2.png`} alt="" className="w-full h-full object-cover" />
        </div>
        <FadeIn className="max-w-2xl mx-auto flex flex-col gap-6 items-center text-center text-white relative z-10">
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight tracking-tight">
            Nourish Your Hair the Natural Way
          </h2>
          <p className="text-lg leading-relaxed">
            Experience the difference of a formula crafted with intention — clean, effective, and rooted in nature.
          </p>
          <Link to="/shop" className="bg-black text-white rounded-pill px-8 py-4 text-lg font-bold hover:bg-white hover:text-forest transition-colors">
            Shop Now
          </Link>
        </FadeIn>
      </section>
    </PageTransition>
  );
}
