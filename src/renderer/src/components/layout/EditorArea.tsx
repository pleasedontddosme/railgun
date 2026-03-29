import { useSessionStore } from '@/stores/useSessionStore'
import { TabBar } from './TabBar'
import { CrackPanel } from '../crack/CrackPanel'
import { WelcomeTab } from './WelcomeTab'
import { SettingsPanel } from '../settings/SettingsPanel'
import { ResultsPanel } from '../results/ResultsPanel'

export function EditorArea() {
  const { tabs, activeTabId } = useSessionStore()
  const activeTab = tabs.find((t) => t.id === activeTabId)

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <TabBar />
      <div className="flex-1 overflow-auto" style={{ backgroundColor: 'var(--bg-primary)' }}>
        {!activeTab && <EmptyState />}
        {activeTab?.type === 'welcome' && <WelcomeTab />}
        {activeTab?.type === 'crack' && <CrackPanel tabId={activeTab.id} />}
        {activeTab?.type === 'settings' && <SettingsPanel />}
        {activeTab?.type === 'results' && <ResultsPanel />}
      </div>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="flex items-center justify-center h-full" style={{ color: 'var(--text-secondary)' }}>
      <div className="text-center">
        <p style={{ fontSize: '14px' }}>No tabs open</p>
        <p style={{ fontSize: 'var(--font-size-sm)' }} className="mt-1">
          Create a new session from the sidebar or press Ctrl+N
        </p>
      </div>
    </div>
  )
}
