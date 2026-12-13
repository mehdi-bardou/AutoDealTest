import { create } from 'zustand';
import { cars, threads } from '@/data/dealer';
import type { Car } from '@/types/car';

type Dealer = {
  cars: Car[];
  threads: typeof threads;
  plan: number;
  notifications: boolean;
  signedIn: boolean;
  save: (car: Car) => void;
  remove: (id: string) => void;
  read: (id: string) => void;
  reply: (id: string, text: string) => void;
};
export const useDealer = create<Dealer>((set) => ({
  cars,
  threads,
  plan: 0,
  notifications: true,
  signedIn: true,
  save: (car) =>
    set((s) => ({
      cars: s.cars.some((c) => c.id === car.id)
        ? s.cars.map((c) => (c.id === car.id ? car : c))
        : [car, ...s.cars],
    })),
  remove: (id) => set((s) => ({ cars: s.cars.filter((c) => c.id !== id) })),
  read: (id) =>
    set((s) => ({
      threads: s.threads.map((t) =>
        t.id === id ? { ...t, unread: false } : t,
      ),
    })),
  reply: (id, text) =>
    set((s) => ({
      threads: s.threads.map((t) =>
        t.id === id ? { ...t, lines: [...t.lines, { mine: true, text }] } : t,
      ),
    })),
}));
export const unreadCount = (s: Dealer) =>
  s.threads.filter((t) => t.unread).length;
export const logout = () => useDealer.setState({ signedIn: false });
