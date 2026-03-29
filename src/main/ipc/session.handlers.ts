import { ipcMain, app } from 'electron'
import fs from 'fs'
import path from 'path'
import { IPC } from '../../shared/ipc/channels'
import type { Session, SessionListItem } from '../../shared/types/session.types'

function getSessionsDir(): string {
  const dir = path.join(app.getPath('userData'), 'sessions')
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }
  return dir
}

export function registerSessionHandlers(): void {
  ipcMain.handle(IPC.SESSION_SAVE, async (_event, session: Session) => {
    const filePath = path.join(getSessionsDir(), `${session.id}.json`)
    await fs.promises.writeFile(filePath, JSON.stringify(session, null, 2), 'utf-8')
  })

  ipcMain.handle(IPC.SESSION_LOAD, async (_event, sessionId: string) => {
    const filePath = path.join(getSessionsDir(), `${sessionId}.json`)
    if (!fs.existsSync(filePath)) return null
    const content = await fs.promises.readFile(filePath, 'utf-8')
    return JSON.parse(content) as Session
  })

  ipcMain.handle(IPC.SESSION_LIST, async () => {
    const dir = getSessionsDir()
    const files = await fs.promises.readdir(dir)
    const sessions: SessionListItem[] = []

    for (const file of files) {
      if (!file.endsWith('.json')) continue
      try {
        const content = await fs.promises.readFile(path.join(dir, file), 'utf-8')
        const session = JSON.parse(content) as Session
        sessions.push({
          id: session.id,
          name: session.name,
          status: session.status,
          crackedCount: session.results.length,
          createdAt: session.createdAt,
          updatedAt: session.updatedAt
        })
      } catch {
        // Skip corrupted session files
      }
    }

    return sessions.sort((a, b) => b.updatedAt - a.updatedAt)
  })

  ipcMain.handle(IPC.SESSION_DELETE, async (_event, sessionId: string) => {
    const filePath = path.join(getSessionsDir(), `${sessionId}.json`)
    if (fs.existsSync(filePath)) {
      await fs.promises.unlink(filePath)
    }
  })
}
