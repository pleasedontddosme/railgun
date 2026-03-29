import { spawn, execFile, ChildProcess } from 'child_process'
import { BrowserWindow } from 'electron'
import path from 'path'
import type { CrackConfig, JtrEvent } from '../../shared/types/jtr.types'
import { IPC } from '../../shared/ipc/channels'
import { getJohnPath } from './JtrBinaryResolver'
import { parseJtrOutput } from './JtrOutputParser'
import { getSessionDir } from './JtrBinaryResolver'

// Validation patterns
const SAFE_NAME = /^[a-zA-Z0-9_\-.]+$/
const SAFE_SESSION_ID = /^[a-zA-Z0-9_\-]+$/
const VALID_INCREMENTAL_MODES = new Set([
  'ASCII', 'LM_ASCII', 'Alnum', 'Alpha', 'LowerNum',
  'UpperNum', 'LowerSpace', 'Lower', 'Upper', 'Digits'
])
const VALID_ATTACK_MODES = new Set(['dictionary', 'incremental', 'mask', 'single'])

function validateSessionId(id: string): void {
  if (!SAFE_SESSION_ID.test(id)) {
    throw new Error('Invalid session ID: only alphanumeric, underscores, and hyphens allowed')
  }
}

function validateRuleName(name: string): void {
  if (!SAFE_NAME.test(name)) {
    throw new Error('Invalid rule name: only alphanumeric, underscores, hyphens, and dots allowed')
  }
}

function validateIncrementalMode(mode: string): void {
  if (!VALID_INCREMENTAL_MODES.has(mode)) {
    throw new Error(`Invalid incremental mode: ${mode}`)
  }
}

function validateHashFormat(format: string): void {
  if (!SAFE_NAME.test(format)) {
    throw new Error('Invalid hash format: only alphanumeric, underscores, hyphens, and dots allowed')
  }
}

interface ManagedProcess {
  process: ChildProcess
  sessionId: string
  config: CrackConfig
  startTime: number
}

class JtrProcessManager {
  private processes = new Map<string, ManagedProcess>()
  private mainWindow: BrowserWindow | null = null

  setMainWindow(win: BrowserWindow): void {
    this.mainWindow = win
  }

  startCrack(config: CrackConfig): string {
    const johnPath = getJohnPath()
    const args = this.buildArgs(config)
    const sessionDir = getSessionDir()

    const child = spawn(johnPath, args, {
      cwd: sessionDir,
      env: { ...process.env }
    })

    const managed: ManagedProcess = {
      process: child,
      sessionId: config.sessionId,
      config,
      startTime: Date.now()
    }

    this.processes.set(config.sessionId, managed)

    child.stdout?.on('data', (data: Buffer) => {
      const lines = data.toString().split('\n')
      for (const line of lines) {
        this.emitRaw(config.sessionId, line)
        const event = parseJtrOutput(line, config.sessionId)
        if (event) this.emit(event)
      }
    })

    child.stderr?.on('data', (data: Buffer) => {
      const lines = data.toString().split('\n')
      for (const line of lines) {
        this.emitRaw(config.sessionId, line)
        const event = parseJtrOutput(line, config.sessionId)
        if (event) this.emit(event)
      }
    })

    child.on('close', () => {
      this.processes.delete(config.sessionId)
      this.emit({
        type: 'complete',
        sessionId: config.sessionId,
        data: {
          totalCracked: 0,
          duration: this.formatDuration(Date.now() - managed.startTime)
        }
      })
    })

    child.on('error', (err) => {
      this.processes.delete(config.sessionId)
      this.emit({
        type: 'error',
        sessionId: config.sessionId,
        data: { message: err.message }
      })
    })

    this.startStatusPolling(config.sessionId)

    return config.sessionId
  }

  stopCrack(sessionId: string): void {
    const managed = this.processes.get(sessionId)
    if (!managed) return

    if (process.platform === 'win32') {
      try {
        // Use execFile (no shell) instead of execSync with string interpolation
        execFile('taskkill', ['/pid', String(managed.process.pid), '/f'], { stdio: 'ignore' } as never)
      } catch {
        managed.process.kill('SIGTERM')
      }
    } else {
      managed.process.kill('SIGTERM')
    }

    this.processes.delete(sessionId)
  }

  requestStatus(sessionId: string): void {
    const managed = this.processes.get(sessionId)
    if (!managed) return

    if (process.platform === 'win32') {
      validateSessionId(sessionId)
      const johnPath = getJohnPath()
      const statusProc = spawn(johnPath, ['--status=' + sessionId], {
        cwd: getSessionDir()
      })
      statusProc.stdout?.on('data', (data: Buffer) => {
        const lines = data.toString().split('\n')
        for (const line of lines) {
          const event = parseJtrOutput(line, sessionId)
          if (event) this.emit(event)
        }
      })
    } else {
      managed.process.kill('SIGUSR1')
    }
  }

  isRunning(sessionId: string): boolean {
    return this.processes.has(sessionId)
  }

  getRunningSessionIds(): string[] {
    return Array.from(this.processes.keys())
  }

  stopAll(): void {
    for (const sessionId of this.processes.keys()) {
      this.stopCrack(sessionId)
    }
  }

  private buildArgs(config: CrackConfig): string[] {
    const args: string[] = []

    // Validate session ID
    validateSessionId(config.sessionId)
    args.push(`--session=${config.sessionId}`)

    if (config.hashFormat) {
      validateHashFormat(config.hashFormat)
      args.push(`--format=${config.hashFormat}`)
    }

    if (!VALID_ATTACK_MODES.has(config.attackMode)) {
      throw new Error(`Invalid attack mode: ${config.attackMode}`)
    }

    switch (config.attackMode) {
      case 'dictionary':
        if (config.wordlistPath) {
          args.push(`--wordlist=${path.resolve(config.wordlistPath)}`)
        }
        if (config.ruleName) {
          validateRuleName(config.ruleName)
          args.push(`--rules=${config.ruleName}`)
        }
        break

      case 'incremental':
        if (config.incrementalMode) {
          validateIncrementalMode(config.incrementalMode)
          args.push(`--incremental=${config.incrementalMode}`)
        } else {
          args.push('--incremental')
        }
        break

      case 'mask':
        if (config.maskPattern) {
          // Mask patterns contain JtR placeholders — allow printable ASCII only
          if (!/^[\x20-\x7e]+$/.test(config.maskPattern)) {
            throw new Error('Invalid mask pattern: only printable ASCII characters allowed')
          }
          args.push(`--mask=${config.maskPattern}`)
        }
        break

      case 'single':
        args.push('--single')
        break
    }

    if (config.minLength !== undefined) {
      const min = Math.max(1, Math.min(128, Math.floor(config.minLength)))
      args.push(`--min-length=${min}`)
    }

    if (config.maxLength !== undefined) {
      const max = Math.max(1, Math.min(128, Math.floor(config.maxLength)))
      args.push(`--max-length=${max}`)
    }

    if (config.forkCount && config.forkCount > 1) {
      const fork = Math.max(1, Math.min(64, Math.floor(config.forkCount)))
      args.push(`--fork=${fork}`)
    }

    // Do NOT pass additionalArgs from untrusted sources
    // config.additionalArgs is intentionally ignored for security

    args.push(path.resolve(config.hashFilePath))

    return args
  }

  private startStatusPolling(sessionId: string): void {
    const interval = setInterval(() => {
      if (!this.processes.has(sessionId)) {
        clearInterval(interval)
        return
      }
      this.requestStatus(sessionId)
    }, 3000)
  }

  private emit(event: JtrEvent): void {
    this.mainWindow?.webContents.send(IPC.JTR_EVENT, event)
  }

  private emitRaw(sessionId: string, line: string): void {
    if (!line.trim()) return
    this.mainWindow?.webContents.send(IPC.JTR_EVENT, {
      type: 'raw',
      sessionId,
      data: line
    } satisfies JtrEvent)
  }

  private formatDuration(ms: number): string {
    const seconds = Math.floor(ms / 1000)
    const h = Math.floor(seconds / 3600)
    const m = Math.floor((seconds % 3600) / 60)
    const s = seconds % 60
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  }
}

export const jtrProcessManager = new JtrProcessManager()
