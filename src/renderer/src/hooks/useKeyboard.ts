import { useEffect } from 'react'
import { useLayoutStore } from '@/stores/useLayoutStore'
import { useSessionStore } from '@/stores/useSessionStore'

export function useKeyboard() {
  const { setCommandPaletteOpen, toggleSidebar, toggleBottomPanel, setActiveView } = useLayoutStore()
  const { createNewSession, tabs, activeTabId, setActiveTab, removeTab } = useSessionStore()

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const ctrl = e.ctrlKey || e.metaKey
      const shift = e.shiftKey

      // Ctrl+Shift+P: Command Palette
      if (ctrl && shift && e.key === 'P') {
        e.preventDefault()
        setCommandPaletteOpen(true)
        return
      }

      // Ctrl+N: New Session
      if (ctrl && e.key === 'n') {
        e.preventDefault()
        createNewSession()
        return
      }

      // Ctrl+W: Close Tab
      if (ctrl && e.key === 'w') {
        e.preventDefault()
        if (activeTabId && activeTabId !== 'welcome') {
          removeTab(activeTabId)
        }
        return
      }

      // Ctrl+B: Toggle Sidebar
      if (ctrl && e.key === 'b') {
        e.preventDefault()
        toggleSidebar()
        return
      }

      // Ctrl+J: Toggle Bottom Panel
      if (ctrl && e.key === 'j') {
        e.preventDefault()
        toggleBottomPanel()
        return
      }

      // Ctrl+,: Settings
      if (ctrl && e.key === ',') {
        e.preventDefault()
        setActiveView('settings')
        return
      }

      // Ctrl+Tab: Next Tab
      if (ctrl && e.key === 'Tab') {
        e.preventDefault()
        const idx = tabs.findIndex((t) => t.id === activeTabId)
        const nextIdx = (idx + 1) % tabs.length
        setActiveTab(tabs[nextIdx].id)
        return
      }

      // Escape: Close command palette
      if (e.key === 'Escape') {
        setCommandPaletteOpen(false)
        return
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [
    setCommandPaletteOpen,
    toggleSidebar,
    toggleBottomPanel,
    setActiveView,
    createNewSession,
    tabs,
    activeTabId,
    setActiveTab,
    removeTab
  ])
}
