import { useState, useEffect, useRef, useMemo } from 'react'
import { useLayoutStore } from '@/stores/useLayoutStore'
import { useSessionStore } from '@/stores/useSessionStore'
import {
  Zap, FileText, Code, Table2, Settings, Plus, Square,
  PanelBottom, PanelLeft, Download
} from 'lucide-react'

interface Command {
  id: string
  label: string
  shortcut?: string
  icon?: React.ReactNode
  action: () => void
}

export function CommandPalette() {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const { setCommandPaletteOpen, toggleSidebar, toggleBottomPanel, setActiveView } = useLayoutStore()
  const { createNewSession } = useSessionStore()

  const commands: Command[] = useMemo(
    () => [
      {
        id: 'new-session',
        label: 'New Session',
        shortcut: 'Ctrl+N',
        icon: <Plus size={14} />,
        action: () => createNewSession()
      },
      {
        id: 'toggle-sidebar',
        label: 'Toggle Sidebar',
        shortcut: 'Ctrl+B',
        icon: <PanelLeft size={14} />,
        action: toggleSidebar
      },
      {
        id: 'toggle-panel',
        label: 'Toggle Bottom Panel',
        shortcut: 'Ctrl+J',
        icon: <PanelBottom size={14} />,
        action: toggleBottomPanel
      },
      {
        id: 'view-crack',
        label: 'View: Show Crack Sessions',
        icon: <Zap size={14} />,
        action: () => setActiveView('crack')
      },
      {
        id: 'view-wordlists',
        label: 'View: Show Wordlists',
        icon: <FileText size={14} />,
        action: () => setActiveView('wordlists')
      },
      {
        id: 'view-rules',
        label: 'View: Show Rules',
        icon: <Code size={14} />,
        action: () => setActiveView('rules')
      },
      {
        id: 'view-results',
        label: 'View: Show Results',
        icon: <Table2 size={14} />,
        action: () => setActiveView('results')
      },
      {
        id: 'open-settings',
        label: 'Open Settings',
        shortcut: 'Ctrl+,',
        icon: <Settings size={14} />,
        action: () => setActiveView('settings')
      },
      {
        id: 'export-results',
        label: 'Export Results',
        icon: <Download size={14} />,
        action: () => setActiveView('results')
      }
    ],
    [createNewSession, toggleSidebar, toggleBottomPanel, setActiveView]
  )

  const filtered = useMemo(() => {
    if (!query) return commands
    const lower = query.toLowerCase()
    return commands.filter((c) => c.label.toLowerCase().includes(lower))
  }, [query, commands])

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  function execute(command: Command) {
    command.action()
    setCommandPaletteOpen(false)
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Escape') {
      setCommandPaletteOpen(false)
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex((i) => Math.min(i + 1, filtered.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      execute(filtered[selectedIndex])
    }
  }

  return (
    <div
      className="fixed inset-0 flex justify-center z-50"
      style={{ paddingTop: 60 }}
      onClick={() => setCommandPaletteOpen(false)}
    >
      <div
        className="flex flex-col rounded-lg shadow-2xl overflow-hidden"
        style={{
          width: 540,
          maxHeight: 400,
          backgroundColor: 'var(--bg-secondary)',
          border: '1px solid var(--border)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a command..."
          className="w-full px-5 py-3 outline-none"
          style={{
            backgroundColor: 'var(--bg-input)',
            color: 'var(--text-primary)',
            fontSize: 'var(--font-size)',
            borderBottom: '1px solid var(--border)'
          }}
        />
        <div className="flex-1 overflow-y-auto py-2">
          {filtered.map((cmd, idx) => (
            <button
              key={cmd.id}
              onClick={() => execute(cmd)}
              className="flex items-center justify-between w-full px-5 py-2.5 transition-colors"
              style={{
                backgroundColor: idx === selectedIndex ? 'var(--bg-active)' : 'transparent',
                color: 'var(--text-primary)',
                fontSize: 'var(--font-size-sm)'
              }}
              onMouseEnter={() => setSelectedIndex(idx)}
            >
              <div className="flex items-center gap-2.5">
                <span style={{ color: 'var(--text-secondary)' }}>{cmd.icon}</span>
                {cmd.label}
              </div>
              {cmd.shortcut && (
                <span
                  className="px-2 py-1 rounded"
                  style={{
                    backgroundColor: 'var(--bg-input)',
                    color: 'var(--text-secondary)',
                    fontSize: '10px'
                  }}
                >
                  {cmd.shortcut}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
