import { create } from 'zustand'

type Theme = 'light' | 'dark'

interface UiState {
  theme: Theme
  counter: number
  toggleTheme: () => void
  increment: () => void
}

export const useUiStore = create<UiState>((set) => ({
  theme: 'light',
  counter: 0,
  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === 'light' ? 'dark' : 'light',
    })),
  increment: () =>
    set((state) => ({
      counter: state.counter + 1,
    })),
}))
