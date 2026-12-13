import { create } from 'zustand';
import { threads } from '@/data/dealer';

type Dealer = {
  threads: typeof threads;
  notifications: boolean;
  signedIn: boolean;
  read: (id: string) => void;
  reply: (id: string, text: string) => void;
};
export const useDealer = create<Dealer>((set) => ({
  threads,
  notifications: true,
  signedIn: true,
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
