import os from 'os'
import { BrowserWindow } from 'electron'
import { IPC } from '../../shared/ipc/channels'
import type { SystemMetrics, CpuCore } from '../../shared/types/system.types'

class SystemMonitor {
  private interval: ReturnType<typeof setInterval> | null = null
  private mainWindow: BrowserWindow | null = null
  private previousCpuTimes: { idle: number; total: number }[] = []

  setMainWindow(win: BrowserWindow): void {
    this.mainWindow = win
  }

  start(intervalMs = 2000): void {
    // Initialize previous CPU times
    this.previousCpuTimes = os.cpus().map((cpu) => {
      const total = Object.values(cpu.times).reduce((a, b) => a + b, 0)
      return { idle: cpu.times.idle, total }
    })

    this.interval = setInterval(() => {
      const metrics = this.collect()
      this.mainWindow?.webContents.send(IPC.SYSTEM_METRICS, metrics)
    }, intervalMs)
  }

  stop(): void {
    if (this.interval) {
      clearInterval(this.interval)
      this.interval = null
    }
  }

  private collect(): SystemMetrics {
    const cpus = os.cpus()
    const cpuCores: CpuCore[] = cpus.map((cpu, index) => {
      const total = Object.values(cpu.times).reduce((a, b) => a + b, 0)
      const idle = cpu.times.idle

      const prev = this.previousCpuTimes[index] || { idle: 0, total: 0 }
      const totalDiff = total - prev.total
      const idleDiff = idle - prev.idle
      const usage = totalDiff > 0 ? ((totalDiff - idleDiff) / totalDiff) * 100 : 0

      this.previousCpuTimes[index] = { idle, total }

      return { index, usage: Math.round(usage * 10) / 10 }
    })

    const cpuAverage = cpuCores.reduce((sum, c) => sum + c.usage, 0) / cpuCores.length
    const memoryTotal = os.totalmem()
    const memoryFree = os.freemem()
    const memoryUsed = memoryTotal - memoryFree

    return {
      cpuCores,
      cpuAverage: Math.round(cpuAverage * 10) / 10,
      memoryUsed,
      memoryTotal,
      memoryPercent: Math.round((memoryUsed / memoryTotal) * 1000) / 10,
      timestamp: Date.now()
    }
  }
}

export const systemMonitor = new SystemMonitor()
