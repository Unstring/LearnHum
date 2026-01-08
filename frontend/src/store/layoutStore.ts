import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface LayoutState {
  isFullWidth: boolean;
  setFullWidth: (isFullWidth: boolean) => void;
  toggleFullWidth: () => void;
}

export const useLayoutStore = create<LayoutState>()(
  persist(
    (set) => ({
      isFullWidth: false,
      setFullWidth: (isFullWidth) => set({ isFullWidth }),
      toggleFullWidth: () => set((state) => ({ isFullWidth: !state.isFullWidth })),
    }),
    {
      name: 'layout-storage',
    }
  )
);
