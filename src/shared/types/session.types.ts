import type { CrackConfig, SessionStatus } from './jtr.types'
import type { CrackedEntry } from './results.types'

export interface Session {
  id: string
  name: string
  config: CrackConfig
  status: SessionStatus
  createdAt: number
  updatedAt: number
  results: CrackedEntry[]
  stats: SessionStats
}

export interface SessionStats {
  totalCracked: number
  totalHashes: number
  peakSpeed: number
  averageSpeed: number
  duration: number
}

export interface SessionListItem {
  id: string
  name: string
  status: SessionStatus
  crackedCount: number
  createdAt: number
  updatedAt: number
}
