import { create } from 'zustand';

interface RequestsState {
  glowingSenders: number[]; // To store multiple senders' IDs
  addGlowingSender: (userId: number) => void;
  removeGlowingSender: (userId: number) => void;
  clearGlowingSenders: () => void; // Optional: Clear all senders
}

const useGStore = create<RequestsState>((set) => ({
  glowingSenders: [],
  addGlowingSender: (userId) =>
    set((state) => ({
      glowingSenders: [...state.glowingSenders, userId],
    })),

  removeGlowingSender: (userId) =>
    set((state) => ({
      glowingSenders: state.glowingSenders.filter((id) => id !== userId),
    })),

  clearGlowingSenders: () =>
    set(() => ({
      glowingSenders: [],
    })),
}));

export default useGStore;
