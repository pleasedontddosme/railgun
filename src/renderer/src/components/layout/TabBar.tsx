import { X, Zap, FileText, Code, Table2, Settings, Home } from 'lucide-react'
import { useSessionStore, type Tab } from '@/stores/useSessionStore'

const typeIcons: Record<Tab['type'], React.ReactNode> = {
  crack: <Zap size={14} />,
  wordlist: <FileText size={14} />,
  rules: <Code size={14} />,
  results: <Table2 size={14} />,
  settings: <Settings size={14} />,
  welcome: <Home size={14} />
}

export function TabBar() {
  const { tabs, activeTabId, setActiveTab, removeTab } = useSessionStore()

  if (tabs.length === 0) return null

  return (
    <div
      className="flex items-end overflow-x-auto shrink-0"
      style={{
        height: 'var(--tab-height)',
        backgroundColor: 'var(--bg-tertiary)',
        borderBottom: '1px solid var(--border)'
      }}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTabId
        return (
          <div
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="flex items-center shrink-0 cursor-pointer select-none group"
            style={{
              height: '100%',
              backgroundColor: isActive ? 'var(--bg-primary)' : 'transparent',
              borderRight: '1px solid var(--border)',
              color: isActive ? 'var(--text-bright)' : 'var(--text-secondary)',
              fontSize: 12,
              borderTop: isActive ? '2px solid var(--accent)' : '2px solid transparent',
              padding: '0 18px',
              gap: 9,
              position: 'relative'
            }}
          >
            <span style={{ color: isActive ? 'var(--accent)' : 'var(--text-secondary)' }}>
              {typeIcons[tab.type]}
            </span>
            <span className="whitespace-nowrap">{tab.title}</span>
            {tab.dirty && (
              <div
                className="rounded-full"
                style={{ width: 8, height: 8, backgroundColor: 'var(--text-secondary)' }}
              />
            )}
            {tab.id !== 'welcome' && (
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  removeTab(tab.id)
                }}
                className="opacity-0 group-hover:opacity-100 flex items-center justify-center rounded transition-opacity"
                style={{
                  color: 'var(--text-secondary)',
                  marginLeft: 6,
                  padding: 2
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--bg-hover)')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
              >
                <X size={14} />
              </button>
            )}
          </div>
        )
      })}
    </div>
  )
}
