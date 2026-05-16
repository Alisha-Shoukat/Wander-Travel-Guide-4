import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';

type Theme = 'light' | 'dark';

interface NavbarProps {
  variant?: 'public' | 'dashboard';
}

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Destinations', to: '/destinations' },
  { label: 'Itineraries', to: '/itineraries' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Cart', to: '/cart' },
  { label: 'Profile', to: '/profile' },
  { label: 'Contact', to: '/contact' },
  { label: 'Login', to: '/login' },
  { label: 'Register', to: '/register' },
];

export default function Navbar({ variant = 'public' }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(() => {
    return (localStorage.getItem('wg-theme') as Theme) || 'light';
  });
  const menuRef = useRef<HTMLUListElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const isDashboard = variant === 'dashboard';

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('wg-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        menuRef.current &&
        toggleRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        !toggleRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem('wg-current-user');
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-[999] bg-brand-primary px-5 shadow-[0_2px_16px_rgba(0,0,0,0.18)] sm:px-6 md:px-8">
      <div className="mx-auto flex min-h-[68px] w-full max-w-[1280px] items-center justify-between gap-4">
        <Link className="shrink-0 font-display text-2xl font-black text-white hover:text-brand-third" to="/">
          WanderGuide
        </Link>

        <button
          ref={toggleRef}
          className="inline-flex h-10 w-10 flex-col items-center justify-center gap-1 rounded-wg-sm border border-white/20 text-white transition hover:bg-white/10 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(prev => !prev)}
          type="button"
        >
          <span className="h-0.5 w-5 rounded bg-white"></span>
          <span className="h-0.5 w-5 rounded bg-white"></span>
          <span className="h-0.5 w-5 rounded bg-white"></span>
        </button>

        <ul
          ref={menuRef}
          className={`${menuOpen ? 'flex' : 'hidden'} absolute left-0 right-0 top-[68px] m-0 list-none flex-col gap-2 bg-brand-primary px-5 pb-5 pt-2 lg:static lg:flex lg:flex-row lg:flex-wrap lg:items-center lg:justify-end lg:gap-1 lg:bg-transparent lg:p-0`}
        >
          {NAV_LINKS.map(link => (
            <li key={link.to}>
              <NavLink
                className={({ isActive }) =>
                  `block rounded-wg-sm px-2.5 py-1.5 text-[0.96rem] font-semibold transition hover:bg-white/10 hover:text-white ${
                    isActive ? 'bg-white/20 text-white' : 'text-white/80'
                  }`
                }
                end={link.to === '/'}
                to={link.to}
              >
                {link.label}
              </NavLink>
            </li>
          ))}

          {isDashboard && (
            <li>
              <button
                className="block rounded-wg-sm border border-brand-third px-3 py-1.5 text-[0.96rem] font-semibold text-brand-third transition hover:bg-brand-third hover:text-brand-primary"
                onClick={handleLogout}
                type="button"
              >
                Log Out
              </button>
            </li>
          )}

          <li>
            <button
              className="block rounded-wg-sm border border-white/30 px-3 py-1.5 text-[0.96rem] font-semibold text-white transition hover:bg-white/10"
              onClick={() => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'))}
              type="button"
              aria-label="Toggle dark and light theme"
            >
              {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
