import { useState } from 'react'
import { FolderOpen, FileText } from 'lucide-react'
import { useSessionStore, type SessionTab } from '@/stores/useSessionStore'

interface HashInputProps {
  tabId: string
}

export function HashInput({ tabId }: HashInputProps) {
  const { tabs, updateSessionTab } = useSessionStore()
  const tab = tabs.find((t) => t.id === tabId) as SessionTab | undefined
  const [pasteMode, setPasteMode] = useState(false)

  if (!tab) return null

  async function browseFile() {
    const paths = await window.api.file.openDialog({
      title: 'Select Hash File',
      filters: [
        { name: 'Hash Files', extensions: ['txt', 'hash', 'hashes'] },
        { name: 'All Files', extensions: ['*'] }
      ],
      properties: ['openFile']
    })
    if (paths && paths[0]) {
      updateSessionTab(tabId, {
        config: { ...tab!.config, hashFilePath: paths[0] }
      } as Partial<SessionTab>)
    }
  }

  return (
    <div className="flex flex-col gap-5">
      {/* File browser */}
      <div className="flex items-center gap-3">
        <button
          onClick={browseFile}
          className="flex items-center gap-2 px-5 py-2.5 rounded-md transition-colors"
          style={{
            backgroundColor: 'var(--accent)',
            color: '#ffffff',
            fontSize: 'var(--font-size-sm)'
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--accent-hover)')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--accent)')}
        >
          <FolderOpen size={14} />
          Browse
        </button>

        <div
          className="flex items-center gap-2 flex-1 px-4 py-2.5 rounded-md"
          style={{
            backgroundColor: 'var(--bg-input)',
            border: '1px solid var(--border)',
            color: tab.config.hashFilePath ? 'var(--text-primary)' : 'var(--text-secondary)',
            fontSize: 'var(--font-size-sm)'
          }}
        >
          <FileText size={14} />
          {tab.config.hashFilePath || 'No file selected...'}
        </div>
      </div>

      {/* Hash format selector */}
      <div className="flex items-center gap-3">
        <label
          style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)', width: 110 }}
        >
          Hash Format
        </label>
        <input
          type="text"
          placeholder="Auto-detect (leave empty)"
          value={tab.config.hashFormat || ''}
          onChange={(e) =>
            updateSessionTab(tabId, {
              config: { ...tab.config, hashFormat: e.target.value || undefined }
            } as Partial<SessionTab>)
          }
          className="flex-1 px-3 py-1.5 rounded-md outline-none"
          style={{
            backgroundColor: 'var(--bg-input)',
            border: '1px solid var(--border)',
            color: 'var(--text-primary)',
            fontSize: 'var(--font-size-sm)'
          }}
          onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--accent)')}
          onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
        />
      </div>
    </div>
  )
}
