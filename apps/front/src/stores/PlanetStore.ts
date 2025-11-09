import { create } from "zustand";

type Colors = {
  oceanDeep: string;
  oceanBase: string;
  oceanShallow: string;

  snowColor: string;
  vegetationCool: string;
  vegetationWarm: string;
  rockBase: string;
  rockHighlight: string;
  aridBase: string;
  aridHighlight: string;
};

type PlanetStore = {
  seed: number;
  setSeed: (newSeed: number) => void;
  colors: Colors;
  setColors: (newColors: Partial<Colors>) => void;

  waterElevation: number;
  setWaterElevation: (newWaterElevation: number) => void;

  elevationScale: number;
  setElevationScale: (newElevationScale: number) => void;
};

export const defaultColors: Colors = {
  oceanDeep: "#051540",
  oceanBase: "#074c66",
  oceanShallow: "#0d4d59",

  snowColor: "#ffffff",
  vegetationCool: "#145928",
  vegetationWarm: "#339933",
  rockBase: "#666666",
  rockHighlight: "#222222",
  aridBase: "#7f734d",
  aridHighlight: "#b2a366",
};

const defaultState = {
  seed: 1,
  waterElevation: 0.5,
  elevationScale: 200,
  colors: defaultColors,
};

export const usePlanetStore = create<PlanetStore>((set) => ({
  ...defaultState,
  setSeed: (newSeed) => set({ seed: newSeed }),

  setWaterElevation: (newWaterElevation: number) =>
    set({ waterElevation: newWaterElevation }),

  setElevationScale: (newElevationScale: number) =>
    set({ elevationScale: newElevationScale }),

  setColors: (newColors: Partial<Colors>) =>
    set((state) => ({ colors: { ...state.colors, ...newColors } })),

  reset: () => set({ ...defaultState }),
}));
