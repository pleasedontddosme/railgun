import { useLayoutStore } from '@/stores/useLayoutStore'
import { useSessionStore } from '@/stores/useSessionStore'
import { Plus, Zap, FileText, Code, Table2, Settings } from 'lucide-react'

export function Sidebar() {
  const { activeView } = useLayoutStore()

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <SidebarHeader />
      <div className="flex-1 overflow-y-auto" style={{ padding: '14px 16px' }}>
        {activeView === 'crack' && <CrackSidebar />}
        {activeView === 'wordlists' && <WordlistSidebar />}
        {activeView === 'rules' && <RulesSidebar />}
        {activeView === 'results' && <ResultsSidebar />}
        {activeView === 'settings' && <SettingsSidebar />}
      </div>
    </div>
  )
}

function SidebarHeader() {
  const { activeView } = useLayoutStore()
  const titles: Record<string, string> = {
    crack: 'SESSIONS',
    wordlists: 'WORDLISTS',
    rules: 'RULES',
    results: 'RESULTS',
    settings: 'SETTINGS'
  }

  return (
    <div
      className="flex items-center justify-between shrink-0"
      style={{
        fontSize: 'var(--font-size-sm)',
        color: 'var(--text-secondary)',
        letterSpacing: '0.8px',
        borderBottom: '1px solid var(--border)',
        padding: '16px 20px'
      }}
    >
      <span className="font-semibold">{titles[activeView]}</span>
    </div>
  )
}

function CrackSidebar() {
  const { tabs, activeTabId, setActiveTab, createNewSession } = useSessionStore()
  const sessionTabs = tabs.filter((t) => t.type === 'crack')

  return (
    <div className="flex flex-col" style={{ gap: 4 }}>
      <button
        onClick={createNewSession}
        className="flex items-center w-full rounded-md text-left transition-colors"
        style={{
          color: 'var(--text-primary)',
          fontSize: 'var(--font-size-sm)',
          gap: 10,
          padding: '10px 14px'
        }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--bg-hover)')}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
      >
        <Plus size={15} />
        New Session
      </button>

      {sessionTabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className="flex items-center w-full rounded-md text-left transition-colors"
          style={{
            backgroundColor: activeTabId === tab.id ? 'var(--bg-active)' : 'transparent',
            color: activeTabId === tab.id ? 'var(--text-bright)' : 'var(--text-primary)',
            fontSize: 'var(--font-size-sm)',
            gap: 10,
            padding: '10px 14px'
          }}
          onMouseEnter={(e) => {
            if (activeTabId !== tab.id) e.currentTarget.style.backgroundColor = 'var(--bg-hover)'
          }}
          onMouseLeave={(e) => {
            if (activeTabId !== tab.id) e.currentTarget.style.backgroundColor = 'transparent'
          }}
        >
          <Zap size={15} style={{ color: 'var(--accent)' }} />
          {tab.title}
        </button>
      ))}
    </div>
  )
}

function WordlistSidebar() {
  return (
    <div className="flex flex-col" style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)', gap: 4 }}>
      <div className="flex items-center" style={{ gap: 10, padding: '10px 14px' }}>
        <FileText size={15} />
        <span>Browse wordlists from the file system</span>
      </div>
    </div>
  )
}

function RulesSidebar() {
  return (
    <div className="flex flex-col" style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)', gap: 4 }}>
      <div className="flex items-center" style={{ gap: 10, padding: '10px 14px' }}>
        <Code size={15} />
        <span>JtR rule files</span>
      </div>
    </div>
  )
}

function ResultsSidebar() {
  return (
    <div className="flex flex-col" style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)', gap: 4 }}>
      <div className="flex items-center" style={{ gap: 10, padding: '10px 14px' }}>
        <Table2 size={15} />
        <span>Session results will appear here</span>
      </div>
    </div>
  )
}

function SettingsSidebar() {
  const categories = ['General', 'John the Ripper', 'Wordlists', 'Sessions', 'Performance']
  return (
    <div className="flex flex-col" style={{ gap: 4 }}>
      {categories.map((cat) => (
        <button
          key={cat}
          className="flex items-center w-full rounded-md text-left transition-colors"
          style={{
            color: 'var(--text-primary)',
            fontSize: 'var(--font-size-sm)',
            gap: 10,
            padding: '10px 14px'
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--bg-hover)')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
        >
          <Settings size={15} />
          {cat}
        </button>
      ))}
    </div>
  )
}
