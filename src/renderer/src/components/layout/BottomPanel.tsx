import { Terminal, BarChart3, Cpu } from 'lucide-react'
import { useLayoutStore, type BottomTab } from '@/stores/useLayoutStore'
import { JtrTerminal } from '../terminal/JtrTerminal'
import { StatsPanel } from '../stats/StatsPanel'
import { SystemMonitorPanel } from '../stats/SystemMonitor'

const bottomTabs: { id: BottomTab; label: string; icon: React.ReactNode }[] = [
  { id: 'output', label: 'Output', icon: <Terminal size={13} /> },
  { id: 'statistics', label: 'Statistics', icon: <BarChart3 size={13} /> },
  { id: 'system', label: 'System', icon: <Cpu size={13} /> }
]

export function BottomPanel() {
  const { activeBottomTab, setActiveBottomTab } = useLayoutStore()

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Tab header */}
      <div
        className="flex items-center shrink-0"
        style={{
          height: 38,
          padding: '0 16px',
          gap: 4,
          backgroundColor: 'var(--bg-primary)',
          borderBottom: '1px solid var(--border)'
        }}
      >
        {bottomTabs.map(({ id, label, icon }) => {
          const isActive = activeBottomTab === id
          return (
            <button
              key={id}
              onClick={() => setActiveBottomTab(id)}
              className="flex items-center transition-colors"
              style={{
                fontSize: 'var(--font-size-sm)',
                color: isActive ? 'var(--text-bright)' : 'var(--text-secondary)',
                backgroundColor: 'transparent',
                borderBottom: isActive ? '2px solid var(--accent)' : '2px solid transparent',
                padding: '0 14px',
                gap: 8,
                height: '100%'
              }}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.color = 'var(--text-primary)'
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.color = 'var(--text-secondary)'
              }}
            >
              {icon}
              {label}
            </button>
          )
        })}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        {activeBottomTab === 'output' && <JtrTerminal />}
        {activeBottomTab === 'statistics' && <StatsPanel />}
        {activeBottomTab === 'system' && <SystemMonitorPanel />}
      </div>
    </div>
  )
}
