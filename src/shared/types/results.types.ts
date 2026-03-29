export interface CrackedEntry {
  id: string
  user?: string
  password: string
  hash: string
  hashType: string
  crackedAt: number
  sessionId: string
}

export type ExportFormat = 'csv' | 'json' | 'plaintext'

export interface ExportOptions {
  format: ExportFormat
  entries: CrackedEntry[]
  filePath: string
}
