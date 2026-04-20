import { create } from "zustand";

interface UserState {
  isLoaded: boolean;
  xp: number;
  streak: number;
  name: string;

  setUser: (data: { xp: number; streak: number; name: string }) => void;
  addXP: (amount: number) => void;
  setLoaded: (loaded: boolean) => void;
}

export const useUserStore = create<UserState>((set) => ({
  isLoaded: false,
  xp: 0,
  streak: 0,
  name: "",

  setUser: (data) => set({ ...data, isLoaded: true }),
  addXP: (amount) => set((state) => ({ xp: state.xp + amount })),
  setLoaded: (isLoaded) => set({ isLoaded }),
}));
