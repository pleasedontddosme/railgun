import { create } from 'zustand'

export type ActivityView = 'crack' | 'wordlists' | 'rules' | 'results' | 'settings'
export type BottomTab = 'output' | 'statistics' | 'system'

interface LayoutState {
  activeView: ActivityView
  sidebarVisible: boolean
  sidebarWidth: number
  bottomPanelVisible: boolean
  bottomPanelHeight: number
  activeBottomTab: BottomTab
  commandPaletteOpen: boolean

  setActiveView: (view: ActivityView) => void
  toggleSidebar: () => void
  setSidebarWidth: (width: number) => void
  toggleBottomPanel: () => void
  setBottomPanelHeight: (height: number) => void
  setActiveBottomTab: (tab: BottomTab) => void
  setCommandPaletteOpen: (open: boolean) => void
}

export const useLayoutStore = create<LayoutState>((set) => ({
  activeView: 'crack',
  sidebarVisible: true,
  sidebarWidth: 260,
  bottomPanelVisible: true,
  bottomPanelHeight: 200,
  activeBottomTab: 'output',
  commandPaletteOpen: false,

  setActiveView: (view) =>
    set((state) => {
      if (state.activeView === view && state.sidebarVisible) {
        return { sidebarVisible: false }
      }
      return { activeView: view, sidebarVisible: true }
    }),
  toggleSidebar: () => set((state) => ({ sidebarVisible: !state.sidebarVisible })),
  setSidebarWidth: (width) => set({ sidebarWidth: Math.max(180, Math.min(500, width)) }),
  toggleBottomPanel: () => set((state) => ({ bottomPanelVisible: !state.bottomPanelVisible })),
  setBottomPanelHeight: (height) => set({ bottomPanelHeight: Math.max(100, Math.min(500, height)) }),
  setActiveBottomTab: (tab) => set({ activeBottomTab: tab }),
  setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open })
}))
