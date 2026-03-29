import type { JtrEvent } from '../../shared/types/jtr.types'

// Matches JtR status lines like: "0g 0:00:00:05 3/3 0g/s 1234p/s 1234c/s 1234C/s test..test2"
const STATUS_REGEX = /(\d+)g\s+(\d+:\d{2}:\d{2}:\d{2})\s+.*?(\d+(?:\.\d+)?)%?\s*.*?(\d+(?:\.\d+)?[KMG]?)p\/s\s+(\d+(?:\.\d+)?[KMG]?)c\/s\s+(\d+(?:\.\d+)?[KMG]?)C\/s/

// Matches cracked password output: "hash:password" or "user:password"
const CRACKED_REGEX = /^(.+?):(.+)$/

// Progress percentage pattern
const PROGRESS_REGEX = /(\d+(?:\.\d+)?)%/

// ETA pattern
const ETA_REGEX = /ETA:\s*(.+?)(?:\s|$)/

// Speed pattern (simpler fallback)
const SPEED_REGEX = /(\d+(?:\.\d+)?[KMG]?)\s*c\/s/

export function parseJtrOutput(line: string, sessionId: string): JtrEvent | null {
  const trimmed = line.trim()
  if (!trimmed) return null

  // Check for status line
  if (trimmed.includes('c/s') || trimmed.includes('p/s')) {
    const speed = parseSpeed(trimmed)
    const progress = parseProgress(trimmed)
    const eta = parseEta(trimmed)
    const guesses = parseGuesses(trimmed)

    return {
      type: 'status',
      sessionId,
      data: {
        speed,
        speedLabel: formatSpeed(speed),
        progress,
        eta: eta || 'N/A',
        guesses,
        timeRunning: parseTimeRunning(trimmed)
      }
    }
  }

  // Check for "Session completed" or similar
  if (trimmed.includes('Session completed') || trimmed.includes('No password hashes left to crack')) {
    return {
      type: 'complete',
      sessionId,
      data: {
        totalCracked: parseGuesses(trimmed),
        duration: ''
      }
    }
  }

  // Check for errors
  if (trimmed.startsWith('No password hashes loaded') || trimmed.includes('Unknown ciphertext format')) {
    return {
      type: 'error',
      sessionId,
      data: { message: trimmed }
    }
  }

  // Check for cracked password (only lines with exactly one colon that aren't status)
  const crackedMatch = trimmed.match(CRACKED_REGEX)
  if (crackedMatch && !trimmed.includes('/s') && !trimmed.includes('Loading') && !trimmed.includes('Proceeding')) {
    return {
      type: 'cracked',
      sessionId,
      data: {
        hash: crackedMatch[1],
        password: crackedMatch[2],
        timestamp: Date.now()
      }
    }
  }

  return null
}

function parseSpeed(line: string): number {
  const match = line.match(SPEED_REGEX)
  if (!match) return 0
  return parseNumericWithSuffix(match[1])
}

function parseProgress(line: string): number {
  const match = line.match(PROGRESS_REGEX)
  return match ? parseFloat(match[1]) : 0
}

function parseEta(line: string): string | null {
  const match = line.match(ETA_REGEX)
  return match ? match[1] : null
}

function parseGuesses(line: string): number {
  const match = line.match(/^(\d+)g/)
  return match ? parseInt(match[1], 10) : 0
}

function parseTimeRunning(line: string): string {
  const match = line.match(/(\d+:\d{2}:\d{2}:\d{2})/)
  return match ? match[1] : '0:00:00:00'
}

function parseNumericWithSuffix(value: string): number {
  const num = parseFloat(value)
  if (value.endsWith('G')) return num * 1_000_000_000
  if (value.endsWith('M')) return num * 1_000_000
  if (value.endsWith('K')) return num * 1_000
  return num
}

function formatSpeed(speed: number): string {
  if (speed >= 1_000_000_000) return `${(speed / 1_000_000_000).toFixed(1)}G c/s`
  if (speed >= 1_000_000) return `${(speed / 1_000_000).toFixed(1)}M c/s`
  if (speed >= 1_000) return `${(speed / 1_000).toFixed(1)}K c/s`
  return `${Math.round(speed)} c/s`
}
