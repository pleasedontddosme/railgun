import { ipcMain } from 'electron'
import { IPC } from '../../shared/ipc/channels'
import { jtrProcessManager } from '../jtr/JtrProcessManager'
import { getJohnPath } from '../jtr/JtrBinaryResolver'
import { execFile } from 'child_process'
import type { CrackConfig } from '../../shared/types/jtr.types'

export function registerJtrHandlers(): void {
  ipcMain.handle(IPC.JTR_START, (_event, config: CrackConfig) => {
    return jtrProcessManager.startCrack(config)
  })

  ipcMain.handle(IPC.JTR_STOP, (_event, sessionId: string) => {
    jtrProcessManager.stopCrack(sessionId)
  })

  ipcMain.handle(IPC.JTR_STATUS, (_event, sessionId: string) => {
    jtrProcessManager.requestStatus(sessionId)
  })

  ipcMain.handle(IPC.JTR_LIST_FORMATS, () => {
    return new Promise<string[]>((resolve) => {
      const johnPath = getJohnPath()
      execFile(johnPath, ['--list=formats'], (error, stdout) => {
        if (error) {
          resolve([])
          return
        }
        const formats = stdout
          .split(/[,\n]/)
          .map((f) => f.trim())
          .filter(Boolean)
        resolve(formats)
      })
    })
  })
}
