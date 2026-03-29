import { useEffect } from 'react'
import { useSystemStore } from '@/stores/useSystemStore'

export function SystemMonitorPanel() {
  const { metrics, setMetrics } = useSystemStore()

  useEffect(() => {
    const unsubscribe = window.api.system.onMetrics(setMetrics)
    return unsubscribe
  }, [setMetrics])

  if (!metrics) {
    return (
      <div className="flex items-center justify-center h-full" style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>
        Waiting for system metrics...
      </div>
    )
  }

  return (
    <div className="flex gap-6 p-4 h-full overflow-auto">
      {/* CPU Cores */}
      <div className="flex flex-col gap-2 flex-1">
        <span className="font-semibold" style={{ color: 'var(--text-secondary)', fontSize: '10px', letterSpacing: '0.5px' }}>
          CPU CORES ({metrics.cpuAverage.toFixed(0)}% avg)
        </span>
        <div className="flex flex-col gap-1">
          {metrics.cpuCores.map((core) => (
            <div key={core.index} className="flex items-center gap-2">
              <span className="font-mono shrink-0" style={{ width: 28, color: 'var(--text-secondary)', fontSize: '10px' }}>
                C{core.index}
              </span>
              <div className="flex-1 h-3.5 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-input)' }}>
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${core.usage}%`,
                    backgroundColor: core.usage > 90 ? 'var(--error)' : core.usage > 70 ? 'var(--warning)' : 'var(--accent)'
                  }}
                />
              </div>
              <span className="font-mono shrink-0" style={{ width: 36, color: 'var(--text-secondary)', fontSize: '10px', textAlign: 'right' }}>
                {core.usage.toFixed(0)}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Memory */}
      <div className="flex flex-col gap-2 shrink-0" style={{ width: 200 }}>
        <span className="font-semibold" style={{ color: 'var(--text-secondary)', fontSize: '10px', letterSpacing: '0.5px' }}>
          MEMORY
        </span>
        <div className="flex flex-col gap-2">
          <div className="h-4 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-input)' }}>
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${metrics.memoryPercent}%`,
                backgroundColor: metrics.memoryPercent > 90 ? 'var(--error)' : metrics.memoryPercent > 70 ? 'var(--warning)' : 'var(--success)'
              }}
            />
          </div>
          <div className="flex justify-between" style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>
            <span>{formatBytes(metrics.memoryUsed)} used</span>
            <span>{formatBytes(metrics.memoryTotal)} total</span>
          </div>
          <span className="font-mono text-lg" style={{ color: 'var(--text-bright)' }}>
            {metrics.memoryPercent.toFixed(1)}%
          </span>
        </div>
      </div>
    </div>
  )
}

function formatBytes(bytes: number): string {
  if (bytes >= 1073741824) return `${(bytes / 1073741824).toFixed(1)} GB`
  if (bytes >= 1048576) return `${(bytes / 1048576).toFixed(0)} MB`
  return `${(bytes / 1024).toFixed(0)} KB`
}
