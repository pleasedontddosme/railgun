import { contextBridge, ipcRenderer } from 'electron'
import { IPC } from '../shared/ipc/channels'
import type { CrackConfig, JtrEvent } from '../shared/types/jtr.types'
import type { Session, SessionListItem } from '../shared/types/session.types'
import type { SystemMetrics } from '../shared/types/system.types'

const api = {
  jtr: {
    start: (config: CrackConfig): Promise<string> =>
      ipcRenderer.invoke(IPC.JTR_START, config),
    stop: (sessionId: string): Promise<void> =>
      ipcRenderer.invoke(IPC.JTR_STOP, sessionId),
    requestStatus: (sessionId: string): Promise<void> =>
      ipcRenderer.invoke(IPC.JTR_STATUS, sessionId),
    listFormats: (): Promise<string[]> =>
      ipcRenderer.invoke(IPC.JTR_LIST_FORMATS),
    onEvent: (callback: (event: JtrEvent) => void): (() => void) => {
      const handler = (_: Electron.IpcRendererEvent, event: JtrEvent): void => callback(event)
      ipcRenderer.on(IPC.JTR_EVENT, handler)
      return () => ipcRenderer.removeListener(IPC.JTR_EVENT, handler)
    }
  },

  file: {
    openDialog: (options: Electron.OpenDialogOptions): Promise<string[] | null> =>
      ipcRenderer.invoke(IPC.FILE_OPEN_DIALOG, options),
    saveDialog: (options: Electron.SaveDialogOptions): Promise<string | null> =>
      ipcRenderer.invoke(IPC.FILE_SAVE_DIALOG, options),
    read: (filePath: string): Promise<string> =>
      ipcRenderer.invoke(IPC.FILE_READ, filePath),
    write: (filePath: string, content: string): Promise<void> =>
      ipcRenderer.invoke(IPC.FILE_WRITE, filePath, content),
    readLines: (filePath: string, startLine: number, count: number): Promise<{ lines: string[]; totalLines: number }> =>
      ipcRenderer.invoke(IPC.FILE_READ_LINES, filePath, startLine, count),
    listDir: (dirPath: string): Promise<{ name: string; path: string; isDirectory: boolean; isFile: boolean }[]> =>
      ipcRenderer.invoke(IPC.FILE_LIST_DIR, dirPath),
    getInfo: (filePath: string): Promise<{ size: number; modifiedAt: number; isFile: boolean; isDirectory: boolean }> =>
      ipcRenderer.invoke(IPC.FILE_GET_INFO, filePath)
  },

  session: {
    save: (session: Session): Promise<void> =>
      ipcRenderer.invoke(IPC.SESSION_SAVE, session),
    load: (sessionId: string): Promise<Session | null> =>
      ipcRenderer.invoke(IPC.SESSION_LOAD, sessionId),
    list: (): Promise<SessionListItem[]> =>
      ipcRenderer.invoke(IPC.SESSION_LIST),
    delete: (sessionId: string): Promise<void> =>
      ipcRenderer.invoke(IPC.SESSION_DELETE, sessionId)
  },

  system: {
    onMetrics: (callback: (metrics: SystemMetrics) => void): (() => void) => {
      const handler = (_: Electron.IpcRendererEvent, metrics: SystemMetrics): void => callback(metrics)
      ipcRenderer.on(IPC.SYSTEM_METRICS, handler)
      return () => ipcRenderer.removeListener(IPC.SYSTEM_METRICS, handler)
    }
  },

  app: {
    getPath: (name: string): Promise<string> =>
      ipcRenderer.invoke(IPC.APP_GET_PATH, name),
    getVersion: (): Promise<string> =>
      ipcRenderer.invoke(IPC.APP_GET_VERSION)
  }
}

contextBridge.exposeInMainWorld('api', api)

export type RailgunAPI = typeof api
