import { create } from "zustand";

type CloudsStore = {
  densityEdge1: number;
  densityEdge2: number;

  set: (partial: Partial<CloudsStore>) => void;
};

const defaultState = {
  densityEdge1: 0.2,
  densityEdge2: 0.6,
};

export const useCloudsStore = create<CloudsStore>((set) => ({
  ...defaultState,

  reset: () => set({ ...defaultState }),
  set,
}));
