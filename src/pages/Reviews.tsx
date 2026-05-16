import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { withBase } from '../App';

const REVIEWS = [
  {
    name: 'Maya Chen',
    route: 'Tokyo to Kyoto',
    rating: '5.0',
    image: withBase('sources/dest-kyoto.jpg'),
    text: 'The itinerary pacing was excellent. We had enough structure to feel prepared and enough space to explore naturally.',
  },
  {
    name: 'Daniel Smith',
    route: 'Paris City Break',
    rating: '4.8',
    image: withBase('sources/dest-paris.jpg'),
    text: 'The food notes and museum timing saved us hours. It felt practical without taking the joy out of wandering.',
  },
  {
    name: 'Sara Ahmed',
    route: 'Dubai Family Planner',
    rating: '4.9',
    image: withBase('sources/dest-dubai.jpg'),
    text: 'Clear hotel areas, family-friendly activities, and transport tips made the trip simple for everyone.',
  },
];

export default function Reviews() {
  return (
    <div className="flex min-h-screen flex-col bg-bg-main text-text-primary dark:bg-[#0f1e2d] dark:text-[#f0ece4]">
      <Navbar />

      <main className="flex-1">
        <section className="relative flex min-h-[360px] items-center overflow-hidden bg-brand-primary px-5 py-16 sm:px-8">
          <img className="absolute inset-0 h-full w-full object-cover opacity-35" src={withBase('sources/hero-services.jpg')} alt="Travelers sharing reviews" />
          <div className="relative z-10 mx-auto w-full max-w-[1120px]">
            <span className="text-sm font-bold uppercase tracking-[0.12em] text-brand-third">Traveler Reviews</span>
            <h1 className="mt-3 max-w-[760px] font-display text-[clamp(2.2rem,5vw,4rem)] font-black leading-tight text-white">Real feedback from WanderGuide travelers</h1>
            <p className="mt-4 max-w-[620px] text-white/80">Read recent experiences from people using our guides, planners, and destination resources.</p>
          </div>
        </section>

        <section className="mx-auto grid w-full max-w-[1120px] grid-cols-1 gap-5 px-5 py-14 sm:px-8 lg:grid-cols-3">
          {REVIEWS.map(review => (
            <article className="overflow-hidden rounded-wg-lg border border-border-muted bg-bg-card shadow-wg-sm transition hover:-translate-y-1 hover:shadow-wg-md dark:border-[#2a3a4a] dark:bg-[#172435]" key={review.name}>
              <img className="h-48 w-full object-cover" src={review.image} alt={review.route} />
              <div className="p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-brand-fourth px-3 py-1 text-sm font-bold text-brand-secondary dark:bg-white/10 dark:text-brand-third">{review.route}</span>
                  <strong className="text-brand-primary dark:text-brand-third">{review.rating}</strong>
                </div>
                <p className="mt-4 text-text-secondary dark:text-[#c8c0b0]">{review.text}</p>
                <div className="mt-5 border-t border-border-muted pt-4 dark:border-[#2a3a4a]">
                  <h2 className="font-display text-xl font-bold text-text-primary dark:text-[#f0ece4]">{review.name}</h2>
                  <span className="text-sm text-text-muted dark:text-[#c8c0b0]">Verified traveler</span>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>

      <Footer />
    </div>
  );
}
