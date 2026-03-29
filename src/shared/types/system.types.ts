export interface CpuCore {
  index: number
  usage: number
}

export interface SystemMetrics {
  cpuCores: CpuCore[]
  cpuAverage: number
  memoryUsed: number
  memoryTotal: number
  memoryPercent: number
  timestamp: number
}
