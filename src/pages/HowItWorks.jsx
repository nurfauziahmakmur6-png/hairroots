import { Link } from 'react-router-dom';
import FadeIn from '../components/ui/FadeIn';
import PageTransition from '../components/ui/PageTransition';

const steps = [
  { number: '01', title: 'Cleanse', desc: 'Start with a clean scalp to help the serum absorb fully and work at its best.', image: 'step-cleanse.png' },
  { number: '02', title: 'Apply', desc: 'Massage a few drops of Rooted serum directly into the scalp, focusing on dry or thinning areas.', image: 'step-apply.png' },
  { number: '03', title: 'Nourish Daily', desc: 'Use consistently as part of your routine to support long-term strength, shine, and growth.', image: 'step-nourish-daily.png' },
];

export default function HowItWorks() {
  return (
    <PageTransition>
      <section className="bg-white px-6 lg:px-16 py-16 lg:py-28">
        <div className="max-w-7xl mx-auto flex flex-col gap-20">
          <FadeIn className="flex flex-col gap-4 text-center items-center">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight">How It Works</h1>
            <p className="text-lg max-w-xl">
              A simple, consistent routine is all it takes to bring out the best in your hair and scalp.
            </p>
          </FadeIn>

          <div className="flex flex-col gap-16 lg:gap-24">
            {steps.map((step, i) => (
              <FadeIn
                key={step.number}
                delay={i * 0.1}
                className={`flex flex-col lg:flex-row gap-10 lg:gap-20 items-center ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className="flex-1 w-full">
                  <div className="bg-cream rounded-[40px] aspect-square w-full max-w-[500px] mx-auto overflow-hidden">
                    <img src={`${import.meta.env.BASE_URL}images/${step.image}`} alt={step.title} className="w-full h-full object-cover" />
                  </div>
                </div>
                <div className="flex-1 flex flex-col gap-4 items-start max-w-xl">
                  <span className="font-display text-sage text-2xl">{step.number}</span>
                  <h2 className="font-display text-3xl sm:text-4xl tracking-tight">{step.title}</h2>
                  <p className="text-lg leading-relaxed">{step.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn className="flex justify-center">
            <Link to="/shop" className="bg-forest text-white rounded-pill px-8 py-4 text-lg font-bold hover:bg-charcoal transition-colors">
              Shop Now
            </Link>
          </FadeIn>
        </div>
      </section>
    </PageTransition>
  );
}
