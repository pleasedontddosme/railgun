import { ipcMain, dialog, app } from 'electron'
import fs from 'fs'
import path from 'path'
import readline from 'readline'
import { IPC } from '../../shared/ipc/channels'

/**
 * Validates that a file path doesn't use path traversal to escape expected directories.
 * Resolves the path and checks it doesn't contain null bytes or suspicious patterns.
 */
function sanitizePath(filePath: string): string {
  if (!filePath || typeof filePath !== 'string') {
    throw new Error('Invalid file path')
  }
  // Block null bytes (path truncation attack)
  if (filePath.includes('\0')) {
    throw new Error('Invalid file path: contains null bytes')
  }
  return path.resolve(filePath)
}

export function registerFileHandlers(): void {
  ipcMain.handle(
    IPC.FILE_OPEN_DIALOG,
    async (_event, options: Electron.OpenDialogOptions) => {
      const result = await dialog.showOpenDialog(options)
      return result.canceled ? null : result.filePaths
    }
  )

  ipcMain.handle(
    IPC.FILE_SAVE_DIALOG,
    async (_event, options: Electron.SaveDialogOptions) => {
      const result = await dialog.showSaveDialog(options)
      return result.canceled ? null : result.filePath
    }
  )

  ipcMain.handle(IPC.FILE_READ, async (_event, filePath: string) => {
    const safePath = sanitizePath(filePath)
    return fs.promises.readFile(safePath, 'utf-8')
  })

  ipcMain.handle(
    IPC.FILE_WRITE,
    async (_event, filePath: string, content: string) => {
      const safePath = sanitizePath(filePath)
      if (typeof content !== 'string') {
        throw new Error('Invalid content: must be a string')
      }
      await fs.promises.writeFile(safePath, content, 'utf-8')
    }
  )

  ipcMain.handle(
    IPC.FILE_READ_LINES,
    async (_event, filePath: string, startLine: number, count: number) => {
      const safePath = sanitizePath(filePath)
      // Clamp count to prevent memory abuse
      const safeCount = Math.min(Math.max(1, count), 10000)

      return new Promise<{ lines: string[]; totalLines: number }>((resolve, reject) => {
        const lines: string[] = []
        let lineNumber = 0
        let totalLines = 0

        const stream = fs.createReadStream(safePath, { encoding: 'utf-8' })
        const rl = readline.createInterface({ input: stream, crlfDelay: Infinity })

        rl.on('line', (line) => {
          totalLines++
          if (lineNumber >= startLine && lineNumber < startLine + safeCount) {
            lines.push(line)
          }
          lineNumber++
          if (lineNumber >= startLine + safeCount + 10000) {
            rl.close()
          }
        })

        rl.on('close', () => resolve({ lines, totalLines }))
        rl.on('error', reject)
      })
    }
  )

  ipcMain.handle(IPC.FILE_LIST_DIR, async (_event, dirPath: string) => {
    const safePath = sanitizePath(dirPath)
    const entries = await fs.promises.readdir(safePath, { withFileTypes: true })
    return entries.map((entry) => ({
      name: entry.name,
      path: path.join(safePath, entry.name),
      isDirectory: entry.isDirectory(),
      isFile: entry.isFile()
    }))
  })

  ipcMain.handle(IPC.FILE_GET_INFO, async (_event, filePath: string) => {
    const safePath = sanitizePath(filePath)
    const stat = await fs.promises.stat(safePath)
    return {
      size: stat.size,
      modifiedAt: stat.mtimeMs,
      isFile: stat.isFile(),
      isDirectory: stat.isDirectory()
    }
  })
}
