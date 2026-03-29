import { useSettingsStore, type AppSettings } from '@/stores/useSettingsStore'

export function SettingsPanel() {
  const { settings, updateCategory } = useSettingsStore()

  return (
    <div className="flex flex-col h-full p-8 overflow-y-auto gap-10 max-w-2xl">
      <div>
        <h2 className="text-lg font-medium" style={{ color: 'var(--text-bright)' }}>Settings</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>
          Configure Railgun and John the Ripper
        </p>
      </div>

      {/* General */}
      <SettingsSection title="General">
        <SettingRow label="Font Size" description="Base font size for the application">
          <NumberInput
            value={settings.general.fontSize}
            onChange={(v) => updateCategory('general', { fontSize: v })}
            min={10}
            max={20}
          />
        </SettingRow>
        <SettingRow label="Auto-Save Interval" description="Seconds between auto-saves for running sessions">
          <NumberInput
            value={settings.general.autoSaveInterval}
            onChange={(v) => updateCategory('general', { autoSaveInterval: v })}
            min={10}
            max={300}
          />
        </SettingRow>
      </SettingsSection>

      {/* John the Ripper */}
      <SettingsSection title="John the Ripper">
        <SettingRow label="Custom Binary Path" description="Override the bundled JtR binary (leave empty to use bundled)">
          <TextInput
            value={settings.jtr.customBinaryPath}
            onChange={(v) => updateCategory('jtr', { customBinaryPath: v })}
            placeholder="/path/to/john"
          />
        </SettingRow>
        <SettingRow label="Default Format" description="Default hash format (leave empty for auto-detect)">
          <TextInput
            value={settings.jtr.defaultFormat}
            onChange={(v) => updateCategory('jtr', { defaultFormat: v })}
            placeholder="Auto-detect"
          />
        </SettingRow>
        <SettingRow label="Default Fork Count" description="Number of CPU threads to use by default">
          <NumberInput
            value={settings.jtr.defaultForkCount}
            onChange={(v) => updateCategory('jtr', { defaultForkCount: v })}
            min={1}
            max={64}
          />
        </SettingRow>
      </SettingsSection>

      {/* Sessions */}
      <SettingsSection title="Sessions">
        <SettingRow label="Auto-Save" description="Automatically save running sessions">
          <ToggleInput
            value={settings.sessions.autoSave}
            onChange={(v) => updateCategory('sessions', { autoSave: v })}
          />
        </SettingRow>
        <SettingRow label="Max Sessions" description="Maximum number of saved sessions">
          <NumberInput
            value={settings.sessions.maxSessions}
            onChange={(v) => updateCategory('sessions', { maxSessions: v })}
            min={5}
            max={100}
          />
        </SettingRow>
      </SettingsSection>

      {/* Performance */}
      <SettingsSection title="Performance">
        <SettingRow label="Status Poll Interval" description="How often to poll JtR status (milliseconds)">
          <NumberInput
            value={settings.performance.statusPollInterval}
            onChange={(v) => updateCategory('performance', { statusPollInterval: v })}
            min={1000}
            max={30000}
          />
        </SettingRow>
        <SettingRow label="System Monitor" description="Show CPU and memory usage">
          <ToggleInput
            value={settings.performance.systemMonitorEnabled}
            onChange={(v) => updateCategory('performance', { systemMonitorEnabled: v })}
          />
        </SettingRow>
      </SettingsSection>
    </div>
  )
}

function SettingsSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <h3
        className="font-semibold"
        style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)', letterSpacing: '0.5px' }}
      >
        {title.toUpperCase()}
      </h3>
      <div className="flex flex-col gap-5">{children}</div>
    </div>
  )
}

function SettingRow({
  label,
  description,
  children
}: {
  label: string
  description: string
  children: React.ReactNode
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex flex-col gap-0.5">
        <span style={{ color: 'var(--text-primary)', fontSize: 'var(--font-size)' }}>{label}</span>
        <span style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>{description}</span>
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  )
}

function NumberInput({
  value,
  onChange,
  min,
  max
}: {
  value: number
  onChange: (v: number) => void
  min: number
  max: number
}) {
  return (
    <input
      type="number"
      value={value}
      onChange={(e) => onChange(Math.max(min, Math.min(max, parseInt(e.target.value) || min)))}
      min={min}
      max={max}
      className="w-24 px-3 py-1.5 rounded outline-none"
      style={{
        backgroundColor: 'var(--bg-input)',
        border: '1px solid var(--border)',
        color: 'var(--text-primary)',
        fontSize: 'var(--font-size-sm)'
      }}
      onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--accent)')}
      onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
    />
  )
}

function TextInput({
  value,
  onChange,
  placeholder
}: {
  value: string
  onChange: (v: string) => void
  placeholder: string
}) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-56 px-3 py-1.5 rounded outline-none"
      style={{
        backgroundColor: 'var(--bg-input)',
        border: '1px solid var(--border)',
        color: 'var(--text-primary)',
        fontSize: 'var(--font-size-sm)'
      }}
      onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--accent)')}
      onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
    />
  )
}

function ToggleInput({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!value)}
      className="relative w-10 h-5 rounded-full transition-colors"
      style={{
        backgroundColor: value ? 'var(--accent)' : 'var(--bg-input)',
        border: '1px solid var(--border)'
      }}
    >
      <div
        className="absolute top-0.5 w-3.5 h-3.5 rounded-full transition-transform"
        style={{
          backgroundColor: 'white',
          left: value ? 21 : 3
        }}
      />
    </button>
  )
}
