export const IPC = {
  // JtR operations
  JTR_START: 'jtr:start',
  JTR_STOP: 'jtr:stop',
  JTR_STATUS: 'jtr:status',
  JTR_EVENT: 'jtr:event',
  JTR_LIST_FORMATS: 'jtr:list-formats',

  // File operations
  FILE_OPEN_DIALOG: 'file:open-dialog',
  FILE_SAVE_DIALOG: 'file:save-dialog',
  FILE_READ: 'file:read',
  FILE_WRITE: 'file:write',
  FILE_READ_LINES: 'file:read-lines',
  FILE_LIST_DIR: 'file:list-dir',
  FILE_GET_INFO: 'file:get-info',

  // Session operations
  SESSION_SAVE: 'session:save',
  SESSION_LOAD: 'session:load',
  SESSION_LIST: 'session:list',
  SESSION_DELETE: 'session:delete',

  // System
  SYSTEM_METRICS: 'system:metrics',

  // Settings
  SETTINGS_GET: 'settings:get',
  SETTINGS_SET: 'settings:set',

  // App
  APP_GET_PATH: 'app:get-path',
  APP_GET_VERSION: 'app:get-version'
} as const

export type IpcChannel = (typeof IPC)[keyof typeof IPC]
