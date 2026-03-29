import { create } from 'zustand'

export interface AppSettings {
  general: {
    fontSize: number
    autoSaveInterval: number
  }
  jtr: {
    customBinaryPath: string
    defaultFormat: string
    defaultForkCount: number
  }
  wordlists: {
    defaultDirectory: string
  }
  sessions: {
    autoSave: boolean
    maxSessions: number
  }
  performance: {
    statusPollInterval: number
    chartHistoryLength: number
    systemMonitorEnabled: boolean
  }
}

const defaultSettings: AppSettings = {
  general: {
    fontSize: 13,
    autoSaveInterval: 30
  },
  jtr: {
    customBinaryPath: '',
    defaultFormat: '',
    defaultForkCount: 1
  },
  wordlists: {
    defaultDirectory: ''
  },
  sessions: {
    autoSave: true,
    maxSessions: 20
  },
  performance: {
    statusPollInterval: 3000,
    chartHistoryLength: 120,
    systemMonitorEnabled: true
  }
}

interface SettingsState {
  settings: AppSettings
  setSettings: (settings: Partial<AppSettings>) => void
  updateCategory: <K extends keyof AppSettings>(
    category: K,
    values: Partial<AppSettings[K]>
  ) => void
}

export const useSettingsStore = create<SettingsState>((set) => ({
  settings: defaultSettings,
  setSettings: (partial) =>
    set((state) => ({
      settings: { ...state.settings, ...partial }
    })),
  updateCategory: (category, values) =>
    set((state) => ({
      settings: {
        ...state.settings,
        [category]: { ...state.settings[category], ...values }
      }
    }))
}))
