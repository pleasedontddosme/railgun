import { ipcMain, app } from 'electron'
import { IPC } from '../../shared/ipc/channels'
import { registerJtrHandlers } from './jtr.handlers'
import { registerFileHandlers } from './file.handlers'
import { registerSessionHandlers } from './session.handlers'

export function registerAllHandlers(): void {
  registerJtrHandlers()
  registerFileHandlers()
  registerSessionHandlers()

  ipcMain.handle(IPC.APP_GET_PATH, (_event, name: string) => {
    return app.getPath(name as Parameters<typeof app.getPath>[0])
  })

  ipcMain.handle(IPC.APP_GET_VERSION, () => {
    return app.getVersion()
  })
}
