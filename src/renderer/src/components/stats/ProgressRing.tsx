interface ProgressRingProps {
  progress: number
  eta: string
  size?: number
}

export function ProgressRing({ progress, eta, size = 100 }: ProgressRingProps) {
  const strokeWidth = 6
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (progress / 100) * circumference

  return (
    <div className="flex flex-col items-center gap-2">
      <svg width={size} height={size} className="-rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--border)"
          strokeWidth={strokeWidth}
        />
        {/* Progress arc */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--accent)"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.3s ease' }}
        />
        {/* Center text */}
        <text
          x={size / 2}
          y={size / 2}
          textAnchor="middle"
          dominantBaseline="central"
          fill="var(--text-bright)"
          fontSize="16"
          fontFamily="var(--font-mono)"
          fontWeight="500"
          transform={`rotate(90, ${size / 2}, ${size / 2})`}
        >
          {progress.toFixed(1)}%
        </text>
      </svg>
      <span style={{ color: 'var(--text-secondary)', fontSize: '10px' }}>
        ETA: {eta}
      </span>
    </div>
  )
}
