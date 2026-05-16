import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

interface CurrentUser {
  name: string;
  email: string;
  phone?: string;
  location?: string;
  travelStyle?: string;
  memberLevel?: string;
  joinedAt?: string;
  profilePicture?: string;
}

const CURRENT_USER_KEY = 'wg-current-user';

function createAvatarUrl(name: string): string {
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=2e7d9a&color=ffffff&size=256&bold=true`;
}

function formatDate(value?: string): string {
  if (!value) return 'Not available';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Not available';
  return date.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
}

export default function Profile() {
  const [user, setUser] = useState<CurrentUser | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(CURRENT_USER_KEY);
      setUser(stored ? JSON.parse(stored) as CurrentUser : null);
    } catch {
      setUser(null);
    }
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem(CURRENT_USER_KEY);
    setUser(null);
  };

  if (!user) {
    return (
      <div className="flex min-h-screen flex-col bg-bg-main text-text-primary dark:bg-[#0f1e2d] dark:text-[#f0ece4]">
        <Navbar />
        <main className="flex flex-1 items-center justify-center px-5 py-16">
          <section className="w-full max-w-[680px] rounded-wg-lg border border-border-muted bg-bg-card p-8 text-center shadow-wg-md dark:border-[#2a3a4a] dark:bg-[#172435]">
            <span className="text-sm font-bold uppercase tracking-[0.12em] text-brand-secondary dark:text-brand-third">Profile</span>
            <h1 className="mt-3 font-display text-4xl font-black text-text-primary dark:text-[#f0ece4]">No active user profile</h1>
            <p className="mx-auto mt-3 max-w-[520px] text-text-secondary dark:text-[#c8c0b0]">
              Log in or register first so WanderGuide can display the current user's profile details automatically.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link className="rounded-wg-sm border-2 border-brand-primary bg-brand-primary px-5 py-2 font-semibold text-white transition hover:border-brand-secondary hover:bg-brand-secondary" to="/login">Login</Link>
              <Link className="rounded-wg-sm border-2 border-brand-primary px-5 py-2 font-semibold text-brand-primary transition hover:bg-brand-primary hover:text-white dark:text-brand-third" to="/register">Register</Link>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  const displayName = user.name || user.email;
  const details = [
    { label: 'Email', value: user.email },
    { label: 'Phone', value: user.phone || 'Not provided' },
    { label: 'Location', value: user.location || 'Not provided' },
    { label: 'Travel Style', value: user.travelStyle || 'Explorer' },
    { label: 'Member Level', value: user.memberLevel || 'WanderGuide Member' },
    { label: 'Joined', value: formatDate(user.joinedAt) },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-bg-main text-text-primary dark:bg-[#0f1e2d] dark:text-[#f0ece4]">
      <Navbar />

      <main className="flex-1 px-5 py-12 sm:px-8">
        <section className="mx-auto grid w-full max-w-[1120px] gap-6 lg:grid-cols-[340px_minmax(0,1fr)]">
          <aside className="rounded-wg-lg border border-border-muted bg-bg-card p-7 text-center shadow-wg-md dark:border-[#2a3a4a] dark:bg-[#172435]">
            <img
              className="mx-auto h-32 w-32 rounded-full border-4 border-brand-third object-cover shadow-wg-sm"
              src={user.profilePicture || createAvatarUrl(displayName)}
              alt={`${displayName} profile`}
            />
            <h1 className="mt-5 font-display text-3xl font-black text-text-primary dark:text-[#f0ece4]">{displayName}</h1>
            <p className="mt-1 text-text-secondary dark:text-[#c8c0b0]">{user.email}</p>
            <span className="mt-4 inline-flex rounded-full bg-brand-fourth px-4 py-1 text-sm font-bold text-brand-secondary dark:bg-white/10 dark:text-brand-third">
              {user.travelStyle || 'Explorer'}
            </span>
            <button
              className="mt-6 w-full rounded-wg-sm border-2 border-brand-accent px-4 py-2 font-semibold text-brand-accent transition hover:bg-brand-accent hover:text-white"
              onClick={handleSignOut}
              type="button"
            >
              Sign Out
            </button>
          </aside>

          <section className="rounded-wg-lg border border-border-muted bg-bg-card p-7 shadow-wg-md dark:border-[#2a3a4a] dark:bg-[#172435]">
            <span className="text-sm font-bold uppercase tracking-[0.12em] text-brand-secondary dark:text-brand-third">Current User</span>
            <h2 className="mt-2 font-display text-3xl font-bold text-text-primary dark:text-[#f0ece4]">Profile Details</h2>
            <p className="mt-2 max-w-[720px] text-text-secondary dark:text-[#c8c0b0]">
              These details come from the user who most recently logged in or registered on this browser.
            </p>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {details.map(detail => (
                <article className="rounded-wg-md border border-border-muted bg-bg-main p-5 dark:border-[#2a3a4a] dark:bg-[#0f1e2d]" key={detail.label}>
                  <span className="text-xs font-bold uppercase tracking-[0.1em] text-text-muted dark:text-[#c8c0b0]">{detail.label}</span>
                  <p className="mt-2 text-lg font-semibold text-text-primary dark:text-[#f0ece4]">{detail.value}</p>
                </article>
              ))}
            </div>
          </section>
        </section>
      </main>

      <Footer />
    </div>
  );
}
