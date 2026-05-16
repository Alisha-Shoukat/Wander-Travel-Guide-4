import { useMemo, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { withBase } from '../App';

interface CartItem {
  id: string;
  title: string;
  destination: string;
  price: number;
  quantity: number;
  image: string;
}

const INITIAL_ITEMS: CartItem[] = [
  { id: 'kyoto-route', title: 'Kyoto Cultural Route', destination: 'Japan', price: 420, quantity: 1, image: withBase('sources/saved-kyoto.jpg') },
  { id: 'paris-weekend', title: 'Paris Weekend Guide', destination: 'France', price: 280, quantity: 2, image: withBase('sources/saved-paris.jpg') },
  { id: 'dubai-family', title: 'Dubai Family Planner', destination: 'United Arab Emirates', price: 350, quantity: 1, image: withBase('sources/saved-dubai.jpg') },
];

export default function Cart() {
  const [items, setItems] = useState<CartItem[]>(INITIAL_ITEMS);

  const totals = useMemo(() => {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const serviceFee = items.length ? 35 : 0;
    return { subtotal, serviceFee, total: subtotal + serviceFee };
  }, [items]);

  const updateQuantity = (id: string, direction: 'increase' | 'decrease') => {
    setItems(prev =>
      prev.map(item => {
        if (item.id !== id) return item;
        return { ...item, quantity: direction === 'increase' ? item.quantity + 1 : Math.max(1, item.quantity - 1) };
      })
    );
  };

  const removeItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="flex min-h-screen flex-col bg-bg-main text-text-primary dark:bg-[#0f1e2d] dark:text-[#f0ece4]">
      <Navbar />

      <main className="flex-1 px-5 py-12 sm:px-8">
        <section className="mx-auto w-full max-w-[1180px]">
          <span className="text-sm font-bold uppercase tracking-[0.12em] text-brand-secondary dark:text-brand-third">Cart</span>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-[clamp(2rem,5vw,3.6rem)] font-black leading-tight text-text-primary dark:text-[#f0ece4]">Your Travel Cart</h1>
              <p className="mt-2 max-w-[680px] text-text-secondary dark:text-[#c8c0b0]">Review selected travel guides and itinerary packages before checkout.</p>
            </div>
            <span className="rounded-full bg-brand-fourth px-4 py-2 text-sm font-bold text-brand-secondary dark:bg-white/10 dark:text-brand-third">
              {items.length} selected
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
            <section className="flex flex-col gap-4">
              {items.length === 0 ? (
                <div className="rounded-wg-lg border border-border-muted bg-bg-card p-8 text-center shadow-wg-sm dark:border-[#2a3a4a] dark:bg-[#172435]">
                  <h2 className="font-display text-3xl font-bold text-text-primary dark:text-[#f0ece4]">Your cart is empty</h2>
                  <p className="mt-2 text-text-secondary dark:text-[#c8c0b0]">Add a destination guide to see it here.</p>
                </div>
              ) : (
                items.map(item => (
                  <article className="grid gap-4 rounded-wg-lg border border-border-muted bg-bg-card p-4 shadow-wg-sm dark:border-[#2a3a4a] dark:bg-[#172435] sm:grid-cols-[150px_minmax(0,1fr)]" key={item.id}>
                    <img className="h-[150px] w-full rounded-wg-md object-cover" src={item.image} alt={item.title} />
                    <div className="flex flex-col justify-between gap-4">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-[0.1em] text-brand-secondary dark:text-brand-third">{item.destination}</span>
                        <h2 className="mt-1 font-display text-2xl font-bold text-text-primary dark:text-[#f0ece4]">{item.title}</h2>
                        <p className="mt-2 text-text-secondary dark:text-[#c8c0b0]">${item.price} per guide package</p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="inline-flex items-center overflow-hidden rounded-wg-sm border border-border-muted dark:border-[#2a3a4a]">
                          <button className="h-10 w-10 bg-bg-main font-bold text-brand-primary dark:bg-[#0f1e2d] dark:text-brand-third" onClick={() => updateQuantity(item.id, 'decrease')} type="button">-</button>
                          <span className="grid h-10 w-12 place-items-center bg-bg-card font-bold dark:bg-[#172435]">{item.quantity}</span>
                          <button className="h-10 w-10 bg-bg-main font-bold text-brand-primary dark:bg-[#0f1e2d] dark:text-brand-third" onClick={() => updateQuantity(item.id, 'increase')} type="button">+</button>
                        </div>
                        <div className="flex items-center gap-4">
                          <strong className="text-lg text-brand-primary dark:text-brand-third">${item.price * item.quantity}</strong>
                          <button className="text-sm font-bold text-brand-accent hover:text-brand-third" onClick={() => removeItem(item.id)} type="button">Remove</button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))
              )}
            </section>

            <aside className="h-fit rounded-wg-lg border border-border-muted bg-bg-card p-6 shadow-wg-md dark:border-[#2a3a4a] dark:bg-[#172435]">
              <h2 className="font-display text-2xl font-bold text-text-primary dark:text-[#f0ece4]">Order Summary</h2>
              <div className="mt-5 flex flex-col gap-3 text-text-secondary dark:text-[#c8c0b0]">
                <div className="flex justify-between"><span>Subtotal</span><strong>${totals.subtotal}</strong></div>
                <div className="flex justify-between"><span>Service fee</span><strong>${totals.serviceFee}</strong></div>
                <div className="border-t border-border-muted pt-3 dark:border-[#2a3a4a]">
                  <div className="flex justify-between text-xl text-text-primary dark:text-[#f0ece4]"><span>Total</span><strong>${totals.total}</strong></div>
                </div>
              </div>
              <button className="mt-6 w-full rounded-wg-md border-2 border-brand-primary bg-brand-primary px-5 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:border-brand-secondary hover:bg-brand-secondary hover:shadow-wg-sm" type="button">
                Continue Checkout
              </button>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
