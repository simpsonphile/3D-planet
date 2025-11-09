import { create } from "zustand";

type AtmosphereStore = {
  radius: number;
  dayColor: string;
  sunsetColor: string;
  set: (partial: Partial<AtmosphereStore>) => void;
};

const defaultState = {
  dayColor: "#70a3d6",
  sunsetColor: "#FF8033",
  radius: 800,
};

export const useAtmosphereStore = create<AtmosphereStore>((set) => ({
  ...defaultState,

  reset: () => set({ ...defaultState }),
  set,
}));
