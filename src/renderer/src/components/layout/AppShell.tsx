import { useLayoutStore } from '@/stores/useLayoutStore'
import { ActivityBar } from './ActivityBar'
import { Sidebar } from './Sidebar'
import { EditorArea } from './EditorArea'
import { BottomPanel } from './BottomPanel'
import { StatusBar } from './StatusBar'
import { CommandPalette } from './CommandPalette'

export function AppShell() {
  const { sidebarVisible, sidebarWidth, bottomPanelVisible, bottomPanelHeight, commandPaletteOpen } =
    useLayoutStore()

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden" style={{ backgroundColor: 'var(--bg-primary)' }}>
      {/* Drag region / title bar area */}
      <div
        className="drag-region flex items-center shrink-0"
        style={{
          height: 38,
          backgroundColor: 'var(--bg-secondary)',
          borderBottom: '1px solid var(--border)',
          paddingLeft: 'var(--activity-bar-width)'
        }}
      >
        <span className="no-drag text-xs" style={{ color: 'var(--text-secondary)', marginLeft: 16 }}>
          Railgun
        </span>
      </div>

      {/* Main content area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Activity Bar */}
        <ActivityBar />

        {/* Sidebar */}
        {sidebarVisible && (
          <div
            className="shrink-0 overflow-hidden"
            style={{
              width: sidebarWidth,
              backgroundColor: 'var(--bg-secondary)',
              borderRight: '1px solid var(--border)'
            }}
          >
            <Sidebar />
          </div>
        )}

        {/* Editor + Bottom Panel */}
        <div className="flex flex-col flex-1 overflow-hidden">
          {/* Editor Area */}
          <div className="flex-1 overflow-hidden">
            <EditorArea />
          </div>

          {/* Bottom Panel */}
          {bottomPanelVisible && (
            <div
              className="shrink-0 overflow-hidden"
              style={{
                height: bottomPanelHeight,
                borderTop: '1px solid var(--border)',
                backgroundColor: 'var(--bg-primary)'
              }}
            >
              <BottomPanel />
            </div>
          )}
        </div>
      </div>

      {/* Status Bar */}
      <StatusBar />

      {/* Command Palette Overlay */}
      {commandPaletteOpen && <CommandPalette />}
    </div>
  )
}
