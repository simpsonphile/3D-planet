import { create } from "zustand";

type ControlsStore = {
  isControlsEnabled: boolean;
  set: (partial: Partial<ControlsStore>) => void;
};

const defaultState = {
  isControlsEnabled: false,
};

export const useControlsStore = create<ControlsStore>((set) => ({
  ...defaultState,

  reset: () => set({ ...defaultState }),
  set,
}));
