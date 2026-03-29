import { app } from 'electron'
import path from 'path'
import fs from 'fs'

const JOHN_BINARY: Record<string, string> = {
  win32: 'john.exe',
  linux: 'john',
  darwin: 'john'
}

export function getJohnPath(): string {
  const platform = process.platform
  const binary = JOHN_BINARY[platform] || 'john'

  // Production: binaries in resources/jtr/
  const prodPath = path.join(process.resourcesPath, 'jtr', binary)
  if (fs.existsSync(prodPath)) return prodPath

  // Development: binaries in project resources/jtr/<platform>/
  const devPath = path.join(app.getAppPath(), 'resources', 'jtr', platform, binary)
  if (fs.existsSync(devPath)) return devPath

  // Fallback: check system PATH
  return binary
}

export function getJohnRunDir(): string {
  const johnPath = getJohnPath()
  const dir = path.dirname(johnPath)

  // JtR run/ directory is typically where the binary lives
  const runDir = path.join(dir, 'run')
  if (fs.existsSync(runDir)) return runDir

  return dir
}

export function getSessionDir(): string {
  const dir = path.join(app.getPath('userData'), 'sessions')
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }
  return dir
}
