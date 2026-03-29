import { BookOpen, Shuffle, Hash, User } from 'lucide-react'
import { useSessionStore, type SessionTab } from '@/stores/useSessionStore'
import type { AttackMode } from '../../../../shared/types/jtr.types'

interface AttackModeSelectorProps {
  tabId: string
}

const modes: { mode: AttackMode; label: string; desc: string; icon: React.ReactNode }[] = [
  {
    mode: 'dictionary',
    label: 'Dictionary',
    desc: 'Wordlist-based attack with optional rules',
    icon: <BookOpen size={18} />
  },
  {
    mode: 'incremental',
    label: 'Incremental',
    desc: 'Brute-force with smart character generation',
    icon: <Shuffle size={18} />
  },
  {
    mode: 'mask',
    label: 'Mask',
    desc: 'Pattern-based with placeholders (?l, ?d, ?u)',
    icon: <Hash size={18} />
  },
  {
    mode: 'single',
    label: 'Single Crack',
    desc: 'Uses login names and GECOS info',
    icon: <User size={18} />
  }
]

export function AttackModeSelector({ tabId }: AttackModeSelectorProps) {
  const { tabs, updateSessionTab } = useSessionStore()
  const tab = tabs.find((t) => t.id === tabId) as SessionTab | undefined

  if (!tab) return null

  return (
    <div className="grid grid-cols-4 gap-4">
      {modes.map(({ mode, label, desc, icon }) => {
        const isActive = tab.config.attackMode === mode
        return (
          <button
            key={mode}
            onClick={() =>
              updateSessionTab(tabId, {
                config: { ...tab.config, attackMode: mode }
              } as Partial<SessionTab>)
            }
            className="flex flex-col items-center gap-3 p-5 rounded-lg transition-all text-center"
            style={{
              backgroundColor: isActive ? 'var(--bg-active)' : 'var(--bg-secondary)',
              border: `1px solid ${isActive ? 'var(--accent)' : 'var(--border)'}`,
              color: isActive ? 'var(--text-bright)' : 'var(--text-primary)'
            }}
            onMouseEnter={(e) => {
              if (!isActive) e.currentTarget.style.borderColor = 'var(--text-secondary)'
            }}
            onMouseLeave={(e) => {
              if (!isActive) e.currentTarget.style.borderColor = 'var(--border)'
            }}
          >
            <span style={{ color: isActive ? 'var(--accent)' : 'var(--text-secondary)' }}>
              {icon}
            </span>
            <span className="font-medium" style={{ fontSize: 'var(--font-size)' }}>
              {label}
            </span>
            <span style={{ fontSize: '10px', color: 'var(--text-secondary)', lineHeight: '1.3' }}>
              {desc}
            </span>
          </button>
        )
      })}
    </div>
  )
}
