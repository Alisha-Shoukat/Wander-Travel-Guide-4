import { useCallback, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { withBase } from '../App';

type ToastType = 'success' | 'error' | 'info';

interface RegisterForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  location: string;
  travelStyle: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
}

interface StoredUser {
  name: string;
  email: string;
  phone: string;
  location: string;
  travelStyle: string;
  memberLevel: string;
  joinedAt: string;
  profilePicture: string;
}

const CURRENT_USER_KEY = 'wg-current-user';
const USERS_KEY = 'wg-users';

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function createAvatarUrl(name: string): string {
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=2e7d9a&color=ffffff&size=256&bold=true`;
}

function readUsers(): Record<string, StoredUser> {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '{}') as Record<string, StoredUser>;
  } catch {
    return {};
  }
}

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState<RegisterForm>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    location: '',
    travelStyle: '',
    password: '',
    confirmPassword: '',
    terms: false,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof RegisterForm, string>>>({});

  const fieldClass =
    'w-full rounded-wg-sm border bg-bg-main px-3.5 py-2.5 text-[0.93rem] text-text-primary transition focus:border-brand-third focus:outline-none focus:ring-2 focus:ring-[rgba(244,166,35,0.18)] dark:border-[#2a3a4a] dark:bg-[#0f1e2d] dark:text-[#f0ece4]';

  const showToast = useCallback((message: string, type: ToastType = 'success') => {
    let toast = document.getElementById('wg-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'wg-toast';
      document.body.appendChild(toast);
    }

    const typeClass = type === 'error' ? 'bg-brand-accent' : type === 'info' ? 'bg-brand-primary' : 'bg-brand-secondary';
    toast.className =
      `fixed bottom-6 right-6 z-[9999] max-w-[320px] translate-y-3 rounded-[10px] px-5 py-3 text-[0.92rem] font-semibold text-white opacity-0 shadow-[0_4px_20px_rgba(0,0,0,0.18)] transition-all duration-300 ${typeClass}`;
    toast.textContent = message;

    requestAnimationFrame(() => {
      toast?.classList.add('opacity-100', 'translate-y-0');
    });

    setTimeout(() => {
      toast?.classList.remove('opacity-100', 'translate-y-0');
    }, 3000);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { id, value, type } = e.target;
    const checked = type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined;
    setForm(prev => ({ ...prev, [id]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof RegisterForm, string>> = {};

    if (!form.firstName.trim()) nextErrors.firstName = 'First name is required.';
    if (!form.lastName.trim()) nextErrors.lastName = 'Last name is required.';
    if (!form.email.trim()) nextErrors.email = 'Email is required.';
    else if (!validateEmail(form.email)) nextErrors.email = 'Enter a valid email address.';
    if (!form.password.trim()) nextErrors.password = 'Password is required.';
    else if (form.password.length < 6) nextErrors.password = 'Use at least 6 characters.';
    if (!form.confirmPassword.trim()) nextErrors.confirmPassword = 'Confirm your password.';
    if (form.password && form.confirmPassword && form.password !== form.confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }
    if (!form.terms) nextErrors.terms = 'Please accept the terms.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const fullName = `${form.firstName.trim()} ${form.lastName.trim()}`;
    const user: StoredUser = {
      name: fullName,
      email: form.email.trim(),
      phone: form.phone.trim() || 'Not provided',
      location: form.location.trim() || 'Not provided',
      travelStyle: form.travelStyle || 'Explorer',
      memberLevel: 'WanderGuide Member',
      joinedAt: new Date().toISOString(),
      profilePicture: createAvatarUrl(fullName),
    };

    const users = readUsers();
    users[user.email.toLowerCase()] = user;
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));

    showToast('Account created. Opening your profile...');
    setTimeout(() => navigate('/profile'), 900);
  };

  return (
    <div className="flex min-h-screen flex-col bg-bg-main text-text-primary dark:bg-[#0f1e2d] dark:text-[#f0ece4]">
      <Navbar />

      <main className="grid flex-1 grid-cols-1 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <section className="relative hidden min-h-[calc(100vh-68px)] items-end overflow-hidden px-10 py-12 lg:flex">
          <img className="absolute inset-0 h-full w-full object-cover" src={withBase('sources/hero-signup.jpg')} alt="Traveler planning a route" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/90 via-brand-primary/45 to-brand-primary/10"></div>
          <div className="relative z-10 max-w-[520px]">
            <span className="text-sm font-bold uppercase tracking-[0.12em] text-brand-third">Join WanderGuide</span>
            <h1 className="mt-3 font-display text-[clamp(2.1rem,5vw,4rem)] font-black leading-tight text-white">Plan trips with a profile built around you</h1>
            <p className="mt-4 text-base leading-7 text-white/80">
              Save your travel style, contact details, and personal trip preferences in one clean account.
            </p>
          </div>
        </section>

        <section className="flex items-center justify-center px-5 py-12 sm:px-8">
          <div className="w-full max-w-[620px] rounded-wg-lg border border-border-muted bg-bg-card p-6 shadow-wg-md dark:border-[#2a3a4a] dark:bg-[#172435] sm:p-8">
            <span className="text-sm font-bold uppercase tracking-[0.12em] text-brand-secondary dark:text-brand-third">Register</span>
            <h2 className="mt-2 font-display text-3xl font-bold text-text-primary dark:text-[#f0ece4]">Create your account</h2>
            <p className="mt-2 text-text-secondary dark:text-[#c8c0b0]">Your profile will be created from this information after registration.</p>

            <form className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
              <div>
                <label className="mb-1 block text-[0.82rem] font-bold uppercase tracking-[0.05em] text-brand-primary dark:text-brand-third" htmlFor="firstName">First Name</label>
                <input id="firstName" className={`${fieldClass} ${errors.firstName ? 'border-brand-accent' : 'border-border-muted'}`} value={form.firstName} onChange={handleChange} placeholder="Aisha" />
                {errors.firstName && <span className="mt-1 block text-sm text-brand-accent">{errors.firstName}</span>}
              </div>

              <div>
                <label className="mb-1 block text-[0.82rem] font-bold uppercase tracking-[0.05em] text-brand-primary dark:text-brand-third" htmlFor="lastName">Last Name</label>
                <input id="lastName" className={`${fieldClass} ${errors.lastName ? 'border-brand-accent' : 'border-border-muted'}`} value={form.lastName} onChange={handleChange} placeholder="Khan" />
                {errors.lastName && <span className="mt-1 block text-sm text-brand-accent">{errors.lastName}</span>}
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-[0.82rem] font-bold uppercase tracking-[0.05em] text-brand-primary dark:text-brand-third" htmlFor="email">Email</label>
                <input id="email" type="email" className={`${fieldClass} ${errors.email ? 'border-brand-accent' : 'border-border-muted'}`} value={form.email} onChange={handleChange} placeholder="you@example.com" />
                {errors.email && <span className="mt-1 block text-sm text-brand-accent">{errors.email}</span>}
              </div>

              <div>
                <label className="mb-1 block text-[0.82rem] font-bold uppercase tracking-[0.05em] text-brand-primary dark:text-brand-third" htmlFor="phone">Phone</label>
                <input id="phone" type="tel" className={`${fieldClass} border-border-muted`} value={form.phone} onChange={handleChange} placeholder="+1 555 000 0000" />
              </div>

              <div>
                <label className="mb-1 block text-[0.82rem] font-bold uppercase tracking-[0.05em] text-brand-primary dark:text-brand-third" htmlFor="location">Location</label>
                <input id="location" className={`${fieldClass} border-border-muted`} value={form.location} onChange={handleChange} placeholder="Lahore, Pakistan" />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-[0.82rem] font-bold uppercase tracking-[0.05em] text-brand-primary dark:text-brand-third" htmlFor="travelStyle">Travel Style</label>
                <select id="travelStyle" className={`${fieldClass} border-border-muted`} value={form.travelStyle} onChange={handleChange}>
                  <option value="">Select your style</option>
                  <option value="Adventure Traveler">Adventure Traveler</option>
                  <option value="Culture Traveler">Culture Traveler</option>
                  <option value="Family Traveler">Family Traveler</option>
                  <option value="Budget Traveler">Budget Traveler</option>
                  <option value="Luxury Traveler">Luxury Traveler</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-[0.82rem] font-bold uppercase tracking-[0.05em] text-brand-primary dark:text-brand-third" htmlFor="password">Password</label>
                <input id="password" type="password" className={`${fieldClass} ${errors.password ? 'border-brand-accent' : 'border-border-muted'}`} value={form.password} onChange={handleChange} placeholder="Minimum 6 characters" />
                {errors.password && <span className="mt-1 block text-sm text-brand-accent">{errors.password}</span>}
              </div>

              <div>
                <label className="mb-1 block text-[0.82rem] font-bold uppercase tracking-[0.05em] text-brand-primary dark:text-brand-third" htmlFor="confirmPassword">Confirm Password</label>
                <input id="confirmPassword" type="password" className={`${fieldClass} ${errors.confirmPassword ? 'border-brand-accent' : 'border-border-muted'}`} value={form.confirmPassword} onChange={handleChange} placeholder="Repeat password" />
                {errors.confirmPassword && <span className="mt-1 block text-sm text-brand-accent">{errors.confirmPassword}</span>}
              </div>

              <div className="sm:col-span-2">
                <label className="flex items-start gap-3 text-sm text-text-secondary dark:text-[#c8c0b0]">
                  <input id="terms" type="checkbox" className="mt-1 h-4 w-4 accent-brand-secondary" checked={form.terms} onChange={handleChange} />
                  <span>I agree to the WanderGuide terms and travel account policy.</span>
                </label>
                {errors.terms && <span className="mt-1 block text-sm text-brand-accent">{errors.terms}</span>}
              </div>

              <button className="inline-flex items-center justify-center rounded-wg-md border-2 border-brand-primary bg-brand-primary px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:border-brand-secondary hover:bg-brand-secondary hover:shadow-wg-sm sm:col-span-2" type="submit">
                Create Account
              </button>
            </form>

            <p className="mt-5 text-center text-sm text-text-muted dark:text-[#c8c0b0]">
              Already registered? <Link className="font-semibold text-brand-secondary hover:text-brand-third" to="/login">Log in</Link>
            </p>
          </div>
        </section>
      </main>

      <Footer mini />
    </div>
  );
}
