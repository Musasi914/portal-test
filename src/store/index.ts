import { create } from "zustand";

interface Store {
  intro: boolean;
  setIntro: (intro: boolean) => void;
  debug: boolean;
}

export const useStore = create<Store>()((set) => ({
  intro: false,
  setIntro: (intro) => set({ intro }),
  debug: true,
}));
