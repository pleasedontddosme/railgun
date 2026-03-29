export type AttackMode = 'dictionary' | 'incremental' | 'mask' | 'single'

export type SessionStatus = 'idle' | 'running' | 'paused' | 'completed' | 'error'

export interface CrackConfig {
  sessionId: string
  sessionName: string
  hashFilePath: string
  hashFormat?: string
  attackMode: AttackMode
  wordlistPath?: string
  ruleName?: string
  incrementalMode?: string
  maskPattern?: string
  minLength?: number
  maxLength?: number
  forkCount?: number
  maxRuntime?: number
  additionalArgs?: string[]
}

export interface JtrStatusEvent {
  type: 'status'
  sessionId: string
  data: {
    speed: number
    speedLabel: string
    progress: number
    eta: string
    guesses: number
    timeRunning: string
  }
}

export interface JtrCrackedEvent {
  type: 'cracked'
  sessionId: string
  data: {
    hash: string
    password: string
    user?: string
    timestamp: number
  }
}

export interface JtrCompleteEvent {
  type: 'complete'
  sessionId: string
  data: {
    totalCracked: number
    duration: string
  }
}

export interface JtrErrorEvent {
  type: 'error'
  sessionId: string
  data: {
    message: string
  }
}

export interface JtrRawEvent {
  type: 'raw'
  sessionId: string
  data: string
}

export type JtrEvent =
  | JtrStatusEvent
  | JtrCrackedEvent
  | JtrCompleteEvent
  | JtrErrorEvent
  | JtrRawEvent

export interface HashFormatInfo {
  name: string
  description: string
}
