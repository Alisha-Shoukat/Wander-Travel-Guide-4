import { Link } from 'react-router-dom';

interface FooterProps {
  mini?: boolean;
}

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Destinations', to: '/destinations' },
  { label: 'About', to: '/about' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Cart', to: '/cart' },
  { label: 'Profile', to: '/profile' },
  { label: 'Contact', to: '/contact' },
];

export default function Footer({ mini = false }: FooterProps) {
  if (mini) {
    return (
      <footer className="mt-auto bg-brand-primary px-5 py-5 text-center sm:px-10">
        <p className="m-0 text-sm text-white/80">
          Copyright 2026 WanderGuide - <Link className="text-brand-third hover:text-white" to="/">Back to Home</Link>
        </p>
      </footer>
    );
  }

  return (
    <footer className="mt-auto bg-brand-primary px-5 pb-6 pt-12 text-white/80 sm:px-10">
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h2 className="font-display text-2xl font-black text-white">WanderGuide</h2>
          <p className="mt-3 max-w-[320px] text-sm leading-6 text-white/65">
            A clean travel guide platform for destinations, itineraries, user profiles, reviews, and trip planning.
          </p>
        </div>

        <div>
          <h2 className="mb-4 text-[0.82rem] font-bold uppercase tracking-[0.1em] text-brand-third">Quick Links</h2>
          <div className="grid grid-cols-2 gap-x-4">
            {quickLinks.map(link => (
              <Link className="mb-2 block text-[0.9rem] text-white/70 hover:text-brand-third" key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-4 text-[0.82rem] font-bold uppercase tracking-[0.1em] text-brand-third">Contact Info</h2>
          <p className="text-sm leading-6 text-white/70">Email: support@wanderguide.com</p>
          <p className="text-sm leading-6 text-white/70">Phone: +1 555 0199</p>
          <p className="text-sm leading-6 text-white/70">Address: 24 Traveler Avenue, New York, USA</p>
        </div>

        <div>
          <h2 className="mb-4 text-[0.82rem] font-bold uppercase tracking-[0.1em] text-brand-third">Social Links</h2>
          <a className="mb-2 block text-[0.9rem] text-white/70 hover:text-brand-third" href="https://www.instagram.com/">Instagram</a>
          <a className="mb-2 block text-[0.9rem] text-white/70 hover:text-brand-third" href="https://www.facebook.com/">Facebook</a>
          <a className="mb-2 block text-[0.9rem] text-white/70 hover:text-brand-third" href="https://www.youtube.com/">YouTube</a>
          <a className="mb-2 block text-[0.9rem] text-white/70 hover:text-brand-third" href="https://www.pinterest.com/">Pinterest</a>
        </div>
      </div>

      <p className="mx-auto mt-8 max-w-[1200px] border-t border-white/10 pt-5 text-center text-sm text-white/60">
        Copyright 2026 WanderGuide. Made for travelers everywhere.
      </p>
    </footer>
  );
}
