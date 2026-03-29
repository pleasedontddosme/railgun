import { useEffect, useRef } from 'react'
import { Terminal } from '@xterm/xterm'
import { FitAddon } from '@xterm/addon-fit'
import '@xterm/xterm/css/xterm.css'

export function JtrTerminal() {
  const containerRef = useRef<HTMLDivElement>(null)
  const terminalRef = useRef<Terminal | null>(null)
  const fitAddonRef = useRef<FitAddon | null>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const terminal = new Terminal({
      theme: {
        background: '#1e1e1e',
        foreground: '#cccccc',
        cursor: '#cccccc',
        selectionBackground: '#264f78',
        black: '#1e1e1e',
        red: '#f44747',
        green: '#4ec9b0',
        yellow: '#dcdcaa',
        blue: '#007acc',
        magenta: '#c586c0',
        cyan: '#4fc1ff',
        white: '#cccccc',
        brightBlack: '#858585',
        brightRed: '#f44747',
        brightGreen: '#4ec9b0',
        brightYellow: '#dcdcaa',
        brightBlue: '#75beff',
        brightMagenta: '#c586c0',
        brightCyan: '#4fc1ff',
        brightWhite: '#e0e0e0'
      },
      fontFamily: "'Cascadia Code', 'Fira Code', 'JetBrains Mono', Consolas, monospace",
      fontSize: 12,
      lineHeight: 1.2,
      cursorBlink: false,
      disableStdin: true,
      scrollback: 5000
    })

    const fitAddon = new FitAddon()
    terminal.loadAddon(fitAddon)
    terminal.open(containerRef.current)
    fitAddon.fit()

    terminalRef.current = terminal
    fitAddonRef.current = fitAddon

    terminal.writeln('\x1b[36m[Railgun]\x1b[0m JtR output will appear here...')
    terminal.writeln('')

    // Subscribe to JtR raw events
    const unsubscribe = window.api.jtr.onEvent((event) => {
      if (event.type === 'raw') {
        terminal.writeln(event.data)
      } else if (event.type === 'cracked') {
        terminal.writeln(
          `\x1b[32m[CRACKED]\x1b[0m ${event.data.user ? event.data.user + ':' : ''}${event.data.password}`
        )
      } else if (event.type === 'error') {
        terminal.writeln(`\x1b[31m[ERROR]\x1b[0m ${event.data.message}`)
      } else if (event.type === 'complete') {
        terminal.writeln(`\x1b[36m[COMPLETE]\x1b[0m Session finished. ${event.data.totalCracked} passwords cracked.`)
      }
    })

    // Handle resize
    const observer = new ResizeObserver(() => {
      fitAddon.fit()
    })
    observer.observe(containerRef.current)

    return () => {
      unsubscribe()
      observer.disconnect()
      terminal.dispose()
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="w-full h-full p-1"
      style={{ backgroundColor: '#1e1e1e' }}
    />
  )
}
