import { Zap, FileText, Code, Table2, Settings } from 'lucide-react'
import { useLayoutStore, type ActivityView } from '@/stores/useLayoutStore'

const topItems: { view: ActivityView; icon: React.ReactNode; label: string }[] = [
  { view: 'crack', icon: <Zap size={20} />, label: 'Crack' },
  { view: 'wordlists', icon: <FileText size={20} />, label: 'Wordlists' },
  { view: 'rules', icon: <Code size={20} />, label: 'Rules' },
  { view: 'results', icon: <Table2 size={20} />, label: 'Results' }
]

export function ActivityBar() {
  const { activeView, sidebarVisible, setActiveView } = useLayoutStore()

  return (
    <div
      className="shrink-0 flex flex-col items-center justify-between"
      style={{
        width: 'var(--activity-bar-width)',
        backgroundColor: 'var(--bg-secondary)',
        borderRight: '1px solid var(--border)',
        paddingTop: 12,
        paddingBottom: 12
      }}
    >
      <div className="flex flex-col items-center" style={{ gap: 6 }}>
        {topItems.map(({ view, icon, label }) => {
          const isActive = activeView === view && sidebarVisible
          return (
            <button
              key={view}
              onClick={() => setActiveView(view)}
              title={label}
              className="relative flex items-center justify-center transition-colors rounded-md"
              style={{
                width: 40,
                height: 40,
                color: isActive ? 'var(--text-bright)' : 'var(--text-secondary)',
                backgroundColor: isActive ? 'var(--bg-active)' : 'transparent'
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.color = 'var(--text-primary)'
                  e.currentTarget.style.backgroundColor = 'var(--bg-hover)'
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.color = 'var(--text-secondary)'
                  e.currentTarget.style.backgroundColor = 'transparent'
                }
              }}
            >
              {isActive && (
                <div
                  className="absolute left-0 rounded-r"
                  style={{
                    backgroundColor: 'var(--accent)',
                    width: 3,
                    top: 8,
                    bottom: 8
                  }}
                />
              )}
              {icon}
            </button>
          )
        })}
      </div>

      <div className="flex flex-col items-center">
        <button
          onClick={() => setActiveView('settings')}
          title="Settings"
          className="relative flex items-center justify-center transition-colors rounded-md"
          style={{
            width: 40,
            height: 40,
            color:
              activeView === 'settings' && sidebarVisible
                ? 'var(--text-bright)'
                : 'var(--text-secondary)',
            backgroundColor:
              activeView === 'settings' && sidebarVisible
                ? 'var(--bg-active)'
                : 'transparent'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = 'var(--text-primary)'
            if (!(activeView === 'settings' && sidebarVisible)) {
              e.currentTarget.style.backgroundColor = 'var(--bg-hover)'
            }
          }}
          onMouseLeave={(e) => {
            if (!(activeView === 'settings' && sidebarVisible)) {
              e.currentTarget.style.color = 'var(--text-secondary)'
              e.currentTarget.style.backgroundColor = 'transparent'
            }
          }}
        >
          {activeView === 'settings' && sidebarVisible && (
            <div
              className="absolute left-0 rounded-r"
              style={{
                backgroundColor: 'var(--accent)',
                width: 3,
                top: 8,
                bottom: 8
              }}
            />
          )}
          <Settings size={20} />
        </button>
      </div>
    </div>
  )
}
