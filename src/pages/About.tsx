import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { withBase } from '../App';

const TEAM = [
  { name: 'Aisha Khan', role: 'Founder and Travel Strategist', image: withBase('sources/dest-bali.jpg') },
  { name: 'Omar Reed', role: 'Destination Research Lead', image: withBase('sources/dest-santorini.jpg') },
  { name: 'Lina Park', role: 'Itinerary Experience Designer', image: withBase('sources/dest-kyoto.jpg') },
  { name: 'Noah Williams', role: 'Traveler Support Manager', image: withBase('sources/dest-sydney.jpg') },
];

export default function About() {
  return (
    <div className="flex min-h-screen flex-col bg-bg-main text-text-primary dark:bg-[#0f1e2d] dark:text-[#f0ece4]">
      <Navbar />

      <main className="flex-1">
        <section className="relative flex min-h-[430px] items-center overflow-hidden bg-brand-primary px-5 py-16 sm:px-8">
          <img className="absolute inset-0 h-full w-full object-cover opacity-35" src={withBase('sources/hero-world.jpg')} alt="World travel map" />
          <div className="relative z-10 mx-auto w-full max-w-[1120px]">
            <span className="text-sm font-bold uppercase tracking-[0.12em] text-brand-third">About WanderGuide</span>
            <h1 className="mt-3 max-w-[780px] font-display text-[clamp(2.2rem,5vw,4.1rem)] font-black leading-tight text-white">Guiding travelers toward smarter journeys</h1>
            <p className="mt-4 max-w-[680px] text-white/80">
              WanderGuide is a travel planning company focused on reliable destination research, practical itineraries, and simple tools for confident trip planning.
            </p>
          </div>
        </section>

        <section className="mx-auto grid w-full max-w-[1120px] grid-cols-1 gap-6 px-5 py-14 sm:px-8 lg:grid-cols-3">
          <article className="rounded-wg-lg border border-border-muted bg-bg-card p-6 shadow-wg-sm dark:border-[#2a3a4a] dark:bg-[#172435] lg:col-span-1">
            <span className="text-sm font-bold uppercase tracking-[0.12em] text-brand-secondary dark:text-brand-third">Company</span>
            <h2 className="mt-2 font-display text-3xl font-bold text-text-primary dark:text-[#f0ece4]">Who We Are</h2>
            <p className="mt-3 text-text-secondary dark:text-[#c8c0b0]">
              We bring destination guides, curated route ideas, travel tips, and planning resources into one clean platform.
            </p>
          </article>

          <article className="rounded-wg-lg border border-border-muted bg-bg-card p-6 shadow-wg-sm dark:border-[#2a3a4a] dark:bg-[#172435]">
            <span className="text-sm font-bold uppercase tracking-[0.12em] text-brand-secondary dark:text-brand-third">Mission</span>
            <h2 className="mt-2 font-display text-3xl font-bold text-text-primary dark:text-[#f0ece4]">Make travel planning clear</h2>
            <p className="mt-3 text-text-secondary dark:text-[#c8c0b0]">
              Our mission is to help travelers choose places, plan routes, and prepare details with less confusion and more confidence.
            </p>
          </article>

          <article className="rounded-wg-lg border border-border-muted bg-bg-card p-6 shadow-wg-sm dark:border-[#2a3a4a] dark:bg-[#172435]">
            <span className="text-sm font-bold uppercase tracking-[0.12em] text-brand-secondary dark:text-brand-third">Vision</span>
            <h2 className="mt-2 font-display text-3xl font-bold text-text-primary dark:text-[#f0ece4]">A trusted guide for every journey</h2>
            <p className="mt-3 text-text-secondary dark:text-[#c8c0b0]">
              Our vision is to become a reliable digital companion for meaningful travel across cultures, budgets, and travel styles.
            </p>
          </article>
        </section>

        <section className="bg-brand-fourth px-5 py-14 dark:bg-[#172435] sm:px-8">
          <div className="mx-auto w-full max-w-[1120px]">
            <div className="max-w-[720px]">
              <span className="text-sm font-bold uppercase tracking-[0.12em] text-brand-secondary dark:text-brand-third">Our Team</span>
              <h2 className="mt-2 font-display text-3xl font-bold text-text-primary dark:text-[#f0ece4]">People behind WanderGuide</h2>
              <p className="mt-3 text-text-secondary dark:text-[#c8c0b0]">Our team combines research, design, and support to keep every guide useful and traveler-friendly.</p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {TEAM.map(member => (
                <article className="overflow-hidden rounded-wg-lg border border-border-muted bg-bg-card shadow-wg-sm transition hover:-translate-y-1 hover:shadow-wg-md dark:border-[#2a3a4a] dark:bg-[#0f1e2d]" key={member.name}>
                  <img className="h-56 w-full object-cover" src={member.image} alt={member.name} />
                  <div className="p-5">
                    <h3 className="font-display text-2xl font-bold text-text-primary dark:text-[#f0ece4]">{member.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-brand-secondary dark:text-brand-third">{member.role}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
