import { useSessionStore, type SessionTab } from '@/stores/useSessionStore'
import { HashInput } from './HashInput'
import { AttackModeSelector } from './AttackModeSelector'
import { AttackConfig } from './AttackConfig'
import { CrackControls } from './CrackControls'

interface CrackPanelProps {
  tabId: string
}

export function CrackPanel({ tabId }: CrackPanelProps) {
  const { tabs } = useSessionStore()
  const tab = tabs.find((t) => t.id === tabId) as SessionTab | undefined

  if (!tab) return null

  return (
    <div className="flex flex-col gap-8 p-8 h-full overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="text-lg font-medium" style={{ color: 'var(--text-bright)' }}>
            {tab.title}
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>
            Configure and run your password cracking session
          </p>
        </div>
        <CrackControls tabId={tabId} />
      </div>

      {/* Hash Input */}
      <Section title="Hash Input">
        <HashInput tabId={tabId} />
      </Section>

      {/* Attack Mode */}
      <Section title="Attack Mode">
        <AttackModeSelector tabId={tabId} />
      </Section>

      {/* Mode-specific Config */}
      <Section title="Configuration">
        <AttackConfig tabId={tabId} />
      </Section>

      {/* Status Summary */}
      {tab.status === 'running' && (
        <div
          className="p-5 rounded-lg"
          style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border)' }}
        >
          <div className="grid grid-cols-4 gap-6">
            <StatBox label="Speed" value={tab.speedLabel} />
            <StatBox label="Progress" value={`${tab.progress.toFixed(1)}%`} />
            <StatBox label="Cracked" value={String(tab.guesses)} />
            <StatBox label="ETA" value={tab.eta} />
          </div>
        </div>
      )}
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-5">
      <h3
        className="font-semibold"
        style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)', letterSpacing: '0.5px' }}
      >
        {title.toUpperCase()}
      </h3>
      {children}
    </div>
  )
}

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>{label}</span>
      <span className="text-lg font-mono" style={{ color: 'var(--text-bright)' }}>
        {value}
      </span>
    </div>
  )
}
