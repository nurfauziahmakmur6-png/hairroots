import FadeIn from '../components/ui/FadeIn';
import PageTransition from '../components/ui/PageTransition';

const products = [
  { name: 'Rooted Hair Growth Serum', price: '$39', desc: 'Nourishes scalp and boosts natural hair growth.', image: 'product-hair-growth-serum.png' },
  { name: 'Rooted Botanical Hair Serum', price: '$42', desc: 'Pure plant oils for stronger, healthier hair.', image: 'product-botanical-hair-serum.png' },
  { name: 'Rooted Serum', price: '$194', desc: 'Strengthens roots and supports thicker hair.', image: 'product-serum.png' },
  { name: 'Rooted Scalp Detox Tonic', price: '$28', desc: 'Clarifies and refreshes the scalp for healthier roots.', image: 'product-scalp-detox-tonic.png' },
  { name: 'Rooted Repair Mask', price: '$36', desc: 'Deep conditioning treatment for damaged strands.', image: 'product-repair-mask.png' },
  { name: 'Rooted Travel Set', price: '$59', desc: 'Mini essentials for nourished hair on the go.', image: 'product-travel-set.png' },
];

export default function Shop() {
  return (
    <PageTransition>
      <section className="bg-white px-6 lg:px-16 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto flex flex-col gap-16">
          <FadeIn className="flex flex-col gap-4 text-center items-center">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight">Shop All Products</h1>
            <p className="text-lg max-w-xl">
              Explore our full range of natural hair care, crafted with pure botanical ingredients.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, i) => (
              <FadeIn key={product.name} delay={(i % 3) * 0.1} className="flex flex-col gap-6">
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
    </PageTransition>
  );
}
