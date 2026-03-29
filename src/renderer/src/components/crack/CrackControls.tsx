import { Play, Square } from 'lucide-react'
import { useSessionStore, type SessionTab } from '@/stores/useSessionStore'

interface CrackControlsProps {
  tabId: string
}

export function CrackControls({ tabId }: CrackControlsProps) {
  const { tabs, updateSessionTab } = useSessionStore()
  const tab = tabs.find((t) => t.id === tabId) as SessionTab | undefined

  if (!tab) return null

  const isRunning = tab.status === 'running'

  async function handleStart() {
    if (!tab.config.hashFilePath) return

    try {
      updateSessionTab(tabId, { status: 'running' } as Partial<SessionTab>)
      await window.api.jtr.start(tab.config)
    } catch (err) {
      updateSessionTab(tabId, { status: 'error' } as Partial<SessionTab>)
    }
  }

  async function handleStop() {
    try {
      await window.api.jtr.stop(tab.config.sessionId)
      updateSessionTab(tabId, { status: 'idle' } as Partial<SessionTab>)
    } catch {
      // ignore
    }
  }

  return (
    <div className="flex items-center gap-3">
      {/* Status badge */}
      <span
        className="px-2 py-0.5 rounded-full text-xs font-medium"
        style={{
          backgroundColor:
            tab.status === 'running'
              ? 'rgba(78, 201, 176, 0.15)'
              : tab.status === 'error'
                ? 'rgba(244, 71, 71, 0.15)'
                : tab.status === 'completed'
                  ? 'rgba(78, 201, 176, 0.15)'
                  : 'rgba(133, 133, 133, 0.15)',
          color:
            tab.status === 'running'
              ? 'var(--success)'
              : tab.status === 'error'
                ? 'var(--error)'
                : tab.status === 'completed'
                  ? 'var(--success)'
                  : 'var(--text-secondary)'
        }}
      >
        {tab.status.charAt(0).toUpperCase() + tab.status.slice(1)}
      </span>

      {isRunning ? (
        <button
          onClick={handleStop}
          className="flex items-center gap-1.5 px-5 py-2 rounded-md transition-colors"
          style={{
            backgroundColor: 'var(--error)',
            color: '#ffffff',
            fontSize: 'var(--font-size-sm)'
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.85')}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
        >
          <Square size={13} />
          Stop
        </button>
      ) : (
        <button
          onClick={handleStart}
          disabled={!tab.config.hashFilePath}
          className="flex items-center gap-1.5 px-5 py-2 rounded-md transition-colors"
          style={{
            backgroundColor: tab.config.hashFilePath ? 'var(--success)' : 'var(--text-disabled)',
            color: '#1e1e1e',
            fontSize: 'var(--font-size-sm)',
            cursor: tab.config.hashFilePath ? 'pointer' : 'not-allowed'
          }}
          onMouseEnter={(e) => {
            if (tab.config.hashFilePath) e.currentTarget.style.opacity = '0.85'
          }}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
        >
          <Play size={13} />
          Start
        </button>
      )}
    </div>
  )
}
