import { create } from "zustand";

type pos = { x: number; y: number; z: number };

type SunStore = {
  position: pos;
  color: string;
  set: (partial: Partial<SunStore>) => void;
};

const defaultState = {
  color: "#fff8dc",
  position: { x: -100000, y: -100000, z: 100000 },
};

export const useSunStore = create<SunStore>((set) => ({
  ...defaultState,

  reset: () => set({ ...defaultState }),
  set,
}));
