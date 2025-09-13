import { create } from "zustand";

export const useBudgetStore = create((set) => ({
  overspent: false,
  setOverspent: (value) => set({ overspent: value }),
}));