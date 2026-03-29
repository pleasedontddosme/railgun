import { create } from 'zustand'

interface StatsEntry {
  timestamp: number
  speed: number
  progress: number
  crackedCount: number
}

interface StatsState {
  entries: StatsEntry[]
  maxEntries: number

  addEntry: (entry: StatsEntry) => void
  clear: () => void

  getCurrentSpeed: () => number
  getPeakSpeed: () => number
  getAverageSpeed: () => number
}

export const useStatsStore = create<StatsState>((set, get) => ({
  entries: [],
  maxEntries: 120,

  addEntry: (entry) =>
    set((state) => {
      const entries = [...state.entries, entry]
      if (entries.length > state.maxEntries) {
        entries.shift()
      }
      return { entries }
    }),

  clear: () => set({ entries: [] }),

  getCurrentSpeed: () => {
    const { entries } = get()
    return entries.length > 0 ? entries[entries.length - 1].speed : 0
  },

  getPeakSpeed: () => {
    const { entries } = get()
    return entries.reduce((max, e) => Math.max(max, e.speed), 0)
  },

  getAverageSpeed: () => {
    const { entries } = get()
    if (entries.length === 0) return 0
    return entries.reduce((sum, e) => sum + e.speed, 0) / entries.length
  }
}))
