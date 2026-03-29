import { create } from 'zustand'
import type { SessionStatus, CrackConfig, AttackMode } from '../../../shared/types/jtr.types'
import type { CrackedEntry } from '../../../shared/types/results.types'

export interface Tab {
  id: string
  type: 'crack' | 'wordlist' | 'rules' | 'results' | 'settings' | 'welcome'
  title: string
  icon?: string
  dirty?: boolean
  data?: Record<string, unknown>
}

export interface SessionTab extends Tab {
  type: 'crack'
  config: CrackConfig
  status: SessionStatus
  results: CrackedEntry[]
  speed: number
  speedLabel: string
  progress: number
  eta: string
  guesses: number
}

interface SessionState {
  tabs: Tab[]
  activeTabId: string | null

  addTab: (tab: Tab) => void
  removeTab: (tabId: string) => void
  setActiveTab: (tabId: string) => void
  updateTab: (tabId: string, updates: Partial<Tab>) => void
  updateSessionTab: (tabId: string, updates: Partial<SessionTab>) => void

  createNewSession: () => string
}

let sessionCounter = 0

function generateId(): string {
  return `session_${Date.now()}_${++sessionCounter}`
}

export const useSessionStore = create<SessionState>((set, get) => ({
  tabs: [
    {
      id: 'welcome',
      type: 'welcome' as const,
      title: 'Welcome'
    }
  ],
  activeTabId: 'welcome',

  addTab: (tab) =>
    set((state) => {
      const existing = state.tabs.find((t) => t.id === tab.id)
      if (existing) return { activeTabId: tab.id }
      return { tabs: [...state.tabs, tab], activeTabId: tab.id }
    }),

  removeTab: (tabId) =>
    set((state) => {
      const idx = state.tabs.findIndex((t) => t.id === tabId)
      const newTabs = state.tabs.filter((t) => t.id !== tabId)
      let newActive = state.activeTabId
      if (state.activeTabId === tabId) {
        newActive = newTabs[Math.min(idx, newTabs.length - 1)]?.id || null
      }
      return { tabs: newTabs, activeTabId: newActive }
    }),

  setActiveTab: (tabId) => set({ activeTabId: tabId }),

  updateTab: (tabId, updates) =>
    set((state) => ({
      tabs: state.tabs.map((t) => (t.id === tabId ? { ...t, ...updates } : t))
    })),

  updateSessionTab: (tabId, updates) =>
    set((state) => ({
      tabs: state.tabs.map((t) =>
        t.id === tabId && t.type === 'crack' ? { ...t, ...updates } : t
      )
    })),

  createNewSession: () => {
    const id = generateId()
    const config: CrackConfig = {
      sessionId: id,
      sessionName: `Session ${sessionCounter}`,
      hashFilePath: '',
      attackMode: 'dictionary' as AttackMode
    }

    const tab: SessionTab = {
      id,
      type: 'crack',
      title: config.sessionName,
      config,
      status: 'idle',
      results: [],
      speed: 0,
      speedLabel: '0 c/s',
      progress: 0,
      eta: 'N/A',
      guesses: 0
    }

    set((state) => ({
      tabs: [...state.tabs, tab],
      activeTabId: id
    }))

    return id
  }
}))
