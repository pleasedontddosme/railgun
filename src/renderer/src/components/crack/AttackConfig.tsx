import { FolderOpen } from 'lucide-react'
import { useSessionStore, type SessionTab } from '@/stores/useSessionStore'

interface AttackConfigProps {
  tabId: string
}

export function AttackConfig({ tabId }: AttackConfigProps) {
  const { tabs, updateSessionTab } = useSessionStore()
  const tab = tabs.find((t) => t.id === tabId) as SessionTab | undefined

  if (!tab) return null

  const updateConfig = (updates: Partial<SessionTab['config']>) => {
    updateSessionTab(tabId, {
      config: { ...tab.config, ...updates }
    } as Partial<SessionTab>)
  }

  return (
    <div
      className="flex flex-col gap-6 p-6 rounded-lg"
      style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border)' }}
    >
      {tab.config.attackMode === 'dictionary' && (
        <DictionaryConfig config={tab.config} onUpdate={updateConfig} />
      )}
      {tab.config.attackMode === 'incremental' && (
        <IncrementalConfig config={tab.config} onUpdate={updateConfig} />
      )}
      {tab.config.attackMode === 'mask' && (
        <MaskConfig config={tab.config} onUpdate={updateConfig} />
      )}
      {tab.config.attackMode === 'single' && (
        <SingleConfig />
      )}

      {/* Common options */}
      <div className="flex items-center gap-5 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
        <ConfigField label="Fork (threads)" width={120}>
          <input
            type="number"
            min={1}
            max={64}
            value={tab.config.forkCount || 1}
            onChange={(e) => updateConfig({ forkCount: parseInt(e.target.value) || 1 })}
            className="w-full px-3 py-1.5 rounded outline-none"
            style={{
              backgroundColor: 'var(--bg-input)',
              border: '1px solid var(--border)',
              color: 'var(--text-primary)',
              fontSize: 'var(--font-size-sm)'
            }}
          />
        </ConfigField>
        <ConfigField label="Min Length" width={100}>
          <input
            type="number"
            min={1}
            value={tab.config.minLength || ''}
            onChange={(e) => updateConfig({ minLength: parseInt(e.target.value) || undefined })}
            placeholder="Any"
            className="w-full px-3 py-1.5 rounded outline-none"
            style={{
              backgroundColor: 'var(--bg-input)',
              border: '1px solid var(--border)',
              color: 'var(--text-primary)',
              fontSize: 'var(--font-size-sm)'
            }}
          />
        </ConfigField>
        <ConfigField label="Max Length" width={100}>
          <input
            type="number"
            min={1}
            value={tab.config.maxLength || ''}
            onChange={(e) => updateConfig({ maxLength: parseInt(e.target.value) || undefined })}
            placeholder="Any"
            className="w-full px-3 py-1.5 rounded outline-none"
            style={{
              backgroundColor: 'var(--bg-input)',
              border: '1px solid var(--border)',
              color: 'var(--text-primary)',
              fontSize: 'var(--font-size-sm)'
            }}
          />
        </ConfigField>
      </div>
    </div>
  )
}

function DictionaryConfig({
  config,
  onUpdate
}: {
  config: SessionTab['config']
  onUpdate: (u: Partial<SessionTab['config']>) => void
}) {
  async function browseWordlist() {
    const paths = await window.api.file.openDialog({
      title: 'Select Wordlist',
      filters: [
        { name: 'Text Files', extensions: ['txt', 'lst', 'dict'] },
        { name: 'All Files', extensions: ['*'] }
      ],
      properties: ['openFile']
    })
    if (paths && paths[0]) {
      onUpdate({ wordlistPath: paths[0] })
    }
  }

  return (
    <>
      <ConfigField label="Wordlist">
        <div className="flex items-center gap-2">
          <button
            onClick={browseWordlist}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded transition-colors shrink-0"
            style={{
              backgroundColor: 'var(--bg-input)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border)',
              fontSize: 'var(--font-size-sm)'
            }}
          >
            <FolderOpen size={13} />
            Browse
          </button>
          <span
            className="flex-1 truncate"
            style={{
              color: config.wordlistPath ? 'var(--text-primary)' : 'var(--text-secondary)',
              fontSize: 'var(--font-size-sm)'
            }}
          >
            {config.wordlistPath || 'No wordlist selected'}
          </span>
        </div>
      </ConfigField>
      <ConfigField label="Rules">
        <input
          type="text"
          placeholder="e.g., Wordlist, Single, Extra, Jumbo (optional)"
          value={config.ruleName || ''}
          onChange={(e) => onUpdate({ ruleName: e.target.value || undefined })}
          className="w-full px-3 py-1.5 rounded outline-none"
          style={{
            backgroundColor: 'var(--bg-input)',
            border: '1px solid var(--border)',
            color: 'var(--text-primary)',
            fontSize: 'var(--font-size-sm)'
          }}
        />
      </ConfigField>
    </>
  )
}

function IncrementalConfig({
  config,
  onUpdate
}: {
  config: SessionTab['config']
  onUpdate: (u: Partial<SessionTab['config']>) => void
}) {
  const charsets = ['ASCII', 'LM_ASCII', 'Alnum', 'Alpha', 'LowerNum', 'UpperNum', 'LowerSpace', 'Lower', 'Upper', 'Digits']

  return (
    <ConfigField label="Charset Mode">
      <select
        value={config.incrementalMode || ''}
        onChange={(e) => onUpdate({ incrementalMode: e.target.value || undefined })}
        className="w-full px-2 py-1 rounded outline-none cursor-pointer"
        style={{
          backgroundColor: 'var(--bg-input)',
          border: '1px solid var(--border)',
          color: 'var(--text-primary)',
          fontSize: 'var(--font-size-sm)'
        }}
      >
        <option value="">Default (all printable ASCII)</option>
        {charsets.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
    </ConfigField>
  )
}

function MaskConfig({
  config,
  onUpdate
}: {
  config: SessionTab['config']
  onUpdate: (u: Partial<SessionTab['config']>) => void
}) {
  return (
    <ConfigField label="Mask Pattern">
      <input
        type="text"
        placeholder="e.g., ?u?l?l?l?d?d?d?d"
        value={config.maskPattern || ''}
        onChange={(e) => onUpdate({ maskPattern: e.target.value })}
        className="w-full px-2 py-1 rounded outline-none font-mono"
        style={{
          backgroundColor: 'var(--bg-input)',
          border: '1px solid var(--border)',
          color: 'var(--text-primary)',
          fontSize: 'var(--font-size-sm)'
        }}
      />
      <p style={{ color: 'var(--text-secondary)', fontSize: '10px' }} className="mt-1">
        ?l=lowercase ?u=uppercase ?d=digit ?s=special ?a=all ?h=hex-lower ?H=hex-upper
      </p>
    </ConfigField>
  )
}

function SingleConfig() {
  return (
    <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>
      Single crack mode uses login names, GECOS fields, and home directory names as candidate
      passwords. No additional configuration needed.
    </p>
  )
}

function ConfigField({
  label,
  width,
  children
}: {
  label: string
  width?: number
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2" style={width ? { width } : undefined}>
      <label style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>
        {label}
      </label>
      {children}
    </div>
  )
}
