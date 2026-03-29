import { useState } from 'react'
import { Download, Search, Copy } from 'lucide-react'
import { useSessionStore, type SessionTab } from '@/stores/useSessionStore'
import type { CrackedEntry } from '../../../../shared/types/results.types'

export function ResultsPanel() {
  const { tabs } = useSessionStore()
  const [searchQuery, setSearchQuery] = useState('')

  // Aggregate results from all sessions
  const allResults: CrackedEntry[] = tabs
    .filter((t): t is SessionTab => t.type === 'crack')
    .flatMap((t) => t.results || [])

  const filtered = searchQuery
    ? allResults.filter(
        (r) =>
          r.password.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (r.user && r.user.toLowerCase().includes(searchQuery.toLowerCase())) ||
          r.hash.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : allResults

  async function handleExport(format: 'csv' | 'json' | 'plaintext') {
    const extensions: Record<string, string[]> = {
      csv: ['csv'],
      json: ['json'],
      plaintext: ['txt']
    }

    const filePath = await window.api.file.saveDialog({
      title: 'Export Results',
      filters: [{ name: format.toUpperCase(), extensions: extensions[format] }]
    })

    if (!filePath) return

    let content: string
    if (format === 'csv') {
      const header = 'User,Password,Hash,Hash Type,Cracked At'
      const rows = filtered.map(
        (r) =>
          `"${r.user || ''}","${r.password}","${r.hash}","${r.hashType}","${new Date(r.crackedAt).toISOString()}"`
      )
      content = [header, ...rows].join('\n')
    } else if (format === 'json') {
      content = JSON.stringify(filtered, null, 2)
    } else {
      content = filtered.map((r) => `${r.user ? r.user + ':' : ''}${r.password}`).join('\n')
    }

    await window.api.file.write(filePath, content)
  }

  return (
    <div className="flex flex-col h-full p-6 gap-5">
      {/* Toolbar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-md"
            style={{ backgroundColor: 'var(--bg-input)', border: '1px solid var(--border)' }}
          >
            <Search size={13} style={{ color: 'var(--text-secondary)' }} />
            <input
              type="text"
              placeholder="Filter results..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="outline-none bg-transparent"
              style={{ color: 'var(--text-primary)', fontSize: 'var(--font-size-sm)', width: 240 }}
            />
          </div>
          <span style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>
            {filtered.length} results
          </span>
        </div>

        <div className="flex items-center gap-2">
          {['csv', 'json', 'plaintext'].map((fmt) => (
            <button
              key={fmt}
              onClick={() => handleExport(fmt as 'csv' | 'json' | 'plaintext')}
              className="flex items-center gap-1.5 px-4 py-2 rounded-md transition-colors"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border)',
                fontSize: 'var(--font-size-sm)'
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--accent)')}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
            >
              <Download size={12} />
              {fmt.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto rounded-lg" style={{ border: '1px solid var(--border)' }}>
        <table className="w-full" style={{ fontSize: 'var(--font-size-sm)' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--bg-secondary)' }}>
              <Th>#</Th>
              <Th>User</Th>
              <Th>Password</Th>
              <Th>Hash</Th>
              <Th>Type</Th>
              <Th>Cracked At</Th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="text-center py-8"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {allResults.length === 0 ? 'No results yet. Start a cracking session.' : 'No results match your filter.'}
                </td>
              </tr>
            ) : (
              filtered.map((result, idx) => (
                <tr
                  key={result.id}
                  className="transition-colors"
                  style={{ borderTop: '1px solid var(--border)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--bg-hover)')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                >
                  <Td>{idx + 1}</Td>
                  <Td>{result.user || '-'}</Td>
                  <Td>
                    <span className="font-mono" style={{ color: 'var(--success)' }}>
                      {result.password}
                    </span>
                  </Td>
                  <Td>
                    <span className="font-mono truncate block max-w-48" title={result.hash}>
                      {result.hash}
                    </span>
                  </Td>
                  <Td>{result.hashType}</Td>
                  <Td>{new Date(result.crackedAt).toLocaleString()}</Td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Th({ children }: { children: React.ReactNode }) {
  return (
    <th
      className="text-left px-4 py-2.5 font-medium"
      style={{ color: 'var(--text-secondary)', fontSize: '10px', letterSpacing: '0.5px' }}
    >
      {children}
    </th>
  )
}

function Td({ children }: { children: React.ReactNode }) {
  return (
    <td className="px-4 py-2" style={{ color: 'var(--text-primary)' }}>
      {children}
    </td>
  )
}
