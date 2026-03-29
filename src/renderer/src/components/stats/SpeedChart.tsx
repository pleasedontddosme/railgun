import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts'

interface SpeedChartProps {
  entries: { timestamp: number; speed: number }[]
}

export function SpeedChart({ entries }: SpeedChartProps) {
  const data = entries.map((e, i) => ({
    index: i,
    speed: e.speed,
    label: new Date(e.timestamp).toLocaleTimeString()
  }))

  if (data.length === 0) {
    return (
      <div
        className="flex items-center justify-center h-full rounded-lg"
        style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border)' }}
      >
        <span style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>
          Speed data will appear here during cracking
        </span>
      </div>
    )
  }

  return (
    <div
      className="h-full rounded-lg p-2"
      style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border)' }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="index" hide />
          <YAxis
            width={60}
            tick={{ fill: '#858585', fontSize: 10 }}
            tickFormatter={(v) => {
              if (v >= 1e9) return `${(v / 1e9).toFixed(0)}G`
              if (v >= 1e6) return `${(v / 1e6).toFixed(0)}M`
              if (v >= 1e3) return `${(v / 1e3).toFixed(0)}K`
              return String(v)
            }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#2d2d2d',
              border: '1px solid #3c3c3c',
              borderRadius: 6,
              color: '#cccccc',
              fontSize: 11
            }}
            labelFormatter={() => ''}
            formatter={(value: number) => [formatSpeed(value), 'Speed']}
          />
          <Line
            type="monotone"
            dataKey="speed"
            stroke="#007acc"
            strokeWidth={1.5}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

function formatSpeed(speed: number): string {
  if (speed >= 1e9) return `${(speed / 1e9).toFixed(1)}G c/s`
  if (speed >= 1e6) return `${(speed / 1e6).toFixed(1)}M c/s`
  if (speed >= 1e3) return `${(speed / 1e3).toFixed(1)}K c/s`
  return `${Math.round(speed)} c/s`
}
