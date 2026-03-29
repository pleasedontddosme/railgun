import { useStatsStore } from '@/stores/useStatsStore'
import { SpeedChart } from './SpeedChart'
import { ProgressRing } from './ProgressRing'
import { useSessionStore, type SessionTab } from '@/stores/useSessionStore'

export function StatsPanel() {
  const { entries, getCurrentSpeed, getPeakSpeed, getAverageSpeed } = useStatsStore()
  const { tabs, activeTabId } = useSessionStore()
  const activeTab = tabs.find((t) => t.id === activeTabId)
  const sessionTab = activeTab?.type === 'crack' ? (activeTab as SessionTab) : null

  return (
    <div className="flex items-stretch gap-5 p-4 h-full overflow-hidden">
      {/* Speed Chart */}
      <div className="flex-1 min-w-0">
        <SpeedChart entries={entries} />
      </div>

      {/* Stats Summary */}
      <div
        className="flex flex-col gap-4 shrink-0 p-4 rounded-lg"
        style={{ width: 160, backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border)' }}
      >
        <MiniStat label="Current" value={formatSpeed(getCurrentSpeed())} />
        <MiniStat label="Peak" value={formatSpeed(getPeakSpeed())} />
        <MiniStat label="Average" value={formatSpeed(getAverageSpeed())} />
        {sessionTab && (
          <>
            <div style={{ borderTop: '1px solid var(--border)' }} />
            <MiniStat label="Progress" value={`${sessionTab.progress.toFixed(1)}%`} />
            <MiniStat label="Cracked" value={String(sessionTab.guesses)} />
          </>
        )}
      </div>

      {/* Progress Ring */}
      <div className="flex items-center justify-center shrink-0" style={{ width: 120 }}>
        <ProgressRing
          progress={sessionTab?.progress || 0}
          eta={sessionTab?.eta || 'N/A'}
        />
      </div>
    </div>
  )
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span style={{ color: 'var(--text-secondary)', fontSize: '10px' }}>{label}</span>
      <span className="font-mono font-medium" style={{ color: 'var(--text-bright)', fontSize: 'var(--font-size-sm)' }}>
        {value}
      </span>
    </div>
  )
}

function formatSpeed(speed: number): string {
  if (speed >= 1_000_000_000) return `${(speed / 1_000_000_000).toFixed(1)}G c/s`
  if (speed >= 1_000_000) return `${(speed / 1_000_000).toFixed(1)}M c/s`
  if (speed >= 1_000) return `${(speed / 1_000).toFixed(1)}K c/s`
  return `${Math.round(speed)} c/s`
}
