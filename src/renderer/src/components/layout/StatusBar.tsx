import { useSessionStore, type SessionTab } from '@/stores/useSessionStore'
import { useSystemStore } from '@/stores/useSystemStore'

export function StatusBar() {
  const { tabs, activeTabId } = useSessionStore()
  const metrics = useSystemStore((s) => s.metrics)

  const activeTab = tabs.find((t) => t.id === activeTabId)
  const sessionTab = activeTab?.type === 'crack' ? (activeTab as SessionTab) : null

  return (
    <div
      className="flex items-center justify-between shrink-0"
      style={{
        height: 'var(--status-bar-height)',
        backgroundColor: 'var(--accent)',
        color: '#ffffff',
        fontSize: 'var(--font-size-sm)',
        padding: '0 16px'
      }}
    >
      <div className="flex items-center gap-3">
        {sessionTab ? (
          <>
            <span>{sessionTab.title}</span>
            <span
              className="px-2 py-0.5 rounded"
              style={{ backgroundColor: 'rgba(255,255,255,0.15)', fontSize: '10px' }}
            >
              {sessionTab.config.attackMode.toUpperCase()}
            </span>
            {sessionTab.config.hashFormat && (
              <span style={{ opacity: 0.8 }}>{sessionTab.config.hashFormat}</span>
            )}
          </>
        ) : (
          <span>Railgun</span>
        )}
      </div>

      <div className="flex items-center gap-3">
        {sessionTab && (
          <>
            <span>{sessionTab.speedLabel}</span>
            <span>
              {sessionTab.guesses} cracked
            </span>
          </>
        )}
        {metrics && <span>CPU: {metrics.cpuAverage.toFixed(0)}%</span>}
      </div>
    </div>
  )
}
