import { Zap, Plus, FileText, Settings } from 'lucide-react'
import { useSessionStore } from '@/stores/useSessionStore'
import { useLayoutStore } from '@/stores/useLayoutStore'

export function WelcomeTab() {
  const { createNewSession, addTab } = useSessionStore()
  const { setActiveView } = useLayoutStore()

  return (
    <div className="flex items-center justify-center h-full">
      <div className="flex flex-col items-center gap-8 max-w-md">
        {/* Logo / Title */}
        <div className="flex flex-col items-center gap-3">
          <div
            className="flex items-center justify-center w-16 h-16 rounded-xl"
            style={{ backgroundColor: 'var(--accent)', opacity: 0.9 }}
          >
            <Zap size={32} color="white" />
          </div>
          <h1 className="text-2xl font-light" style={{ color: 'var(--text-bright)' }}>
            Railgun
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size)' }}>
            A modern interface for John the Ripper
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-col gap-3 w-full">
          <p
            className="font-semibold mb-2"
            style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)', letterSpacing: '0.5px' }}
          >
            QUICK START
          </p>

          <QuickAction
            icon={<Plus size={16} />}
            label="New Session"
            shortcut="Ctrl+N"
            onClick={createNewSession}
          />
          <QuickAction
            icon={<FileText size={16} />}
            label="Browse Wordlists"
            onClick={() => setActiveView('wordlists')}
          />
          <QuickAction
            icon={<Settings size={16} />}
            label="Open Settings"
            shortcut="Ctrl+,"
            onClick={() => {
              addTab({ id: 'settings', type: 'settings', title: 'Settings' })
            }}
          />
        </div>

        {/* Footer */}
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>
          Press <Kbd>Ctrl+Shift+P</Kbd> to open the Command Palette
        </p>
      </div>
    </div>
  )
}

function QuickAction({
  icon,
  label,
  shortcut,
  onClick
}: {
  icon: React.ReactNode
  label: string
  shortcut?: string
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center justify-between w-full px-5 py-3.5 rounded-lg transition-colors"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        color: 'var(--text-primary)',
        border: '1px solid var(--border)'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = 'var(--bg-tertiary)'
        e.currentTarget.style.borderColor = 'var(--accent)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = 'var(--bg-secondary)'
        e.currentTarget.style.borderColor = 'var(--border)'
      }}
    >
      <div className="flex items-center gap-3">
        <span style={{ color: 'var(--accent)' }}>{icon}</span>
        {label}
      </div>
      {shortcut && (
        <span style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>
          {shortcut}
        </span>
      )}
    </button>
  )
}

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd
      className="inline-block px-1.5 py-0.5 mx-0.5 rounded"
      style={{
        backgroundColor: 'var(--bg-input)',
        color: 'var(--text-primary)',
        fontSize: 'var(--font-size-sm)',
        border: '1px solid var(--border)'
      }}
    >
      {children}
    </kbd>
  )
}
